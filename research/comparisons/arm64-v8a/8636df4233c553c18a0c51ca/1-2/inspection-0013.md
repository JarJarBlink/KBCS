# v16.0.3 → v16.0.4 · 要調査の変更候補 (13)

[一覧の目次](README.md)

<a id="compare-5be872e0150c0d5f614d8b955368f984"></a>

### [`0056021c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/0056021c.md) → [`0056022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/0056022c.md) FUN_0056022c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005608cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005608cc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005608dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005608dc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00560250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/0056021c.md#insn-00560250) · [`00560274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/0056021c.md#insn-00560274)
- 新版 [`00560260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/0056022c.md#insn-00560260) · [`00560284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/0056022c.md#insn-00560284)

~~~diff
- 00560250 ["INT_ADD", "register:40f0:8", ["const:560250:8", "const:4:8"]]
- 00560250 ["CALL", null, ["callee:005608dc:8"]]
+ 00560260 ["INT_ADD", "register:40f0:8", ["const:560260:8", "const:4:8"]]
+ 00560260 ["CALL", null, ["callee:005608dc:8"]]
- 00560250 bytes 9f010094
+ 00560260 bytes 9f010094
- 00560274 ["INT_ADD", "register:40f0:8", ["const:560274:8", "const:4:8"]]
- 00560274 ["CALL", null, ["callee:00c59210:8"]]
+ 00560284 ["INT_ADD", "register:40f0:8", ["const:560284:8", "const:4:8"]]
+ 00560284 ["CALL", null, ["callee:00c59210:8"]]
- 00560274 bytes 43e31b94
+ 00560284 bytes e3e31b94
~~~


<a id="compare-11abf2841bc430134bf1f8fb81a11cfe"></a>

### [`005607c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607c8.md) → [`005607d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d8.md) FUN_005607d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0055f8d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f8d8.md) [`0055f978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f978.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`0055f8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f8e8.md) [`0055f988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f988.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005607e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607c8.md#insn-005607e4) · [`00560804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607c8.md#insn-00560804)
- 新版 [`005607f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d8.md#insn-005607f4) · [`00560814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d8.md#insn-00560814)

~~~diff
- 005607e4 ["INT_ADD", "register:40f0:8", ["const:5607e4:8", "const:4:8"]]
- 005607e4 ["CALL", null, ["callee:00c55020:8"]]
+ 005607f4 ["INT_ADD", "register:40f0:8", ["const:5607f4:8", "const:4:8"]]
+ 005607f4 ["CALL", null, ["callee:00c55020:8"]]
- 005607e4 bytes 6bd11b94
+ 005607f4 bytes 0bd21b94
- 00560804 ["COPY", "register:0:8", ["register:4040:8"]]
- 00560804 ["INT_ADD", "register:40f0:8", ["const:560804:8", "const:4:8"]]
- 00560804 ["CALLIND", null, ["register:0:8"]]
+ 00560814 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00560814 ["INT_ADD", "register:40f0:8", ["const:560814:8", "const:4:8"]]
+ 00560814 ["CALLIND", null, ["register:0:8"]]
- 00560804 bytes 00013fd6
+ 00560814 bytes 00013fd6
~~~


<a id="compare-b8bedeae46f1cc9142e0ff80a9cbf045"></a>

### [`005608cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005608cc.md) → [`005608dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005608dc.md) FUN_005608dc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056021c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/0056021c.md) · 呼出先 1件 [`00c5b080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b080.md)
- 新版 呼出元 1件 [`0056022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/0056022c.md) · 呼出先 1件 [`00c5b310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00560a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005608cc.md#insn-00560a60)
- 新版 [`00560a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005608dc.md#insn-00560a70)

~~~diff
- 00560a60 ["INT_ADD", "register:40f0:8", ["const:560a60:8", "const:4:8"]]
- 00560a60 ["CALL", null, ["callee:00c5b310:8"]]
+ 00560a70 ["INT_ADD", "register:40f0:8", ["const:560a70:8", "const:4:8"]]
+ 00560a70 ["CALL", null, ["callee:00c5b310:8"]]
- 00560a60 bytes 88e91b94
+ 00560a70 bytes 28ea1b94
~~~


<a id="compare-ae69f8096168345eeaf69b98e14f94dd"></a>

### [`00560e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/00560e68.md) → [`00560e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560e78.md) FUN_00560e78

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008745e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00874/008745e0.md) · 呼出先 2件 [`00561240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/00561240.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00874948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00874/00874948.md) · 呼出先 2件 [`00561250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561250.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00560e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/00560e68.md#insn-00560e88) · [`00560e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/00560e68.md#insn-00560e98)
- 新版 [`00560e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560e78.md#insn-00560e98) · [`00560ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560e78.md#insn-00560ea8)

~~~diff
- 00560e88 ["INT_ADD", "register:40f0:8", ["const:560e88:8", "const:4:8"]]
- 00560e88 ["CALL", null, ["callee:00c591c0:8"]]
+ 00560e98 ["INT_ADD", "register:40f0:8", ["const:560e98:8", "const:4:8"]]
+ 00560e98 ["CALL", null, ["callee:00c591c0:8"]]
- 00560e88 bytes 2ae01b94
+ 00560e98 bytes cae01b94
- 00560e98 ["INT_ADD", "register:40f0:8", ["const:560e98:8", "const:4:8"]]
- 00560e98 ["CALL", null, ["callee:00561250:8"]]
+ 00560ea8 ["INT_ADD", "register:40f0:8", ["const:560ea8:8", "const:4:8"]]
+ 00560ea8 ["CALL", null, ["callee:00561250:8"]]
- 00560e98 bytes ea000094
+ 00560ea8 bytes ea000094
~~~


<a id="compare-8138d15e228ec936fc1ba7c5ce6db01f"></a>

### [`005611a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/005611a8.md) → [`005611b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005611b8.md) FUN_005611b8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00560c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/00560c04.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00560c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560c14.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005611e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/005611a8.md#insn-005611e4)
- 新版 [`005611f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005611b8.md#insn-005611f4)

~~~diff
- 005611e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005611e4 ["INT_ADD", "register:40f0:8", ["const:5611e4:8", "const:4:8"]]
- 005611e4 ["CALLIND", null, ["register:0:8"]]
+ 005611f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005611f4 ["INT_ADD", "register:40f0:8", ["const:5611f4:8", "const:4:8"]]
+ 005611f4 ["CALLIND", null, ["register:0:8"]]
- 005611e4 bytes 00013fd6
+ 005611f4 bytes 00013fd6
~~~


<a id="compare-80f8144c746e67259202b5d1d3487c32"></a>

### [`005611f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/005611f8.md) → [`00561208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561208.md) FUN_00561208

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00561214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/005611f8.md#insn-00561214)
- 新版 [`00561224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561208.md#insn-00561224)

~~~diff
- 00561214 ["INT_ADD", "register:40f0:8", ["const:561214:8", "const:4:8"]]
- 00561214 ["CALL", null, ["callee:0045a0e4:8"]]
+ 00561224 ["INT_ADD", "register:40f0:8", ["const:561224:8", "const:4:8"]]
+ 00561224 ["CALL", null, ["callee:0045a0e4:8"]]
- 00561214 bytes b0e3fb97
+ 00561224 bytes b0e3fb97
~~~


<a id="compare-5ef5aa97457e3253e191f14485b80928"></a>

### [`00561374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/00561374.md) → [`00561384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md) FUN_00561384

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00456b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00456/00456b68.md) · 呼出先 2件 [`005630f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005630f0.md) [`00563328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563328.md)
- 新版 呼出元 1件 [`00456b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md) · 呼出先 2件 [`00563100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md) [`00563338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00561394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/00561374.md#insn-00561394) · [`005613a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/00561374.md#insn-005613a8)
- 新版 [`005613a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md#insn-005613a4) · [`005613b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md#insn-005613b8)

~~~diff
- 00561394 ["INT_ADD", "register:40f0:8", ["const:561394:8", "const:4:8"]]
- 00561394 ["CALL", null, ["callee:00563338:8"]]
+ 005613a4 ["INT_ADD", "register:40f0:8", ["const:5613a4:8", "const:4:8"]]
+ 005613a4 ["CALL", null, ["callee:00563338:8"]]
- 00561394 bytes e5070094
+ 005613a4 bytes e5070094
- 005613a8 ["INT_ADD", "register:40f0:8", ["const:5613a8:8", "const:4:8"]]
- 005613a8 ["CALL", null, ["callee:00563100:8"]]
+ 005613b8 ["INT_ADD", "register:40f0:8", ["const:5613b8:8", "const:4:8"]]
+ 005613b8 ["CALL", null, ["callee:00563100:8"]]
- 005613a8 bytes 52070094
+ 005613b8 bytes 52070094
~~~


<a id="compare-0b99307d8574a1b2c9f46db894b7646b"></a>

### [`005613c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/005613c4.md) → [`005613d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md) FUN_005613d4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0045476c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00454/0045476c.md) [`00456b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00456/00456b68.md) · 呼出先 2件 [`005633f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005633f8.md) [`00563640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563640.md)
- 新版 呼出元 2件 [`0045477c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00454/0045477c.md) [`00456b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00456/00456b78.md) · 呼出先 2件 [`00563408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md) [`00563650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005613e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/005613c4.md#insn-005613e4) · [`005613f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/005613c4.md#insn-005613f8)
- 新版 [`005613f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md#insn-005613f4) · [`00561408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md#insn-00561408)

~~~diff
- 005613e4 ["INT_ADD", "register:40f0:8", ["const:5613e4:8", "const:4:8"]]
- 005613e4 ["CALL", null, ["callee:00563650:8"]]
+ 005613f4 ["INT_ADD", "register:40f0:8", ["const:5613f4:8", "const:4:8"]]
+ 005613f4 ["CALL", null, ["callee:00563650:8"]]
- 005613e4 bytes 97080094
+ 005613f4 bytes 97080094
- 005613f8 ["INT_ADD", "register:40f0:8", ["const:5613f8:8", "const:4:8"]]
- 005613f8 ["CALL", null, ["callee:00563408:8"]]
+ 00561408 ["INT_ADD", "register:40f0:8", ["const:561408:8", "const:4:8"]]
+ 00561408 ["CALL", null, ["callee:00563408:8"]]
- 005613f8 bytes 00080094
+ 00561408 bytes 00080094
~~~


<a id="compare-9717d7761322fda997dfaf6279f7e8ef"></a>

### [`005622ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/005622ec.md) → [`005622fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005622fc.md) FUN_005622fc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00562308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/005622ec.md#insn-00562308)
- 新版 [`00562318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005622fc.md#insn-00562318)

~~~diff
- 00562308 ["INT_ADD", "register:40f0:8", ["const:562308:8", "const:4:8"]]
- 00562308 ["CALL", null, ["callee:00c591e0:8"]]
+ 00562318 ["INT_ADD", "register:40f0:8", ["const:562318:8", "const:4:8"]]
+ 00562318 ["CALL", null, ["callee:00c591e0:8"]]
- 00562308 bytes 12db1b94
+ 00562318 bytes b2db1b94
~~~


<a id="compare-a7e18c9849db4ecf531a6ba4b9e86023"></a>

### [`00562a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562a54.md) → [`00562a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md) FUN_00562a64

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 20件 [`00562330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562330.md) [`00563bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bfc.md) [`0064b598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064b/0064b598.md) [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) [`006d06ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d0/006d06ac.md) · 呼出先 10件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 20件 [`00562340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562340.md) [`00563c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md) [`0064b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064b/0064b5a8.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006d06b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d0/006d06b8.md) · 呼出先 10件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00562b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562a54.md#insn-00562b34) · [`00562b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562a54.md#insn-00562b48) · [`00562be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562a54.md#insn-00562be4)
- 新版 [`00562b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md#insn-00562b44) · [`00562b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md#insn-00562b58) · [`00562bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md#insn-00562bf4)

~~~diff
- 00562b34 ["INT_ADD", "register:40f0:8", ["const:562b34:8", "const:4:8"]]
- 00562b34 ["CALL", null, ["callee:00c59300:8"]]
+ 00562b44 ["INT_ADD", "register:40f0:8", ["const:562b44:8", "const:4:8"]]
+ 00562b44 ["CALL", null, ["callee:00c59300:8"]]
- 00562b34 bytes 4fd91b94
+ 00562b44 bytes efd91b94
- 00562b48 ["INT_ADD", "register:40f0:8", ["const:562b48:8", "const:4:8"]]
- 00562b48 ["CALL", null, ["callee:00c59380:8"]]
+ 00562b58 ["INT_ADD", "register:40f0:8", ["const:562b58:8", "const:4:8"]]
+ 00562b58 ["CALL", null, ["callee:00c59380:8"]]
- 00562b48 bytes 6ad91b94
+ 00562b58 bytes 0ada1b94
- 00562be4 ["INT_ADD", "register:40f0:8", ["const:562be4:8", "const:4:8"]]
- 00562be4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00562bf4 ["INT_ADD", "register:40f0:8", ["const:562bf4:8", "const:4:8"]]
+ 00562bf4 ["CALL", null, ["callee:00c591c0:8"]]
- 00562be4 bytes d3d81b94
+ 00562bf4 bytes 73d91b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6da2194160b785a0fa0e3b3ce404642d"></a>

### [`00562fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562fe4.md) → [`00562ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562ff4.md) FUN_00562ff4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00563050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563050.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056300c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562fe4.md#insn-0056300c)
- 新版 [`0056301c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562ff4.md#insn-0056301c)

~~~diff
- 0056300c ["INT_ADD", "register:40f0:8", ["const:56300c:8", "const:4:8"]]
- 0056300c ["CALL", null, ["callee:00563060:8"]]
+ 0056301c ["INT_ADD", "register:40f0:8", ["const:56301c:8", "const:4:8"]]
+ 0056301c ["CALL", null, ["callee:00563060:8"]]
- 0056300c bytes 11000094
+ 0056301c bytes 11000094
~~~


<a id="compare-6cc6eea5d2212bc7dff6883429d9b84c"></a>

### [`00563050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563050.md) → [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) FUN_00563060

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00562fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562fe4.md) [`005630f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005630f0.md) [`005633f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005633f8.md) [`00563784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563784.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`00562ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562ff4.md) [`00563100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md) [`00563408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md) [`00563794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563794.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563050.md#insn-00563088) · [`00563098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563050.md#insn-00563098) · [`005630a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563050.md#insn-005630a8)
- 新版 [`00563098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md#insn-00563098) · [`005630a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md#insn-005630a8) · [`005630b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md#insn-005630b8)

~~~diff
- 00563088 ["INT_ADD", "register:40f0:8", ["const:563088:8", "const:4:8"]]
- 00563088 ["CALL", null, ["callee:00c591e0:8"]]
+ 00563098 ["INT_ADD", "register:40f0:8", ["const:563098:8", "const:4:8"]]
+ 00563098 ["CALL", null, ["callee:00c591e0:8"]]
- 00563088 bytes b2d71b94
+ 00563098 bytes 52d81b94
- 00563098 ["INT_ADD", "register:40f0:8", ["const:563098:8", "const:4:8"]]
- 00563098 ["CALL", null, ["callee:00c591e0:8"]]
+ 005630a8 ["INT_ADD", "register:40f0:8", ["const:5630a8:8", "const:4:8"]]
+ 005630a8 ["CALL", null, ["callee:00c591e0:8"]]
- 00563098 bytes aed71b94
+ 005630a8 bytes 4ed81b94
- 005630a8 ["INT_ADD", "register:40f0:8", ["const:5630a8:8", "const:4:8"]]
- 005630a8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005630b8 ["INT_ADD", "register:40f0:8", ["const:5630b8:8", "const:4:8"]]
+ 005630b8 ["CALL", null, ["callee:00c591e0:8"]]
- 005630a8 bytes aad71b94
+ 005630b8 bytes 4ad81b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9933c99ed2584da041f3df0cc8bc029"></a>

### [`005630f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005630f0.md) → [`00563100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md) FUN_00563100

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00561374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/00561374.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0056303c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/0056303c.md) [`00563050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563050.md) [`00563328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563328.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00561384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0056304c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056304c.md) [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) [`00563338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005631b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005630f0.md#insn-005631b4) · [`005631e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005630f0.md#insn-005631e4) · [`00563278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005630f0.md#insn-00563278)
- 新版 [`005631c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md#insn-005631c4) · [`005631f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md#insn-005631f4) · [`00563288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md#insn-00563288)

~~~diff
- 005631b4 ["INT_ADD", "register:40f0:8", ["const:5631b4:8", "const:4:8"]]
- 005631b4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005631c4 ["INT_ADD", "register:40f0:8", ["const:5631c4:8", "const:4:8"]]
+ 005631c4 ["CALL", null, ["callee:00c591c0:8"]]
- 005631b4 bytes 5fd71b94
+ 005631c4 bytes ffd71b94
- 005631e4 ["INT_ADD", "register:40f0:8", ["const:5631e4:8", "const:4:8"]]
- 005631e4 ["CALL", null, ["callee:00563338:8"]]
+ 005631f4 ["INT_ADD", "register:40f0:8", ["const:5631f4:8", "const:4:8"]]
+ 005631f4 ["CALL", null, ["callee:00563338:8"]]
- 005631e4 bytes 51000094
+ 005631f4 bytes 51000094
- 00563278 ["INT_ADD", "register:40f0:8", ["const:563278:8", "const:4:8"]]
- 00563278 ["CALL", null, ["callee:00563060:8"]]
+ 00563288 ["INT_ADD", "register:40f0:8", ["const:563288:8", "const:4:8"]]
+ 00563288 ["CALL", null, ["callee:00563060:8"]]
- 00563278 bytes 76ffff97
+ 00563288 bytes 76ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-374cae9219567570b5793c5dd0263a4a"></a>

### [`00563328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563328.md) → [`00563338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md) FUN_00563338

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00561374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/00561374.md) [`005630f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005630f0.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00597968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597968.md)
- 新版 呼出元 2件 [`00561384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/00561384.md) [`00563100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563100.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056334c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563328.md#insn-0056334c) · [`00563374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563328.md#insn-00563374) · [`005633a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563328.md#insn-005633a8)
- 新版 [`0056335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md#insn-0056335c) · [`00563384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md#insn-00563384) · [`005633b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563338.md#insn-005633b8)

~~~diff
- 0056334c ["INT_ADD", "register:40f0:8", ["const:56334c:8", "const:4:8"]]
- 0056334c ["CALL", null, ["callee:00597978:8"]]
+ 0056335c ["INT_ADD", "register:40f0:8", ["const:56335c:8", "const:4:8"]]
+ 0056335c ["CALL", null, ["callee:00597978:8"]]
- 0056334c bytes 87d10094
+ 0056335c bytes 87d10094
- 00563374 ["INT_ADD", "register:40f0:8", ["const:563374:8", "const:4:8"]]
- 00563374 ["CALL", null, ["callee:0043be90:8"]]
+ 00563384 ["INT_ADD", "register:40f0:8", ["const:563384:8", "const:4:8"]]
+ 00563384 ["CALL", null, ["callee:0043be90:8"]]
- 00563374 bytes c362fb97
+ 00563384 bytes c362fb97
- 005633a8 ["INT_ADD", "register:40f0:8", ["const:5633a8:8", "const:4:8"]]
- 005633a8 ["CALL", null, ["callee:0043be90:8"]]
+ 005633b8 ["INT_ADD", "register:40f0:8", ["const:5633b8:8", "const:4:8"]]
+ 005633b8 ["CALL", null, ["callee:0043be90:8"]]
- 005633a8 bytes b662fb97
+ 005633b8 bytes b662fb97
~~~


<a id="compare-491402f3e3f6d07f1907ae6580f6c0b5"></a>

### [`005633f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005633f8.md) → [`00563408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md) FUN_00563408

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005613c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/005613c4.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0056303c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/0056303c.md) [`00563050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563050.md) [`00563640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563640.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`005613d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0056304c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/0056304c.md) [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) [`00563650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005634c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005633f8.md#insn-005634c4) · [`005634f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005633f8.md#insn-005634f8) · [`0056358c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005633f8.md#insn-0056358c)
- 新版 [`005634d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md#insn-005634d4) · [`00563508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md#insn-00563508) · [`0056359c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md#insn-0056359c)

~~~diff
- 005634c4 ["INT_ADD", "register:40f0:8", ["const:5634c4:8", "const:4:8"]]
- 005634c4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005634d4 ["INT_ADD", "register:40f0:8", ["const:5634d4:8", "const:4:8"]]
+ 005634d4 ["CALL", null, ["callee:00c591c0:8"]]
- 005634c4 bytes 9bd61b94
+ 005634d4 bytes 3bd71b94
- 005634f8 ["INT_ADD", "register:40f0:8", ["const:5634f8:8", "const:4:8"]]
- 005634f8 ["CALL", null, ["callee:00563650:8"]]
+ 00563508 ["INT_ADD", "register:40f0:8", ["const:563508:8", "const:4:8"]]
+ 00563508 ["CALL", null, ["callee:00563650:8"]]
- 005634f8 bytes 52000094
+ 00563508 bytes 52000094
- 0056358c ["INT_ADD", "register:40f0:8", ["const:56358c:8", "const:4:8"]]
- 0056358c ["CALL", null, ["callee:00563060:8"]]
+ 0056359c ["INT_ADD", "register:40f0:8", ["const:56359c:8", "const:4:8"]]
+ 0056359c ["CALL", null, ["callee:00563060:8"]]
- 0056358c bytes b1feff97
+ 0056359c bytes b1feff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb68f5212c468219ee3b6666ab97ab44"></a>

### [`00563640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563640.md) → [`00563650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md) FUN_00563650

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005613c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00561/005613c4.md) [`005633f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/005633f8.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 2件 [`005613d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00561/005613d4.md) [`00563408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563408.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563640.md#insn-00563674) · [`0056369c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563640.md#insn-0056369c) · [`005636c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563640.md#insn-005636c4)
- 新版 [`00563684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md#insn-00563684) · [`005636ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md#insn-005636ac) · [`005636d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563650.md#insn-005636d4)

~~~diff
- 00563674 ["INT_ADD", "register:40f0:8", ["const:563674:8", "const:4:8"]]
- 00563674 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00563684 ["INT_ADD", "register:40f0:8", ["const:563684:8", "const:4:8"]]
+ 00563684 ["CALL", null, ["callee:00c54ff0:8"]]
- 00563674 bytes bbc51b94
+ 00563684 bytes 5bc61b94
- 0056369c ["INT_ADD", "register:40f0:8", ["const:56369c:8", "const:4:8"]]
- 0056369c ["CALL", null, ["callee:0043be90:8"]]
+ 005636ac ["INT_ADD", "register:40f0:8", ["const:5636ac:8", "const:4:8"]]
+ 005636ac ["CALL", null, ["callee:0043be90:8"]]
- 0056369c bytes f961fb97
+ 005636ac bytes f961fb97
- 005636c4 ["INT_ADD", "register:40f0:8", ["const:5636c4:8", "const:4:8"]]
- 005636c4 ["CALL", null, ["callee:0043be90:8"]]
+ 005636d4 ["INT_ADD", "register:40f0:8", ["const:5636d4:8", "const:4:8"]]
+ 005636d4 ["CALL", null, ["callee:0043be90:8"]]
- 005636c4 bytes ef61fb97
+ 005636d4 bytes ef61fb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22f754d3e5c16e369a2f97aa41a058e7"></a>

### [`00563784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563784.md) → [`00563794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563794.md) FUN_00563794

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00563050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563050.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00563060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563060.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005637bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563784.md#insn-005637bc)
- 新版 [`005637cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563794.md#insn-005637cc)

~~~diff
- 005637bc ["INT_ADD", "register:40f0:8", ["const:5637bc:8", "const:4:8"]]
- 005637bc ["CALL", null, ["callee:00563060:8"]]
+ 005637cc ["INT_ADD", "register:40f0:8", ["const:5637cc:8", "const:4:8"]]
+ 005637cc ["CALL", null, ["callee:00563060:8"]]
- 005637bc bytes 25feff97
+ 005637cc bytes 25feff97
~~~


<a id="compare-297899c32bb4ec368384963972324e39"></a>

### [`00563a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563a6c.md) → [`00563a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563a7c.md) FUN_00563a7c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563a6c.md#insn-00563a88)
- 新版 [`00563a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563a7c.md#insn-00563a98)

~~~diff
- 00563a88 ["INT_ADD", "register:40f0:8", ["const:563a88:8", "const:4:8"]]
- 00563a88 ["CALL", null, ["callee:00c591e0:8"]]
+ 00563a98 ["INT_ADD", "register:40f0:8", ["const:563a98:8", "const:4:8"]]
+ 00563a98 ["CALL", null, ["callee:00c591e0:8"]]
- 00563a88 bytes 32d51b94
+ 00563a98 bytes d2d51b94
~~~


<a id="compare-4daa3556060cce327fb41bd14bf64a28"></a>

### [`00563ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563ab0.md) → [`00563ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563ac0.md) FUN_00563ac0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00562094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562094.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563ab0.md#insn-00563acc) · [`00563adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563ab0.md#insn-00563adc)
- 新版 [`00563adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563ac0.md#insn-00563adc) · [`00563aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563ac0.md#insn-00563aec)

~~~diff
- 00563acc ["INT_ADD", "register:40f0:8", ["const:563acc:8", "const:4:8"]]
- 00563acc ["CALL", null, ["callee:00c591e0:8"]]
+ 00563adc ["INT_ADD", "register:40f0:8", ["const:563adc:8", "const:4:8"]]
+ 00563adc ["CALL", null, ["callee:00c591e0:8"]]
- 00563acc bytes 21d51b94
+ 00563adc bytes c1d51b94
- 00563adc ["INT_ADD", "register:40f0:8", ["const:563adc:8", "const:4:8"]]
- 00563adc ["CALL", null, ["callee:00c591e0:8"]]
+ 00563aec ["INT_ADD", "register:40f0:8", ["const:563aec:8", "const:4:8"]]
+ 00563aec ["CALL", null, ["callee:00c591e0:8"]]
- 00563adc bytes 1dd51b94
+ 00563aec bytes bdd51b94
~~~


<a id="compare-9a609fff3ffeee4404b880e3ed5a8b7d"></a>

### [`00563e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563e64.md) → [`00563e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md) FUN_00563e74

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00563bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563bfc.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00549434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/00549434.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00563c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563c0c.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563e64.md#insn-00563eb4) · [`00563ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563e64.md#insn-00563ee0) · [`00563eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563e64.md#insn-00563eec)
- 新版 [`00563ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md#insn-00563ec4) · [`00563ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md#insn-00563ef0) · [`00563efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563e74.md#insn-00563efc)

~~~diff
- 00563eb4 ["INT_ADD", "register:40f0:8", ["const:563eb4:8", "const:4:8"]]
- 00563eb4 ["CALL", null, ["callee:0043be90:8"]]
+ 00563ec4 ["INT_ADD", "register:40f0:8", ["const:563ec4:8", "const:4:8"]]
+ 00563ec4 ["CALL", null, ["callee:0043be90:8"]]
- 00563eb4 bytes f35ffb97
+ 00563ec4 bytes f35ffb97
- 00563ee0 ["INT_ADD", "register:40f0:8", ["const:563ee0:8", "const:4:8"]]
- 00563ee0 ["CALL", null, ["callee:0043be90:8"]]
+ 00563ef0 ["INT_ADD", "register:40f0:8", ["const:563ef0:8", "const:4:8"]]
+ 00563ef0 ["CALL", null, ["callee:0043be90:8"]]
- 00563ee0 bytes e85ffb97
+ 00563ef0 bytes e85ffb97
- 00563eec ["INT_ADD", "register:40f0:8", ["const:563eec:8", "const:4:8"]]
- 00563eec ["CALL", null, ["callee:00549444:8"]]
+ 00563efc ["INT_ADD", "register:40f0:8", ["const:563efc:8", "const:4:8"]]
+ 00563efc ["CALL", null, ["callee:00549444:8"]]
- 00563eec bytes 5295ff97
+ 00563efc bytes 5295ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d9f1f8ac3c010e3119900ca613709027"></a>

### [`00563f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563f74.md) → [`00563f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563f84.md) FUN_00563f84

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00547f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547f10.md) [`00564640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564640.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00547f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md) [`00564650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563f74.md#insn-00563f88) · [`00563fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563f74.md#insn-00563fa4)
- 新版 [`00563f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563f84.md#insn-00563f98) · [`00563fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563f84.md#insn-00563fb4)

~~~diff
- 00563f88 ["INT_ADD", "register:40f0:8", ["const:563f88:8", "const:4:8"]]
- 00563f88 ["CALL", null, ["callee:00547f20:8"]]
+ 00563f98 ["INT_ADD", "register:40f0:8", ["const:563f98:8", "const:4:8"]]
+ 00563f98 ["CALL", null, ["callee:00547f20:8"]]
- 00563f88 bytes e28fff97
+ 00563f98 bytes e28fff97
- 00563fa4 ["INT_ADD", "register:40f0:8", ["const:563fa4:8", "const:4:8"]]
- 00563fa4 ["CALL", null, ["callee:00564650:8"]]
+ 00563fb4 ["INT_ADD", "register:40f0:8", ["const:563fb4:8", "const:4:8"]]
+ 00563fb4 ["CALL", null, ["callee:00564650:8"]]
- 00563fa4 bytes a7010094
+ 00563fb4 bytes a7010094
~~~


<a id="compare-13df84c1c17faeac3c391bacb1afb783"></a>

### [`00563fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563fc0.md) → [`00563fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563fd0.md) FUN_00563fd0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00494128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494128.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00563fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563fc0.md#insn-00563fd8)
- 新版 [`00563fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563fd0.md#insn-00563fe8)

~~~diff
- 00563fd8 ["INT_ADD", "register:40f0:8", ["const:563fd8:8", "const:4:8"]]
- 00563fd8 ["CALL", null, ["callee:00494138:8"]]
+ 00563fe8 ["INT_ADD", "register:40f0:8", ["const:563fe8:8", "const:4:8"]]
+ 00563fe8 ["CALL", null, ["callee:00494138:8"]]
- 00563fd8 bytes 54c0fc97
+ 00563fe8 bytes 54c0fc97
~~~


<a id="compare-34c48b554f68d359b515790045b372e9"></a>

### [`0056402c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/0056402c.md) → [`0056403c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/0056403c.md) FUN_0056403c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`005483f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005483f8.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00548408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/00548408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00564044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/0056402c.md#insn-00564044) · [`005640a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/0056402c.md#insn-005640a4) · [`005640b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/0056402c.md#insn-005640b8)
- 新版 [`00564054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/0056403c.md#insn-00564054) · [`005640b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/0056403c.md#insn-005640b4) · [`005640c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/0056403c.md#insn-005640c8)

~~~diff
- 00564044 ["INT_ADD", "register:40f0:8", ["const:564044:8", "const:4:8"]]
- 00564044 ["CALL", null, ["callee:00548408:8"]]
+ 00564054 ["INT_ADD", "register:40f0:8", ["const:564054:8", "const:4:8"]]
+ 00564054 ["CALL", null, ["callee:00548408:8"]]
- 00564044 bytes ed90ff97
+ 00564054 bytes ed90ff97
- 005640a4 ["INT_ADD", "register:40f0:8", ["const:5640a4:8", "const:4:8"]]
- 005640a4 ["CALL", null, ["callee:005410ec:8"]]
+ 005640b4 ["INT_ADD", "register:40f0:8", ["const:5640b4:8", "const:4:8"]]
+ 005640b4 ["CALL", null, ["callee:005410ec:8"]]
- 005640a4 bytes 0e74ff97
+ 005640b4 bytes 0e74ff97
- 005640b8 ["INT_ADD", "register:40f0:8", ["const:5640b8:8", "const:4:8"]]
- 005640b8 ["CALL", null, ["callee:0043be90:8"]]
+ 005640c8 ["INT_ADD", "register:40f0:8", ["const:5640c8:8", "const:4:8"]]
+ 005640c8 ["CALL", null, ["callee:0043be90:8"]]
- 005640b8 bytes 725ffb97
+ 005640c8 bytes 725ffb97
~~~


<a id="compare-65d4db41b39c460972b77aae5d1d620c"></a>

### [`00564124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564124.md) → [`00564134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564134.md) FUN_00564134

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`005646e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005646e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`005646f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00564130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564124.md#insn-00564130)
- 新版 [`00564140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564134.md#insn-00564140)

~~~diff
- 00564130 ["INT_ADD", "register:40f0:8", ["const:564130:8", "const:4:8"]]
- 00564130 ["CALL", null, ["callee:005646f0:8"]]
+ 00564140 ["INT_ADD", "register:40f0:8", ["const:564140:8", "const:4:8"]]
+ 00564140 ["CALL", null, ["callee:005646f0:8"]]
- 00564130 bytes 6c010094
+ 00564140 bytes 6c010094
~~~


<a id="compare-062b1ef1b45f4f37743a9ca026eee9ee"></a>

### [`00564190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564190.md) → [`005641a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md) FUN_005641a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 11件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`005648e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005648e8.md)
- 新版 呼出元 0件  · 呼出先 11件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`005648f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005648f8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00564238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564190.md#insn-00564238) · [`0056426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564190.md#insn-0056426c) · [`005642d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564190.md#insn-005642d0)
- 新版 [`00564248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md#insn-00564248) · [`0056427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md#insn-0056427c) · [`005642e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005641a0.md#insn-005642e0)

~~~diff
- 00564238 ["INT_ADD", "register:40f0:8", ["const:564238:8", "const:4:8"]]
- 00564238 ["CALL", null, ["callee:0043be90:8"]]
+ 00564248 ["INT_ADD", "register:40f0:8", ["const:564248:8", "const:4:8"]]
+ 00564248 ["CALL", null, ["callee:0043be90:8"]]
- 00564238 bytes 125ffb97
+ 00564248 bytes 125ffb97
- 0056426c ["INT_ADD", "register:40f0:8", ["const:56426c:8", "const:4:8"]]
- 0056426c ["CALL", null, ["callee:0043be90:8"]]
+ 0056427c ["INT_ADD", "register:40f0:8", ["const:56427c:8", "const:4:8"]]
+ 0056427c ["CALL", null, ["callee:0043be90:8"]]
- 0056426c bytes 055ffb97
+ 0056427c bytes 055ffb97
- 005642d0 ["INT_ADD", "register:40f0:8", ["const:5642d0:8", "const:4:8"]]
- 005642d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005642e0 ["INT_ADD", "register:40f0:8", ["const:5642e0:8", "const:4:8"]]
+ 005642e0 ["CALL", null, ["callee:00c591c0:8"]]
- 005642d0 bytes 18d31b94
+ 005642e0 bytes b8d31b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36ef90c012c7490e75b045e1852a2326"></a>

### [`00564640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564640.md) → [`00564650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md) FUN_00564650

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00563f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563f74.md) [`00585260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585260.md) [`00865914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00865/00865914.md) [`008902f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00890/008902f8.md) · 呼出先 2件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`00563f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563f84.md) [`00585270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`00890660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00890/00890660.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005646a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564640.md#insn-005646a4) · [`005646b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564640.md#insn-005646b4) · [`005646c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564640.md#insn-005646c4)
- 新版 [`005646b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md#insn-005646b4) · [`005646c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md#insn-005646c4) · [`005646d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md#insn-005646d4)

~~~diff
- 005646a4 ["INT_ADD", "register:40f0:8", ["const:5646a4:8", "const:4:8"]]
- 005646a4 ["CALL", null, ["callee:00494980:8"]]
+ 005646b4 ["INT_ADD", "register:40f0:8", ["const:5646b4:8", "const:4:8"]]
+ 005646b4 ["CALL", null, ["callee:00494980:8"]]
- 005646a4 bytes b3c0fc97
+ 005646b4 bytes b3c0fc97
- 005646b4 ["INT_ADD", "register:40f0:8", ["const:5646b4:8", "const:4:8"]]
- 005646b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005646c4 ["INT_ADD", "register:40f0:8", ["const:5646c4:8", "const:4:8"]]
+ 005646c4 ["CALL", null, ["callee:00c591e0:8"]]
- 005646b4 bytes 27d21b94
+ 005646c4 bytes c7d21b94
- 005646c4 ["INT_ADD", "register:40f0:8", ["const:5646c4:8", "const:4:8"]]
- 005646c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005646d4 ["INT_ADD", "register:40f0:8", ["const:5646d4:8", "const:4:8"]]
+ 005646d4 ["CALL", null, ["callee:00c591e0:8"]]
- 005646c4 bytes 23d21b94
+ 005646d4 bytes c3d21b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f0da533979ffb0ef94ba46068b4473a"></a>

### [`005646e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005646e0.md) → [`005646f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md) FUN_005646f0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00564124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564124.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00564134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564134.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056475c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005646e0.md#insn-0056475c) · [`00564784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005646e0.md#insn-00564784) · [`005647f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/005646e0.md#insn-005647f0)
- 新版 [`0056476c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md#insn-0056476c) · [`00564794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md#insn-00564794) · [`00564800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/005646f0.md#insn-00564800)

~~~diff
- 0056475c ["INT_ADD", "register:40f0:8", ["const:56475c:8", "const:4:8"]]
- 0056475c ["CALL", null, ["callee:00c59380:8"]]
+ 0056476c ["INT_ADD", "register:40f0:8", ["const:56476c:8", "const:4:8"]]
+ 0056476c ["CALL", null, ["callee:00c59380:8"]]
- 0056475c bytes 65d21b94
+ 0056476c bytes 05d31b94
- 00564784 ["INT_ADD", "register:40f0:8", ["const:564784:8", "const:4:8"]]
- 00564784 ["CALL", null, ["callee:00c59380:8"]]
+ 00564794 ["INT_ADD", "register:40f0:8", ["const:564794:8", "const:4:8"]]
+ 00564794 ["CALL", null, ["callee:00c59380:8"]]
- 00564784 bytes 5bd21b94
+ 00564794 bytes fbd21b94
- 005647f0 ["INT_ADD", "register:40f0:8", ["const:5647f0:8", "const:4:8"]]
- 005647f0 ["CALL", null, ["callee:00c59380:8"]]
+ 00564800 ["INT_ADD", "register:40f0:8", ["const:564800:8", "const:4:8"]]
+ 00564800 ["CALL", null, ["callee:00c59380:8"]]
- 005647f0 bytes 40d21b94
+ 00564800 bytes e0d21b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4d8324ef581ccaddfb43eb1cbed2d6cb"></a>

### [`00564d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564d34.md) → [`00564d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564d44.md) FUN_00564d44

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00564d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564d34.md#insn-00564d70) · [`00564d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564d34.md#insn-00564d94) · [`00564de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564d34.md#insn-00564de0)
- 新版 [`00564d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564d44.md#insn-00564d80) · [`00564da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564d44.md#insn-00564da4) · [`00564df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564d44.md#insn-00564df0)

~~~diff
- 00564d70 ["COPY", "register:0:8", ["register:4048:8"]]
- 00564d70 ["INT_ADD", "register:40f0:8", ["const:564d70:8", "const:4:8"]]
- 00564d70 ["CALLIND", null, ["register:0:8"]]
+ 00564d80 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00564d80 ["INT_ADD", "register:40f0:8", ["const:564d80:8", "const:4:8"]]
+ 00564d80 ["CALLIND", null, ["register:0:8"]]
- 00564d70 bytes 20013fd6
+ 00564d80 bytes 20013fd6
- 00564d94 ["COPY", "register:0:8", ["register:4048:8"]]
- 00564d94 ["INT_ADD", "register:40f0:8", ["const:564d94:8", "const:4:8"]]
- 00564d94 ["CALLIND", null, ["register:0:8"]]
+ 00564da4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00564da4 ["INT_ADD", "register:40f0:8", ["const:564da4:8", "const:4:8"]]
+ 00564da4 ["CALLIND", null, ["register:0:8"]]
- 00564d94 bytes 20013fd6
+ 00564da4 bytes 20013fd6
- 00564de0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00564de0 ["INT_ADD", "register:40f0:8", ["const:564de0:8", "const:4:8"]]
- 00564de0 ["CALLIND", null, ["register:0:8"]]
+ 00564df0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00564df0 ["INT_ADD", "register:40f0:8", ["const:564df0:8", "const:4:8"]]
+ 00564df0 ["CALLIND", null, ["register:0:8"]]
- 00564de0 bytes 00013fd6
+ 00564df0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e4ef8f294746124d59ef7039226a454a"></a>

### [`005654a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005654a4.md) → [`005654b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005654b4.md) FUN_005654b4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005654e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005654a4.md#insn-005654e0) · [`00565530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005654a4.md#insn-00565530) · [`005655a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005654a4.md#insn-005655a0)
- 新版 [`005654f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005654b4.md#insn-005654f0) · [`00565540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005654b4.md#insn-00565540) · [`005655b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005654b4.md#insn-005655b0)

~~~diff
- 005654e0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005654e0 ["INT_ADD", "register:40f0:8", ["const:5654e0:8", "const:4:8"]]
- 005654e0 ["CALLIND", null, ["register:0:8"]]
+ 005654f0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005654f0 ["INT_ADD", "register:40f0:8", ["const:5654f0:8", "const:4:8"]]
+ 005654f0 ["CALLIND", null, ["register:0:8"]]
- 005654e0 bytes 20013fd6
+ 005654f0 bytes 20013fd6
- 00565530 ["COPY", "register:0:8", ["register:4048:8"]]
- 00565530 ["INT_ADD", "register:40f0:8", ["const:565530:8", "const:4:8"]]
- 00565530 ["CALLIND", null, ["register:0:8"]]
+ 00565540 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00565540 ["INT_ADD", "register:40f0:8", ["const:565540:8", "const:4:8"]]
+ 00565540 ["CALLIND", null, ["register:0:8"]]
- 00565530 bytes 20013fd6
+ 00565540 bytes 20013fd6
- 005655a0 ["INT_ADD", "register:40f0:8", ["const:5655a0:8", "const:4:8"]]
- 005655a0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005655b0 ["INT_ADD", "register:40f0:8", ["const:5655b0:8", "const:4:8"]]
+ 005655b0 ["CALL", null, ["callee:00c591e0:8"]]
- 005655a0 bytes 6cce1b94
+ 005655b0 bytes 0ccf1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88306c12f8ebc9a2f6fcdc894fb4ec86"></a>

### [`005658e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005658e4.md) → [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) FUN_005658f4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0056a4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a4d4.md) [`0056ba30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056ba30.md) [`0056bafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bafc.md) [`0056bd84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bd84.md) · 呼出先 2件 [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md)
- 新版 呼出元 4件 [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) [`0056ba40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md) [`0056bb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bb0c.md) [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) · 呼出先 2件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00565908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005658e4.md#insn-00565908) · [`0056593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005658e4.md#insn-0056593c) · [`00565954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005658e4.md#insn-00565954)
- 新版 [`00565918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md#insn-00565918) · [`0056594c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md#insn-0056594c) · [`00565964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md#insn-00565964)

~~~diff
- 00565908 ["INT_ADD", "register:40f0:8", ["const:565908:8", "const:4:8"]]
- 00565908 ["CALL", null, ["callee:00c59990:8"]]
+ 00565918 ["INT_ADD", "register:40f0:8", ["const:565918:8", "const:4:8"]]
+ 00565918 ["CALL", null, ["callee:00c59990:8"]]
- 00565908 bytes 7ecf1b94
+ 00565918 bytes 1ed01b94
- 0056593c ["INT_ADD", "register:40f0:8", ["const:56593c:8", "const:4:8"]]
- 0056593c ["CALL", null, ["callee:00c59990:8"]]
+ 0056594c ["INT_ADD", "register:40f0:8", ["const:56594c:8", "const:4:8"]]
+ 0056594c ["CALL", null, ["callee:00c59990:8"]]
- 0056593c bytes 71cf1b94
+ 0056594c bytes 11d01b94
- 00565954 ["INT_ADD", "register:40f0:8", ["const:565954:8", "const:4:8"]]
- 00565954 ["CALL", null, ["callee:00c59990:8"]]
+ 00565964 ["INT_ADD", "register:40f0:8", ["const:565964:8", "const:4:8"]]
+ 00565964 ["CALL", null, ["callee:00c59990:8"]]
- 00565954 bytes 6bcf1b94
+ 00565964 bytes 0bd01b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78a4d98b27292394cd2547307176980a"></a>

### [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) → [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) FUN_00565dc8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) [`0056961c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/0056961c.md) [`00569840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569840.md) [`0056a4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a4d4.md) [`0056ac74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ac74.md) · 呼出先 9件 [`0056cdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cdc0.md) [`0056d1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md) [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md) [`0056db34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056db34.md) [`0056dcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056dcdc.md)
- 新版 呼出元 5件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056962c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md) [`00569850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md) [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) [`0056ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md) · 呼出先 9件 [`0056cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md) [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md) [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00565e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md#insn-00565e04) · [`00565f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md#insn-00565f14) · [`00565fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md#insn-00565fac)
- 新版 [`00565e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md#insn-00565e14) · [`00565f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md#insn-00565f24) · [`00565fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md#insn-00565fbc)

~~~diff
- 00565e04 ["INT_ADD", "register:40f0:8", ["const:565e04:8", "const:4:8"]]
- 00565e04 ["CALL", null, ["callee:0056cdd0:8"]]
+ 00565e14 ["INT_ADD", "register:40f0:8", ["const:565e14:8", "const:4:8"]]
+ 00565e14 ["CALL", null, ["callee:0056cdd0:8"]]
- 00565e04 bytes ef1b0094
+ 00565e14 bytes ef1b0094
- 00565f14 ["INT_ADD", "register:40f0:8", ["const:565f14:8", "const:4:8"]]
- 00565f14 ["CALL", null, ["callee:0056d3dc:8"]]
+ 00565f24 ["INT_ADD", "register:40f0:8", ["const:565f24:8", "const:4:8"]]
+ 00565f24 ["CALL", null, ["callee:0056d3dc:8"]]
- 00565f14 bytes 2e1d0094
+ 00565f24 bytes 2e1d0094
- 00565fac ["INT_ADD", "register:40f0:8", ["const:565fac:8", "const:4:8"]]
- 00565fac ["CALL", null, ["callee:0056d1bc:8"]]
+ 00565fbc ["INT_ADD", "register:40f0:8", ["const:565fbc:8", "const:4:8"]]
+ 00565fbc ["CALL", null, ["callee:0056d1bc:8"]]
- 00565fac bytes 801c0094
+ 00565fbc bytes 801c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f85bd39878f677b2698655e06afad1fa"></a>

### [`00568c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568c88.md) → [`00568c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568c98.md) FUN_00568c98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) [`00569e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569e4c.md) · 呼出先 1件 [`00c5b0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0f0.md)
- 新版 呼出元 2件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00569e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569e5c.md) · 呼出先 1件 [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00568cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568c88.md#insn-00568cc4)
- 新版 [`00568cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568c98.md#insn-00568cd4)

~~~diff
- 00568cc4 ["INT_ADD", "register:40f0:8", ["const:568cc4:8", "const:4:8"]]
- 00568cc4 ["CALL", null, ["callee:00c5b380:8"]]
+ 00568cd4 ["INT_ADD", "register:40f0:8", ["const:568cd4:8", "const:4:8"]]
+ 00568cd4 ["CALL", null, ["callee:00c5b380:8"]]
- 00568cc4 bytes 0bc91b94
+ 00568cd4 bytes abc91b94
~~~


<a id="compare-c8293faeabf80b252ee674d765cabc3b"></a>

### [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) → [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) FUN_00568cec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056c65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c65c.md) · 呼出先 15件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) [`00566c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566c78.md) [`0056961c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/0056961c.md) [`00569694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569694.md) [`00569840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569840.md)
- 新版 呼出元 1件 [`0056c66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c66c.md) · 呼出先 15件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566c88.md) [`0056962c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md) [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) [`00569850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00568d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md#insn-00568d34) · [`00568d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md#insn-00568d8c) · [`00568df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md#insn-00568df4)
- 新版 [`00568d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md#insn-00568d44) · [`00568d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md#insn-00568d9c) · [`00568e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md#insn-00568e04)

~~~diff
- 00568d34 ["INT_ADD", "register:40f0:8", ["const:568d34:8", "const:4:8"]]
- 00568d34 ["CALL", null, ["callee:00569a28:8"]]
+ 00568d44 ["INT_ADD", "register:40f0:8", ["const:568d44:8", "const:4:8"]]
+ 00568d44 ["CALL", null, ["callee:00569a28:8"]]
- 00568d34 bytes 39030094
+ 00568d44 bytes 39030094
- 00568d8c ["INT_ADD", "register:40f0:8", ["const:568d8c:8", "const:4:8"]]
- 00568d8c ["CALL", null, ["callee:00570cb8:8"]]
+ 00568d9c ["INT_ADD", "register:40f0:8", ["const:568d9c:8", "const:4:8"]]
+ 00568d9c ["CALL", null, ["callee:00570cb8:8"]]
- 00568d8c bytes c71f0094
+ 00568d9c bytes c71f0094
- 00568df4 ["INT_ADD", "register:40f0:8", ["const:568df4:8", "const:4:8"]]
- 00568df4 ["CALL", null, ["callee:00c5b390:8"]]
+ 00568e04 ["INT_ADD", "register:40f0:8", ["const:568e04:8", "const:4:8"]]
+ 00568e04 ["CALL", null, ["callee:00c5b390:8"]]
- 00568df4 bytes c3c81b94
+ 00568e04 bytes 63c91b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93a711c0eeb32b23abeb1dcabd18d693"></a>

### [`0056961c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/0056961c.md) → [`0056962c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md) FUN_0056962c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) · 呼出先 3件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) [`00566c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566c78.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) · 呼出先 3件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566c88.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056964c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/0056961c.md#insn-0056964c) · [`00569664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/0056961c.md#insn-00569664) · [`00569690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/0056961c.md#insn-00569690)
- 新版 [`0056965c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md#insn-0056965c) · [`00569674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md#insn-00569674) · [`005696a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/0056962c.md#insn-005696a0)

~~~diff
- 0056964c ["INT_ADD", "register:40f0:8", ["const:56964c:8", "const:4:8"]]
- 0056964c ["CALL", null, ["callee:00565dc8:8"]]
+ 0056965c ["INT_ADD", "register:40f0:8", ["const:56965c:8", "const:4:8"]]
+ 0056965c ["CALL", null, ["callee:00565dc8:8"]]
- 0056964c bytes dbf1ff97
+ 0056965c bytes dbf1ff97
- 00569664 ["INT_ADD", "register:40f0:8", ["const:569664:8", "const:4:8"]]
- 00569664 ["CALL", null, ["callee:00566c88:8"]]
+ 00569674 ["INT_ADD", "register:40f0:8", ["const:569674:8", "const:4:8"]]
+ 00569674 ["CALL", null, ["callee:00566c88:8"]]
- 00569664 bytes 85f5ff97
+ 00569674 bytes 85f5ff97
- 00569690 ["INT_ADD", "register:40f0:8", ["const:569690:8", "const:4:8"]]
- 00569690 ["CALL", null, ["callee:00c59210:8"]]
+ 005696a0 ["INT_ADD", "register:40f0:8", ["const:5696a0:8", "const:4:8"]]
+ 005696a0 ["CALL", null, ["callee:00c59210:8"]]
- 00569690 bytes 3cbe1b94
+ 005696a0 bytes dcbe1b94
~~~


<a id="compare-ebc462f974f7f81b4dd02b5e312abe41"></a>

### [`00569694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569694.md) → [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) FUN_005696a4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) [`0056cdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cdc0.md) · 呼出先 4件 [`0056d5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d5d0.md) [`0056d640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d640.md) [`0056d798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d798.md) [`00c5b110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b110.md)
- 新版 呼出元 2件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md) · 呼出先 4件 [`0056d5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d5e0.md) [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md) [`0056d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md) [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005696c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569694.md#insn-005696c0) · [`00569754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569694.md#insn-00569754) · [`00569790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569694.md#insn-00569790)
- 新版 [`005696d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md#insn-005696d0) · [`00569764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md#insn-00569764) · [`005697a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md#insn-005697a0)

~~~diff
- 005696c0 ["INT_ADD", "register:40f0:8", ["const:5696c0:8", "const:4:8"]]
- 005696c0 ["CALL", null, ["callee:0056d650:8"]]
+ 005696d0 ["INT_ADD", "register:40f0:8", ["const:5696d0:8", "const:4:8"]]
+ 005696d0 ["CALL", null, ["callee:0056d650:8"]]
- 005696c0 bytes e00f0094
+ 005696d0 bytes e00f0094
- 00569754 ["INT_ADD", "register:40f0:8", ["const:569754:8", "const:4:8"]]
- 00569754 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 00569764 ["INT_ADD", "register:40f0:8", ["const:569764:8", "const:4:8"]]
+ 00569764 ["CALL", null, ["callee:00c5b3a0:8"]]
- 00569754 bytes 6fc61b94
+ 00569764 bytes 0fc71b94
- 00569790 ["INT_ADD", "register:40f0:8", ["const:569790:8", "const:4:8"]]
- 00569790 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 005697a0 ["INT_ADD", "register:40f0:8", ["const:5697a0:8", "const:4:8"]]
+ 005697a0 ["CALL", null, ["callee:00c5b3a0:8"]]
- 00569790 bytes 60c61b94
+ 005697a0 bytes 00c71b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5392e21278fab39bf4bea492d6097fa6"></a>

### [`00569840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569840.md) → [`00569850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md) FUN_00569850

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) [`0056bc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bc6c.md) [`0056c59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c59c.md) · 呼出先 4件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) [`00566c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566c78.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md)
- 新版 呼出元 3件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) [`0056c5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md) · 呼出先 4件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566c88.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005698cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569840.md#insn-005698cc) · [`005698e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569840.md#insn-005698e8) · [`00569920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569840.md#insn-00569920)
- 新版 [`005698dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md#insn-005698dc) · [`005698f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md#insn-005698f8) · [`00569930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md#insn-00569930)

~~~diff
- 005698cc ["INT_ADD", "register:40f0:8", ["const:5698cc:8", "const:4:8"]]
- 005698cc ["CALL", null, ["callee:00c5b390:8"]]
+ 005698dc ["INT_ADD", "register:40f0:8", ["const:5698dc:8", "const:4:8"]]
+ 005698dc ["CALL", null, ["callee:00c5b390:8"]]
- 005698cc bytes 0dc61b94
+ 005698dc bytes adc61b94
- 005698e8 ["INT_ADD", "register:40f0:8", ["const:5698e8:8", "const:4:8"]]
- 005698e8 ["CALL", null, ["callee:00c5b390:8"]]
+ 005698f8 ["INT_ADD", "register:40f0:8", ["const:5698f8:8", "const:4:8"]]
+ 005698f8 ["CALL", null, ["callee:00c5b390:8"]]
- 005698e8 bytes 06c61b94
+ 005698f8 bytes a6c61b94
- 00569920 ["INT_ADD", "register:40f0:8", ["const:569920:8", "const:4:8"]]
- 00569920 ["CALL", null, ["callee:00565dc8:8"]]
+ 00569930 ["INT_ADD", "register:40f0:8", ["const:569930:8", "const:4:8"]]
+ 00569930 ["CALL", null, ["callee:00565dc8:8"]]
- 00569920 bytes 26f1ff97
+ 00569930 bytes 26f1ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-282116612273207a430e26ec4b4018f8"></a>

### [`00569968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569968.md) → [`00569978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569978.md) FUN_00569978

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) [`00569e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569e4c.md) · 呼出先 1件 [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md)
- 新版 呼出元 2件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`00569e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569e5c.md) · 呼出先 1件 [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005699e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569968.md#insn-005699e0)
- 新版 [`005699f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569978.md#insn-005699f0)

~~~diff
- 005699e0 ["INT_ADD", "register:40f0:8", ["const:5699e0:8", "const:4:8"]]
- 005699e0 ["CALL", null, ["callee:00c5b390:8"]]
+ 005699f0 ["INT_ADD", "register:40f0:8", ["const:5699f0:8", "const:4:8"]]
+ 005699f0 ["CALL", null, ["callee:00c5b390:8"]]
- 005699e0 bytes c8c51b94
+ 005699f0 bytes 68c61b94
~~~


<a id="compare-a177c0af3b58924fa88b2014b0f4bbac"></a>

### [`00569a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569a18.md) → [`00569a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md) FUN_00569a28

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) [`0056bd84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bd84.md) · 呼出先 6件 [`00569e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569e4c.md) [`0056a370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a370.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0f0.md) [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md)
- 新版 呼出元 2件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) · 呼出先 6件 [`00569e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569e5c.md) [`0056a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00569a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569a18.md#insn-00569a78) · [`00569b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569a18.md#insn-00569b04) · [`00569b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569a18.md#insn-00569b20)
- 新版 [`00569a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md#insn-00569a88) · [`00569b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md#insn-00569b14) · [`00569b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md#insn-00569b30)

~~~diff
- 00569a78 ["INT_ADD", "register:40f0:8", ["const:569a78:8", "const:4:8"]]
- 00569a78 ["CALL", null, ["callee:00c5b380:8"]]
+ 00569a88 ["INT_ADD", "register:40f0:8", ["const:569a88:8", "const:4:8"]]
+ 00569a88 ["CALL", null, ["callee:00c5b380:8"]]
- 00569a78 bytes 9ec51b94
+ 00569a88 bytes 3ec61b94
- 00569b04 ["INT_ADD", "register:40f0:8", ["const:569b04:8", "const:4:8"]]
- 00569b04 ["CALL", null, ["callee:00c5b390:8"]]
+ 00569b14 ["INT_ADD", "register:40f0:8", ["const:569b14:8", "const:4:8"]]
+ 00569b14 ["CALL", null, ["callee:00c5b390:8"]]
- 00569b04 bytes 7fc51b94
+ 00569b14 bytes 1fc61b94
- 00569b20 ["INT_ADD", "register:40f0:8", ["const:569b20:8", "const:4:8"]]
- 00569b20 ["CALL", null, ["callee:00c5b390:8"]]
+ 00569b30 ["INT_ADD", "register:40f0:8", ["const:569b30:8", "const:4:8"]]
+ 00569b30 ["CALL", null, ["callee:00c5b390:8"]]
- 00569b20 bytes 78c51b94
+ 00569b30 bytes 18c61b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ee888c7066ad545846628f0ab06502d"></a>

### [`0056a2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a2d4.md) → [`0056a2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a2e4.md) FUN_0056a2e4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) · 呼出先 2件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b120.md)
- 新版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 2件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056a328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a2d4.md#insn-0056a328) · [`0056a34c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a2d4.md#insn-0056a34c)
- 新版 [`0056a338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a2e4.md#insn-0056a338) · [`0056a35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a2e4.md#insn-0056a35c)

~~~diff
- 0056a328 ["INT_ADD", "register:40f0:8", ["const:56a328:8", "const:4:8"]]
- 0056a328 ["CALL", null, ["callee:00c5b3b0:8"]]
+ 0056a338 ["INT_ADD", "register:40f0:8", ["const:56a338:8", "const:4:8"]]
+ 0056a338 ["CALL", null, ["callee:00c5b3b0:8"]]
- 0056a328 bytes 7ec31b94
+ 0056a338 bytes 1ec41b94
- 0056a34c ["INT_ADD", "register:40f0:8", ["const:56a34c:8", "const:4:8"]]
- 0056a34c ["CALL", null, ["callee:00c59330:8"]]
+ 0056a35c ["INT_ADD", "register:40f0:8", ["const:56a35c:8", "const:4:8"]]
+ 0056a35c ["CALL", null, ["callee:00c59330:8"]]
- 0056a34c bytes 55bb1b94
+ 0056a35c bytes f5bb1b94
~~~


<a id="compare-2d82794035e91a9b34de0d55e0621041"></a>

### [`0056a370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a370.md) → [`0056a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md) FUN_0056a380

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) [`00569a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569a18.md) [`0056d798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d798.md) · 呼出先 1件 [`00c5b110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b110.md)
- 新版 呼出元 3件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00569a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md) [`0056d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md) · 呼出先 1件 [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056a3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a370.md#insn-0056a3b0) · [`0056a3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a370.md#insn-0056a3cc) · [`0056a460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a370.md#insn-0056a460)
- 新版 [`0056a3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md#insn-0056a3c0) · [`0056a3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md#insn-0056a3dc) · [`0056a470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md#insn-0056a470)

~~~diff
- 0056a3b0 ["INT_ADD", "register:40f0:8", ["const:56a3b0:8", "const:4:8"]]
- 0056a3b0 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056a3c0 ["INT_ADD", "register:40f0:8", ["const:56a3c0:8", "const:4:8"]]
+ 0056a3c0 ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056a3b0 bytes 58c31b94
+ 0056a3c0 bytes f8c31b94
- 0056a3cc ["INT_ADD", "register:40f0:8", ["const:56a3cc:8", "const:4:8"]]
- 0056a3cc ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056a3dc ["INT_ADD", "register:40f0:8", ["const:56a3dc:8", "const:4:8"]]
+ 0056a3dc ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056a3cc bytes 51c31b94
+ 0056a3dc bytes f1c31b94
- 0056a460 ["INT_ADD", "register:40f0:8", ["const:56a460:8", "const:4:8"]]
- 0056a460 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056a470 ["INT_ADD", "register:40f0:8", ["const:56a470:8", "const:4:8"]]
+ 0056a470 ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056a460 bytes 2cc31b94
+ 0056a470 bytes ccc31b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a4379c5f045cad2c85854e92bd2427f1"></a>

### [`0056a4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a4d4.md) → [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) FUN_0056a4e4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056bd84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bd84.md) · 呼出先 8件 [`005658e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005658e4.md) [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) [`00566c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566c78.md) [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) · 呼出先 8件 [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566c88.md) [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056a520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a4d4.md#insn-0056a520) · [`0056a570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a4d4.md#insn-0056a570) · [`0056a5bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a4d4.md#insn-0056a5bc)
- 新版 [`0056a530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md#insn-0056a530) · [`0056a580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md#insn-0056a580) · [`0056a5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md#insn-0056a5cc)

~~~diff
- 0056a520 ["INT_ADD", "register:40f0:8", ["const:56a520:8", "const:4:8"]]
- 0056a520 ["CALL", null, ["callee:00c593c0:8"]]
+ 0056a530 ["INT_ADD", "register:40f0:8", ["const:56a530:8", "const:4:8"]]
+ 0056a530 ["CALL", null, ["callee:00c593c0:8"]]
- 0056a520 bytes 04bb1b94
+ 0056a530 bytes a4bb1b94
- 0056a570 ["INT_ADD", "register:40f0:8", ["const:56a570:8", "const:4:8"]]
- 0056a570 ["CALL", null, ["callee:00566f70:8"]]
+ 0056a580 ["INT_ADD", "register:40f0:8", ["const:56a580:8", "const:4:8"]]
+ 0056a580 ["CALL", null, ["callee:00566f70:8"]]
- 0056a570 bytes 7cf2ff97
+ 0056a580 bytes 7cf2ff97
- 0056a5bc ["INT_ADD", "register:40f0:8", ["const:56a5bc:8", "const:4:8"]]
- 0056a5bc ["CALL", null, ["callee:005658f4:8"]]
+ 0056a5cc ["INT_ADD", "register:40f0:8", ["const:56a5cc:8", "const:4:8"]]
+ 0056a5cc ["CALL", null, ["callee:005658f4:8"]]
- 0056a5bc bytes caecff97
+ 0056a5cc bytes caecff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-454ba914131edf0cfde5a1b580959213"></a>

### [`0056a668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a668.md) → [`0056a678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a678.md) FUN_0056a678

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056ac74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ac74.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`0056ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ac24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a668.md#insn-0056ac24) · [`0056ac70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a668.md#insn-0056ac70)
- 新版 [`0056ac34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a678.md#insn-0056ac34) · [`0056ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a678.md#insn-0056ac80)

~~~diff
- 0056ac24 ["INT_ADD", "register:40f0:8", ["const:56ac24:8", "const:4:8"]]
- 0056ac24 ["CALL", null, ["callee:00c593c0:8"]]
+ 0056ac34 ["INT_ADD", "register:40f0:8", ["const:56ac34:8", "const:4:8"]]
+ 0056ac34 ["CALL", null, ["callee:00c593c0:8"]]
- 0056ac24 bytes 43b91b94
+ 0056ac34 bytes e3b91b94
- 0056ac70 ["INT_ADD", "register:40f0:8", ["const:56ac70:8", "const:4:8"]]
- 0056ac70 ["CALL", null, ["callee:00c59210:8"]]
+ 0056ac80 ["INT_ADD", "register:40f0:8", ["const:56ac80:8", "const:4:8"]]
+ 0056ac80 ["CALL", null, ["callee:00c59210:8"]]
- 0056ac70 bytes c4b81b94
+ 0056ac80 bytes 64b91b94
~~~


<a id="compare-9b056997b6fb1c79d36bbcb4f6d0cacc"></a>

### [`0056ac74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ac74.md) → [`0056ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md) FUN_0056ac84

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056bc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bc6c.md) · 呼出先 4件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) [`00566c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566c78.md) [`0056a668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a668.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) · 呼出先 4件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566c88.md) [`0056a678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a678.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ad18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ac74.md#insn-0056ad18) · [`0056ad4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ac74.md#insn-0056ad4c) · [`0056ad64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ac74.md#insn-0056ad64)
- 新版 [`0056ad28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md#insn-0056ad28) · [`0056ad5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md#insn-0056ad5c) · [`0056ad74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md#insn-0056ad74)

~~~diff
- 0056ad18 ["INT_ADD", "register:40f0:8", ["const:56ad18:8", "const:4:8"]]
- 0056ad18 ["CALL", null, ["callee:0056a678:8"]]
+ 0056ad28 ["INT_ADD", "register:40f0:8", ["const:56ad28:8", "const:4:8"]]
+ 0056ad28 ["CALL", null, ["callee:0056a678:8"]]
- 0056ad18 bytes 54feff97
+ 0056ad28 bytes 54feff97
- 0056ad4c ["INT_ADD", "register:40f0:8", ["const:56ad4c:8", "const:4:8"]]
- 0056ad4c ["CALL", null, ["callee:00565dc8:8"]]
+ 0056ad5c ["INT_ADD", "register:40f0:8", ["const:56ad5c:8", "const:4:8"]]
+ 0056ad5c ["CALL", null, ["callee:00565dc8:8"]]
- 0056ad4c bytes 1becff97
+ 0056ad5c bytes 1becff97
- 0056ad64 ["INT_ADD", "register:40f0:8", ["const:56ad64:8", "const:4:8"]]
- 0056ad64 ["CALL", null, ["callee:00566c88:8"]]
+ 0056ad74 ["INT_ADD", "register:40f0:8", ["const:56ad74:8", "const:4:8"]]
+ 0056ad74 ["CALL", null, ["callee:00566c88:8"]]
- 0056ad64 bytes c5efff97
+ 0056ad74 bytes c5efff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-340c440f2c21b349785c07f0826c63b6"></a>

### [`0056ae30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ae30.md) → [`0056ae40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md) FUN_0056ae40

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005715e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005715e4.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005715f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005715f4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ae7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ae30.md#insn-0056ae7c) · [`0056ae90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ae30.md#insn-0056ae90) · [`0056ae98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ae30.md#insn-0056ae98)
- 新版 [`0056ae8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md#insn-0056ae8c) · [`0056aea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md#insn-0056aea0) · [`0056aea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ae40.md#insn-0056aea8)

~~~diff
- 0056ae7c ["INT_ADD", "register:40f0:8", ["const:56ae7c:8", "const:4:8"]]
- 0056ae7c ["CALL", null, ["callee:00c55020:8"]]
+ 0056ae8c ["INT_ADD", "register:40f0:8", ["const:56ae8c:8", "const:4:8"]]
+ 0056ae8c ["CALL", null, ["callee:00c55020:8"]]
- 0056ae7c bytes c5a71b94
+ 0056ae8c bytes 65a81b94
- 0056ae90 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ae90 ["INT_ADD", "register:40f0:8", ["const:56ae90:8", "const:4:8"]]
- 0056ae90 ["CALLIND", null, ["register:0:8"]]
+ 0056aea0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056aea0 ["INT_ADD", "register:40f0:8", ["const:56aea0:8", "const:4:8"]]
+ 0056aea0 ["CALLIND", null, ["register:0:8"]]
- 0056ae90 bytes 00013fd6
+ 0056aea0 bytes 00013fd6
- 0056ae98 ["INT_ADD", "register:40f0:8", ["const:56ae98:8", "const:4:8"]]
- 0056ae98 ["CALL", null, ["callee:00c591b0:8"]]
+ 0056aea8 ["INT_ADD", "register:40f0:8", ["const:56aea8:8", "const:4:8"]]
+ 0056aea8 ["CALL", null, ["callee:00c591b0:8"]]
- 0056ae98 bytes 22b81b94
+ 0056aea8 bytes c2b81b94
~~~


<a id="compare-2d2644d149fbf710637fed4c286647a4"></a>

### [`0056b2cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b2cc.md) → [`0056b2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md) FUN_0056b2dc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056aec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056aec8.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056b304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b2cc.md#insn-0056b304) · [`0056b318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b2cc.md#insn-0056b318) · [`0056b320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b2cc.md#insn-0056b320)
- 新版 [`0056b314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md#insn-0056b314) · [`0056b328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md#insn-0056b328) · [`0056b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b2dc.md#insn-0056b330)

~~~diff
- 0056b304 ["INT_ADD", "register:40f0:8", ["const:56b304:8", "const:4:8"]]
- 0056b304 ["CALL", null, ["callee:00c55020:8"]]
+ 0056b314 ["INT_ADD", "register:40f0:8", ["const:56b314:8", "const:4:8"]]
+ 0056b314 ["CALL", null, ["callee:00c55020:8"]]
- 0056b304 bytes a3a61b94
+ 0056b314 bytes 43a71b94
- 0056b318 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b318 ["INT_ADD", "register:40f0:8", ["const:56b318:8", "const:4:8"]]
- 0056b318 ["CALLIND", null, ["register:0:8"]]
+ 0056b328 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056b328 ["INT_ADD", "register:40f0:8", ["const:56b328:8", "const:4:8"]]
+ 0056b328 ["CALLIND", null, ["register:0:8"]]
- 0056b318 bytes 00013fd6
+ 0056b328 bytes 00013fd6
- 0056b320 ["INT_ADD", "register:40f0:8", ["const:56b320:8", "const:4:8"]]
- 0056b320 ["CALL", null, ["callee:00c591b0:8"]]
+ 0056b330 ["INT_ADD", "register:40f0:8", ["const:56b330:8", "const:4:8"]]
+ 0056b330 ["CALL", null, ["callee:00c591b0:8"]]
- 0056b320 bytes 00b71b94
+ 0056b330 bytes a0b71b94
~~~


<a id="compare-5fb3b519ed0e3b65178a69740908b8bf"></a>

### [`0056b33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b33c.md) → [`0056b34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b34c.md) FUN_0056b34c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056aec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056aec8.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056b358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b33c.md#insn-0056b358) · [`0056b378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b33c.md#insn-0056b378)
- 新版 [`0056b368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b34c.md#insn-0056b368) · [`0056b388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b34c.md#insn-0056b388)

~~~diff
- 0056b358 ["INT_ADD", "register:40f0:8", ["const:56b358:8", "const:4:8"]]
- 0056b358 ["CALL", null, ["callee:00c55020:8"]]
+ 0056b368 ["INT_ADD", "register:40f0:8", ["const:56b368:8", "const:4:8"]]
+ 0056b368 ["CALL", null, ["callee:00c55020:8"]]
- 0056b358 bytes 8ea61b94
+ 0056b368 bytes 2ea71b94
- 0056b378 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056b378 ["INT_ADD", "register:40f0:8", ["const:56b378:8", "const:4:8"]]
- 0056b378 ["CALLIND", null, ["register:0:8"]]
+ 0056b388 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056b388 ["INT_ADD", "register:40f0:8", ["const:56b388:8", "const:4:8"]]
+ 0056b388 ["CALLIND", null, ["register:0:8"]]
- 0056b378 bytes 00013fd6
+ 0056b388 bytes 00013fd6
~~~


<a id="compare-f3d3765fdc2ea60b6df1d62014161ce5"></a>

### [`0056b9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b9e0.md) → [`0056b9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b9f0.md) FUN_0056b9f0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056b9fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b9e0.md#insn-0056b9fc) · [`0056ba1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b9e0.md#insn-0056ba1c)
- 新版 [`0056ba0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b9f0.md#insn-0056ba0c) · [`0056ba2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b9f0.md#insn-0056ba2c)

~~~diff
- 0056b9fc ["INT_ADD", "register:40f0:8", ["const:56b9fc:8", "const:4:8"]]
- 0056b9fc ["CALL", null, ["callee:00c55020:8"]]
+ 0056ba0c ["INT_ADD", "register:40f0:8", ["const:56ba0c:8", "const:4:8"]]
+ 0056ba0c ["CALL", null, ["callee:00c55020:8"]]
- 0056b9fc bytes e5a41b94
+ 0056ba0c bytes 85a51b94
- 0056ba1c ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ba1c ["INT_ADD", "register:40f0:8", ["const:56ba1c:8", "const:4:8"]]
- 0056ba1c ["CALLIND", null, ["register:0:8"]]
+ 0056ba2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056ba2c ["INT_ADD", "register:40f0:8", ["const:56ba2c:8", "const:4:8"]]
+ 0056ba2c ["CALLIND", null, ["register:0:8"]]
- 0056ba1c bytes 00013fd6
+ 0056ba2c bytes 00013fd6
~~~


<a id="compare-52ea719b16bf767d082508efcf55845b"></a>

### [`0056ba30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056ba30.md) → [`0056ba40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md) FUN_0056ba40

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005713d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005713d4.md) [`00571514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571514.md) · 呼出先 4件 [`005658e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005658e4.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5b180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b180.md) [`00c5b190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b190.md)
- 新版 呼出元 2件 [`005713e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md) [`00571524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md) · 呼出先 4件 [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ba5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056ba30.md#insn-0056ba5c) · [`0056ba70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056ba30.md#insn-0056ba70) · [`0056ba80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056ba30.md#insn-0056ba80)
- 新版 [`0056ba6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md#insn-0056ba6c) · [`0056ba80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md#insn-0056ba80) · [`0056ba90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md#insn-0056ba90)

~~~diff
- 0056ba5c ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ba5c ["INT_ADD", "register:40f0:8", ["const:56ba5c:8", "const:4:8"]]
- 0056ba5c ["CALLIND", null, ["register:0:8"]]
+ 0056ba6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056ba6c ["INT_ADD", "register:40f0:8", ["const:56ba6c:8", "const:4:8"]]
+ 0056ba6c ["CALLIND", null, ["register:0:8"]]
- 0056ba5c bytes 00013fd6
+ 0056ba6c bytes 00013fd6
- 0056ba70 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ba70 ["INT_ADD", "register:40f0:8", ["const:56ba70:8", "const:4:8"]]
- 0056ba70 ["CALLIND", null, ["register:0:8"]]
+ 0056ba80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056ba80 ["INT_ADD", "register:40f0:8", ["const:56ba80:8", "const:4:8"]]
+ 0056ba80 ["CALLIND", null, ["register:0:8"]]
- 0056ba70 bytes 00013fd6
+ 0056ba80 bytes 00013fd6
- 0056ba80 ["INT_ADD", "register:40f0:8", ["const:56ba80:8", "const:4:8"]]
- 0056ba80 ["CALL", null, ["callee:00c5b410:8"]]
+ 0056ba90 ["INT_ADD", "register:40f0:8", ["const:56ba90:8", "const:4:8"]]
+ 0056ba90 ["CALL", null, ["callee:00c5b410:8"]]
- 0056ba80 bytes c0bd1b94
+ 0056ba90 bytes 60be1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cdc75dcd60ca1e45d75d1436e48d29ad"></a>

### [`0056bc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bc6c.md) → [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) FUN_0056bc7c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0056b974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056b974.md) [`0056bd84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bd84.md) [`0056c59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c59c.md) · 呼出先 5件 [`00569840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569840.md) [`0056ac74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056ac74.md) [`00c54d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d00.md) [`00c5b180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b180.md) [`00c5b190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b190.md)
- 新版 呼出元 3件 [`0056b984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056b984.md) [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) [`0056c5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md) · 呼出先 5件 [`00569850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md) [`0056ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056ac84.md) [`00c54f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54f90.md) [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056bc84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bc6c.md#insn-0056bc84) · [`0056bcb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bc6c.md#insn-0056bcb8) · [`0056bccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bc6c.md#insn-0056bccc)
- 新版 [`0056bc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md#insn-0056bc94) · [`0056bcc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md#insn-0056bcc8) · [`0056bcdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md#insn-0056bcdc)

~~~diff
- 0056bc84 ["INT_ADD", "register:40f0:8", ["const:56bc84:8", "const:4:8"]]
- 0056bc84 ["CALL", null, ["callee:00c5b410:8"]]
+ 0056bc94 ["INT_ADD", "register:40f0:8", ["const:56bc94:8", "const:4:8"]]
+ 0056bc94 ["CALL", null, ["callee:00c5b410:8"]]
- 0056bc84 bytes 3fbd1b94
+ 0056bc94 bytes dfbd1b94
- 0056bcb8 ["INT_ADD", "register:40f0:8", ["const:56bcb8:8", "const:4:8"]]
- 0056bcb8 ["CALL", null, ["callee:0056ac84:8"]]
+ 0056bcc8 ["INT_ADD", "register:40f0:8", ["const:56bcc8:8", "const:4:8"]]
+ 0056bcc8 ["CALL", null, ["callee:0056ac84:8"]]
- 0056bcb8 bytes effbff97
+ 0056bcc8 bytes effbff97
- 0056bccc ["INT_ADD", "register:40f0:8", ["const:56bccc:8", "const:4:8"]]
- 0056bccc ["CALL", null, ["callee:00c54f90:8"]]
+ 0056bcdc ["INT_ADD", "register:40f0:8", ["const:56bcdc:8", "const:4:8"]]
+ 0056bcdc ["CALL", null, ["callee:00c54f90:8"]]
- 0056bccc bytes 0da41b94
+ 0056bcdc bytes ada41b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0a890acc4459c06825a181352f67a34"></a>

### [`0056bd84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bd84.md) → [`0056bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md) FUN_0056bd94

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056caa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056caa0.md) · 呼出先 12件 [`005658e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/005658e4.md) [`00569a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569a18.md) [`0056a4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a4d4.md) [`0056bc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bc6c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 1件 [`0056cab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cab0.md) · 呼出先 12件 [`005658f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/005658f4.md) [`00569a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569a28.md) [`0056a4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a4e4.md) [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056bdb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bd84.md#insn-0056bdb4) · [`0056bdcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bd84.md#insn-0056bdcc) · [`0056bddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bd84.md#insn-0056bddc)
- 新版 [`0056bdc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md#insn-0056bdc4) · [`0056bddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md#insn-0056bddc) · [`0056bdec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bd94.md#insn-0056bdec)

~~~diff
- 0056bdb4 ["INT_ADD", "register:40f0:8", ["const:56bdb4:8", "const:4:8"]]
- 0056bdb4 ["CALL", null, ["callee:00c5b410:8"]]
+ 0056bdc4 ["INT_ADD", "register:40f0:8", ["const:56bdc4:8", "const:4:8"]]
+ 0056bdc4 ["CALL", null, ["callee:00c5b410:8"]]
- 0056bdb4 bytes f3bc1b94
+ 0056bdc4 bytes 93bd1b94
- 0056bdcc ["INT_ADD", "register:40f0:8", ["const:56bdcc:8", "const:4:8"]]
- 0056bdcc ["CALL", null, ["callee:005658f4:8"]]
+ 0056bddc ["INT_ADD", "register:40f0:8", ["const:56bddc:8", "const:4:8"]]
+ 0056bddc ["CALL", null, ["callee:005658f4:8"]]
- 0056bdcc bytes c6e6ff97
+ 0056bddc bytes c6e6ff97
- 0056bddc ["INT_ADD", "register:40f0:8", ["const:56bddc:8", "const:4:8"]]
- 0056bddc ["CALL", null, ["callee:00c59990:8"]]
+ 0056bdec ["INT_ADD", "register:40f0:8", ["const:56bdec:8", "const:4:8"]]
+ 0056bdec ["CALL", null, ["callee:00c59990:8"]]
- 0056bddc bytes 49b61b94
+ 0056bdec bytes e9b61b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-941d7bbeb4721fcecc3ea0bbd7fd9cdc"></a>

### [`0056c054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c054.md) → [`0056c064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md) FUN_0056c064

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056c85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c85c.md) · 呼出先 5件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md)
- 新版 呼出元 1件 [`0056c86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c86c.md) · 呼出先 5件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c054.md#insn-0056c08c) · [`0056c0a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c054.md#insn-0056c0a4) · [`0056c0b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c054.md#insn-0056c0b8)
- 新版 [`0056c09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md#insn-0056c09c) · [`0056c0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md#insn-0056c0b4) · [`0056c0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c064.md#insn-0056c0c8)

~~~diff
- 0056c08c ["INT_ADD", "register:40f0:8", ["const:56c08c:8", "const:4:8"]]
- 0056c08c ["CALL", null, ["callee:00c54ff0:8"]]
+ 0056c09c ["INT_ADD", "register:40f0:8", ["const:56c09c:8", "const:4:8"]]
+ 0056c09c ["CALL", null, ["callee:00c54ff0:8"]]
- 0056c08c bytes 35a31b94
+ 0056c09c bytes d5a31b94
- 0056c0a4 ["INT_ADD", "register:40f0:8", ["const:56c0a4:8", "const:4:8"]]
- 0056c0a4 ["CALL", null, ["callee:00c55020:8"]]
+ 0056c0b4 ["INT_ADD", "register:40f0:8", ["const:56c0b4:8", "const:4:8"]]
+ 0056c0b4 ["CALL", null, ["callee:00c55020:8"]]
- 0056c0a4 bytes 3ba31b94
+ 0056c0b4 bytes dba31b94
- 0056c0b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c0b8 ["INT_ADD", "register:40f0:8", ["const:56c0b8:8", "const:4:8"]]
- 0056c0b8 ["CALLIND", null, ["register:0:8"]]
+ 0056c0c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056c0c8 ["INT_ADD", "register:40f0:8", ["const:56c0c8:8", "const:4:8"]]
+ 0056c0c8 ["CALLIND", null, ["register:0:8"]]
- 0056c0b8 bytes 00013fd6
+ 0056c0c8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a372d02a0cc1e30568f85a392adefe8"></a>

### [`0056c360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c360.md) → [`0056c370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c370.md) FUN_0056c370

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c594c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c360.md#insn-0056c394) · [`0056c3b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c360.md#insn-0056c3b8) · [`0056c3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c360.md#insn-0056c3dc)
- 新版 [`0056c3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c370.md#insn-0056c3a4) · [`0056c3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c370.md#insn-0056c3c8) · [`0056c3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c370.md#insn-0056c3ec)

~~~diff
- 0056c394 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c394 ["INT_ADD", "register:40f0:8", ["const:56c394:8", "const:4:8"]]
- 0056c394 ["CALLIND", null, ["register:0:8"]]
+ 0056c3a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056c3a4 ["INT_ADD", "register:40f0:8", ["const:56c3a4:8", "const:4:8"]]
+ 0056c3a4 ["CALLIND", null, ["register:0:8"]]
- 0056c394 bytes 00013fd6
+ 0056c3a4 bytes 00013fd6
- 0056c3b8 ["INT_ADD", "register:40f0:8", ["const:56c3b8:8", "const:4:8"]]
- 0056c3b8 ["CALL", null, ["callee:00c59750:8"]]
+ 0056c3c8 ["INT_ADD", "register:40f0:8", ["const:56c3c8:8", "const:4:8"]]
+ 0056c3c8 ["CALL", null, ["callee:00c59750:8"]]
- 0056c3b8 bytes 42b41b94
+ 0056c3c8 bytes e2b41b94
- 0056c3dc ["INT_ADD", "register:40f0:8", ["const:56c3dc:8", "const:4:8"]]
- 0056c3dc ["CALL", null, ["callee:00c59210:8"]]
+ 0056c3ec ["INT_ADD", "register:40f0:8", ["const:56c3ec:8", "const:4:8"]]
+ 0056c3ec ["CALL", null, ["callee:00c59210:8"]]
- 0056c3dc bytes e9b21b94
+ 0056c3ec bytes 89b31b94
~~~


<a id="compare-fafee5a47a7eb4c682bf62fe92d32135"></a>

### [`0056c3fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c3fc.md) → [`0056c40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c40c.md) FUN_0056c40c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c3fc.md#insn-0056c440) · [`0056c470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c3fc.md#insn-0056c470)
- 新版 [`0056c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c40c.md#insn-0056c450) · [`0056c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c40c.md#insn-0056c480)

~~~diff
- 0056c440 ["COPY", "register:0:8", ["register:4048:8"]]
- 0056c440 ["INT_ADD", "register:40f0:8", ["const:56c440:8", "const:4:8"]]
- 0056c440 ["CALLIND", null, ["register:0:8"]]
+ 0056c450 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0056c450 ["INT_ADD", "register:40f0:8", ["const:56c450:8", "const:4:8"]]
+ 0056c450 ["CALLIND", null, ["register:0:8"]]
- 0056c440 bytes 20013fd6
+ 0056c450 bytes 20013fd6
- 0056c470 ["INT_ADD", "register:40f0:8", ["const:56c470:8", "const:4:8"]]
- 0056c470 ["CALL", null, ["callee:00c59210:8"]]
+ 0056c480 ["INT_ADD", "register:40f0:8", ["const:56c480:8", "const:4:8"]]
+ 0056c480 ["CALL", null, ["callee:00c59210:8"]]
- 0056c470 bytes c4b21b94
+ 0056c480 bytes 64b31b94
~~~


<a id="compare-605f7723b0e27e7f363a5a441f4cb4da"></a>

### [`0056c59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c59c.md) → [`0056c5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md) FUN_0056c5ac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056c7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c7bc.md) · 呼出先 4件 [`00569840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569840.md) [`0056bc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056bc6c.md) [`00c5b180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b180.md) [`00c5b190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b190.md)
- 新版 呼出元 1件 [`0056c7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c7cc.md) · 呼出先 4件 [`00569850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/00569850.md) [`0056bc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056bc7c.md) [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c59c.md#insn-0056c5c8) · [`0056c5dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c59c.md#insn-0056c5dc) · [`0056c5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c59c.md#insn-0056c5ec)
- 新版 [`0056c5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md#insn-0056c5d8) · [`0056c5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md#insn-0056c5ec) · [`0056c5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c5ac.md#insn-0056c5fc)

~~~diff
- 0056c5c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c5c8 ["INT_ADD", "register:40f0:8", ["const:56c5c8:8", "const:4:8"]]
- 0056c5c8 ["CALLIND", null, ["register:0:8"]]
+ 0056c5d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056c5d8 ["INT_ADD", "register:40f0:8", ["const:56c5d8:8", "const:4:8"]]
+ 0056c5d8 ["CALLIND", null, ["register:0:8"]]
- 0056c5c8 bytes 00013fd6
+ 0056c5d8 bytes 00013fd6
- 0056c5dc ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c5dc ["INT_ADD", "register:40f0:8", ["const:56c5dc:8", "const:4:8"]]
- 0056c5dc ["CALLIND", null, ["register:0:8"]]
+ 0056c5ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056c5ec ["INT_ADD", "register:40f0:8", ["const:56c5ec:8", "const:4:8"]]
+ 0056c5ec ["CALLIND", null, ["register:0:8"]]
- 0056c5dc bytes 00013fd6
+ 0056c5ec bytes 00013fd6
- 0056c5ec ["INT_ADD", "register:40f0:8", ["const:56c5ec:8", "const:4:8"]]
- 0056c5ec ["CALL", null, ["callee:00c5b410:8"]]
+ 0056c5fc ["INT_ADD", "register:40f0:8", ["const:56c5fc:8", "const:4:8"]]
+ 0056c5fc ["CALL", null, ["callee:00c5b410:8"]]
- 0056c5ec bytes e5ba1b94
+ 0056c5fc bytes 85bb1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c2b2c079cee2159d9f3dbd07ef43292"></a>

### [`0056c65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c65c.md) → [`0056c66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c66c.md) FUN_0056c66c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) [`00c5b180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b180.md) [`00c5b190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b190.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`00c5b410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b410.md) [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c65c.md#insn-0056c680) · [`0056c69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c65c.md#insn-0056c69c)
- 新版 [`0056c690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c66c.md#insn-0056c690) · [`0056c6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c66c.md#insn-0056c6ac)

~~~diff
- 0056c680 ["INT_ADD", "register:40f0:8", ["const:56c680:8", "const:4:8"]]
- 0056c680 ["CALL", null, ["callee:00c5b410:8"]]
+ 0056c690 ["INT_ADD", "register:40f0:8", ["const:56c690:8", "const:4:8"]]
+ 0056c690 ["CALL", null, ["callee:00c5b410:8"]]
- 0056c680 bytes c0ba1b94
+ 0056c690 bytes 60bb1b94
- 0056c69c ["INT_ADD", "register:40f0:8", ["const:56c69c:8", "const:4:8"]]
- 0056c69c ["CALL", null, ["callee:00568cec:8"]]
+ 0056c6ac ["INT_ADD", "register:40f0:8", ["const:56c6ac:8", "const:4:8"]]
+ 0056c6ac ["CALL", null, ["callee:00568cec:8"]]
- 0056c69c bytes 90f1ff97
+ 0056c6ac bytes 90f1ff97
~~~


<a id="compare-469e91ec51c49734d1ef66e7e729b966"></a>

### [`0056c73c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c73c.md) → [`0056c74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c74c.md) FUN_0056c74c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b1a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b430.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c73c.md#insn-0056c770)
- 新版 [`0056c780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c74c.md#insn-0056c780)

~~~diff
- 0056c770 ["INT_ADD", "register:40f0:8", ["const:56c770:8", "const:4:8"]]
- 0056c770 ["CALL", null, ["callee:00c5b430:8"]]
+ 0056c780 ["INT_ADD", "register:40f0:8", ["const:56c780:8", "const:4:8"]]
+ 0056c780 ["CALL", null, ["callee:00c5b430:8"]]
- 0056c770 bytes 8cba1b94
+ 0056c780 bytes 2cbb1b94
~~~


<a id="compare-a14b59d0e143e040cd995e69bfe8b461"></a>

### [`0056c7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c7c8.md) → [`0056c7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c7d8.md) FUN_0056c7d8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056c818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c7c8.md#insn-0056c818) · [`0056c858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056c7c8.md#insn-0056c858)
- 新版 [`0056c828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c7d8.md#insn-0056c828) · [`0056c868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056c7d8.md#insn-0056c868)

~~~diff
- 0056c818 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056c818 ["INT_ADD", "register:40f0:8", ["const:56c818:8", "const:4:8"]]
- 0056c818 ["CALLIND", null, ["register:0:8"]]
+ 0056c828 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056c828 ["INT_ADD", "register:40f0:8", ["const:56c828:8", "const:4:8"]]
+ 0056c828 ["CALLIND", null, ["register:0:8"]]
- 0056c818 bytes 00013fd6
+ 0056c828 bytes 00013fd6
- 0056c858 ["INT_ADD", "register:40f0:8", ["const:56c858:8", "const:4:8"]]
- 0056c858 ["CALL", null, ["callee:00c59210:8"]]
+ 0056c868 ["INT_ADD", "register:40f0:8", ["const:56c868:8", "const:4:8"]]
+ 0056c868 ["CALL", null, ["callee:00c59210:8"]]
- 0056c858 bytes cab11b94
+ 0056c868 bytes 6ab21b94
~~~


<a id="compare-7d753ab4da4af1594b8ddea8b6a113d4"></a>

### [`0056ca4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056ca4c.md) → [`0056ca5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ca5c.md) FUN_0056ca5c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ca68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056ca4c.md#insn-0056ca68) · [`0056ca88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056ca4c.md#insn-0056ca88)
- 新版 [`0056ca78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ca5c.md#insn-0056ca78) · [`0056ca98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ca5c.md#insn-0056ca98)

~~~diff
- 0056ca68 ["INT_ADD", "register:40f0:8", ["const:56ca68:8", "const:4:8"]]
- 0056ca68 ["CALL", null, ["callee:00c55020:8"]]
+ 0056ca78 ["INT_ADD", "register:40f0:8", ["const:56ca78:8", "const:4:8"]]
+ 0056ca78 ["CALL", null, ["callee:00c55020:8"]]
- 0056ca68 bytes caa01b94
+ 0056ca78 bytes 6aa11b94
- 0056ca88 ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ca88 ["INT_ADD", "register:40f0:8", ["const:56ca88:8", "const:4:8"]]
- 0056ca88 ["CALLIND", null, ["register:0:8"]]
+ 0056ca98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056ca98 ["INT_ADD", "register:40f0:8", ["const:56ca98:8", "const:4:8"]]
+ 0056ca98 ["CALLIND", null, ["register:0:8"]]
- 0056ca88 bytes 00013fd6
+ 0056ca98 bytes 00013fd6
~~~


<a id="compare-1f7eb34ce4fa884997f6987c63632862"></a>

### [`0056cc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cc60.md) → [`0056cc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cc70.md) FUN_0056cc70

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056cc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cc60.md#insn-0056cc7c) · [`0056cc9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cc60.md#insn-0056cc9c)
- 新版 [`0056cc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cc70.md#insn-0056cc8c) · [`0056ccac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cc70.md#insn-0056ccac)

~~~diff
- 0056cc7c ["INT_ADD", "register:40f0:8", ["const:56cc7c:8", "const:4:8"]]
- 0056cc7c ["CALL", null, ["callee:00c55020:8"]]
+ 0056cc8c ["INT_ADD", "register:40f0:8", ["const:56cc8c:8", "const:4:8"]]
+ 0056cc8c ["CALL", null, ["callee:00c55020:8"]]
- 0056cc7c bytes 45a01b94
+ 0056cc8c bytes e5a01b94
- 0056cc9c ["COPY", "register:0:8", ["register:4040:8"]]
- 0056cc9c ["INT_ADD", "register:40f0:8", ["const:56cc9c:8", "const:4:8"]]
- 0056cc9c ["CALLIND", null, ["register:0:8"]]
+ 0056ccac ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056ccac ["INT_ADD", "register:40f0:8", ["const:56ccac:8", "const:4:8"]]
+ 0056ccac ["CALLIND", null, ["register:0:8"]]
- 0056cc9c bytes 00013fd6
+ 0056ccac bytes 00013fd6
~~~


<a id="compare-b5323e0c3f8f0b4d2b2dd18c3c8da3ff"></a>

### [`0056ccb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056ccb0.md) → [`0056ccc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ccc0.md) FUN_0056ccc0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056cccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056ccb0.md#insn-0056cccc) · [`0056ccec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056ccb0.md#insn-0056ccec)
- 新版 [`0056ccdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ccc0.md#insn-0056ccdc) · [`0056ccfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056ccc0.md#insn-0056ccfc)

~~~diff
- 0056cccc ["INT_ADD", "register:40f0:8", ["const:56cccc:8", "const:4:8"]]
- 0056cccc ["CALL", null, ["callee:00c55020:8"]]
+ 0056ccdc ["INT_ADD", "register:40f0:8", ["const:56ccdc:8", "const:4:8"]]
+ 0056ccdc ["CALL", null, ["callee:00c55020:8"]]
- 0056cccc bytes 31a01b94
+ 0056ccdc bytes d1a01b94
- 0056ccec ["COPY", "register:0:8", ["register:4040:8"]]
- 0056ccec ["INT_ADD", "register:40f0:8", ["const:56ccec:8", "const:4:8"]]
- 0056ccec ["CALLIND", null, ["register:0:8"]]
+ 0056ccfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0056ccfc ["INT_ADD", "register:40f0:8", ["const:56ccfc:8", "const:4:8"]]
+ 0056ccfc ["CALLIND", null, ["register:0:8"]]
- 0056ccec bytes 00013fd6
+ 0056ccfc bytes 00013fd6
~~~


<a id="compare-bf28a8dcc084dd545563766cb8855771"></a>

### [`0056cd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cd00.md) → [`0056cd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cd10.md) FUN_0056cd10

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550ce4.md) · 呼出先 5件 [`00550f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f04.md) [`0056caa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056caa0.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00550cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550cf4.md) · 呼出先 5件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`0056cab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cab0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056cd30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cd00.md#insn-0056cd30) · [`0056cd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cd00.md#insn-0056cd40) · [`0056cd54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cd00.md#insn-0056cd54)
- 新版 [`0056cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cd10.md#insn-0056cd40) · [`0056cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cd10.md#insn-0056cd50) · [`0056cd64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cd10.md#insn-0056cd64)

~~~diff
- 0056cd30 ["INT_ADD", "register:40f0:8", ["const:56cd30:8", "const:4:8"]]
- 0056cd30 ["CALL", null, ["callee:00550f14:8"]]
+ 0056cd40 ["INT_ADD", "register:40f0:8", ["const:56cd40:8", "const:4:8"]]
+ 0056cd40 ["CALL", null, ["callee:00550f14:8"]]
- 0056cd30 bytes 7590ff97
+ 0056cd40 bytes 7590ff97
- 0056cd40 ["INT_ADD", "register:40f0:8", ["const:56cd40:8", "const:4:8"]]
- 0056cd40 ["CALL", null, ["callee:0056cab0:8"]]
+ 0056cd50 ["INT_ADD", "register:40f0:8", ["const:56cd50:8", "const:4:8"]]
+ 0056cd50 ["CALL", null, ["callee:0056cab0:8"]]
- 0056cd40 bytes 58ffff97
+ 0056cd50 bytes 58ffff97
- 0056cd54 ["INT_ADD", "register:40f0:8", ["const:56cd54:8", "const:4:8"]]
- 0056cd54 ["CALL", null, ["callee:00c55020:8"]]
+ 0056cd64 ["INT_ADD", "register:40f0:8", ["const:56cd64:8", "const:4:8"]]
+ 0056cd64 ["CALL", null, ["callee:00c55020:8"]]
- 0056cd54 bytes 0fa01b94
+ 0056cd64 bytes afa01b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae25dac4cf9daa9965ab01173f8a342a"></a>

### [`0056cdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cdc0.md) → [`0056cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md) FUN_0056cdd0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) · 呼出先 3件 [`00569694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569694.md) [`0056d1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md) [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md)
- 新版 呼出元 2件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) · 呼出先 3件 [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ce0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cdc0.md#insn-0056ce0c) · [`0056ce30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cdc0.md#insn-0056ce30) · [`0056ce80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cdc0.md#insn-0056ce80)
- 新版 [`0056ce1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md#insn-0056ce1c) · [`0056ce40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md#insn-0056ce40) · [`0056ce90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md#insn-0056ce90)

~~~diff
- 0056ce0c ["INT_ADD", "register:40f0:8", ["const:56ce0c:8", "const:4:8"]]
- 0056ce0c ["CALL", null, ["callee:005696a4:8"]]
+ 0056ce1c ["INT_ADD", "register:40f0:8", ["const:56ce1c:8", "const:4:8"]]
+ 0056ce1c ["CALL", null, ["callee:005696a4:8"]]
- 0056ce0c bytes 22f2ff97
+ 0056ce1c bytes 22f2ff97
- 0056ce30 ["INT_ADD", "register:40f0:8", ["const:56ce30:8", "const:4:8"]]
- 0056ce30 ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056ce40 ["INT_ADD", "register:40f0:8", ["const:56ce40:8", "const:4:8"]]
+ 0056ce40 ["CALL", null, ["callee:0056d3dc:8"]]
- 0056ce30 bytes 67010094
+ 0056ce40 bytes 67010094
- 0056ce80 ["INT_ADD", "register:40f0:8", ["const:56ce80:8", "const:4:8"]]
- 0056ce80 ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056ce90 ["INT_ADD", "register:40f0:8", ["const:56ce90:8", "const:4:8"]]
+ 0056ce90 ["CALL", null, ["callee:0056d3dc:8"]]
- 0056ce80 bytes 53010094
+ 0056ce90 bytes 53010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62f2216b6f1697355b76b45bbc2facab"></a>

### [`0056d1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md) → [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) FUN_0056d1bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) [`0056cdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cdc0.md) [`0056d1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md) · 呼出先 2件 [`0056d1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md) [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md)
- 新版 呼出元 4件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`0056cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md) [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) · 呼出先 2件 [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md#insn-0056d1f0) · [`0056d24c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md#insn-0056d24c) · [`0056d2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md#insn-0056d2c0)
- 新版 [`0056d200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md#insn-0056d200) · [`0056d25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md#insn-0056d25c) · [`0056d2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md#insn-0056d2d0)

~~~diff
- 0056d1f0 ["INT_ADD", "register:40f0:8", ["const:56d1f0:8", "const:4:8"]]
- 0056d1f0 ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056d200 ["INT_ADD", "register:40f0:8", ["const:56d200:8", "const:4:8"]]
+ 0056d200 ["CALL", null, ["callee:0056d3dc:8"]]
- 0056d1f0 bytes 77000094
+ 0056d200 bytes 77000094
- 0056d24c ["INT_ADD", "register:40f0:8", ["const:56d24c:8", "const:4:8"]]
- 0056d24c ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056d25c ["INT_ADD", "register:40f0:8", ["const:56d25c:8", "const:4:8"]]
+ 0056d25c ["CALL", null, ["callee:0056d3dc:8"]]
- 0056d24c bytes 60000094
+ 0056d25c bytes 60000094
- 0056d2c0 ["INT_ADD", "register:40f0:8", ["const:56d2c0:8", "const:4:8"]]
- 0056d2c0 ["CALL", null, ["local:b0:8"]]
+ 0056d2d0 ["INT_ADD", "register:40f0:8", ["const:56d2d0:8", "const:4:8"]]
+ 0056d2d0 ["CALL", null, ["local:b0:8"]]
- 0056d2c0 bytes bbffff97
+ 0056d2d0 bytes bbffff97
~~~


<a id="compare-2106c16594f3ceedd3f3ad7ff6dd2cbd"></a>

### [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md) → [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) FUN_0056d3dc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 10件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) [`0056cdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056c/0056cdc0.md) [`0056d1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d1ac.md) · 呼出先 2件 [`0056d640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d640.md) [`00c5b110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b110.md)
- 新版 呼出元 10件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`0056cdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056c/0056cdd0.md) [`0056d1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d1bc.md) · 呼出先 2件 [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md) [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md#insn-0056d430) · [`0056d4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md#insn-0056d4d0)
- 新版 [`0056d440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md#insn-0056d440) · [`0056d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md#insn-0056d4e0)

~~~diff
- 0056d430 ["INT_ADD", "register:40f0:8", ["const:56d430:8", "const:4:8"]]
- 0056d430 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056d440 ["INT_ADD", "register:40f0:8", ["const:56d440:8", "const:4:8"]]
+ 0056d440 ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056d430 bytes 38b71b94
+ 0056d440 bytes d8b71b94
- 0056d4d0 ["INT_ADD", "register:40f0:8", ["const:56d4d0:8", "const:4:8"]]
- 0056d4d0 ["CALL", null, ["callee:0056d650:8"]]
+ 0056d4e0 ["INT_ADD", "register:40f0:8", ["const:56d4e0:8", "const:4:8"]]
+ 0056d4e0 ["CALL", null, ["callee:0056d650:8"]]
- 0056d4d0 bytes 5c000094
+ 0056d4e0 bytes 5c000094
~~~


<a id="compare-3a5354cebe1355e765e7b6d529a7f9c3"></a>

### [`0056d50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d50c.md) → [`0056d51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d51c.md) FUN_0056d51c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) · 呼出先 1件 [`0056d640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d640.md)
- 新版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 1件 [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d50c.md#insn-0056d594)
- 新版 [`0056d5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d51c.md#insn-0056d5a4)

~~~diff
- 0056d594 ["INT_ADD", "register:40f0:8", ["const:56d594:8", "const:4:8"]]
- 0056d594 ["CALL", null, ["callee:0056d650:8"]]
+ 0056d5a4 ["INT_ADD", "register:40f0:8", ["const:56d5a4:8", "const:4:8"]]
+ 0056d5a4 ["CALL", null, ["callee:0056d650:8"]]
- 0056d594 bytes 2b000094
+ 0056d5a4 bytes 2b000094
~~~


<a id="compare-7462b963c5e9ac860340203a63ffe732"></a>

### [`0056d5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d5d0.md) → [`0056d5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d5e0.md) FUN_0056d5e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) [`00569694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569694.md) · 呼出先 1件 [`00c5b110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b110.md)
- 新版 呼出元 2件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) · 呼出先 1件 [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d5d0.md#insn-0056d608)
- 新版 [`0056d618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d5e0.md#insn-0056d618)

~~~diff
- 0056d608 ["INT_ADD", "register:40f0:8", ["const:56d608:8", "const:4:8"]]
- 0056d608 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056d618 ["INT_ADD", "register:40f0:8", ["const:56d618:8", "const:4:8"]]
+ 0056d618 ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056d608 bytes c2b61b94
+ 0056d618 bytes 62b71b94
~~~


<a id="compare-24da37b6b4e163f226c09c6ecafee7a0"></a>

### [`0056d640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d640.md) → [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md) FUN_0056d650

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) [`00569694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569694.md) [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md) [`0056d50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d50c.md) · 呼出先 2件 [`0056d798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d798.md) [`00c5b110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b110.md)
- 新版 呼出元 6件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056d51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d51c.md) · 呼出先 2件 [`0056d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md) [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d640.md#insn-0056d680) · [`0056d6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d640.md#insn-0056d6c8) · [`0056d710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d640.md#insn-0056d710)
- 新版 [`0056d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md#insn-0056d690) · [`0056d6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md#insn-0056d6d8) · [`0056d720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md#insn-0056d720)

~~~diff
- 0056d680 ["INT_ADD", "register:40f0:8", ["const:56d680:8", "const:4:8"]]
- 0056d680 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056d690 ["INT_ADD", "register:40f0:8", ["const:56d690:8", "const:4:8"]]
+ 0056d690 ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056d680 bytes a4b61b94
+ 0056d690 bytes 44b71b94
- 0056d6c8 ["INT_ADD", "register:40f0:8", ["const:56d6c8:8", "const:4:8"]]
- 0056d6c8 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056d6d8 ["INT_ADD", "register:40f0:8", ["const:56d6d8:8", "const:4:8"]]
+ 0056d6d8 ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056d6c8 bytes 92b61b94
+ 0056d6d8 bytes 32b71b94
- 0056d710 ["INT_ADD", "register:40f0:8", ["const:56d710:8", "const:4:8"]]
- 0056d710 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056d720 ["INT_ADD", "register:40f0:8", ["const:56d720:8", "const:4:8"]]
+ 0056d720 ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056d710 bytes 80b61b94
+ 0056d720 bytes 20b71b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-453297251d839eaa84fad371c4ad9178"></a>

### [`0056d798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d798.md) → [`0056d7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md) FUN_0056d7a8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00569694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00569/00569694.md) [`0056d640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d640.md) · 呼出先 5件 [`0056a370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056a370.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0f0.md) [`00c5b110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b110.md) [`00c5b120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b120.md)
- 新版 呼出元 2件 [`005696a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00569/005696a4.md) [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md) · 呼出先 5件 [`0056a380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056a380.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md) [`00c5b3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3a0.md) [`00c5b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056d820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d798.md#insn-0056d820) · [`0056d840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d798.md#insn-0056d840) · [`0056d878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d798.md#insn-0056d878)
- 新版 [`0056d830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md#insn-0056d830) · [`0056d850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md#insn-0056d850) · [`0056d888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d7a8.md#insn-0056d888)

~~~diff
- 0056d820 ["INT_ADD", "register:40f0:8", ["const:56d820:8", "const:4:8"]]
- 0056d820 ["CALL", null, ["callee:00c5b380:8"]]
+ 0056d830 ["INT_ADD", "register:40f0:8", ["const:56d830:8", "const:4:8"]]
+ 0056d830 ["CALL", null, ["callee:00c5b380:8"]]
- 0056d820 bytes 34b61b94
+ 0056d830 bytes d4b61b94
- 0056d840 ["INT_ADD", "register:40f0:8", ["const:56d840:8", "const:4:8"]]
- 0056d840 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056d850 ["INT_ADD", "register:40f0:8", ["const:56d850:8", "const:4:8"]]
+ 0056d850 ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056d840 bytes 34b61b94
+ 0056d850 bytes d4b61b94
- 0056d878 ["INT_ADD", "register:40f0:8", ["const:56d878:8", "const:4:8"]]
- 0056d878 ["CALL", null, ["callee:00c5b3a0:8"]]
+ 0056d888 ["INT_ADD", "register:40f0:8", ["const:56d888:8", "const:4:8"]]
+ 0056d888 ["CALL", null, ["callee:00c5b3a0:8"]]
- 0056d878 bytes 26b61b94
+ 0056d888 bytes c6b61b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c3200d5ae99b4310b2955c590ae6275"></a>

### [`0056db34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056db34.md) → [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md) FUN_0056db44

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) [`0056dcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056dcdc.md) [`0056f2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f2b0.md) [`0056f504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f504.md) · 呼出先 1件 [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md)
- 新版 呼出元 4件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md) [`0056f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md) [`0056f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md) · 呼出先 1件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056db70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056db34.md#insn-0056db70)
- 新版 [`0056db80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md#insn-0056db80)

~~~diff
- 0056db70 ["INT_ADD", "register:40f0:8", ["const:56db70:8", "const:4:8"]]
- 0056db70 ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056db80 ["INT_ADD", "register:40f0:8", ["const:56db80:8", "const:4:8"]]
+ 0056db80 ["CALL", null, ["callee:0056d3dc:8"]]
- 0056db70 bytes 17feff97
+ 0056db80 bytes 17feff97
~~~


<a id="compare-eca833747e17c246c935914bc8e5b783"></a>

### [`0056dcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056dcdc.md) → [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md) FUN_0056dcec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) · 呼出先 6件 [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md) [`0056db34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056db34.md) [`0056f2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f2b0.md) [`0056f504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f504.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) · 呼出先 6件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md) [`0056f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md) [`0056f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056de60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056dcdc.md#insn-0056de60) · [`0056dfdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056dcdc.md#insn-0056dfdc) · [`0056e150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056dcdc.md#insn-0056e150)
- 新版 [`0056de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md#insn-0056de70) · [`0056dfec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md#insn-0056dfec) · [`0056e160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md#insn-0056e160)

~~~diff
- 0056de60 ["INT_ADD", "register:40f0:8", ["const:56de60:8", "const:4:8"]]
- 0056de60 ["CALL", null, ["callee:00c593c0:8"]]
+ 0056de70 ["INT_ADD", "register:40f0:8", ["const:56de70:8", "const:4:8"]]
+ 0056de70 ["CALL", null, ["callee:00c593c0:8"]]
- 0056de60 bytes b4ac1b94
+ 0056de70 bytes 54ad1b94
- 0056dfdc ["INT_ADD", "register:40f0:8", ["const:56dfdc:8", "const:4:8"]]
- 0056dfdc ["CALL", null, ["callee:0056f514:8"]]
+ 0056dfec ["INT_ADD", "register:40f0:8", ["const:56dfec:8", "const:4:8"]]
+ 0056dfec ["CALL", null, ["callee:0056f514:8"]]
- 0056dfdc bytes 4a050094
+ 0056dfec bytes 4a050094
- 0056e150 ["INT_ADD", "register:40f0:8", ["const:56e150:8", "const:4:8"]]
- 0056e150 ["CALL", null, ["callee:0056f514:8"]]
+ 0056e160 ["INT_ADD", "register:40f0:8", ["const:56e160:8", "const:4:8"]]
+ 0056e160 ["CALL", null, ["callee:0056f514:8"]]
- 0056e150 bytes ed040094
+ 0056e160 bytes ed040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe6420adb2899674b1bddfbfa0172a10"></a>

### [`0056e758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056e/0056e758.md) → [`0056e768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056e/0056e768.md) FUN_0056e768

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00565db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00565/00565db8.md) · 呼出先 3件 [`0056f5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f5f8.md) [`0056f740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f740.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00565dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00565/00565dc8.md) · 呼出先 3件 [`0056f608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f608.md) [`0056f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f750.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ea9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056e/0056e758.md#insn-0056ea9c) · [`0056eab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056e/0056e758.md#insn-0056eab8) · [`0056eadc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056e/0056e758.md#insn-0056eadc)
- 新版 [`0056eaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056e/0056e768.md#insn-0056eaac) · [`0056eac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056e/0056e768.md#insn-0056eac8) · [`0056eaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056e/0056e768.md#insn-0056eaec)

~~~diff
- 0056ea9c ["INT_ADD", "register:40f0:8", ["const:56ea9c:8", "const:4:8"]]
- 0056ea9c ["CALL", null, ["callee:0056f608:8"]]
+ 0056eaac ["INT_ADD", "register:40f0:8", ["const:56eaac:8", "const:4:8"]]
+ 0056eaac ["CALL", null, ["callee:0056f608:8"]]
- 0056ea9c bytes d7020094
+ 0056eaac bytes d7020094
- 0056eab8 ["INT_ADD", "register:40f0:8", ["const:56eab8:8", "const:4:8"]]
- 0056eab8 ["CALL", null, ["callee:0056f608:8"]]
+ 0056eac8 ["INT_ADD", "register:40f0:8", ["const:56eac8:8", "const:4:8"]]
+ 0056eac8 ["CALL", null, ["callee:0056f608:8"]]
- 0056eab8 bytes d0020094
+ 0056eac8 bytes d0020094
- 0056eadc ["INT_ADD", "register:40f0:8", ["const:56eadc:8", "const:4:8"]]
- 0056eadc ["CALL", null, ["callee:0056f750:8"]]
+ 0056eaec ["INT_ADD", "register:40f0:8", ["const:56eaec:8", "const:4:8"]]
+ 0056eaec ["CALL", null, ["callee:0056f750:8"]]
- 0056eadc bytes 19030094
+ 0056eaec bytes 19030094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e159ee9b460e5ab90206397ab05f953d"></a>

### [`0056f2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f2b0.md) → [`0056f2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md) FUN_0056f2c0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056dcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056dcdc.md) · 呼出先 2件 [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md) [`0056db34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056db34.md)
- 新版 呼出元 1件 [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md) · 呼出先 2件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056f34c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f2b0.md#insn-0056f34c) · [`0056f3bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f2b0.md#insn-0056f3bc)
- 新版 [`0056f35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md#insn-0056f35c) · [`0056f3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f2c0.md#insn-0056f3cc)

~~~diff
- 0056f34c ["INT_ADD", "register:40f0:8", ["const:56f34c:8", "const:4:8"]]
- 0056f34c ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056f35c ["INT_ADD", "register:40f0:8", ["const:56f35c:8", "const:4:8"]]
+ 0056f35c ["CALL", null, ["callee:0056d3dc:8"]]
- 0056f34c bytes 20f8ff97
+ 0056f35c bytes 20f8ff97
- 0056f3bc ["INT_ADD", "register:40f0:8", ["const:56f3bc:8", "const:4:8"]]
- 0056f3bc ["CALL", null, ["callee:0056db44:8"]]
+ 0056f3cc ["INT_ADD", "register:40f0:8", ["const:56f3cc:8", "const:4:8"]]
+ 0056f3cc ["CALL", null, ["callee:0056db44:8"]]
- 0056f3bc bytes def9ff97
+ 0056f3cc bytes def9ff97
~~~


<a id="compare-fa3f53a771edd3b49a8424290eb3d102"></a>

### [`0056f504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f504.md) → [`0056f514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md) FUN_0056f514

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0056dcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056dcdc.md) · 呼出先 2件 [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md) [`0056db34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056db34.md)
- 新版 呼出元 1件 [`0056dcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056dcec.md) · 呼出先 2件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md) [`0056db44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056db44.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056f548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f504.md#insn-0056f548) · [`0056f5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f504.md#insn-0056f5c8)
- 新版 [`0056f558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md#insn-0056f558) · [`0056f5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f514.md#insn-0056f5d8)

~~~diff
- 0056f548 ["INT_ADD", "register:40f0:8", ["const:56f548:8", "const:4:8"]]
- 0056f548 ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056f558 ["INT_ADD", "register:40f0:8", ["const:56f558:8", "const:4:8"]]
+ 0056f558 ["CALL", null, ["callee:0056d3dc:8"]]
- 0056f548 bytes a1f7ff97
+ 0056f558 bytes a1f7ff97
- 0056f5c8 ["INT_ADD", "register:40f0:8", ["const:56f5c8:8", "const:4:8"]]
- 0056f5c8 ["CALL", null, ["callee:0056db44:8"]]
+ 0056f5d8 ["INT_ADD", "register:40f0:8", ["const:56f5d8:8", "const:4:8"]]
+ 0056f5d8 ["CALL", null, ["callee:0056db44:8"]]
- 0056f5c8 bytes 5bf9ff97
+ 0056f5d8 bytes 5bf9ff97
~~~


<a id="compare-e3f5b37a43afb91e39066f6acf17a9f2"></a>

### [`0056f898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f898.md) → [`0056f8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f8a8.md) FUN_0056f8a8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) · 呼出先 1件 [`0056d640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d640.md)
- 新版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 1件 [`0056d650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056f8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f898.md#insn-0056f8b8)
- 新版 [`0056f8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f8a8.md#insn-0056f8c8)

~~~diff
- 0056f8b8 ["INT_ADD", "register:40f0:8", ["const:56f8b8:8", "const:4:8"]]
- 0056f8b8 ["CALL", null, ["callee:0056d650:8"]]
+ 0056f8c8 ["INT_ADD", "register:40f0:8", ["const:56f8c8:8", "const:4:8"]]
+ 0056f8c8 ["CALL", null, ["callee:0056d650:8"]]
- 0056f8b8 bytes 62f7ff97
+ 0056f8c8 bytes 62f7ff97
~~~


<a id="compare-4aa00470e0381576b230e0902811121a"></a>

### [`0056f8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f8f8.md) → [`0056f908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f908.md) FUN_0056f908

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) · 呼出先 1件 [`0056d3cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056d/0056d3cc.md)
- 新版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 1件 [`0056d3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056d/0056d3dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056f908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f8f8.md#insn-0056f908) · [`0056f918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f8f8.md#insn-0056f918) · [`0056f928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f8f8.md#insn-0056f928)
- 新版 [`0056f918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f908.md#insn-0056f918) · [`0056f928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f908.md#insn-0056f928) · [`0056f938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f908.md#insn-0056f938)

~~~diff
- 0056f908 ["INT_ADD", "register:40f0:8", ["const:56f908:8", "const:4:8"]]
- 0056f908 ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056f918 ["INT_ADD", "register:40f0:8", ["const:56f918:8", "const:4:8"]]
+ 0056f918 ["CALL", null, ["callee:0056d3dc:8"]]
- 0056f908 bytes b1f6ff97
+ 0056f918 bytes b1f6ff97
- 0056f918 ["INT_ADD", "register:40f0:8", ["const:56f918:8", "const:4:8"]]
- 0056f918 ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056f928 ["INT_ADD", "register:40f0:8", ["const:56f928:8", "const:4:8"]]
+ 0056f928 ["CALL", null, ["callee:0056d3dc:8"]]
- 0056f918 bytes adf6ff97
+ 0056f928 bytes adf6ff97
- 0056f928 ["INT_ADD", "register:40f0:8", ["const:56f928:8", "const:4:8"]]
- 0056f928 ["CALL", null, ["callee:0056d3dc:8"]]
+ 0056f938 ["INT_ADD", "register:40f0:8", ["const:56f938:8", "const:4:8"]]
+ 0056f938 ["CALL", null, ["callee:0056d3dc:8"]]
- 0056f928 bytes a9f6ff97
+ 0056f938 bytes a9f6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49eed07f1ff31e42f59c8420ea6fdde1"></a>

### [`0056f9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f9a4.md) → [`0056f9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f9b4.md) FUN_0056f9b4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) · 呼出先 2件 [`00c5b0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0f0.md) [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md)
- 新版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 2件 [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056f9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056f9a4.md#insn-0056f9f0)
- 新版 [`0056fa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056f9b4.md#insn-0056fa00)

~~~diff
- 0056f9f0 ["INT_ADD", "register:40f0:8", ["const:56f9f0:8", "const:4:8"]]
- 0056f9f0 ["CALL", null, ["callee:00c5b380:8"]]
+ 0056fa00 ["INT_ADD", "register:40f0:8", ["const:56fa00:8", "const:4:8"]]
+ 0056fa00 ["CALL", null, ["callee:00c5b380:8"]]
- 0056f9f0 bytes c0ad1b94
+ 0056fa00 bytes 60ae1b94
~~~


<a id="compare-4effc481aaf9915d18020a8bcdd2761d"></a>

### [`0056fad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056fad4.md) → [`0056fae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056fae4.md) FUN_0056fae4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056fda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056fad4.md#insn-0056fda0)
- 新版 [`0056fdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056fae4.md#insn-0056fdb0)

~~~diff
- 0056fda0 ["INT_ADD", "register:40f0:8", ["const:56fda0:8", "const:4:8"]]
- 0056fda0 ["CALL", null, ["callee:00c59210:8"]]
+ 0056fdb0 ["INT_ADD", "register:40f0:8", ["const:56fdb0:8", "const:4:8"]]
+ 0056fdb0 ["CALL", null, ["callee:00c59210:8"]]
- 0056fda0 bytes 78a41b94
+ 0056fdb0 bytes 18a51b94
~~~


<a id="compare-d249b3d639b88cbd7433707be204129e"></a>

### [`0056ff5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056ff5c.md) → [`0056ff6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056ff6c.md) FUN_0056ff6c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0056ff7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056f/0056ff5c.md#insn-0056ff7c)
- 新版 [`0056ff8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056f/0056ff6c.md#insn-0056ff8c)

~~~diff
- 0056ff7c ["INT_ADD", "register:40f0:8", ["const:56ff7c:8", "const:4:8"]]
- 0056ff7c ["CALL", null, ["callee:00c593c0:8"]]
+ 0056ff8c ["INT_ADD", "register:40f0:8", ["const:56ff8c:8", "const:4:8"]]
+ 0056ff8c ["CALL", null, ["callee:00c593c0:8"]]
- 0056ff7c bytes 6da41b94
+ 0056ff8c bytes 0da51b94
~~~


<a id="compare-3943f8e650752c33ff469e9248618e00"></a>

### [`00570028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570028.md) → [`00570038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570038.md) FUN_00570038

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) · 呼出先 3件 [`00c594e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594e0.md) [`00c5b080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b080.md) [`00c5b1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b1b0.md)
- 新版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 3件 [`00c59770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59770.md) [`00c5b310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b310.md) [`00c5b440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b440.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057004c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570028.md#insn-0057004c) · [`00570058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570028.md#insn-00570058) · [`00570080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570028.md#insn-00570080)
- 新版 [`0057005c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570038.md#insn-0057005c) · [`00570068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570038.md#insn-00570068) · [`00570090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570038.md#insn-00570090)

~~~diff
- 0057004c ["INT_ADD", "register:40f0:8", ["const:57004c:8", "const:4:8"]]
- 0057004c ["CALL", null, ["callee:00c5b310:8"]]
+ 0057005c ["INT_ADD", "register:40f0:8", ["const:57005c:8", "const:4:8"]]
+ 0057005c ["CALL", null, ["callee:00c5b310:8"]]
- 0057004c bytes 0dac1b94
+ 0057005c bytes adac1b94
- 00570058 ["INT_ADD", "register:40f0:8", ["const:570058:8", "const:4:8"]]
- 00570058 ["CALL", null, ["callee:00c5b440:8"]]
+ 00570068 ["INT_ADD", "register:40f0:8", ["const:570068:8", "const:4:8"]]
+ 00570068 ["CALL", null, ["callee:00c5b440:8"]]
- 00570058 bytes 56ac1b94
+ 00570068 bytes f6ac1b94
- 00570080 ["INT_ADD", "register:40f0:8", ["const:570080:8", "const:4:8"]]
- 00570080 ["CALL", null, ["callee:00c59770:8"]]
+ 00570090 ["INT_ADD", "register:40f0:8", ["const:570090:8", "const:4:8"]]
+ 00570090 ["CALL", null, ["callee:00c59770:8"]]
- 00570080 bytes 18a51b94
+ 00570090 bytes b8a51b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-672691dee5df5c6b00aff57a0526095f"></a>

### [`00570100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570100.md) → [`00570110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570110.md) FUN_00570110

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00566f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00566/00566f60.md) · 呼出先 3件 [`00c59480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59480.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md) [`00c5b1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b1c0.md)
- 新版 呼出元 1件 [`00566f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00566/00566f70.md) · 呼出先 3件 [`00c59710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59710.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b450.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00570184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570100.md#insn-00570184) · [`005701a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570100.md#insn-005701a0) · [`00570250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570100.md#insn-00570250)
- 新版 [`00570194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570110.md#insn-00570194) · [`005701b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570110.md#insn-005701b0) · [`00570260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570110.md#insn-00570260)

~~~diff
- 00570184 ["INT_ADD", "register:40f0:8", ["const:570184:8", "const:4:8"]]
- 00570184 ["CALL", null, ["callee:00c5b350:8"]]
+ 00570194 ["INT_ADD", "register:40f0:8", ["const:570194:8", "const:4:8"]]
+ 00570194 ["CALL", null, ["callee:00c5b350:8"]]
- 00570184 bytes cfab1b94
+ 00570194 bytes 6fac1b94
- 005701a0 ["INT_ADD", "register:40f0:8", ["const:5701a0:8", "const:4:8"]]
- 005701a0 ["CALL", null, ["callee:00c5b350:8"]]
+ 005701b0 ["INT_ADD", "register:40f0:8", ["const:5701b0:8", "const:4:8"]]
+ 005701b0 ["CALL", null, ["callee:00c5b350:8"]]
- 005701a0 bytes c8ab1b94
+ 005701b0 bytes 68ac1b94
- 00570250 ["INT_ADD", "register:40f0:8", ["const:570250:8", "const:4:8"]]
- 00570250 ["CALL", null, ["callee:00c5b350:8"]]
+ 00570260 ["INT_ADD", "register:40f0:8", ["const:570260:8", "const:4:8"]]
+ 00570260 ["CALL", null, ["callee:00c5b350:8"]]
- 00570250 bytes 9cab1b94
+ 00570260 bytes 3cac1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d6b92b65b7b35e0282927b2c4626a91"></a>

### [`00570ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570ca8.md) → [`00570cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570cb8.md) FUN_00570cb8

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00568cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00568/00568cdc.md) · 呼出先 6件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0b0.md) [`00c5b0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0f0.md) [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md) [`00c5b120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b120.md)
- 新版 呼出元 1件 [`00568cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00568/00568cec.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b340.md) [`00c5b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b380.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00570d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570ca8.md#insn-00570d00) · [`00570d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570ca8.md#insn-00570d50) · [`00570de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00570/00570ca8.md#insn-00570de4)
- 新版 [`00570d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570cb8.md#insn-00570d10) · [`00570d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570cb8.md#insn-00570d60) · [`00570df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00570/00570cb8.md#insn-00570df4)

~~~diff
- 00570d00 ["INT_ADD", "register:40f0:8", ["const:570d00:8", "const:4:8"]]
- 00570d00 ["CALL", null, ["callee:00c5b380:8"]]
+ 00570d10 ["INT_ADD", "register:40f0:8", ["const:570d10:8", "const:4:8"]]
+ 00570d10 ["CALL", null, ["callee:00c5b380:8"]]
- 00570d00 bytes fca81b94
+ 00570d10 bytes 9ca91b94
- 00570d50 ["INT_ADD", "register:40f0:8", ["const:570d50:8", "const:4:8"]]
- 00570d50 ["CALL", null, ["callee:00c5b3b0:8"]]
+ 00570d60 ["INT_ADD", "register:40f0:8", ["const:570d60:8", "const:4:8"]]
+ 00570d60 ["CALL", null, ["callee:00c5b3b0:8"]]
- 00570d50 bytes f4a81b94
+ 00570d60 bytes 94a91b94
- 00570de4 ["INT_ADD", "register:40f0:8", ["const:570de4:8", "const:4:8"]]
- 00570de4 ["CALL", null, ["callee:00c5b460:8"]]
+ 00570df4 ["INT_ADD", "register:40f0:8", ["const:570df4:8", "const:4:8"]]
+ 00570df4 ["CALL", null, ["callee:00c5b460:8"]]
- 00570de4 bytes fba81b94
+ 00570df4 bytes 9ba91b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99d709a780cd3f812a7a3501b55a7990"></a>

### [`005711a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005711a4.md) → [`005711b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md) FUN_005711b4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0056aec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056a/0056aec8.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00571300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571300.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0056aed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056a/0056aed8.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00571310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571310.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00571210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005711a4.md#insn-00571210) · [`0057123c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005711a4.md#insn-0057123c) · [`0057129c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005711a4.md#insn-0057129c)
- 新版 [`00571220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md#insn-00571220) · [`0057124c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md#insn-0057124c) · [`005712ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005711b4.md#insn-005712ac)

~~~diff
- 00571210 ["INT_ADD", "register:40f0:8", ["const:571210:8", "const:4:8"]]
- 00571210 ["CALL", null, ["callee:00c591c0:8"]]
+ 00571220 ["INT_ADD", "register:40f0:8", ["const:571220:8", "const:4:8"]]
+ 00571220 ["CALL", null, ["callee:00c591c0:8"]]
- 00571210 bytes 489f1b94
+ 00571220 bytes e89f1b94
- 0057123c ["INT_ADD", "register:40f0:8", ["const:57123c:8", "const:4:8"]]
- 0057123c ["CALL", null, ["callee:00c54ff0:8"]]
+ 0057124c ["INT_ADD", "register:40f0:8", ["const:57124c:8", "const:4:8"]]
+ 0057124c ["CALL", null, ["callee:00c54ff0:8"]]
- 0057123c bytes c98e1b94
+ 0057124c bytes 698f1b94
- 0057129c ["INT_ADD", "register:40f0:8", ["const:57129c:8", "const:4:8"]]
- 0057129c ["CALL", null, ["callee:00c55020:8"]]
+ 005712ac ["INT_ADD", "register:40f0:8", ["const:5712ac:8", "const:4:8"]]
+ 005712ac ["CALL", null, ["callee:00c55020:8"]]
- 0057129c bytes bd8e1b94
+ 005712ac bytes 5d8f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-014ad48dc6d5bfca76b2bb3f6349bade"></a>

### [`005713d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005713d4.md) → [`005713e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md) FUN_005713e4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0056ba30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056ba30.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0056ba40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005713e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005713d4.md#insn-005713e8) · [`005713fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005713d4.md#insn-005713fc) · [`0057141c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/005713d4.md#insn-0057141c)
- 新版 [`005713f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md#insn-005713f8) · [`0057140c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md#insn-0057140c) · [`0057142c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/005713e4.md#insn-0057142c)

~~~diff
- 005713e8 ["INT_ADD", "register:40f0:8", ["const:5713e8:8", "const:4:8"]]
- 005713e8 ["CALL", null, ["callee:0056ba40:8"]]
+ 005713f8 ["INT_ADD", "register:40f0:8", ["const:5713f8:8", "const:4:8"]]
+ 005713f8 ["CALL", null, ["callee:0056ba40:8"]]
- 005713e8 bytes 92e9ff97
+ 005713f8 bytes 92e9ff97
- 005713fc ["INT_ADD", "register:40f0:8", ["const:5713fc:8", "const:4:8"]]
- 005713fc ["CALL", null, ["callee:00c55020:8"]]
+ 0057140c ["INT_ADD", "register:40f0:8", ["const:57140c:8", "const:4:8"]]
+ 0057140c ["CALL", null, ["callee:00c55020:8"]]
- 005713fc bytes 658e1b94
+ 0057140c bytes 058f1b94
- 0057141c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057141c ["INT_ADD", "register:40f0:8", ["const:57141c:8", "const:4:8"]]
- 0057141c ["CALLIND", null, ["register:0:8"]]
+ 0057142c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057142c ["INT_ADD", "register:40f0:8", ["const:57142c:8", "const:4:8"]]
+ 0057142c ["CALLIND", null, ["register:0:8"]]
- 0057141c bytes 00013fd6
+ 0057142c bytes 00013fd6
~~~


<a id="compare-6dbdc71ffc67ecc00ae8a9ce4f567213"></a>

### [`00571514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571514.md) → [`00571524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md) FUN_00571524

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`0056ba30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0056b/0056ba30.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0056ba40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0056b/0056ba40.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00571528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571514.md#insn-00571528) · [`0057153c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571514.md#insn-0057153c) · [`0057155c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571514.md#insn-0057155c)
- 新版 [`00571538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md#insn-00571538) · [`0057154c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md#insn-0057154c) · [`0057156c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571524.md#insn-0057156c)

~~~diff
- 00571528 ["INT_ADD", "register:40f0:8", ["const:571528:8", "const:4:8"]]
- 00571528 ["CALL", null, ["callee:0056ba40:8"]]
+ 00571538 ["INT_ADD", "register:40f0:8", ["const:571538:8", "const:4:8"]]
+ 00571538 ["CALL", null, ["callee:0056ba40:8"]]
- 00571528 bytes 42e9ff97
+ 00571538 bytes 42e9ff97
- 0057153c ["INT_ADD", "register:40f0:8", ["const:57153c:8", "const:4:8"]]
- 0057153c ["CALL", null, ["callee:00c55020:8"]]
+ 0057154c ["INT_ADD", "register:40f0:8", ["const:57154c:8", "const:4:8"]]
+ 0057154c ["CALL", null, ["callee:00c55020:8"]]
- 0057153c bytes 158e1b94
+ 0057154c bytes b58e1b94
- 0057155c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057155c ["INT_ADD", "register:40f0:8", ["const:57155c:8", "const:4:8"]]
- 0057155c ["CALLIND", null, ["register:0:8"]]
+ 0057156c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057156c ["INT_ADD", "register:40f0:8", ["const:57156c:8", "const:4:8"]]
+ 0057156c ["CALLIND", null, ["register:0:8"]]
- 0057155c bytes 00013fd6
+ 0057156c bytes 00013fd6
~~~


<a id="compare-2ac5dd960dcf123715915a09c2323f51"></a>

### [`00571b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b60.md) → [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) FUN_00571b70

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550cec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550cec.md) · 呼出先 8件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894a4.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md)
- 新版 呼出元 1件 [`00550cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550cfc.md) · 呼出先 8件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894b4.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00571b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b60.md#insn-00571b80) · [`00571b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b60.md#insn-00571b88) · [`00571bcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b60.md#insn-00571bcc)
- 新版 [`00571b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md#insn-00571b90) · [`00571b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md#insn-00571b98) · [`00571bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md#insn-00571bdc)

~~~diff
- 00571b80 ["INT_ADD", "register:40f0:8", ["const:571b80:8", "const:4:8"]]
- 00571b80 ["CALL", null, ["callee:005891dc:8"]]
+ 00571b90 ["INT_ADD", "register:40f0:8", ["const:571b90:8", "const:4:8"]]
+ 00571b90 ["CALL", null, ["callee:005891dc:8"]]
- 00571b80 bytes 935d0094
+ 00571b90 bytes 935d0094
- 00571b88 ["INT_ADD", "register:40f0:8", ["const:571b88:8", "const:4:8"]]
- 00571b88 ["CALL", null, ["callee:005894cc:8"]]
+ 00571b98 ["INT_ADD", "register:40f0:8", ["const:571b98:8", "const:4:8"]]
+ 00571b98 ["CALL", null, ["callee:005894cc:8"]]
- 00571b88 bytes 4d5e0094
+ 00571b98 bytes 4d5e0094
- 00571bcc ["INT_ADD", "register:40f0:8", ["const:571bcc:8", "const:4:8"]]
- 00571bcc ["CALL", null, ["callee:00589690:8"]]
+ 00571bdc ["INT_ADD", "register:40f0:8", ["const:571bdc:8", "const:4:8"]]
+ 00571bdc ["CALL", null, ["callee:00589690:8"]]
- 00571bcc bytes ad5e0094
+ 00571bdc bytes ad5e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0994d04ad9453b7cb0fd7d655a8eb4e4"></a>

### [`00572bc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572bc4.md) → [`00572bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572bd4.md) FUN_00572bd4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00572be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572bc4.md#insn-00572be0) · [`00572c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572bc4.md#insn-00572c00)
- 新版 [`00572bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572bd4.md#insn-00572bf0) · [`00572c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572bd4.md#insn-00572c10)

~~~diff
- 00572be0 ["INT_ADD", "register:40f0:8", ["const:572be0:8", "const:4:8"]]
- 00572be0 ["CALL", null, ["callee:00c55020:8"]]
+ 00572bf0 ["INT_ADD", "register:40f0:8", ["const:572bf0:8", "const:4:8"]]
+ 00572bf0 ["CALL", null, ["callee:00c55020:8"]]
- 00572be0 bytes 6c881b94
+ 00572bf0 bytes 0c891b94
- 00572c00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00572c00 ["INT_ADD", "register:40f0:8", ["const:572c00:8", "const:4:8"]]
- 00572c00 ["CALLIND", null, ["register:0:8"]]
+ 00572c10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00572c10 ["INT_ADD", "register:40f0:8", ["const:572c10:8", "const:4:8"]]
+ 00572c10 ["CALLIND", null, ["register:0:8"]]
- 00572c00 bytes 00013fd6
+ 00572c10 bytes 00013fd6
~~~


<a id="compare-c89a8c8cbeb45972b03ec587d80e39e9"></a>

### [`00574784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574784.md) → [`00574794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574794.md) FUN_00574794

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00574a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574a88.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00574a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574a98.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005747ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574784.md#insn-005747ac) · [`005747d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574784.md#insn-005747d0)
- 新版 [`005747bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574794.md#insn-005747bc) · [`005747e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574794.md#insn-005747e0)

~~~diff
- 005747ac ["INT_ADD", "register:40f0:8", ["const:5747ac:8", "const:4:8"]]
- 005747ac ["CALL", null, ["callee:00574a98:8"]]
+ 005747bc ["INT_ADD", "register:40f0:8", ["const:5747bc:8", "const:4:8"]]
+ 005747bc ["CALL", null, ["callee:00574a98:8"]]
- 005747ac bytes b7000094
+ 005747bc bytes b7000094
- 005747d0 ["INT_ADD", "register:40f0:8", ["const:5747d0:8", "const:4:8"]]
- 005747d0 ["CALL", null, ["callee:00c59210:8"]]
+ 005747e0 ["INT_ADD", "register:40f0:8", ["const:5747e0:8", "const:4:8"]]
+ 005747e0 ["CALL", null, ["callee:00c59210:8"]]
- 005747d0 bytes ec911b94
+ 005747e0 bytes 8c921b94
~~~


<a id="compare-63ac42e8a1798d89989965b9e4df524a"></a>

### [`00574b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574b68.md) → [`00574b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b78.md) FUN_00574b78

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00574e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574e2c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00574e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e3c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00574b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574b68.md#insn-00574b90) · [`00574bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574b68.md#insn-00574bb4)
- 新版 [`00574ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b78.md#insn-00574ba0) · [`00574bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574b78.md#insn-00574bc4)

~~~diff
- 00574b90 ["INT_ADD", "register:40f0:8", ["const:574b90:8", "const:4:8"]]
- 00574b90 ["CALL", null, ["callee:00574e3c:8"]]
+ 00574ba0 ["INT_ADD", "register:40f0:8", ["const:574ba0:8", "const:4:8"]]
+ 00574ba0 ["CALL", null, ["callee:00574e3c:8"]]
- 00574b90 bytes a7000094
+ 00574ba0 bytes a7000094
- 00574bb4 ["INT_ADD", "register:40f0:8", ["const:574bb4:8", "const:4:8"]]
- 00574bb4 ["CALL", null, ["callee:00c59210:8"]]
+ 00574bc4 ["INT_ADD", "register:40f0:8", ["const:574bc4:8", "const:4:8"]]
+ 00574bc4 ["CALL", null, ["callee:00c59210:8"]]
- 00574bb4 bytes f3901b94
+ 00574bc4 bytes 93911b94
~~~


<a id="compare-4a004a12c82db2477b3388272018e720"></a>

### [`00574dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574dcc.md) → [`00574ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574ddc.md) FUN_00574ddc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00574de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574dcc.md#insn-00574de8)
- 新版 [`00574df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574ddc.md#insn-00574df8)

~~~diff
- 00574de8 ["INT_ADD", "register:40f0:8", ["const:574de8:8", "const:4:8"]]
- 00574de8 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00574df8 ["INT_ADD", "register:40f0:8", ["const:574df8:8", "const:4:8"]]
+ 00574df8 ["CALL", null, ["callee:00c54ff0:8"]]
- 00574de8 bytes de7f1b94
+ 00574df8 bytes 7e801b94
~~~


<a id="compare-d2e6de999abe9789289502231f8a16b3"></a>

### [`00574df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574df4.md) → [`00574e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e04.md) FUN_00574e04

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00574e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574df4.md#insn-00574e10)
- 新版 [`00574e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574e04.md#insn-00574e20)

~~~diff
- 00574e10 ["INT_ADD", "register:40f0:8", ["const:574e10:8", "const:4:8"]]
- 00574e10 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00574e20 ["INT_ADD", "register:40f0:8", ["const:574e20:8", "const:4:8"]]
+ 00574e20 ["CALL", null, ["callee:00c54ff0:8"]]
- 00574e10 bytes d47f1b94
+ 00574e20 bytes 74801b94
~~~


<a id="compare-58c85ed8217ecd7877ccd5f1d17086d1"></a>

### [`00574fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574fdc.md) → [`00574fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md) FUN_00574fec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00571b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b58.md) [`00574fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574fdc.md) · 呼出先 2件 [`00574fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574fdc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00571b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b68.md) [`00574fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md) · 呼出先 2件 [`00574fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00574ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574fdc.md#insn-00574ff8) · [`00575004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574fdc.md#insn-00575004) · [`00575038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00574/00574fdc.md#insn-00575038)
- 新版 [`00575008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md#insn-00575008) · [`00575014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md#insn-00575014) · [`00575048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00574/00574fec.md#insn-00575048)

~~~diff
- 00574ff8 ["INT_ADD", "register:40f0:8", ["const:574ff8:8", "const:4:8"]]
- 00574ff8 ["CALL", null, ["local:b0:8"]]
+ 00575008 ["INT_ADD", "register:40f0:8", ["const:575008:8", "const:4:8"]]
+ 00575008 ["CALL", null, ["local:b0:8"]]
- 00574ff8 bytes f9ffff97
+ 00575008 bytes f9ffff97
- 00575004 ["INT_ADD", "register:40f0:8", ["const:575004:8", "const:4:8"]]
- 00575004 ["CALL", null, ["local:b0:8"]]
+ 00575014 ["INT_ADD", "register:40f0:8", ["const:575014:8", "const:4:8"]]
+ 00575014 ["CALL", null, ["local:b0:8"]]
- 00575004 bytes f6ffff97
+ 00575014 bytes f6ffff97
- 00575038 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575038 ["INT_ADD", "register:40f0:8", ["const:575038:8", "const:4:8"]]
- 00575038 ["CALLIND", null, ["register:0:8"]]
+ 00575048 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00575048 ["INT_ADD", "register:40f0:8", ["const:575048:8", "const:4:8"]]
+ 00575048 ["CALLIND", null, ["register:0:8"]]
- 00575038 bytes 00013fd6
+ 00575048 bytes 00013fd6
~~~


<a id="compare-072be8d16deaa6c15a6c7dddc917b8ab"></a>

### [`0057504c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md) → [`0057505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md) FUN_0057505c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 96件 [`00571e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571e54.md) [`00572178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572178.md) [`00572458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572458.md) [`0057260c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/0057260c.md) [`005727c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/005727c0.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 96件 [`00571e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571e64.md) [`00572188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572188.md) [`00572468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572468.md) [`0057261c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/0057261c.md) [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005750c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md#insn-005750c0) · [`005750e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/0057504c.md#insn-005750e4)
- 新版 [`005750d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md#insn-005750d0) · [`005750f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/0057505c.md#insn-005750f4)

~~~diff
- 005750c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005750c0 ["INT_ADD", "register:40f0:8", ["const:5750c0:8", "const:4:8"]]
- 005750c0 ["CALLIND", null, ["register:0:8"]]
+ 005750d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005750d0 ["INT_ADD", "register:40f0:8", ["const:5750d0:8", "const:4:8"]]
+ 005750d0 ["CALLIND", null, ["register:0:8"]]
- 005750c0 bytes 00013fd6
+ 005750d0 bytes 00013fd6
- 005750e4 ["INT_ADD", "register:40f0:8", ["const:5750e4:8", "const:4:8"]]
- 005750e4 ["CALL", null, ["callee:00c59210:8"]]
+ 005750f4 ["INT_ADD", "register:40f0:8", ["const:5750f4:8", "const:4:8"]]
+ 005750f4 ["CALL", null, ["callee:00c59210:8"]]
- 005750e4 bytes a78f1b94
+ 005750f4 bytes 47901b94
~~~


<a id="compare-5ac67b94d439015f702d2b56dc34b023"></a>

### [`005750e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005750e8.md) → [`005750f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md) FUN_005750f8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005727c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/005727c0.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005727d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/005727d0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00575154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005750e8.md#insn-00575154) · [`00575164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005750e8.md#insn-00575164) · [`00575184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005750e8.md#insn-00575184)
- 新版 [`00575164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md#insn-00575164) · [`00575174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md#insn-00575174) · [`00575194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005750f8.md#insn-00575194)

~~~diff
- 00575154 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575154 ["INT_ADD", "register:40f0:8", ["const:575154:8", "const:4:8"]]
- 00575154 ["CALLIND", null, ["register:0:8"]]
+ 00575164 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00575164 ["INT_ADD", "register:40f0:8", ["const:575164:8", "const:4:8"]]
+ 00575164 ["CALLIND", null, ["register:0:8"]]
- 00575154 bytes 00013fd6
+ 00575164 bytes 00013fd6
- 00575164 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575164 ["INT_ADD", "register:40f0:8", ["const:575164:8", "const:4:8"]]
- 00575164 ["CALLIND", null, ["register:0:8"]]
+ 00575174 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00575174 ["INT_ADD", "register:40f0:8", ["const:575174:8", "const:4:8"]]
+ 00575174 ["CALLIND", null, ["register:0:8"]]
- 00575164 bytes 00013fd6
+ 00575174 bytes 00013fd6
- 00575184 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575184 ["INT_ADD", "register:40f0:8", ["const:575184:8", "const:4:8"]]
- 00575184 ["CALLIND", null, ["register:0:8"]]
+ 00575194 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00575194 ["INT_ADD", "register:40f0:8", ["const:575194:8", "const:4:8"]]
+ 00575194 ["CALLIND", null, ["register:0:8"]]
- 00575184 bytes 00013fd6
+ 00575194 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eeeb103989b091d5017b10996c6c82a3"></a>

### [`00575250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575250.md) → [`00575260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md) FUN_00575260

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00572f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572f00.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00572f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572f10.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005752bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575250.md#insn-005752bc) · [`005752cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575250.md#insn-005752cc) · [`005752ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575250.md#insn-005752ec)
- 新版 [`005752cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md#insn-005752cc) · [`005752dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md#insn-005752dc) · [`005752fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575260.md#insn-005752fc)

~~~diff
- 005752bc ["COPY", "register:0:8", ["register:4040:8"]]
- 005752bc ["INT_ADD", "register:40f0:8", ["const:5752bc:8", "const:4:8"]]
- 005752bc ["CALLIND", null, ["register:0:8"]]
+ 005752cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005752cc ["INT_ADD", "register:40f0:8", ["const:5752cc:8", "const:4:8"]]
+ 005752cc ["CALLIND", null, ["register:0:8"]]
- 005752bc bytes 00013fd6
+ 005752cc bytes 00013fd6
- 005752cc ["COPY", "register:0:8", ["register:4040:8"]]
- 005752cc ["INT_ADD", "register:40f0:8", ["const:5752cc:8", "const:4:8"]]
- 005752cc ["CALLIND", null, ["register:0:8"]]
+ 005752dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005752dc ["INT_ADD", "register:40f0:8", ["const:5752dc:8", "const:4:8"]]
+ 005752dc ["CALLIND", null, ["register:0:8"]]
- 005752cc bytes 00013fd6
+ 005752dc bytes 00013fd6
- 005752ec ["COPY", "register:0:8", ["register:4040:8"]]
- 005752ec ["INT_ADD", "register:40f0:8", ["const:5752ec:8", "const:4:8"]]
- 005752ec ["CALLIND", null, ["register:0:8"]]
+ 005752fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005752fc ["INT_ADD", "register:40f0:8", ["const:5752fc:8", "const:4:8"]]
+ 005752fc ["CALLIND", null, ["register:0:8"]]
- 005752ec bytes 00013fd6
+ 005752fc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8aaa22c629307e73f193f219343841d6"></a>

### [`005753b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005753b8.md) → [`005753c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005753c8.md) FUN_005753c8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057540c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005753b8.md#insn-0057540c) · [`00575420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005753b8.md#insn-00575420) · [`00575428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005753b8.md#insn-00575428)
- 新版 [`0057541c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005753c8.md#insn-0057541c) · [`00575430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005753c8.md#insn-00575430) · [`00575438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005753c8.md#insn-00575438)

~~~diff
- 0057540c ["INT_ADD", "register:40f0:8", ["const:57540c:8", "const:4:8"]]
- 0057540c ["CALL", null, ["callee:00c55020:8"]]
+ 0057541c ["INT_ADD", "register:40f0:8", ["const:57541c:8", "const:4:8"]]
+ 0057541c ["CALL", null, ["callee:00c55020:8"]]
- 0057540c bytes 617e1b94
+ 0057541c bytes 017f1b94
- 00575420 ["COPY", "register:0:8", ["register:4040:8"]]
- 00575420 ["INT_ADD", "register:40f0:8", ["const:575420:8", "const:4:8"]]
- 00575420 ["CALLIND", null, ["register:0:8"]]
+ 00575430 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00575430 ["INT_ADD", "register:40f0:8", ["const:575430:8", "const:4:8"]]
+ 00575430 ["CALLIND", null, ["register:0:8"]]
- 00575420 bytes 00013fd6
+ 00575430 bytes 00013fd6
- 00575428 ["INT_ADD", "register:40f0:8", ["const:575428:8", "const:4:8"]]
- 00575428 ["CALL", null, ["callee:00c591b0:8"]]
+ 00575438 ["INT_ADD", "register:40f0:8", ["const:575438:8", "const:4:8"]]
+ 00575438 ["CALL", null, ["callee:00c591b0:8"]]
- 00575428 bytes be8e1b94
+ 00575438 bytes 5e8f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a486fcd583e80cda019ee39714593972"></a>

### [`00575460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575460.md) → [`00575470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575470.md) FUN_00575470

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00575470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575460.md#insn-00575470)
- 新版 [`00575480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575470.md#insn-00575480)

~~~diff
- 00575470 ["INT_ADD", "register:40f0:8", ["const:575470:8", "const:4:8"]]
- 00575470 ["CALL", null, ["callee:00c591d0:8"]]
+ 00575480 ["INT_ADD", "register:40f0:8", ["const:575480:8", "const:4:8"]]
+ 00575480 ["CALL", null, ["callee:00c591d0:8"]]
- 00575470 bytes b48e1b94
+ 00575480 bytes 548f1b94
~~~


<a id="compare-6fad6bda1abe43ff76b9d977d2e4ece8"></a>

### [`00575484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575484.md) → [`00575494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md) FUN_00575494

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00572fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572fc8.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005754d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575484.md#insn-005754d4) · [`005754e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575484.md#insn-005754e8) · [`005754f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575484.md#insn-005754f0)
- 新版 [`005754e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md#insn-005754e4) · [`005754f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md#insn-005754f8) · [`00575500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575494.md#insn-00575500)

~~~diff
- 005754d4 ["INT_ADD", "register:40f0:8", ["const:5754d4:8", "const:4:8"]]
- 005754d4 ["CALL", null, ["callee:00c55020:8"]]
+ 005754e4 ["INT_ADD", "register:40f0:8", ["const:5754e4:8", "const:4:8"]]
+ 005754e4 ["CALL", null, ["callee:00c55020:8"]]
- 005754d4 bytes 2f7e1b94
+ 005754e4 bytes cf7e1b94
- 005754e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005754e8 ["INT_ADD", "register:40f0:8", ["const:5754e8:8", "const:4:8"]]
- 005754e8 ["CALLIND", null, ["register:0:8"]]
+ 005754f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005754f8 ["INT_ADD", "register:40f0:8", ["const:5754f8:8", "const:4:8"]]
+ 005754f8 ["CALLIND", null, ["register:0:8"]]
- 005754e8 bytes 00013fd6
+ 005754f8 bytes 00013fd6
- 005754f0 ["INT_ADD", "register:40f0:8", ["const:5754f0:8", "const:4:8"]]
- 005754f0 ["CALL", null, ["callee:00c591b0:8"]]
+ 00575500 ["INT_ADD", "register:40f0:8", ["const:575500:8", "const:4:8"]]
+ 00575500 ["CALL", null, ["callee:00c591b0:8"]]
- 005754f0 bytes 8c8e1b94
+ 00575500 bytes 2c8f1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-791c0a0363eab2671150135dea7e4191"></a>

### [`00575548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575548.md) → [`00575558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md) FUN_00575558

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00572fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572fc8.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005756a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005756a4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00572fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572fd8.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005756b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005756b4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005755b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575548.md#insn-005755b4) · [`005755e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575548.md#insn-005755e0) · [`00575640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575548.md#insn-00575640)
- 新版 [`005755c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md#insn-005755c4) · [`005755f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md#insn-005755f0) · [`00575650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575558.md#insn-00575650)

~~~diff
- 005755b4 ["INT_ADD", "register:40f0:8", ["const:5755b4:8", "const:4:8"]]
- 005755b4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005755c4 ["INT_ADD", "register:40f0:8", ["const:5755c4:8", "const:4:8"]]
+ 005755c4 ["CALL", null, ["callee:00c591c0:8"]]
- 005755b4 bytes 5f8e1b94
+ 005755c4 bytes ff8e1b94
- 005755e0 ["INT_ADD", "register:40f0:8", ["const:5755e0:8", "const:4:8"]]
- 005755e0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 005755f0 ["INT_ADD", "register:40f0:8", ["const:5755f0:8", "const:4:8"]]
+ 005755f0 ["CALL", null, ["callee:00c54ff0:8"]]
- 005755e0 bytes e07d1b94
+ 005755f0 bytes 807e1b94
- 00575640 ["INT_ADD", "register:40f0:8", ["const:575640:8", "const:4:8"]]
- 00575640 ["CALL", null, ["callee:00c55020:8"]]
+ 00575650 ["INT_ADD", "register:40f0:8", ["const:575650:8", "const:4:8"]]
+ 00575650 ["CALL", null, ["callee:00c55020:8"]]
- 00575640 bytes d47d1b94
+ 00575650 bytes 747e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4dfe64800319bd1204d3f4b6ae48221"></a>

### [`005760ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005760ec.md) → [`005760fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md) FUN_005760fc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005758e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005758e8.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`005758f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00576120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005760ec.md#insn-00576120) · [`00576168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005760ec.md#insn-00576168) · [`00576188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005760ec.md#insn-00576188)
- 新版 [`00576130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md#insn-00576130) · [`00576178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md#insn-00576178) · [`00576198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005760fc.md#insn-00576198)

~~~diff
- 00576120 ["INT_ADD", "register:40f0:8", ["const:576120:8", "const:4:8"]]
- 00576120 ["CALL", null, ["callee:00c59310:8"]]
+ 00576130 ["INT_ADD", "register:40f0:8", ["const:576130:8", "const:4:8"]]
+ 00576130 ["CALL", null, ["callee:00c59310:8"]]
- 00576120 bytes d88b1b94
+ 00576130 bytes 788c1b94
- 00576168 ["INT_ADD", "register:40f0:8", ["const:576168:8", "const:4:8"]]
- 00576168 ["CALL", null, ["callee:00c591c0:8"]]
+ 00576178 ["INT_ADD", "register:40f0:8", ["const:576178:8", "const:4:8"]]
+ 00576178 ["CALL", null, ["callee:00c591c0:8"]]
- 00576168 bytes 728b1b94
+ 00576178 bytes 128c1b94
- 00576188 ["INT_ADD", "register:40f0:8", ["const:576188:8", "const:4:8"]]
- 00576188 ["CALL", null, ["callee:00c59270:8"]]
+ 00576198 ["INT_ADD", "register:40f0:8", ["const:576198:8", "const:4:8"]]
+ 00576198 ["CALL", null, ["callee:00c59270:8"]]
- 00576188 bytes 968b1b94
+ 00576198 bytes 368c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82279f6189bb574b4672997c68e7f78d"></a>

### [`005762f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005762f8.md) → [`00576308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md) FUN_00576308

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005758e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/005758e8.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`005758f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/005758f8.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057632c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005762f8.md#insn-0057632c) · [`00576374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005762f8.md#insn-00576374) · [`00576394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005762f8.md#insn-00576394)
- 新版 [`0057633c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md#insn-0057633c) · [`00576384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md#insn-00576384) · [`005763a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576308.md#insn-005763a4)

~~~diff
- 0057632c ["INT_ADD", "register:40f0:8", ["const:57632c:8", "const:4:8"]]
- 0057632c ["CALL", null, ["callee:00c59310:8"]]
+ 0057633c ["INT_ADD", "register:40f0:8", ["const:57633c:8", "const:4:8"]]
+ 0057633c ["CALL", null, ["callee:00c59310:8"]]
- 0057632c bytes 558b1b94
+ 0057633c bytes f58b1b94
- 00576374 ["INT_ADD", "register:40f0:8", ["const:576374:8", "const:4:8"]]
- 00576374 ["CALL", null, ["callee:00c591c0:8"]]
+ 00576384 ["INT_ADD", "register:40f0:8", ["const:576384:8", "const:4:8"]]
+ 00576384 ["CALL", null, ["callee:00c591c0:8"]]
- 00576374 bytes ef8a1b94
+ 00576384 bytes 8f8b1b94
- 00576394 ["INT_ADD", "register:40f0:8", ["const:576394:8", "const:4:8"]]
- 00576394 ["CALL", null, ["callee:00c59270:8"]]
+ 005763a4 ["INT_ADD", "register:40f0:8", ["const:5763a4:8", "const:4:8"]]
+ 005763a4 ["CALL", null, ["callee:00c59270:8"]]
- 00576394 bytes 138b1b94
+ 005763a4 bytes b38b1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

