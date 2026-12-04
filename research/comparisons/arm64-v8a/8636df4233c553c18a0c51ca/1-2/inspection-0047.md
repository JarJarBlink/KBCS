# v16.0.3 → v16.0.4 · 要調査の変更候補 (47)

[一覧の目次](README.md)

<a id="compare-f76b75a4902703326403f0f3061d29ff"></a>

### [`00c392c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c392c8.md) → [`00c3954c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3954c.md) FUN_00c3954c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fef0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c392dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c392c8.md#insn-00c392dc)
- 新版 [`00c39560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c3954c.md#insn-00c39560)

~~~diff
- 00c392dc ["INT_ADD", "register:40f0:8", ["const:c392dc:8", "const:4:8"]]
- 00c392dc ["CALL", null, ["callee:00c60180:8"]]
+ 00c39560 ["INT_ADD", "register:40f0:8", ["const:c39560:8", "const:4:8"]]
+ 00c39560 ["CALL", null, ["callee:00c60180:8"]]
- 00c392dc bytes 059b0094
+ 00c39560 bytes 089b0094
~~~


<a id="compare-4ee8b775debb1bdcd62b30acb906f380"></a>

### [`00c392f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c392f4.md) → [`00c39578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39578.md) FUN_00c39578

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fef0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c392f4.md#insn-00c39308)
- 新版 [`00c3958c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39578.md#insn-00c3958c)

~~~diff
- 00c39308 ["INT_ADD", "register:40f0:8", ["const:c39308:8", "const:4:8"]]
- 00c39308 ["CALL", null, ["callee:00c60180:8"]]
+ 00c3958c ["INT_ADD", "register:40f0:8", ["const:c3958c:8", "const:4:8"]]
+ 00c3958c ["CALL", null, ["callee:00c60180:8"]]
- 00c39308 bytes fa9a0094
+ 00c3958c bytes fd9a0094
~~~


<a id="compare-792b932af642af50a21982d26eea7e81"></a>

### [`00c39320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39320.md) → [`00c395a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c395a4.md) FUN_00c395a4

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fef0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c39320.md#insn-00c39334)
- 新版 [`00c395b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c395a4.md#insn-00c395b8)

~~~diff
- 00c39334 ["INT_ADD", "register:40f0:8", ["const:c39334:8", "const:4:8"]]
- 00c39334 ["CALL", null, ["callee:00c60180:8"]]
+ 00c395b8 ["INT_ADD", "register:40f0:8", ["const:c395b8:8", "const:4:8"]]
+ 00c395b8 ["CALL", null, ["callee:00c60180:8"]]
- 00c39334 bytes ef9a0094
+ 00c395b8 bytes f29a0094
~~~


<a id="compare-beec48d853141095999114c521dd87af"></a>

### [`00c3934c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3934c.md) → [`00c395d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c395d0.md) FUN_00c395d0

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fef0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c60180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60180.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c3934c.md#insn-00c39360)
- 新版 [`00c395e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c395d0.md#insn-00c395e4)

~~~diff
- 00c39360 ["INT_ADD", "register:40f0:8", ["const:c39360:8", "const:4:8"]]
- 00c39360 ["CALL", null, ["callee:00c60180:8"]]
+ 00c395e4 ["INT_ADD", "register:40f0:8", ["const:c395e4:8", "const:4:8"]]
+ 00c395e4 ["CALL", null, ["callee:00c60180:8"]]
- 00c39360 bytes e49a0094
+ 00c395e4 bytes e79a0094
~~~


<a id="compare-1ba3b18069d9bf638e47211020e5c2cc"></a>

### [`00c394ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c394ac.md) → [`00c39730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39730.md) __dynamic_cast

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c596b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596b0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c59940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59940.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c39550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c394ac.md#insn-00c39550) · [`00c395b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c394ac.md#insn-00c395b0) · [`00c39688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c394ac.md#insn-00c39688)
- 新版 [`00c397d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39730.md#insn-00c397d4) · [`00c39834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39730.md#insn-00c39834) · [`00c3990c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39730.md#insn-00c3990c)

~~~diff
- 00c39550 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c39550 ["INT_ADD", "register:40f0:8", ["const:c39550:8", "const:4:8"]]
- 00c39550 ["CALLIND", null, ["register:0:8"]]
+ 00c397d4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c397d4 ["INT_ADD", "register:40f0:8", ["const:c397d4:8", "const:4:8"]]
+ 00c397d4 ["CALLIND", null, ["register:0:8"]]
- 00c39550 bytes 20013fd6
+ 00c397d4 bytes 20013fd6
- 00c395b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c395b0 ["INT_ADD", "register:40f0:8", ["const:c395b0:8", "const:4:8"]]
- 00c395b0 ["CALLIND", null, ["register:0:8"]]
+ 00c39834 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c39834 ["INT_ADD", "register:40f0:8", ["const:c39834:8", "const:4:8"]]
+ 00c39834 ["CALLIND", null, ["register:0:8"]]
- 00c395b0 bytes 00013fd6
+ 00c39834 bytes 00013fd6
- 00c39688 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c39688 ["INT_ADD", "register:40f0:8", ["const:c39688:8", "const:4:8"]]
- 00c39688 ["CALLIND", null, ["register:0:8"]]
+ 00c3990c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3990c ["INT_ADD", "register:40f0:8", ["const:c3990c:8", "const:4:8"]]
+ 00c3990c ["CALLIND", null, ["register:0:8"]]
- 00c39688 bytes 00013fd6
+ 00c3990c bytes 00013fd6
~~~


<a id="compare-8ccdb947908bcb371768667797caec07"></a>

### [`00c397d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c397d4.md) → [`00c39a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39a58.md) FUN_00c39a58

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c398dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c397d4.md#insn-00c398dc) · [`00c39960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c39/00c397d4.md#insn-00c39960)
- 新版 [`00c39b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39a58.md#insn-00c39b60) · [`00c39be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c39/00c39a58.md#insn-00c39be4)

~~~diff
- 00c398dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c398dc ["INT_ADD", "register:40f0:8", ["const:c398dc:8", "const:4:8"]]
- 00c398dc ["CALLIND", null, ["register:0:8"]]
+ 00c39b60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c39b60 ["INT_ADD", "register:40f0:8", ["const:c39b60:8", "const:4:8"]]
+ 00c39b60 ["CALLIND", null, ["register:0:8"]]
- 00c398dc bytes 00013fd6
+ 00c39b60 bytes 00013fd6
- 00c39960 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c39960 ["INT_ADD", "register:40f0:8", ["const:c39960:8", "const:4:8"]]
- 00c39960 ["CALLIND", null, ["register:0:8"]]
+ 00c39be4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c39be4 ["INT_ADD", "register:40f0:8", ["const:c39be4:8", "const:4:8"]]
+ 00c39be4 ["CALLIND", null, ["register:0:8"]]
- 00c39960 bytes 00013fd6
+ 00c39be4 bytes 00013fd6
~~~


<a id="compare-e6845ef1e7de5bd48d883c1f681e42bb"></a>

### [`00c3a00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a00c.md) → [`00c3a290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a290.md) FUN_00c3a290

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3a05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a00c.md#insn-00c3a05c) · [`00c3a078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a00c.md#insn-00c3a078) · [`00c3a128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a00c.md#insn-00c3a128)
- 新版 [`00c3a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a290.md#insn-00c3a2e0) · [`00c3a2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a290.md#insn-00c3a2fc) · [`00c3a3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a290.md#insn-00c3a3ac)

~~~diff
- 00c3a05c ["INT_ADD", "register:40f0:8", ["const:c3a05c:8", "const:4:8"]]
- 00c3a05c ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c3a2e0 ["INT_ADD", "register:40f0:8", ["const:c3a2e0:8", "const:4:8"]]
+ 00c3a2e0 ["CALL", null, ["callee:00c5cb80:8"]]
- 00c3a05c bytes 258a0094
+ 00c3a2e0 bytes 288a0094
- 00c3a078 ["INT_ADD", "register:40f0:8", ["const:c3a078:8", "const:4:8"]]
- 00c3a078 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c3a2fc ["INT_ADD", "register:40f0:8", ["const:c3a2fc:8", "const:4:8"]]
+ 00c3a2fc ["CALL", null, ["callee:00c5cb80:8"]]
- 00c3a078 bytes 1e8a0094
+ 00c3a2fc bytes 218a0094
- 00c3a128 ["COPY", "register:0:8", ["register:4050:8"]]
- 00c3a128 ["INT_ADD", "register:40f0:8", ["const:c3a128:8", "const:4:8"]]
- 00c3a128 ["CALLIND", null, ["register:0:8"]]
+ 00c3a3ac ["COPY", "register:0:8", ["register:4050:8"]]
+ 00c3a3ac ["INT_ADD", "register:40f0:8", ["const:c3a3ac:8", "const:4:8"]]
+ 00c3a3ac ["CALLIND", null, ["register:0:8"]]
- 00c3a128 bytes 40013fd6
+ 00c3a3ac bytes 40013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bdb79518f14dadb413ca9d8cd8f4aa10"></a>

### [`00c3a3bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a3bc.md) → [`00c3a640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a640.md) FUN_00c3a640

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3a404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a3bc.md#insn-00c3a404) · [`00c3a424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a3bc.md#insn-00c3a424) · [`00c3a47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a3bc.md#insn-00c3a47c)
- 新版 [`00c3a688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a640.md#insn-00c3a688) · [`00c3a6a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a640.md#insn-00c3a6a8) · [`00c3a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a640.md#insn-00c3a700)

~~~diff
- 00c3a404 ["INT_ADD", "register:40f0:8", ["const:c3a404:8", "const:4:8"]]
- 00c3a404 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c3a688 ["INT_ADD", "register:40f0:8", ["const:c3a688:8", "const:4:8"]]
+ 00c3a688 ["CALL", null, ["callee:00c5cb80:8"]]
- 00c3a404 bytes 3b890094
+ 00c3a688 bytes 3e890094
- 00c3a424 ["INT_ADD", "register:40f0:8", ["const:c3a424:8", "const:4:8"]]
- 00c3a424 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c3a6a8 ["INT_ADD", "register:40f0:8", ["const:c3a6a8:8", "const:4:8"]]
+ 00c3a6a8 ["CALL", null, ["callee:00c5cb80:8"]]
- 00c3a424 bytes 33890094
+ 00c3a6a8 bytes 36890094
- 00c3a47c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3a47c ["INT_ADD", "register:40f0:8", ["const:c3a47c:8", "const:4:8"]]
- 00c3a47c ["CALLIND", null, ["register:0:8"]]
+ 00c3a700 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3a700 ["INT_ADD", "register:40f0:8", ["const:c3a700:8", "const:4:8"]]
+ 00c3a700 ["CALLIND", null, ["register:0:8"]]
- 00c3a47c bytes 00013fd6
+ 00c3a700 bytes 00013fd6
~~~


<a id="compare-bf0372f7b5cbb01357f9635308ce1e45"></a>

### [`00c3a56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a56c.md) → [`00c3a7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a7f0.md) FUN_00c3a7f0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3a5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a56c.md#insn-00c3a5b0) · [`00c3a5cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a56c.md#insn-00c3a5cc)
- 新版 [`00c3a834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a7f0.md#insn-00c3a834) · [`00c3a850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3a7f0.md#insn-00c3a850)

~~~diff
- 00c3a5b0 ["INT_ADD", "register:40f0:8", ["const:c3a5b0:8", "const:4:8"]]
- 00c3a5b0 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c3a834 ["INT_ADD", "register:40f0:8", ["const:c3a834:8", "const:4:8"]]
+ 00c3a834 ["CALL", null, ["callee:00c5cb80:8"]]
- 00c3a5b0 bytes d0880094
+ 00c3a834 bytes d3880094
- 00c3a5cc ["INT_ADD", "register:40f0:8", ["const:c3a5cc:8", "const:4:8"]]
- 00c3a5cc ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c3a850 ["INT_ADD", "register:40f0:8", ["const:c3a850:8", "const:4:8"]]
+ 00c3a850 ["CALL", null, ["callee:00c5cb80:8"]]
- 00c3a5cc bytes c9880094
+ 00c3a850 bytes cc880094
~~~


<a id="compare-6ce9f6802f3705d2165a7c365d1a8796"></a>

### [`00c3a8c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a8c8.md) → [`00c3ab4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ab4c.md) FUN_00c3ab4c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3a918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3a8c8.md#insn-00c3a918)
- 新版 [`00c3ab9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ab4c.md#insn-00c3ab9c)

~~~diff
- 00c3a918 ["INT_ADD", "register:40f0:8", ["const:c3a918:8", "const:4:8"]]
- 00c3a918 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c3ab9c ["INT_ADD", "register:40f0:8", ["const:c3ab9c:8", "const:4:8"]]
+ 00c3ab9c ["CALL", null, ["callee:00c5cb80:8"]]
- 00c3a918 bytes f6870094
+ 00c3ab9c bytes f9870094
~~~


<a id="compare-ef282ebe6d49312c367f00fd0bf09f7c"></a>

### [`00c3aa0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3aa0c.md) → [`00c3ac90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ac90.md) FUN_00c3ac90

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3aa50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3a/00c3aa0c.md#insn-00c3aa50)
- 新版 [`00c3acd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3a/00c3ac90.md#insn-00c3acd4)

~~~diff
- 00c3aa50 ["INT_ADD", "register:40f0:8", ["const:c3aa50:8", "const:4:8"]]
- 00c3aa50 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00c3acd4 ["INT_ADD", "register:40f0:8", ["const:c3acd4:8", "const:4:8"]]
+ 00c3acd4 ["CALL", null, ["callee:00c5cb80:8"]]
- 00c3aa50 bytes a8870094
+ 00c3acd4 bytes ab870094
~~~


<a id="compare-a38096db6d4364b3cb5e630bf4f3efbd"></a>

### [`00c3b0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b0d8.md) → [`00c3b35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b35c.md) FUN_00c3b35c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3b0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b0d8.md#insn-00c3b0fc) · [`00c3b138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b0d8.md#insn-00c3b138) · [`00c3b14c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b0d8.md#insn-00c3b14c)
- 新版 [`00c3b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b35c.md#insn-00c3b380) · [`00c3b3bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b35c.md#insn-00c3b3bc) · [`00c3b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b35c.md#insn-00c3b3d0)

~~~diff
- 00c3b0fc ["INT_ADD", "register:40f0:8", ["const:c3b0fc:8", "const:4:8"]]
- 00c3b0fc ["CALL", null, ["callee:00c59990:8"]]
+ 00c3b380 ["INT_ADD", "register:40f0:8", ["const:c3b380:8", "const:4:8"]]
+ 00c3b380 ["CALL", null, ["callee:00c59990:8"]]
- 00c3b0fc bytes 81790094
+ 00c3b380 bytes 84790094
- 00c3b138 ["INT_ADD", "register:40f0:8", ["const:c3b138:8", "const:4:8"]]
- 00c3b138 ["CALL", null, ["callee:00c59990:8"]]
+ 00c3b3bc ["INT_ADD", "register:40f0:8", ["const:c3b3bc:8", "const:4:8"]]
+ 00c3b3bc ["CALL", null, ["callee:00c59990:8"]]
- 00c3b138 bytes 72790094
+ 00c3b3bc bytes 75790094
- 00c3b14c ["INT_ADD", "register:40f0:8", ["const:c3b14c:8", "const:4:8"]]
- 00c3b14c ["CALL", null, ["callee:00c59990:8"]]
+ 00c3b3d0 ["INT_ADD", "register:40f0:8", ["const:c3b3d0:8", "const:4:8"]]
+ 00c3b3d0 ["CALL", null, ["callee:00c59990:8"]]
- 00c3b14c bytes 6d790094
+ 00c3b3d0 bytes 70790094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04964bad4e032a3dd48deecc6a9044db"></a>

### [`00c3b1a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b1a8.md) → [`00c3b42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b42c.md) FUN_00c3b42c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) [`00c427e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c42/00c427e0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) [`00c42a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c42/00c42a64.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3b1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b1a8.md#insn-00c3b1d8)
- 新版 [`00c3b45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b42c.md#insn-00c3b45c)

~~~diff
- 00c3b1d8 ["INT_ADD", "register:40f0:8", ["const:c3b1d8:8", "const:4:8"]]
- 00c3b1d8 ["CALL", null, ["callee:00c59380:8"]]
+ 00c3b45c ["INT_ADD", "register:40f0:8", ["const:c3b45c:8", "const:4:8"]]
+ 00c3b45c ["CALL", null, ["callee:00c59380:8"]]
- 00c3b1d8 bytes c6770094
+ 00c3b45c bytes c9770094
~~~


<a id="compare-cbd8078ecbb77c2cf6a0d9a22e42baa3"></a>

### [`00c3d0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d0f4.md) → [`00c3d378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md) FUN_00c3d378

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md)
- 新版 呼出元 2件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3d190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d0f4.md#insn-00c3d190) · [`00c3d20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d0f4.md#insn-00c3d20c) · [`00c3d22c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d0f4.md#insn-00c3d22c)
- 新版 [`00c3d414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md#insn-00c3d414) · [`00c3d490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md#insn-00c3d490) · [`00c3d4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d378.md#insn-00c3d4b0)

~~~diff
- 00c3d190 ["INT_ADD", "register:40f0:8", ["const:c3d190:8", "const:4:8"]]
- 00c3d190 ["CALL", null, ["callee:00c59270:8"]]
+ 00c3d414 ["INT_ADD", "register:40f0:8", ["const:c3d414:8", "const:4:8"]]
+ 00c3d414 ["CALL", null, ["callee:00c59270:8"]]
- 00c3d190 bytes 946f0094
+ 00c3d414 bytes 976f0094
- 00c3d20c ["INT_ADD", "register:40f0:8", ["const:c3d20c:8", "const:4:8"]]
- 00c3d20c ["CALL", null, ["callee:00c59990:8"]]
+ 00c3d490 ["INT_ADD", "register:40f0:8", ["const:c3d490:8", "const:4:8"]]
+ 00c3d490 ["CALL", null, ["callee:00c59990:8"]]
- 00c3d20c bytes 3d710094
+ 00c3d490 bytes 40710094
- 00c3d22c ["INT_ADD", "register:40f0:8", ["const:c3d22c:8", "const:4:8"]]
- 00c3d22c ["CALL", null, ["callee:00c59270:8"]]
+ 00c3d4b0 ["INT_ADD", "register:40f0:8", ["const:c3d4b0:8", "const:4:8"]]
+ 00c3d4b0 ["CALL", null, ["callee:00c59270:8"]]
- 00c3d22c bytes 6d6f0094
+ 00c3d4b0 bytes 706f0094
~~~


<a id="compare-8bf72fb8fc2aba4b76b733e1288a90da"></a>

### [`00c3dcf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dcf8.md) → [`00c3df7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md) FUN_00c3df7c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c3bd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3bd5c.md) [`00c40e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40e0c.md) · 呼出先 4件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 2件 [`00c3bfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3bfe0.md) [`00c41090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41090.md) · 呼出先 4件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3dd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dcf8.md#insn-00c3dd40) · [`00c3dd54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dcf8.md#insn-00c3dd54) · [`00c3dd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3dcf8.md#insn-00c3dd5c)
- 新版 [`00c3dfc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md#insn-00c3dfc4) · [`00c3dfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md#insn-00c3dfd8) · [`00c3dfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3df7c.md#insn-00c3dfe0)

~~~diff
- 00c3dd40 ["INT_ADD", "register:40f0:8", ["const:c3dd40:8", "const:4:8"]]
- 00c3dd40 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c3dfc4 ["INT_ADD", "register:40f0:8", ["const:c3dfc4:8", "const:4:8"]]
+ 00c3dfc4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c3dd40 bytes 00750094
+ 00c3dfc4 bytes 03750094
- 00c3dd54 ["INT_ADD", "register:40f0:8", ["const:c3dd54:8", "const:4:8"]]
- 00c3dd54 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c3dfd8 ["INT_ADD", "register:40f0:8", ["const:c3dfd8:8", "const:4:8"]]
+ 00c3dfd8 ["CALL", null, ["callee:00c5c470:8"]]
- 00c3dd54 bytes 23790094
+ 00c3dfd8 bytes 26790094
- 00c3dd5c ["INT_ADD", "register:40f0:8", ["const:c3dd5c:8", "const:4:8"]]
- 00c3dd5c ["CALL", null, ["callee:00c5b350:8"]]
+ 00c3dfe0 ["INT_ADD", "register:40f0:8", ["const:c3dfe0:8", "const:4:8"]]
+ 00c3dfe0 ["CALL", null, ["callee:00c5b350:8"]]
- 00c3dd5c bytes d9740094
+ 00c3dfe0 bytes dc740094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e7638c68183866baaa354c958548681"></a>

### [`00c3e0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e0c0.md) → [`00c3e344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md) FUN_00c3e344

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c3b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3b/00c3b208.md) [`00c3d29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3d/00c3d29c.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md)
- 新版 呼出元 2件 [`00c3b48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3b/00c3b48c.md) [`00c3d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3d/00c3d520.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3e134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e0c0.md#insn-00c3e134) · [`00c3e15c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e0c0.md#insn-00c3e15c) · [`00c3e1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3e0c0.md#insn-00c3e1f0)
- 新版 [`00c3e3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md#insn-00c3e3b8) · [`00c3e3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md#insn-00c3e3e0) · [`00c3e474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3e/00c3e344.md#insn-00c3e474)

~~~diff
- 00c3e134 ["INT_ADD", "register:40f0:8", ["const:c3e134:8", "const:4:8"]]
- 00c3e134 ["CALL", null, ["callee:00c59990:8"]]
+ 00c3e3b8 ["INT_ADD", "register:40f0:8", ["const:c3e3b8:8", "const:4:8"]]
+ 00c3e3b8 ["CALL", null, ["callee:00c59990:8"]]
- 00c3e134 bytes 736d0094
+ 00c3e3b8 bytes 766d0094
- 00c3e15c ["INT_ADD", "register:40f0:8", ["const:c3e15c:8", "const:4:8"]]
- 00c3e15c ["CALL", null, ["callee:00c59270:8"]]
+ 00c3e3e0 ["INT_ADD", "register:40f0:8", ["const:c3e3e0:8", "const:4:8"]]
+ 00c3e3e0 ["CALL", null, ["callee:00c59270:8"]]
- 00c3e15c bytes a16b0094
+ 00c3e3e0 bytes a46b0094
- 00c3e1f0 ["INT_ADD", "register:40f0:8", ["const:c3e1f0:8", "const:4:8"]]
- 00c3e1f0 ["CALL", null, ["callee:00c59990:8"]]
+ 00c3e474 ["INT_ADD", "register:40f0:8", ["const:c3e474:8", "const:4:8"]]
+ 00c3e474 ["CALL", null, ["callee:00c59990:8"]]
- 00c3e1f0 bytes 446d0094
+ 00c3e474 bytes 476d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a51c2fad05dfd51122d8cbdc64c3580"></a>

### [`00c3edc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3edc0.md) → [`00c3f044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f044.md) FUN_00c3f044

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3ee10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3edc0.md#insn-00c3ee10) · [`00c3ee2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3edc0.md#insn-00c3ee2c) · [`00c3ee50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3e/00c3edc0.md#insn-00c3ee50)
- 新版 [`00c3f094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f044.md#insn-00c3f094) · [`00c3f0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f044.md#insn-00c3f0b0) · [`00c3f0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f044.md#insn-00c3f0d4)

~~~diff
- 00c3ee10 ["INT_ADD", "register:40f0:8", ["const:c3ee10:8", "const:4:8"]]
- 00c3ee10 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c3f094 ["INT_ADD", "register:40f0:8", ["const:c3f094:8", "const:4:8"]]
+ 00c3f094 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c3ee10 bytes cc700094
+ 00c3f094 bytes cf700094
- 00c3ee2c ["INT_ADD", "register:40f0:8", ["const:c3ee2c:8", "const:4:8"]]
- 00c3ee2c ["CALL", null, ["callee:00c59330:8"]]
+ 00c3f0b0 ["INT_ADD", "register:40f0:8", ["const:c3f0b0:8", "const:4:8"]]
+ 00c3f0b0 ["CALL", null, ["callee:00c59330:8"]]
- 00c3ee2c bytes 9d680094
+ 00c3f0b0 bytes a0680094
- 00c3ee50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3ee50 ["INT_ADD", "register:40f0:8", ["const:c3ee50:8", "const:4:8"]]
- 00c3ee50 ["CALLIND", null, ["register:0:8"]]
+ 00c3f0d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3f0d4 ["INT_ADD", "register:40f0:8", ["const:c3f0d4:8", "const:4:8"]]
+ 00c3f0d4 ["CALLIND", null, ["register:0:8"]]
- 00c3ee50 bytes 00013fd6
+ 00c3f0d4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cfe4afb79c6d24587fab640fe8134af1"></a>

### [`00c3f30c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f30c.md) → [`00c3f590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f590.md) FUN_00c3f590

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3f35c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f30c.md#insn-00c3f35c) · [`00c3f378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f30c.md#insn-00c3f378) · [`00c3f39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f30c.md#insn-00c3f39c)
- 新版 [`00c3f5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f590.md#insn-00c3f5e0) · [`00c3f5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f590.md#insn-00c3f5fc) · [`00c3f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f590.md#insn-00c3f620)

~~~diff
- 00c3f35c ["INT_ADD", "register:40f0:8", ["const:c3f35c:8", "const:4:8"]]
- 00c3f35c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c3f5e0 ["INT_ADD", "register:40f0:8", ["const:c3f5e0:8", "const:4:8"]]
+ 00c3f5e0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c3f35c bytes 796f0094
+ 00c3f5e0 bytes 7c6f0094
- 00c3f378 ["INT_ADD", "register:40f0:8", ["const:c3f378:8", "const:4:8"]]
- 00c3f378 ["CALL", null, ["callee:00c59330:8"]]
+ 00c3f5fc ["INT_ADD", "register:40f0:8", ["const:c3f5fc:8", "const:4:8"]]
+ 00c3f5fc ["CALL", null, ["callee:00c59330:8"]]
- 00c3f378 bytes 4a670094
+ 00c3f5fc bytes 4d670094
- 00c3f39c ["INT_ADD", "register:40f0:8", ["const:c3f39c:8", "const:4:8"]]
- 00c3f39c ["CALL", null, ["callee:00c5c470:8"]]
+ 00c3f620 ["INT_ADD", "register:40f0:8", ["const:c3f620:8", "const:4:8"]]
+ 00c3f620 ["CALL", null, ["callee:00c5c470:8"]]
- 00c3f39c bytes 91730094
+ 00c3f620 bytes 94730094
~~~


<a id="compare-822af158a2e37d1b8c5917ebbc753a9f"></a>

### [`00c3f3b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f3b8.md) → [`00c3f63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f63c.md) FUN_00c3f63c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c3f3ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f3b8.md#insn-00c3f3ec) · [`00c3f410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f3b8.md#insn-00c3f410) · [`00c3f45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f3b8.md#insn-00c3f45c)
- 新版 [`00c3f670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f63c.md#insn-00c3f670) · [`00c3f694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f63c.md#insn-00c3f694) · [`00c3f6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f63c.md#insn-00c3f6e0)

~~~diff
- 00c3f3ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3f3ec ["INT_ADD", "register:40f0:8", ["const:c3f3ec:8", "const:4:8"]]
- 00c3f3ec ["CALLIND", null, ["register:0:8"]]
+ 00c3f670 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3f670 ["INT_ADD", "register:40f0:8", ["const:c3f670:8", "const:4:8"]]
+ 00c3f670 ["CALLIND", null, ["register:0:8"]]
- 00c3f3ec bytes 00013fd6
+ 00c3f670 bytes 00013fd6
- 00c3f410 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c3f410 ["INT_ADD", "register:40f0:8", ["const:c3f410:8", "const:4:8"]]
- 00c3f410 ["CALLIND", null, ["register:0:8"]]
+ 00c3f694 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c3f694 ["INT_ADD", "register:40f0:8", ["const:c3f694:8", "const:4:8"]]
+ 00c3f694 ["CALLIND", null, ["register:0:8"]]
- 00c3f410 bytes 00013fd6
+ 00c3f694 bytes 00013fd6
- 00c3f45c ["INT_ADD", "register:40f0:8", ["const:c3f45c:8", "const:4:8"]]
- 00c3f45c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c3f6e0 ["INT_ADD", "register:40f0:8", ["const:c3f6e0:8", "const:4:8"]]
+ 00c3f6e0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c3f45c bytes 396f0094
+ 00c3f6e0 bytes 3c6f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9722b2ff91efb516d93115529d1f84a0"></a>

### [`00c40a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40a00.md) → [`00c40c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md) FUN_00c40c84

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c3fbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fbcc.md) · 呼出先 4件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c3fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md) · 呼出先 4件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40a00.md#insn-00c40a48) · [`00c40a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40a00.md#insn-00c40a5c) · [`00c40a64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40a00.md#insn-00c40a64)
- 新版 [`00c40ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md#insn-00c40ccc) · [`00c40ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md#insn-00c40ce0) · [`00c40ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40c84.md#insn-00c40ce8)

~~~diff
- 00c40a48 ["INT_ADD", "register:40f0:8", ["const:c40a48:8", "const:4:8"]]
- 00c40a48 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c40ccc ["INT_ADD", "register:40f0:8", ["const:c40ccc:8", "const:4:8"]]
+ 00c40ccc ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c40a48 bytes be690094
+ 00c40ccc bytes c1690094
- 00c40a5c ["INT_ADD", "register:40f0:8", ["const:c40a5c:8", "const:4:8"]]
- 00c40a5c ["CALL", null, ["callee:00c5c470:8"]]
+ 00c40ce0 ["INT_ADD", "register:40f0:8", ["const:c40ce0:8", "const:4:8"]]
+ 00c40ce0 ["CALL", null, ["callee:00c5c470:8"]]
- 00c40a5c bytes e16d0094
+ 00c40ce0 bytes e46d0094
- 00c40a64 ["INT_ADD", "register:40f0:8", ["const:c40a64:8", "const:4:8"]]
- 00c40a64 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c40ce8 ["INT_ADD", "register:40f0:8", ["const:c40ce8:8", "const:4:8"]]
+ 00c40ce8 ["CALL", null, ["callee:00c5b350:8"]]
- 00c40a64 bytes 97690094
+ 00c40ce8 bytes 9a690094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4cc87fb087ace8f2e485bb582586d389"></a>

### [`00c40b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40b84.md) → [`00c40e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40e08.md) FUN_00c40e08

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40b84.md#insn-00c40bd0)
- 新版 [`00c40e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40e08.md#insn-00c40e54)

~~~diff
- 00c40bd0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c40bd0 ["INT_ADD", "register:40f0:8", ["const:c40bd0:8", "const:4:8"]]
- 00c40bd0 ["CALLIND", null, ["register:0:8"]]
+ 00c40e54 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c40e54 ["INT_ADD", "register:40f0:8", ["const:c40e54:8", "const:4:8"]]
+ 00c40e54 ["CALLIND", null, ["register:0:8"]]
- 00c40bd0 bytes 20013fd6
+ 00c40e54 bytes 20013fd6
~~~


<a id="compare-9a05cdde5fb505fb41ce9a1cd2beb24c"></a>

### [`00c40c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40c08.md) → [`00c40e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40e8c.md) FUN_00c40e8c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40c08.md#insn-00c40c54)
- 新版 [`00c40ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40e8c.md#insn-00c40ed8)

~~~diff
- 00c40c54 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c40c54 ["INT_ADD", "register:40f0:8", ["const:c40c54:8", "const:4:8"]]
- 00c40c54 ["CALLIND", null, ["register:0:8"]]
+ 00c40ed8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c40ed8 ["INT_ADD", "register:40f0:8", ["const:c40ed8:8", "const:4:8"]]
+ 00c40ed8 ["CALLIND", null, ["register:0:8"]]
- 00c40c54 bytes 20013fd6
+ 00c40ed8 bytes 20013fd6
~~~


<a id="compare-b8a4f71404cd7732d473502a03ded9c5"></a>

### [`00c40c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40c8c.md) → [`00c40f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40f10.md) FUN_00c40f10

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40c8c.md#insn-00c40cd8)
- 新版 [`00c40f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40f10.md#insn-00c40f5c)

~~~diff
- 00c40cd8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c40cd8 ["INT_ADD", "register:40f0:8", ["const:c40cd8:8", "const:4:8"]]
- 00c40cd8 ["CALLIND", null, ["register:0:8"]]
+ 00c40f5c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c40f5c ["INT_ADD", "register:40f0:8", ["const:c40f5c:8", "const:4:8"]]
+ 00c40f5c ["CALLIND", null, ["register:0:8"]]
- 00c40cd8 bytes 20013fd6
+ 00c40f5c bytes 20013fd6
~~~


<a id="compare-3e5a8f3ea697a449e3b26e7e35bd7d45"></a>

### [`00c40d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40d10.md) → [`00c40f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40f94.md) FUN_00c40f94

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40d10.md#insn-00c40d44)
- 新版 [`00c40fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40f94.md#insn-00c40fc8)

~~~diff
- 00c40d44 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c40d44 ["INT_ADD", "register:40f0:8", ["const:c40d44:8", "const:4:8"]]
- 00c40d44 ["CALLIND", null, ["register:0:8"]]
+ 00c40fc8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c40fc8 ["INT_ADD", "register:40f0:8", ["const:c40fc8:8", "const:4:8"]]
+ 00c40fc8 ["CALLIND", null, ["register:0:8"]]
- 00c40d44 bytes 20013fd6
+ 00c40fc8 bytes 20013fd6
~~~


<a id="compare-60078436e3d3a8e618bcb410c540c100"></a>

### [`00c40d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40d64.md) → [`00c40fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40fe8.md) FUN_00c40fe8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40d64.md#insn-00c40d94)
- 新版 [`00c41018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40fe8.md#insn-00c41018)

~~~diff
- 00c40d94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c40d94 ["INT_ADD", "register:40f0:8", ["const:c40d94:8", "const:4:8"]]
- 00c40d94 ["CALLIND", null, ["register:0:8"]]
+ 00c41018 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c41018 ["INT_ADD", "register:40f0:8", ["const:c41018:8", "const:4:8"]]
+ 00c41018 ["CALLIND", null, ["register:0:8"]]
- 00c40d94 bytes 00013fd6
+ 00c41018 bytes 00013fd6
~~~


<a id="compare-e30e5c2c25a77592579916ad2230afab"></a>

### [`00c40db4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40db4.md) → [`00c41038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41038.md) FUN_00c41038

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c40de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c40db4.md#insn-00c40de4)
- 新版 [`00c41068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c41/00c41038.md#insn-00c41068)

~~~diff
- 00c40de4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c40de4 ["INT_ADD", "register:40f0:8", ["const:c40de4:8", "const:4:8"]]
- 00c40de4 ["CALLIND", null, ["register:0:8"]]
+ 00c41068 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c41068 ["INT_ADD", "register:40f0:8", ["const:c41068:8", "const:4:8"]]
+ 00c41068 ["CALLIND", null, ["register:0:8"]]
- 00c40de4 bytes 00013fd6
+ 00c41068 bytes 00013fd6
~~~


<a id="compare-8ee647b3542abbce205c9d04bb61c06c"></a>

### [`00c44e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44e3c.md) → [`00c450c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c450c0.md) FUN_00c450c0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c44eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44e3c.md#insn-00c44eb0) · [`00c44ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44e3c.md#insn-00c44ed4) · [`00c44f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c44e3c.md#insn-00c44f10)
- 新版 [`00c45134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c450c0.md#insn-00c45134) · [`00c45158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c450c0.md#insn-00c45158) · [`00c45194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c450c0.md#insn-00c45194)

~~~diff
- 00c44eb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c44eb0 ["INT_ADD", "register:40f0:8", ["const:c44eb0:8", "const:4:8"]]
- 00c44eb0 ["CALLIND", null, ["register:0:8"]]
+ 00c45134 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c45134 ["INT_ADD", "register:40f0:8", ["const:c45134:8", "const:4:8"]]
+ 00c45134 ["CALLIND", null, ["register:0:8"]]
- 00c44eb0 bytes 00013fd6
+ 00c45134 bytes 00013fd6
- 00c44ed4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c44ed4 ["INT_ADD", "register:40f0:8", ["const:c44ed4:8", "const:4:8"]]
- 00c44ed4 ["CALLIND", null, ["register:0:8"]]
+ 00c45158 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c45158 ["INT_ADD", "register:40f0:8", ["const:c45158:8", "const:4:8"]]
+ 00c45158 ["CALLIND", null, ["register:0:8"]]
- 00c44ed4 bytes 00013fd6
+ 00c45158 bytes 00013fd6
- 00c44f10 ["INT_ADD", "register:40f0:8", ["const:c44f10:8", "const:4:8"]]
- 00c44f10 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c45194 ["INT_ADD", "register:40f0:8", ["const:c45194:8", "const:4:8"]]
+ 00c45194 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c44f10 bytes 8c580094
+ 00c45194 bytes 8f580094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55423c7161fc0bfef0325a97f5c1fb82"></a>

### [`00c45410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45410.md) → [`00c45694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45694.md) FUN_00c45694

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c45460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45410.md#insn-00c45460) · [`00c4547c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45410.md#insn-00c4547c) · [`00c454b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45410.md#insn-00c454b8)
- 新版 [`00c456e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45694.md#insn-00c456e4) · [`00c45700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45694.md#insn-00c45700) · [`00c4573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45694.md#insn-00c4573c)

~~~diff
- 00c45460 ["INT_ADD", "register:40f0:8", ["const:c45460:8", "const:4:8"]]
- 00c45460 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c456e4 ["INT_ADD", "register:40f0:8", ["const:c456e4:8", "const:4:8"]]
+ 00c456e4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c45460 bytes 38570094
+ 00c456e4 bytes 3b570094
- 00c4547c ["INT_ADD", "register:40f0:8", ["const:c4547c:8", "const:4:8"]]
- 00c4547c ["CALL", null, ["callee:00c59330:8"]]
+ 00c45700 ["INT_ADD", "register:40f0:8", ["const:c45700:8", "const:4:8"]]
+ 00c45700 ["CALL", null, ["callee:00c59330:8"]]
- 00c4547c bytes 094f0094
+ 00c45700 bytes 0c4f0094
- 00c454b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c454b8 ["INT_ADD", "register:40f0:8", ["const:c454b8:8", "const:4:8"]]
- 00c454b8 ["CALLIND", null, ["register:0:8"]]
+ 00c4573c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4573c ["INT_ADD", "register:40f0:8", ["const:c4573c:8", "const:4:8"]]
+ 00c4573c ["CALLIND", null, ["register:0:8"]]
- 00c454b8 bytes 00013fd6
+ 00c4573c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d2ba26cdbf00351d8a2e31278ade68b"></a>

### [`00c455f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c455f8.md) → [`00c4587c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c4587c.md) FUN_00c4587c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c45644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c455f8.md#insn-00c45644) · [`00c45668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c455f8.md#insn-00c45668) · [`00c456ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c455f8.md#insn-00c456ac)
- 新版 [`00c458c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c4587c.md#insn-00c458c8) · [`00c458ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c4587c.md#insn-00c458ec) · [`00c45930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c4587c.md#insn-00c45930)

~~~diff
- 00c45644 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45644 ["INT_ADD", "register:40f0:8", ["const:c45644:8", "const:4:8"]]
- 00c45644 ["CALLIND", null, ["register:0:8"]]
+ 00c458c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c458c8 ["INT_ADD", "register:40f0:8", ["const:c458c8:8", "const:4:8"]]
+ 00c458c8 ["CALLIND", null, ["register:0:8"]]
- 00c45644 bytes 00013fd6
+ 00c458c8 bytes 00013fd6
- 00c45668 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45668 ["INT_ADD", "register:40f0:8", ["const:c45668:8", "const:4:8"]]
- 00c45668 ["CALLIND", null, ["register:0:8"]]
+ 00c458ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c458ec ["INT_ADD", "register:40f0:8", ["const:c458ec:8", "const:4:8"]]
+ 00c458ec ["CALLIND", null, ["register:0:8"]]
- 00c45668 bytes 00013fd6
+ 00c458ec bytes 00013fd6
- 00c456ac ["INT_ADD", "register:40f0:8", ["const:c456ac:8", "const:4:8"]]
- 00c456ac ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c45930 ["INT_ADD", "register:40f0:8", ["const:c45930:8", "const:4:8"]]
+ 00c45930 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c456ac bytes a5560094
+ 00c45930 bytes a8560094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-811d936b403898b0d31a27b360e5c01d"></a>

### [`00c457e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c457e0.md) → [`00c45a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45a64.md) FUN_00c45a64

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c45828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c457e0.md#insn-00c45828) · [`00c4584c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c457e0.md#insn-00c4584c) · [`00c45888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c457e0.md#insn-00c45888)
- 新版 [`00c45aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45a64.md#insn-00c45aac) · [`00c45ad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45a64.md#insn-00c45ad0) · [`00c45b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45a64.md#insn-00c45b0c)

~~~diff
- 00c45828 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45828 ["INT_ADD", "register:40f0:8", ["const:c45828:8", "const:4:8"]]
- 00c45828 ["CALLIND", null, ["register:0:8"]]
+ 00c45aac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c45aac ["INT_ADD", "register:40f0:8", ["const:c45aac:8", "const:4:8"]]
+ 00c45aac ["CALLIND", null, ["register:0:8"]]
- 00c45828 bytes 00013fd6
+ 00c45aac bytes 00013fd6
- 00c4584c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4584c ["INT_ADD", "register:40f0:8", ["const:c4584c:8", "const:4:8"]]
- 00c4584c ["CALLIND", null, ["register:0:8"]]
+ 00c45ad0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c45ad0 ["INT_ADD", "register:40f0:8", ["const:c45ad0:8", "const:4:8"]]
+ 00c45ad0 ["CALLIND", null, ["register:0:8"]]
- 00c4584c bytes 00013fd6
+ 00c45ad0 bytes 00013fd6
- 00c45888 ["INT_ADD", "register:40f0:8", ["const:c45888:8", "const:4:8"]]
- 00c45888 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c45b0c ["INT_ADD", "register:40f0:8", ["const:c45b0c:8", "const:4:8"]]
+ 00c45b0c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c45888 bytes 2e560094
+ 00c45b0c bytes 31560094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-35efaa7e51ae705edadd160f5b4e0053"></a>

### [`00c45b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45b40.md) → [`00c45dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45dc4.md) FUN_00c45dc4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c45b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45b40.md#insn-00c45b8c) · [`00c45bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45b40.md#insn-00c45bb0) · [`00c45bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45b40.md#insn-00c45bf4)
- 新版 [`00c45e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45dc4.md#insn-00c45e10) · [`00c45e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45dc4.md#insn-00c45e34) · [`00c45e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c45/00c45dc4.md#insn-00c45e78)

~~~diff
- 00c45b8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45b8c ["INT_ADD", "register:40f0:8", ["const:c45b8c:8", "const:4:8"]]
- 00c45b8c ["CALLIND", null, ["register:0:8"]]
+ 00c45e10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c45e10 ["INT_ADD", "register:40f0:8", ["const:c45e10:8", "const:4:8"]]
+ 00c45e10 ["CALLIND", null, ["register:0:8"]]
- 00c45b8c bytes 00013fd6
+ 00c45e10 bytes 00013fd6
- 00c45bb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c45bb0 ["INT_ADD", "register:40f0:8", ["const:c45bb0:8", "const:4:8"]]
- 00c45bb0 ["CALLIND", null, ["register:0:8"]]
+ 00c45e34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c45e34 ["INT_ADD", "register:40f0:8", ["const:c45e34:8", "const:4:8"]]
+ 00c45e34 ["CALLIND", null, ["register:0:8"]]
- 00c45bb0 bytes 00013fd6
+ 00c45e34 bytes 00013fd6
- 00c45bf4 ["INT_ADD", "register:40f0:8", ["const:c45bf4:8", "const:4:8"]]
- 00c45bf4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c45e78 ["INT_ADD", "register:40f0:8", ["const:c45e78:8", "const:4:8"]]
+ 00c45e78 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c45bf4 bytes 53550094
+ 00c45e78 bytes 56550094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf4541b64a82136b3b1983a5c85416fc"></a>

### [`00c45e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45e74.md) → [`00c460f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md) FUN_00c460f8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c45ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45e74.md#insn-00c45ec4) · [`00c45f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45e74.md#insn-00c45f10) · [`00c45f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45e74.md#insn-00c45f70)
- 新版 [`00c46148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md#insn-00c46148) · [`00c46194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md#insn-00c46194) · [`00c461f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md#insn-00c461f4)

~~~diff
- 00c45ec4 ["INT_ADD", "register:40f0:8", ["const:c45ec4:8", "const:4:8"]]
- 00c45ec4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c46148 ["INT_ADD", "register:40f0:8", ["const:c46148:8", "const:4:8"]]
+ 00c46148 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c45ec4 bytes 9f540094
+ 00c46148 bytes a2540094
- 00c45f10 ["INT_ADD", "register:40f0:8", ["const:c45f10:8", "const:4:8"]]
- 00c45f10 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c46194 ["INT_ADD", "register:40f0:8", ["const:c46194:8", "const:4:8"]]
+ 00c46194 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c45f10 bytes 8c540094
+ 00c46194 bytes 8f540094
- 00c45f70 ["INT_ADD", "register:40f0:8", ["const:c45f70:8", "const:4:8"]]
- 00c45f70 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c461f4 ["INT_ADD", "register:40f0:8", ["const:c461f4:8", "const:4:8"]]
+ 00c461f4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c45f70 bytes 74540094
+ 00c461f4 bytes 77540094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ae8faf85f81142150b2463eaae49548c"></a>

### [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) → [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) FUN_00c46458

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 15件 [`00c45e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c45/00c45e74.md) [`00c465dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c465dc.md) [`00c46708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46708.md) [`00c49b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49b00.md) [`00c49f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49f50.md) · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 15件 [`00c460f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c460f8.md) [`00c46860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md) [`00c4698c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md) [`00c49d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d84.md) [`00c4a1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md) · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c46264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md#insn-00c46264) · [`00c462b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md#insn-00c462b4) · [`00c462d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md#insn-00c462d8)
- 新版 [`00c464e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md#insn-00c464e8) · [`00c46538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md#insn-00c46538) · [`00c4655c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md#insn-00c4655c)

~~~diff
- 00c46264 ["INT_ADD", "register:40f0:8", ["const:c46264:8", "const:4:8"]]
- 00c46264 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c464e8 ["INT_ADD", "register:40f0:8", ["const:c464e8:8", "const:4:8"]]
+ 00c464e8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c46264 bytes b7530094
+ 00c464e8 bytes ba530094
- 00c462b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c462b4 ["INT_ADD", "register:40f0:8", ["const:c462b4:8", "const:4:8"]]
- 00c462b4 ["CALLIND", null, ["register:0:8"]]
+ 00c46538 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c46538 ["INT_ADD", "register:40f0:8", ["const:c46538:8", "const:4:8"]]
+ 00c46538 ["CALLIND", null, ["register:0:8"]]
- 00c462b4 bytes 00013fd6
+ 00c46538 bytes 00013fd6
- 00c462d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c462d8 ["INT_ADD", "register:40f0:8", ["const:c462d8:8", "const:4:8"]]
- 00c462d8 ["CALLIND", null, ["register:0:8"]]
+ 00c4655c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4655c ["INT_ADD", "register:40f0:8", ["const:c4655c:8", "const:4:8"]]
+ 00c4655c ["CALLIND", null, ["register:0:8"]]
- 00c462d8 bytes 00013fd6
+ 00c4655c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a53352c60c96745b934cebda08e92725"></a>

### [`00c46404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46404.md) → [`00c46688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46688.md) FUN_00c46688

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c46450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46404.md#insn-00c46450) · [`00c4649c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46404.md#insn-00c4649c) · [`00c46500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46404.md#insn-00c46500)
- 新版 [`00c466d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46688.md#insn-00c466d4) · [`00c46720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46688.md#insn-00c46720) · [`00c46784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46688.md#insn-00c46784)

~~~diff
- 00c46450 ["INT_ADD", "register:40f0:8", ["const:c46450:8", "const:4:8"]]
- 00c46450 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c466d4 ["INT_ADD", "register:40f0:8", ["const:c466d4:8", "const:4:8"]]
+ 00c466d4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c46450 bytes 3c530094
+ 00c466d4 bytes 3f530094
- 00c4649c ["INT_ADD", "register:40f0:8", ["const:c4649c:8", "const:4:8"]]
- 00c4649c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c46720 ["INT_ADD", "register:40f0:8", ["const:c46720:8", "const:4:8"]]
+ 00c46720 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4649c bytes 29530094
+ 00c46720 bytes 2c530094
- 00c46500 ["INT_ADD", "register:40f0:8", ["const:c46500:8", "const:4:8"]]
- 00c46500 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c46784 ["INT_ADD", "register:40f0:8", ["const:c46784:8", "const:4:8"]]
+ 00c46784 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c46500 bytes 10530094
+ 00c46784 bytes 13530094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd4db3c7be82d46de0113f6efcb88db7"></a>

### [`00c465dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c465dc.md) → [`00c46860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md) FUN_00c46860

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c46608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c465dc.md#insn-00c46608) · [`00c4662c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c465dc.md#insn-00c4662c) · [`00c46664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c465dc.md#insn-00c46664)
- 新版 [`00c4688c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md#insn-00c4688c) · [`00c468b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md#insn-00c468b0) · [`00c468e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46860.md#insn-00c468e8)

~~~diff
- 00c46608 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c46608 ["INT_ADD", "register:40f0:8", ["const:c46608:8", "const:4:8"]]
- 00c46608 ["CALLIND", null, ["register:0:8"]]
+ 00c4688c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4688c ["INT_ADD", "register:40f0:8", ["const:c4688c:8", "const:4:8"]]
+ 00c4688c ["CALLIND", null, ["register:0:8"]]
- 00c46608 bytes 00013fd6
+ 00c4688c bytes 00013fd6
- 00c4662c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4662c ["INT_ADD", "register:40f0:8", ["const:c4662c:8", "const:4:8"]]
- 00c4662c ["CALLIND", null, ["register:0:8"]]
+ 00c468b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c468b0 ["INT_ADD", "register:40f0:8", ["const:c468b0:8", "const:4:8"]]
+ 00c468b0 ["CALLIND", null, ["register:0:8"]]
- 00c4662c bytes 00013fd6
+ 00c468b0 bytes 00013fd6
- 00c46664 ["INT_ADD", "register:40f0:8", ["const:c46664:8", "const:4:8"]]
- 00c46664 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c468e8 ["INT_ADD", "register:40f0:8", ["const:c468e8:8", "const:4:8"]]
+ 00c468e8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c46664 bytes b7520094
+ 00c468e8 bytes ba520094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a19d335b4d57171ce9647406b7400bae"></a>

### [`00c46708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46708.md) → [`00c4698c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md) FUN_00c4698c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c46758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46708.md#insn-00c46758) · [`00c4678c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46708.md#insn-00c4678c) · [`00c467b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46708.md#insn-00c467b0)
- 新版 [`00c469dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md#insn-00c469dc) · [`00c46a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md#insn-00c46a10) · [`00c46a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c4698c.md#insn-00c46a34)

~~~diff
- 00c46758 ["INT_ADD", "register:40f0:8", ["const:c46758:8", "const:4:8"]]
- 00c46758 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c469dc ["INT_ADD", "register:40f0:8", ["const:c469dc:8", "const:4:8"]]
+ 00c469dc ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c46758 bytes 7a520094
+ 00c469dc bytes 7d520094
- 00c4678c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4678c ["INT_ADD", "register:40f0:8", ["const:c4678c:8", "const:4:8"]]
- 00c4678c ["CALLIND", null, ["register:0:8"]]
+ 00c46a10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c46a10 ["INT_ADD", "register:40f0:8", ["const:c46a10:8", "const:4:8"]]
+ 00c46a10 ["CALLIND", null, ["register:0:8"]]
- 00c4678c bytes 00013fd6
+ 00c46a10 bytes 00013fd6
- 00c467b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c467b0 ["INT_ADD", "register:40f0:8", ["const:c467b0:8", "const:4:8"]]
- 00c467b0 ["CALLIND", null, ["register:0:8"]]
+ 00c46a34 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c46a34 ["INT_ADD", "register:40f0:8", ["const:c46a34:8", "const:4:8"]]
+ 00c46a34 ["CALLIND", null, ["register:0:8"]]
- 00c467b0 bytes 00013fd6
+ 00c46a34 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-585499ca0c3deb0e7a3554d503d289c5"></a>

### [`00c468e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c468e8.md) → [`00c46b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46b6c.md) FUN_00c46b6c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c46930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c468e8.md#insn-00c46930) · [`00c46954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c468e8.md#insn-00c46954) · [`00c46990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c468e8.md#insn-00c46990)
- 新版 [`00c46bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46b6c.md#insn-00c46bb4) · [`00c46bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46b6c.md#insn-00c46bd8) · [`00c46c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46b6c.md#insn-00c46c14)

~~~diff
- 00c46930 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c46930 ["INT_ADD", "register:40f0:8", ["const:c46930:8", "const:4:8"]]
- 00c46930 ["CALLIND", null, ["register:0:8"]]
+ 00c46bb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c46bb4 ["INT_ADD", "register:40f0:8", ["const:c46bb4:8", "const:4:8"]]
+ 00c46bb4 ["CALLIND", null, ["register:0:8"]]
- 00c46930 bytes 00013fd6
+ 00c46bb4 bytes 00013fd6
- 00c46954 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c46954 ["INT_ADD", "register:40f0:8", ["const:c46954:8", "const:4:8"]]
- 00c46954 ["CALLIND", null, ["register:0:8"]]
+ 00c46bd8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c46bd8 ["INT_ADD", "register:40f0:8", ["const:c46bd8:8", "const:4:8"]]
+ 00c46bd8 ["CALLIND", null, ["register:0:8"]]
- 00c46954 bytes 00013fd6
+ 00c46bd8 bytes 00013fd6
- 00c46990 ["INT_ADD", "register:40f0:8", ["const:c46990:8", "const:4:8"]]
- 00c46990 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c46c14 ["INT_ADD", "register:40f0:8", ["const:c46c14:8", "const:4:8"]]
+ 00c46c14 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c46990 bytes ec510094
+ 00c46c14 bytes ef510094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-32e417b61f9f4e72e1bbe79f9e8593b6"></a>

### [`00c46d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46d94.md) → [`00c47018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47018.md) FUN_00c47018

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c46de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46d94.md#insn-00c46de8) · [`00c46e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46d94.md#insn-00c46e04) · [`00c46e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c46d94.md#insn-00c46e44)
- 新版 [`00c4706c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47018.md#insn-00c4706c) · [`00c47088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47018.md#insn-00c47088) · [`00c470c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c47018.md#insn-00c470c8)

~~~diff
- 00c46de8 ["INT_ADD", "register:40f0:8", ["const:c46de8:8", "const:4:8"]]
- 00c46de8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4706c ["INT_ADD", "register:40f0:8", ["const:c4706c:8", "const:4:8"]]
+ 00c4706c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c46de8 bytes d6500094
+ 00c4706c bytes d9500094
- 00c46e04 ["INT_ADD", "register:40f0:8", ["const:c46e04:8", "const:4:8"]]
- 00c46e04 ["CALL", null, ["callee:00c59330:8"]]
+ 00c47088 ["INT_ADD", "register:40f0:8", ["const:c47088:8", "const:4:8"]]
+ 00c47088 ["CALL", null, ["callee:00c59330:8"]]
- 00c46e04 bytes a7480094
+ 00c47088 bytes aa480094
- 00c46e44 ["INT_ADD", "register:40f0:8", ["const:c46e44:8", "const:4:8"]]
- 00c46e44 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c470c8 ["INT_ADD", "register:40f0:8", ["const:c470c8:8", "const:4:8"]]
+ 00c470c8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c46e44 bytes bf500094
+ 00c470c8 bytes c2500094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22a24d5abeeadbb2e214a8f0b8ed3227"></a>

### [`00c470d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c470d8.md) → [`00c4735c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4735c.md) FUN_00c4735c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4712c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c470d8.md#insn-00c4712c) · [`00c47148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c470d8.md#insn-00c47148) · [`00c4718c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c470d8.md#insn-00c4718c)
- 新版 [`00c473b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4735c.md#insn-00c473b0) · [`00c473cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4735c.md#insn-00c473cc) · [`00c47410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c47/00c4735c.md#insn-00c47410)

~~~diff
- 00c4712c ["INT_ADD", "register:40f0:8", ["const:c4712c:8", "const:4:8"]]
- 00c4712c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c473b0 ["INT_ADD", "register:40f0:8", ["const:c473b0:8", "const:4:8"]]
+ 00c473b0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4712c bytes 05500094
+ 00c473b0 bytes 08500094
- 00c47148 ["INT_ADD", "register:40f0:8", ["const:c47148:8", "const:4:8"]]
- 00c47148 ["CALL", null, ["callee:00c59330:8"]]
+ 00c473cc ["INT_ADD", "register:40f0:8", ["const:c473cc:8", "const:4:8"]]
+ 00c473cc ["CALL", null, ["callee:00c59330:8"]]
- 00c47148 bytes d6470094
+ 00c473cc bytes d9470094
- 00c4718c ["INT_ADD", "register:40f0:8", ["const:c4718c:8", "const:4:8"]]
- 00c4718c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c47410 ["INT_ADD", "register:40f0:8", ["const:c47410:8", "const:4:8"]]
+ 00c47410 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4718c bytes ed4f0094
+ 00c47410 bytes f04f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-297e112608da1f47c1f473fed85cb296"></a>

### [`00c47e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47e7c.md) → [`00c48100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48100.md) FUN_00c48100

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c47edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47e7c.md#insn-00c47edc) · [`00c47f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47e7c.md#insn-00c47f34) · [`00c47f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c47/00c47e7c.md#insn-00c47f50)
- 新版 [`00c48160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48100.md#insn-00c48160) · [`00c481b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48100.md#insn-00c481b8) · [`00c481d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48100.md#insn-00c481d4)

~~~diff
- 00c47edc ["INT_ADD", "register:40f0:8", ["const:c47edc:8", "const:4:8"]]
- 00c47edc ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c48160 ["INT_ADD", "register:40f0:8", ["const:c48160:8", "const:4:8"]]
+ 00c48160 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c47edc bytes 994c0094
+ 00c48160 bytes 9c4c0094
- 00c47f34 ["INT_ADD", "register:40f0:8", ["const:c47f34:8", "const:4:8"]]
- 00c47f34 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c481b8 ["INT_ADD", "register:40f0:8", ["const:c481b8:8", "const:4:8"]]
+ 00c481b8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c47f34 bytes 834c0094
+ 00c481b8 bytes 864c0094
- 00c47f50 ["INT_ADD", "register:40f0:8", ["const:c47f50:8", "const:4:8"]]
- 00c47f50 ["CALL", null, ["callee:00c59330:8"]]
+ 00c481d4 ["INT_ADD", "register:40f0:8", ["const:c481d4:8", "const:4:8"]]
+ 00c481d4 ["CALL", null, ["callee:00c59330:8"]]
- 00c47f50 bytes 54440094
+ 00c481d4 bytes 57440094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88cd08c6d5085ee810c61dc0735883aa"></a>

### [`00c487b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c487b0.md) → [`00c48a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48a34.md) FUN_00c48a34

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c487f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c487b0.md#insn-00c487f4) · [`00c48830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c487b0.md#insn-00c48830) · [`00c48854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c48/00c487b0.md#insn-00c48854)
- 新版 [`00c48a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48a34.md#insn-00c48a78) · [`00c48ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48a34.md#insn-00c48ab4) · [`00c48ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c48/00c48a34.md#insn-00c48ad8)

~~~diff
- 00c487f4 ["INT_ADD", "register:40f0:8", ["const:c487f4:8", "const:4:8"]]
- 00c487f4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c48a78 ["INT_ADD", "register:40f0:8", ["const:c48a78:8", "const:4:8"]]
+ 00c48a78 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c487f4 bytes 534a0094
+ 00c48a78 bytes 564a0094
- 00c48830 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c48830 ["INT_ADD", "register:40f0:8", ["const:c48830:8", "const:4:8"]]
- 00c48830 ["CALLIND", null, ["register:0:8"]]
+ 00c48ab4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c48ab4 ["INT_ADD", "register:40f0:8", ["const:c48ab4:8", "const:4:8"]]
+ 00c48ab4 ["CALLIND", null, ["register:0:8"]]
- 00c48830 bytes 00013fd6
+ 00c48ab4 bytes 00013fd6
- 00c48854 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c48854 ["INT_ADD", "register:40f0:8", ["const:c48854:8", "const:4:8"]]
- 00c48854 ["CALLIND", null, ["register:0:8"]]
+ 00c48ad8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c48ad8 ["INT_ADD", "register:40f0:8", ["const:c48ad8:8", "const:4:8"]]
+ 00c48ad8 ["CALLIND", null, ["register:0:8"]]
- 00c48854 bytes 00013fd6
+ 00c48ad8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-38d1b4691d27a11023e1432f88c752d6"></a>

### [`00c4938c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c4938c.md) → [`00c49610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49610.md) FUN_00c49610

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c493d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c4938c.md#insn-00c493d4) · [`00c4943c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c4938c.md#insn-00c4943c) · [`00c49458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c4938c.md#insn-00c49458)
- 新版 [`00c49658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49610.md#insn-00c49658) · [`00c496c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49610.md#insn-00c496c0) · [`00c496dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49610.md#insn-00c496dc)

~~~diff
- 00c493d4 ["INT_ADD", "register:40f0:8", ["const:c493d4:8", "const:4:8"]]
- 00c493d4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c49658 ["INT_ADD", "register:40f0:8", ["const:c49658:8", "const:4:8"]]
+ 00c49658 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c493d4 bytes 5b470094
+ 00c49658 bytes 5e470094
- 00c4943c ["INT_ADD", "register:40f0:8", ["const:c4943c:8", "const:4:8"]]
- 00c4943c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c496c0 ["INT_ADD", "register:40f0:8", ["const:c496c0:8", "const:4:8"]]
+ 00c496c0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4943c bytes 41470094
+ 00c496c0 bytes 44470094
- 00c49458 ["INT_ADD", "register:40f0:8", ["const:c49458:8", "const:4:8"]]
- 00c49458 ["CALL", null, ["callee:00c59330:8"]]
+ 00c496dc ["INT_ADD", "register:40f0:8", ["const:c496dc:8", "const:4:8"]]
+ 00c496dc ["CALL", null, ["callee:00c59330:8"]]
- 00c49458 bytes 123f0094
+ 00c496dc bytes 153f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-552757145fc48a2e3f461c7e0100aeb6"></a>

### [`00c4957c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c4957c.md) → [`00c49800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49800.md) FUN_00c49800

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c495e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c4957c.md#insn-00c495e8) · [`00c49640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c4957c.md#insn-00c49640) · [`00c496a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c4957c.md#insn-00c496a0)
- 新版 [`00c4986c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49800.md#insn-00c4986c) · [`00c498c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49800.md#insn-00c498c4) · [`00c49924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49800.md#insn-00c49924)

~~~diff
- 00c495e8 ["INT_ADD", "register:40f0:8", ["const:c495e8:8", "const:4:8"]]
- 00c495e8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4986c ["INT_ADD", "register:40f0:8", ["const:c4986c:8", "const:4:8"]]
+ 00c4986c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c495e8 bytes d6460094
+ 00c4986c bytes d9460094
- 00c49640 ["INT_ADD", "register:40f0:8", ["const:c49640:8", "const:4:8"]]
- 00c49640 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c498c4 ["INT_ADD", "register:40f0:8", ["const:c498c4:8", "const:4:8"]]
+ 00c498c4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49640 bytes c0460094
+ 00c498c4 bytes c3460094
- 00c496a0 ["INT_ADD", "register:40f0:8", ["const:c496a0:8", "const:4:8"]]
- 00c496a0 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c49924 ["INT_ADD", "register:40f0:8", ["const:c49924:8", "const:4:8"]]
+ 00c49924 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c496a0 bytes a8460094
+ 00c49924 bytes ab460094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aad679d0015623c0e87063234c6d6a1e"></a>

### [`00c497b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c497b0.md) → [`00c49a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49a34.md) FUN_00c49a34

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c497ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c497b0.md#insn-00c497ec) · [`00c49834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c497b0.md#insn-00c49834)
- 新版 [`00c49a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49a34.md#insn-00c49a70) · [`00c49ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49a34.md#insn-00c49ab8)

~~~diff
- 00c497ec ["INT_ADD", "register:40f0:8", ["const:c497ec:8", "const:4:8"]]
- 00c497ec ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c49a70 ["INT_ADD", "register:40f0:8", ["const:c49a70:8", "const:4:8"]]
+ 00c49a70 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c497ec bytes 55460094
+ 00c49a70 bytes 58460094
- 00c49834 ["INT_ADD", "register:40f0:8", ["const:c49834:8", "const:4:8"]]
- 00c49834 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c49ab8 ["INT_ADD", "register:40f0:8", ["const:c49ab8:8", "const:4:8"]]
+ 00c49ab8 ["CALL", null, ["callee:00c5c470:8"]]
- 00c49834 bytes 6b4a0094
+ 00c49ab8 bytes 6e4a0094
~~~


<a id="compare-88a961b2a51164757d2b688839c798d2"></a>

### [`00c49838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49838.md) → [`00c49abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49abc.md) FUN_00c49abc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4985c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49838.md#insn-00c4985c)
- 新版 [`00c49ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49abc.md#insn-00c49ae0)

~~~diff
- 00c4985c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4985c ["INT_ADD", "register:40f0:8", ["const:c4985c:8", "const:4:8"]]
- 00c4985c ["CALLIND", null, ["register:0:8"]]
+ 00c49ae0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49ae0 ["INT_ADD", "register:40f0:8", ["const:c49ae0:8", "const:4:8"]]
+ 00c49ae0 ["CALLIND", null, ["register:0:8"]]
- 00c4985c bytes 00013fd6
+ 00c49ae0 bytes 00013fd6
~~~


<a id="compare-382e55666af8e1126a3d28a16700f216"></a>

### [`00c498a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c498a8.md) → [`00c49b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49b2c.md) FUN_00c49b2c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c498cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c498a8.md#insn-00c498cc) · [`00c498f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c498a8.md#insn-00c498f0) · [`00c4991c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c498a8.md#insn-00c4991c)
- 新版 [`00c49b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49b2c.md#insn-00c49b50) · [`00c49b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49b2c.md#insn-00c49b74) · [`00c49ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49b2c.md#insn-00c49ba0)

~~~diff
- 00c498cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c498cc ["INT_ADD", "register:40f0:8", ["const:c498cc:8", "const:4:8"]]
- 00c498cc ["CALLIND", null, ["register:0:8"]]
+ 00c49b50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49b50 ["INT_ADD", "register:40f0:8", ["const:c49b50:8", "const:4:8"]]
+ 00c49b50 ["CALLIND", null, ["register:0:8"]]
- 00c498cc bytes 00013fd6
+ 00c49b50 bytes 00013fd6
- 00c498f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c498f0 ["INT_ADD", "register:40f0:8", ["const:c498f0:8", "const:4:8"]]
- 00c498f0 ["CALLIND", null, ["register:0:8"]]
+ 00c49b74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49b74 ["INT_ADD", "register:40f0:8", ["const:c49b74:8", "const:4:8"]]
+ 00c49b74 ["CALLIND", null, ["register:0:8"]]
- 00c498f0 bytes 00013fd6
+ 00c49b74 bytes 00013fd6
- 00c4991c ["INT_ADD", "register:40f0:8", ["const:c4991c:8", "const:4:8"]]
- 00c4991c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c49ba0 ["INT_ADD", "register:40f0:8", ["const:c49ba0:8", "const:4:8"]]
+ 00c49ba0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4991c bytes 09460094
+ 00c49ba0 bytes 0c460094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bc5e63dc0c15bb79ba6ed071478f954c"></a>

### [`00c499c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c499c4.md) → [`00c49c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49c48.md) FUN_00c49c48

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c499e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c499c4.md#insn-00c499e8) · [`00c49a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c499c4.md#insn-00c49a0c) · [`00c49a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c499c4.md#insn-00c49a48)
- 新版 [`00c49c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49c48.md#insn-00c49c6c) · [`00c49c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49c48.md#insn-00c49c90) · [`00c49ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49c48.md#insn-00c49ccc)

~~~diff
- 00c499e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c499e8 ["INT_ADD", "register:40f0:8", ["const:c499e8:8", "const:4:8"]]
- 00c499e8 ["CALLIND", null, ["register:0:8"]]
+ 00c49c6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49c6c ["INT_ADD", "register:40f0:8", ["const:c49c6c:8", "const:4:8"]]
+ 00c49c6c ["CALLIND", null, ["register:0:8"]]
- 00c499e8 bytes 00013fd6
+ 00c49c6c bytes 00013fd6
- 00c49a0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49a0c ["INT_ADD", "register:40f0:8", ["const:c49a0c:8", "const:4:8"]]
- 00c49a0c ["CALLIND", null, ["register:0:8"]]
+ 00c49c90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49c90 ["INT_ADD", "register:40f0:8", ["const:c49c90:8", "const:4:8"]]
+ 00c49c90 ["CALLIND", null, ["register:0:8"]]
- 00c49a0c bytes 00013fd6
+ 00c49c90 bytes 00013fd6
- 00c49a48 ["INT_ADD", "register:40f0:8", ["const:c49a48:8", "const:4:8"]]
- 00c49a48 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c49ccc ["INT_ADD", "register:40f0:8", ["const:c49ccc:8", "const:4:8"]]
+ 00c49ccc ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49a48 bytes be450094
+ 00c49ccc bytes c1450094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-47436dcff39b73538020f6369d8329a9"></a>

### [`00c49a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49a80.md) → [`00c49d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d04.md) FUN_00c49d04

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49a80.md#insn-00c49aac) · [`00c49ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49a80.md#insn-00c49ad0)
- 新版 [`00c49d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d04.md#insn-00c49d30) · [`00c49d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49d04.md#insn-00c49d54)

~~~diff
- 00c49aac ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49aac ["INT_ADD", "register:40f0:8", ["const:c49aac:8", "const:4:8"]]
- 00c49aac ["CALLIND", null, ["register:0:8"]]
+ 00c49d30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49d30 ["INT_ADD", "register:40f0:8", ["const:c49d30:8", "const:4:8"]]
+ 00c49d30 ["CALLIND", null, ["register:0:8"]]
- 00c49aac bytes 00013fd6
+ 00c49d30 bytes 00013fd6
- 00c49ad0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49ad0 ["INT_ADD", "register:40f0:8", ["const:c49ad0:8", "const:4:8"]]
- 00c49ad0 ["CALLIND", null, ["register:0:8"]]
+ 00c49d54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49d54 ["INT_ADD", "register:40f0:8", ["const:c49d54:8", "const:4:8"]]
+ 00c49d54 ["CALLIND", null, ["register:0:8"]]
- 00c49ad0 bytes 00013fd6
+ 00c49d54 bytes 00013fd6
~~~


<a id="compare-62746cf00ad3843d8f927395ff0fe552"></a>

### [`00c49c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49c1c.md) → [`00c49ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49ea0.md) FUN_00c49ea0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49c1c.md#insn-00c49c48) · [`00c49c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49c1c.md#insn-00c49c6c) · [`00c49ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49c1c.md#insn-00c49ca0)
- 新版 [`00c49ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49ea0.md#insn-00c49ecc) · [`00c49ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49ea0.md#insn-00c49ef0) · [`00c49f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49ea0.md#insn-00c49f24)

~~~diff
- 00c49c48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49c48 ["INT_ADD", "register:40f0:8", ["const:c49c48:8", "const:4:8"]]
- 00c49c48 ["CALLIND", null, ["register:0:8"]]
+ 00c49ecc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49ecc ["INT_ADD", "register:40f0:8", ["const:c49ecc:8", "const:4:8"]]
+ 00c49ecc ["CALLIND", null, ["register:0:8"]]
- 00c49c48 bytes 00013fd6
+ 00c49ecc bytes 00013fd6
- 00c49c6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49c6c ["INT_ADD", "register:40f0:8", ["const:c49c6c:8", "const:4:8"]]
- 00c49c6c ["CALLIND", null, ["register:0:8"]]
+ 00c49ef0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49ef0 ["INT_ADD", "register:40f0:8", ["const:c49ef0:8", "const:4:8"]]
+ 00c49ef0 ["CALLIND", null, ["register:0:8"]]
- 00c49c6c bytes 00013fd6
+ 00c49ef0 bytes 00013fd6
- 00c49ca0 ["INT_ADD", "register:40f0:8", ["const:c49ca0:8", "const:4:8"]]
- 00c49ca0 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c49f24 ["INT_ADD", "register:40f0:8", ["const:c49f24:8", "const:4:8"]]
+ 00c49f24 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49ca0 bytes 28450094
+ 00c49f24 bytes 2b450094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9362a9ff2e5a88e5cc7665e4ca7b641"></a>

### [`00c49d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49d44.md) → [`00c49fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49fc8.md) FUN_00c49fc8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49d44.md#insn-00c49d64) · [`00c49d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49d44.md#insn-00c49d90) · [`00c49dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49d44.md#insn-00c49dd0)
- 新版 [`00c49fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49fc8.md#insn-00c49fe8) · [`00c4a014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49fc8.md#insn-00c4a014) · [`00c4a054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c49/00c49fc8.md#insn-00c4a054)

~~~diff
- 00c49d64 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c49d64 ["INT_ADD", "register:40f0:8", ["const:c49d64:8", "const:4:8"]]
- 00c49d64 ["CALLIND", null, ["register:0:8"]]
+ 00c49fe8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c49fe8 ["INT_ADD", "register:40f0:8", ["const:c49fe8:8", "const:4:8"]]
+ 00c49fe8 ["CALLIND", null, ["register:0:8"]]
- 00c49d64 bytes 00013fd6
+ 00c49fe8 bytes 00013fd6
- 00c49d90 ["INT_ADD", "register:40f0:8", ["const:c49d90:8", "const:4:8"]]
- 00c49d90 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a014 ["INT_ADD", "register:40f0:8", ["const:c4a014:8", "const:4:8"]]
+ 00c4a014 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49d90 bytes ec440094
+ 00c4a014 bytes ef440094
- 00c49dd0 ["INT_ADD", "register:40f0:8", ["const:c49dd0:8", "const:4:8"]]
- 00c49dd0 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c4a054 ["INT_ADD", "register:40f0:8", ["const:c4a054:8", "const:4:8"]]
+ 00c4a054 ["CALL", null, ["callee:00c5c470:8"]]
- 00c49dd0 bytes 04490094
+ 00c4a054 bytes 07490094
~~~


<a id="compare-18d9c69ccea0f21652d928725cb0babd"></a>

### [`00c49df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49df0.md) → [`00c4a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a074.md) FUN_00c4a074

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c49f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c4a1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49df0.md#insn-00c49e38) · [`00c49ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49df0.md#insn-00c49ea8) · [`00c49ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49df0.md#insn-00c49ec4)
- 新版 [`00c4a0bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a074.md#insn-00c4a0bc) · [`00c4a12c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a074.md#insn-00c4a12c) · [`00c4a148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a074.md#insn-00c4a148)

~~~diff
- 00c49e38 ["INT_ADD", "register:40f0:8", ["const:c49e38:8", "const:4:8"]]
- 00c49e38 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a0bc ["INT_ADD", "register:40f0:8", ["const:c4a0bc:8", "const:4:8"]]
+ 00c4a0bc ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49e38 bytes c2440094
+ 00c4a0bc bytes c5440094
- 00c49ea8 ["INT_ADD", "register:40f0:8", ["const:c49ea8:8", "const:4:8"]]
- 00c49ea8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a12c ["INT_ADD", "register:40f0:8", ["const:c4a12c:8", "const:4:8"]]
+ 00c4a12c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49ea8 bytes a6440094
+ 00c4a12c bytes a9440094
- 00c49ec4 ["INT_ADD", "register:40f0:8", ["const:c49ec4:8", "const:4:8"]]
- 00c49ec4 ["CALL", null, ["callee:00c59330:8"]]
+ 00c4a148 ["INT_ADD", "register:40f0:8", ["const:c4a148:8", "const:4:8"]]
+ 00c4a148 ["CALL", null, ["callee:00c59330:8"]]
- 00c49ec4 bytes 773c0094
+ 00c4a148 bytes 7a3c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b024089485f2e670416a6bc3203cbd5"></a>

### [`00c49f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49f50.md) → [`00c4a1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md) FUN_00c4a1d4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c49df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49df0.md) [`00c4a2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a2b0.md) · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 2件 [`00c4a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a074.md) [`00c4a534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a534.md) · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c49fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49f50.md#insn-00c49fa4) · [`00c49fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49f50.md#insn-00c49fd0) · [`00c49ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49f50.md#insn-00c49ffc)
- 新版 [`00c4a228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md#insn-00c4a228) · [`00c4a254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md#insn-00c4a254) · [`00c4a280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md#insn-00c4a280)

~~~diff
- 00c49fa4 ["INT_ADD", "register:40f0:8", ["const:c49fa4:8", "const:4:8"]]
- 00c49fa4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a228 ["INT_ADD", "register:40f0:8", ["const:c4a228:8", "const:4:8"]]
+ 00c4a228 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49fa4 bytes 67440094
+ 00c4a228 bytes 6a440094
- 00c49fd0 ["INT_ADD", "register:40f0:8", ["const:c49fd0:8", "const:4:8"]]
- 00c49fd0 ["CALL", null, ["callee:00c46458:8"]]
+ 00c4a254 ["INT_ADD", "register:40f0:8", ["const:c4a254:8", "const:4:8"]]
+ 00c4a254 ["CALL", null, ["callee:00c46458:8"]]
- 00c49fd0 bytes 81f0ff97
+ 00c4a254 bytes 81f0ff97
- 00c49ffc ["INT_ADD", "register:40f0:8", ["const:c49ffc:8", "const:4:8"]]
- 00c49ffc ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a280 ["INT_ADD", "register:40f0:8", ["const:c4a280:8", "const:4:8"]]
+ 00c4a280 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c49ffc bytes 51440094
+ 00c4a280 bytes 54440094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd854560dc94bdeaa5ba424600fda429"></a>

### [`00c4a2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a2b0.md) → [`00c4a534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a534.md) FUN_00c4a534

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c49f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c49/00c49f50.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c4a1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a1d4.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4a2f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a2b0.md#insn-00c4a2f4) · [`00c4a330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a2b0.md#insn-00c4a330) · [`00c4a360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a2b0.md#insn-00c4a360)
- 新版 [`00c4a578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a534.md#insn-00c4a578) · [`00c4a5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a534.md#insn-00c4a5b4) · [`00c4a5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a534.md#insn-00c4a5e4)

~~~diff
- 00c4a2f4 ["INT_ADD", "register:40f0:8", ["const:c4a2f4:8", "const:4:8"]]
- 00c4a2f4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a578 ["INT_ADD", "register:40f0:8", ["const:c4a578:8", "const:4:8"]]
+ 00c4a578 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4a2f4 bytes 93430094
+ 00c4a578 bytes 96430094
- 00c4a330 ["INT_ADD", "register:40f0:8", ["const:c4a330:8", "const:4:8"]]
- 00c4a330 ["CALL", null, ["callee:00c4a1d4:8"]]
+ 00c4a5b4 ["INT_ADD", "register:40f0:8", ["const:c4a5b4:8", "const:4:8"]]
+ 00c4a5b4 ["CALL", null, ["callee:00c4a1d4:8"]]
- 00c4a330 bytes 08ffff97
+ 00c4a5b4 bytes 08ffff97
- 00c4a360 ["INT_ADD", "register:40f0:8", ["const:c4a360:8", "const:4:8"]]
- 00c4a360 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a5e4 ["INT_ADD", "register:40f0:8", ["const:c4a5e4:8", "const:4:8"]]
+ 00c4a5e4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4a360 bytes 78430094
+ 00c4a5e4 bytes 7b430094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b4c148f9d182b722ce401ebfeee79fb"></a>

### [`00c4a3b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a3b4.md) → [`00c4a638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a638.md) FUN_00c4a638

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4a404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a3b4.md#insn-00c4a404) · [`00c4a438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a3b4.md#insn-00c4a438) · [`00c4a45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a3b4.md#insn-00c4a45c)
- 新版 [`00c4a688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a638.md#insn-00c4a688) · [`00c4a6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a638.md#insn-00c4a6bc) · [`00c4a6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a638.md#insn-00c4a6e0)

~~~diff
- 00c4a404 ["INT_ADD", "register:40f0:8", ["const:c4a404:8", "const:4:8"]]
- 00c4a404 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a688 ["INT_ADD", "register:40f0:8", ["const:c4a688:8", "const:4:8"]]
+ 00c4a688 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4a404 bytes 4f430094
+ 00c4a688 bytes 52430094
- 00c4a438 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4a438 ["INT_ADD", "register:40f0:8", ["const:c4a438:8", "const:4:8"]]
- 00c4a438 ["CALLIND", null, ["register:0:8"]]
+ 00c4a6bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4a6bc ["INT_ADD", "register:40f0:8", ["const:c4a6bc:8", "const:4:8"]]
+ 00c4a6bc ["CALLIND", null, ["register:0:8"]]
- 00c4a438 bytes 00013fd6
+ 00c4a6bc bytes 00013fd6
- 00c4a45c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4a45c ["INT_ADD", "register:40f0:8", ["const:c4a45c:8", "const:4:8"]]
- 00c4a45c ["CALLIND", null, ["register:0:8"]]
+ 00c4a6e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4a6e0 ["INT_ADD", "register:40f0:8", ["const:c4a6e0:8", "const:4:8"]]
+ 00c4a6e0 ["CALLIND", null, ["register:0:8"]]
- 00c4a45c bytes 00013fd6
+ 00c4a6e0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ad038d7f5aeba9c16d7a05db6c99280d"></a>

### [`00c4a68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a68c.md) → [`00c4a910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a910.md) FUN_00c4a910

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4a6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a68c.md#insn-00c4a6d4) · [`00c4a730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a68c.md#insn-00c4a730) · [`00c4a74c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a68c.md#insn-00c4a74c)
- 新版 [`00c4a958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a910.md#insn-00c4a958) · [`00c4a9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a910.md#insn-00c4a9b4) · [`00c4a9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4a910.md#insn-00c4a9d0)

~~~diff
- 00c4a6d4 ["INT_ADD", "register:40f0:8", ["const:c4a6d4:8", "const:4:8"]]
- 00c4a6d4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a958 ["INT_ADD", "register:40f0:8", ["const:c4a958:8", "const:4:8"]]
+ 00c4a958 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4a6d4 bytes 9b420094
+ 00c4a958 bytes 9e420094
- 00c4a730 ["INT_ADD", "register:40f0:8", ["const:c4a730:8", "const:4:8"]]
- 00c4a730 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4a9b4 ["INT_ADD", "register:40f0:8", ["const:c4a9b4:8", "const:4:8"]]
+ 00c4a9b4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4a730 bytes 84420094
+ 00c4a9b4 bytes 87420094
- 00c4a74c ["INT_ADD", "register:40f0:8", ["const:c4a74c:8", "const:4:8"]]
- 00c4a74c ["CALL", null, ["callee:00c59330:8"]]
+ 00c4a9d0 ["INT_ADD", "register:40f0:8", ["const:c4a9d0:8", "const:4:8"]]
+ 00c4a9d0 ["CALL", null, ["callee:00c59330:8"]]
- 00c4a74c bytes 553a0094
+ 00c4a9d0 bytes 583a0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-61d90f14fb1978a6f69fc3c8d9e6bd7f"></a>

### [`00c4af04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4af04.md) → [`00c4b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md) FUN_00c4b188

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c4a780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4a780.md) [`00c4c444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c444.md) · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 2件 [`00c4aa04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4a/00c4aa04.md) [`00c4c6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c6c8.md) · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4af48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4af04.md#insn-00c4af48) · [`00c4af6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4af04.md#insn-00c4af6c) · [`00c4afc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4a/00c4af04.md#insn-00c4afc8)
- 新版 [`00c4b1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md#insn-00c4b1cc) · [`00c4b1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md#insn-00c4b1f0) · [`00c4b24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b188.md#insn-00c4b24c)

~~~diff
- 00c4af48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4af48 ["INT_ADD", "register:40f0:8", ["const:c4af48:8", "const:4:8"]]
- 00c4af48 ["CALLIND", null, ["register:0:8"]]
+ 00c4b1cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b1cc ["INT_ADD", "register:40f0:8", ["const:c4b1cc:8", "const:4:8"]]
+ 00c4b1cc ["CALLIND", null, ["register:0:8"]]
- 00c4af48 bytes 00013fd6
+ 00c4b1cc bytes 00013fd6
- 00c4af6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4af6c ["INT_ADD", "register:40f0:8", ["const:c4af6c:8", "const:4:8"]]
- 00c4af6c ["CALLIND", null, ["register:0:8"]]
+ 00c4b1f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b1f0 ["INT_ADD", "register:40f0:8", ["const:c4b1f0:8", "const:4:8"]]
+ 00c4b1f0 ["CALLIND", null, ["register:0:8"]]
- 00c4af6c bytes 00013fd6
+ 00c4b1f0 bytes 00013fd6
- 00c4afc8 ["INT_ADD", "register:40f0:8", ["const:c4afc8:8", "const:4:8"]]
- 00c4afc8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4b24c ["INT_ADD", "register:40f0:8", ["const:c4b24c:8", "const:4:8"]]
+ 00c4b24c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4afc8 bytes 5e400094
+ 00c4b24c bytes 61400094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a95fa0006818757b17192ac7864d8be4"></a>

### [`00c4b0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b0c4.md) → [`00c4b348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b348.md) FUN_00c4b348

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4b110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b0c4.md#insn-00c4b110) · [`00c4b144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b0c4.md#insn-00c4b144) · [`00c4b168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b0c4.md#insn-00c4b168)
- 新版 [`00c4b394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b348.md#insn-00c4b394) · [`00c4b3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b348.md#insn-00c4b3c8) · [`00c4b3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b348.md#insn-00c4b3ec)

~~~diff
- 00c4b110 ["INT_ADD", "register:40f0:8", ["const:c4b110:8", "const:4:8"]]
- 00c4b110 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4b394 ["INT_ADD", "register:40f0:8", ["const:c4b394:8", "const:4:8"]]
+ 00c4b394 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4b110 bytes 0c400094
+ 00c4b394 bytes 0f400094
- 00c4b144 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b144 ["INT_ADD", "register:40f0:8", ["const:c4b144:8", "const:4:8"]]
- 00c4b144 ["CALLIND", null, ["register:0:8"]]
+ 00c4b3c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b3c8 ["INT_ADD", "register:40f0:8", ["const:c4b3c8:8", "const:4:8"]]
+ 00c4b3c8 ["CALLIND", null, ["register:0:8"]]
- 00c4b144 bytes 00013fd6
+ 00c4b3c8 bytes 00013fd6
- 00c4b168 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b168 ["INT_ADD", "register:40f0:8", ["const:c4b168:8", "const:4:8"]]
- 00c4b168 ["CALLIND", null, ["register:0:8"]]
+ 00c4b3ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b3ec ["INT_ADD", "register:40f0:8", ["const:c4b3ec:8", "const:4:8"]]
+ 00c4b3ec ["CALLIND", null, ["register:0:8"]]
- 00c4b168 bytes 00013fd6
+ 00c4b3ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ef4735da7566a749a9abd27159472e1"></a>

### [`00c4b310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b310.md) → [`00c4b594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b594.md) FUN_00c4b594

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4b358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b310.md#insn-00c4b358) · [`00c4b390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b310.md#insn-00c4b390) · [`00c4b3b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b310.md#insn-00c4b3b4)
- 新版 [`00c4b5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b594.md#insn-00c4b5dc) · [`00c4b614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b594.md#insn-00c4b614) · [`00c4b638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b594.md#insn-00c4b638)

~~~diff
- 00c4b358 ["INT_ADD", "register:40f0:8", ["const:c4b358:8", "const:4:8"]]
- 00c4b358 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4b5dc ["INT_ADD", "register:40f0:8", ["const:c4b5dc:8", "const:4:8"]]
+ 00c4b5dc ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4b358 bytes 7a3f0094
+ 00c4b5dc bytes 7d3f0094
- 00c4b390 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b390 ["INT_ADD", "register:40f0:8", ["const:c4b390:8", "const:4:8"]]
- 00c4b390 ["CALLIND", null, ["register:0:8"]]
+ 00c4b614 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b614 ["INT_ADD", "register:40f0:8", ["const:c4b614:8", "const:4:8"]]
+ 00c4b614 ["CALLIND", null, ["register:0:8"]]
- 00c4b390 bytes 00013fd6
+ 00c4b614 bytes 00013fd6
- 00c4b3b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b3b4 ["INT_ADD", "register:40f0:8", ["const:c4b3b4:8", "const:4:8"]]
- 00c4b3b4 ["CALLIND", null, ["register:0:8"]]
+ 00c4b638 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b638 ["INT_ADD", "register:40f0:8", ["const:c4b638:8", "const:4:8"]]
+ 00c4b638 ["CALLIND", null, ["register:0:8"]]
- 00c4b3b4 bytes 00013fd6
+ 00c4b638 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0b45e65c4e53b2cde1e9fb8047311f5"></a>

### [`00c4b57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b57c.md) → [`00c4b800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b800.md) FUN_00c4b800

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4b5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b57c.md#insn-00c4b5b0) · [`00c4b5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b57c.md#insn-00c4b5d4) · [`00c4b600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b57c.md#insn-00c4b600)
- 新版 [`00c4b834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b800.md#insn-00c4b834) · [`00c4b858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b800.md#insn-00c4b858) · [`00c4b884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b800.md#insn-00c4b884)

~~~diff
- 00c4b5b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b5b0 ["INT_ADD", "register:40f0:8", ["const:c4b5b0:8", "const:4:8"]]
- 00c4b5b0 ["CALLIND", null, ["register:0:8"]]
+ 00c4b834 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b834 ["INT_ADD", "register:40f0:8", ["const:c4b834:8", "const:4:8"]]
+ 00c4b834 ["CALLIND", null, ["register:0:8"]]
- 00c4b5b0 bytes 00013fd6
+ 00c4b834 bytes 00013fd6
- 00c4b5d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b5d4 ["INT_ADD", "register:40f0:8", ["const:c4b5d4:8", "const:4:8"]]
- 00c4b5d4 ["CALLIND", null, ["register:0:8"]]
+ 00c4b858 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b858 ["INT_ADD", "register:40f0:8", ["const:c4b858:8", "const:4:8"]]
+ 00c4b858 ["CALLIND", null, ["register:0:8"]]
- 00c4b5d4 bytes 00013fd6
+ 00c4b858 bytes 00013fd6
- 00c4b600 ["INT_ADD", "register:40f0:8", ["const:c4b600:8", "const:4:8"]]
- 00c4b600 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4b884 ["INT_ADD", "register:40f0:8", ["const:c4b884:8", "const:4:8"]]
+ 00c4b884 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4b600 bytes d03e0094
+ 00c4b884 bytes d33e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a10b99e44f3c6473b135e07bc989bb50"></a>

### [`00c4b698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b698.md) → [`00c4b91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b91c.md) FUN_00c4b91c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4b6e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b698.md#insn-00c4b6e8) · [`00c4b71c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b698.md#insn-00c4b71c) · [`00c4b740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4b698.md#insn-00c4b740)
- 新版 [`00c4b96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b91c.md#insn-00c4b96c) · [`00c4b9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b91c.md#insn-00c4b9a0) · [`00c4b9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4b91c.md#insn-00c4b9c4)

~~~diff
- 00c4b6e8 ["INT_ADD", "register:40f0:8", ["const:c4b6e8:8", "const:4:8"]]
- 00c4b6e8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4b96c ["INT_ADD", "register:40f0:8", ["const:c4b96c:8", "const:4:8"]]
+ 00c4b96c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4b6e8 bytes 963e0094
+ 00c4b96c bytes 993e0094
- 00c4b71c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b71c ["INT_ADD", "register:40f0:8", ["const:c4b71c:8", "const:4:8"]]
- 00c4b71c ["CALLIND", null, ["register:0:8"]]
+ 00c4b9a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b9a0 ["INT_ADD", "register:40f0:8", ["const:c4b9a0:8", "const:4:8"]]
+ 00c4b9a0 ["CALLIND", null, ["register:0:8"]]
- 00c4b71c bytes 00013fd6
+ 00c4b9a0 bytes 00013fd6
- 00c4b740 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4b740 ["INT_ADD", "register:40f0:8", ["const:c4b740:8", "const:4:8"]]
- 00c4b740 ["CALLIND", null, ["register:0:8"]]
+ 00c4b9c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4b9c4 ["INT_ADD", "register:40f0:8", ["const:c4b9c4:8", "const:4:8"]]
+ 00c4b9c4 ["CALLIND", null, ["register:0:8"]]
- 00c4b740 bytes 00013fd6
+ 00c4b9c4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-758b2848e8b3be85ef9bda772c684e4b"></a>

### [`00c4bcb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bcb8.md) → [`00c4bf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bf3c.md) FUN_00c4bf3c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4bcfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bcb8.md#insn-00c4bcfc) · [`00c4bd4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bcb8.md#insn-00c4bd4c) · [`00c4bd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bcb8.md#insn-00c4bd70)
- 新版 [`00c4bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bf3c.md#insn-00c4bf80) · [`00c4bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bf3c.md#insn-00c4bfd0) · [`00c4bff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4b/00c4bf3c.md#insn-00c4bff4)

~~~diff
- 00c4bcfc ["INT_ADD", "register:40f0:8", ["const:c4bcfc:8", "const:4:8"]]
- 00c4bcfc ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4bf80 ["INT_ADD", "register:40f0:8", ["const:c4bf80:8", "const:4:8"]]
+ 00c4bf80 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4bcfc bytes 113d0094
+ 00c4bf80 bytes 143d0094
- 00c4bd4c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4bd4c ["INT_ADD", "register:40f0:8", ["const:c4bd4c:8", "const:4:8"]]
- 00c4bd4c ["CALLIND", null, ["register:0:8"]]
+ 00c4bfd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4bfd0 ["INT_ADD", "register:40f0:8", ["const:c4bfd0:8", "const:4:8"]]
+ 00c4bfd0 ["CALLIND", null, ["register:0:8"]]
- 00c4bd4c bytes 00013fd6
+ 00c4bfd0 bytes 00013fd6
- 00c4bd70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4bd70 ["INT_ADD", "register:40f0:8", ["const:c4bd70:8", "const:4:8"]]
- 00c4bd70 ["CALLIND", null, ["register:0:8"]]
+ 00c4bff4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4bff4 ["INT_ADD", "register:40f0:8", ["const:c4bff4:8", "const:4:8"]]
+ 00c4bff4 ["CALLIND", null, ["register:0:8"]]
- 00c4bd70 bytes 00013fd6
+ 00c4bff4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ccd49b2be5fc0760f72d8774a1c1f33"></a>

### [`00c4bddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bddc.md) → [`00c4c060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c060.md) FUN_00c4c060

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4be24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bddc.md#insn-00c4be24) · [`00c4be88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bddc.md#insn-00c4be88) · [`00c4bedc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4b/00c4bddc.md#insn-00c4bedc)
- 新版 [`00c4c0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c060.md#insn-00c4c0a8) · [`00c4c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c060.md#insn-00c4c10c) · [`00c4c160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c060.md#insn-00c4c160)

~~~diff
- 00c4be24 ["INT_ADD", "register:40f0:8", ["const:c4be24:8", "const:4:8"]]
- 00c4be24 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4c0a8 ["INT_ADD", "register:40f0:8", ["const:c4c0a8:8", "const:4:8"]]
+ 00c4c0a8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4be24 bytes c73c0094
+ 00c4c0a8 bytes ca3c0094
- 00c4be88 ["INT_ADD", "register:40f0:8", ["const:c4be88:8", "const:4:8"]]
- 00c4be88 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4c10c ["INT_ADD", "register:40f0:8", ["const:c4c10c:8", "const:4:8"]]
+ 00c4c10c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4be88 bytes ae3c0094
+ 00c4c10c bytes b13c0094
- 00c4bedc ["INT_ADD", "register:40f0:8", ["const:c4bedc:8", "const:4:8"]]
- 00c4bedc ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4c160 ["INT_ADD", "register:40f0:8", ["const:c4c160:8", "const:4:8"]]
+ 00c4c160 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4bedc bytes 993c0094
+ 00c4c160 bytes 9c3c0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b10a43e8676d47f109ed8525e5a74f16"></a>

### [`00c4c5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c5d8.md) → [`00c4c85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c85c.md) FUN_00c4c85c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4c61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c5d8.md#insn-00c4c61c) · [`00c4c668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c5d8.md#insn-00c4c668) · [`00c4c6ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c5d8.md#insn-00c4c6ac)
- 新版 [`00c4c8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c85c.md#insn-00c4c8a0) · [`00c4c8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c85c.md#insn-00c4c8ec) · [`00c4c930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c85c.md#insn-00c4c930)

~~~diff
- 00c4c61c ["INT_ADD", "register:40f0:8", ["const:c4c61c:8", "const:4:8"]]
- 00c4c61c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4c8a0 ["INT_ADD", "register:40f0:8", ["const:c4c8a0:8", "const:4:8"]]
+ 00c4c8a0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4c61c bytes c93a0094
+ 00c4c8a0 bytes cc3a0094
- 00c4c668 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4c668 ["INT_ADD", "register:40f0:8", ["const:c4c668:8", "const:4:8"]]
- 00c4c668 ["CALLIND", null, ["register:0:8"]]
+ 00c4c8ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4c8ec ["INT_ADD", "register:40f0:8", ["const:c4c8ec:8", "const:4:8"]]
+ 00c4c8ec ["CALLIND", null, ["register:0:8"]]
- 00c4c668 bytes 00013fd6
+ 00c4c8ec bytes 00013fd6
- 00c4c6ac ["INT_ADD", "register:40f0:8", ["const:c4c6ac:8", "const:4:8"]]
- 00c4c6ac ["CALL", null, ["callee:00c5c470:8"]]
+ 00c4c930 ["INT_ADD", "register:40f0:8", ["const:c4c930:8", "const:4:8"]]
+ 00c4c930 ["CALL", null, ["callee:00c5c470:8"]]
- 00c4c6ac bytes cd3e0094
+ 00c4c930 bytes d03e0094
~~~


<a id="compare-6cdff19dc23b5bb4edb671987e6c5788"></a>

### [`00c4c6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c6b8.md) → [`00c4c93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md) FUN_00c4c93c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c446fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c44/00c446fc.md) [`00c4c83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c83c.md) · 呼出先 8件 [`00c3fbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3fbcc.md) [`00c3ff90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3ff90.md) [`00c400c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c40/00c400c4.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`00c44980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c44/00c44980.md) [`00c4cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cac0.md) · 呼出先 8件 [`00c3fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3fe50.md) [`00c40214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40214.md) [`00c40348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c40/00c40348.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4c6f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c6b8.md#insn-00c4c6f4) · [`00c4c728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c6b8.md#insn-00c4c728) · [`00c4c738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4c6b8.md#insn-00c4c738)
- 新版 [`00c4c978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md#insn-00c4c978) · [`00c4c9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md#insn-00c4c9ac) · [`00c4c9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4c93c.md#insn-00c4c9bc)

~~~diff
- 00c4c6f4 ["INT_ADD", "register:40f0:8", ["const:c4c6f4:8", "const:4:8"]]
- 00c4c6f4 ["CALL", null, ["callee:00c3fe50:8"]]
+ 00c4c978 ["INT_ADD", "register:40f0:8", ["const:c4c978:8", "const:4:8"]]
+ 00c4c978 ["CALL", null, ["callee:00c3fe50:8"]]
- 00c4c6f4 bytes 36cdff97
+ 00c4c978 bytes 36cdff97
- 00c4c728 ["INT_ADD", "register:40f0:8", ["const:c4c728:8", "const:4:8"]]
- 00c4c728 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4c9ac ["INT_ADD", "register:40f0:8", ["const:c4c9ac:8", "const:4:8"]]
+ 00c4c9ac ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4c728 bytes 863a0094
+ 00c4c9ac bytes 893a0094
- 00c4c738 ["INT_ADD", "register:40f0:8", ["const:c4c738:8", "const:4:8"]]
- 00c4c738 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c4c9bc ["INT_ADD", "register:40f0:8", ["const:c4c9bc:8", "const:4:8"]]
+ 00c4c9bc ["CALL", null, ["callee:00c5c470:8"]]
- 00c4c738 bytes aa3e0094
+ 00c4c9bc bytes ad3e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11d005fb8fa1a5d8d9cb97999b8c4c45"></a>

### [`00c4cacc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cacc.md) → [`00c4cd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cd50.md) FUN_00c4cd50

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4caf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cacc.md#insn-00c4caf8) · [`00c4cb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cacc.md#insn-00c4cb1c) · [`00c4cb48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cacc.md#insn-00c4cb48)
- 新版 [`00c4cd7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cd50.md#insn-00c4cd7c) · [`00c4cda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cd50.md#insn-00c4cda0) · [`00c4cdcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4c/00c4cd50.md#insn-00c4cdcc)

~~~diff
- 00c4caf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4caf8 ["INT_ADD", "register:40f0:8", ["const:c4caf8:8", "const:4:8"]]
- 00c4caf8 ["CALLIND", null, ["register:0:8"]]
+ 00c4cd7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4cd7c ["INT_ADD", "register:40f0:8", ["const:c4cd7c:8", "const:4:8"]]
+ 00c4cd7c ["CALLIND", null, ["register:0:8"]]
- 00c4caf8 bytes 00013fd6
+ 00c4cd7c bytes 00013fd6
- 00c4cb1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4cb1c ["INT_ADD", "register:40f0:8", ["const:c4cb1c:8", "const:4:8"]]
- 00c4cb1c ["CALLIND", null, ["register:0:8"]]
+ 00c4cda0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4cda0 ["INT_ADD", "register:40f0:8", ["const:c4cda0:8", "const:4:8"]]
+ 00c4cda0 ["CALLIND", null, ["register:0:8"]]
- 00c4cb1c bytes 00013fd6
+ 00c4cda0 bytes 00013fd6
- 00c4cb48 ["INT_ADD", "register:40f0:8", ["const:c4cb48:8", "const:4:8"]]
- 00c4cb48 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4cdcc ["INT_ADD", "register:40f0:8", ["const:c4cdcc:8", "const:4:8"]]
+ 00c4cdcc ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4cb48 bytes 7e390094
+ 00c4cdcc bytes 81390094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da34fa927dde565e1ac1c820bba5d07c"></a>

### [`00c4cf6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cf6c.md) → [`00c4d1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d1f0.md) FUN_00c4d1f0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4cfb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cf6c.md#insn-00c4cfb4) · [`00c4cffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4c/00c4cf6c.md#insn-00c4cffc)
- 新版 [`00c4d238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d1f0.md#insn-00c4d238) · [`00c4d280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d1f0.md#insn-00c4d280)

~~~diff
- 00c4cfb4 ["INT_ADD", "register:40f0:8", ["const:c4cfb4:8", "const:4:8"]]
- 00c4cfb4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4d238 ["INT_ADD", "register:40f0:8", ["const:c4d238:8", "const:4:8"]]
+ 00c4d238 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4cfb4 bytes 63380094
+ 00c4d238 bytes 66380094
- 00c4cffc ["INT_ADD", "register:40f0:8", ["const:c4cffc:8", "const:4:8"]]
- 00c4cffc ["CALL", null, ["callee:00c5c470:8"]]
+ 00c4d280 ["INT_ADD", "register:40f0:8", ["const:c4d280:8", "const:4:8"]]
+ 00c4d280 ["CALL", null, ["callee:00c5c470:8"]]
- 00c4cffc bytes 793c0094
+ 00c4d280 bytes 7c3c0094
~~~


<a id="compare-cee3e9ecfc86444854d5f62caf956331"></a>

### [`00c4d1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d1d4.md) → [`00c4d458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d458.md) FUN_00c4d458

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4d218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d1d4.md#insn-00c4d218) · [`00c4d254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d1d4.md#insn-00c4d254) · [`00c4d298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d1d4.md#insn-00c4d298)
- 新版 [`00c4d49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d458.md#insn-00c4d49c) · [`00c4d4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d458.md#insn-00c4d4d8) · [`00c4d51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d458.md#insn-00c4d51c)

~~~diff
- 00c4d218 ["INT_ADD", "register:40f0:8", ["const:c4d218:8", "const:4:8"]]
- 00c4d218 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4d49c ["INT_ADD", "register:40f0:8", ["const:c4d49c:8", "const:4:8"]]
+ 00c4d49c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4d218 bytes ca370094
+ 00c4d49c bytes cd370094
- 00c4d254 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4d254 ["INT_ADD", "register:40f0:8", ["const:c4d254:8", "const:4:8"]]
- 00c4d254 ["CALLIND", null, ["register:0:8"]]
+ 00c4d4d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4d4d8 ["INT_ADD", "register:40f0:8", ["const:c4d4d8:8", "const:4:8"]]
+ 00c4d4d8 ["CALLIND", null, ["register:0:8"]]
- 00c4d254 bytes 00013fd6
+ 00c4d4d8 bytes 00013fd6
- 00c4d298 ["INT_ADD", "register:40f0:8", ["const:c4d298:8", "const:4:8"]]
- 00c4d298 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c4d51c ["INT_ADD", "register:40f0:8", ["const:c4d51c:8", "const:4:8"]]
+ 00c4d51c ["CALL", null, ["callee:00c5c470:8"]]
- 00c4d298 bytes d23b0094
+ 00c4d51c bytes d53b0094
~~~


<a id="compare-b980bdd00acbcc4ac5162eea2b7d9a5d"></a>

### [`00c4d8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d8d0.md) → [`00c4db54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4db54.md) FUN_00c4db54

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c4d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d2b8.md) · 呼出先 1件 [`00c3f1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c3f/00c3f1ec.md)
- 新版 呼出元 1件 [`00c4d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4d53c.md) · 呼出先 1件 [`00c3f470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c3f/00c3f470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4d8ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d8d0.md#insn-00c4d8ec)
- 新版 [`00c4db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4db54.md#insn-00c4db70)

~~~diff
- 00c4d8ec ["INT_ADD", "register:40f0:8", ["const:c4d8ec:8", "const:4:8"]]
- 00c4d8ec ["CALL", null, ["callee:00c3f470:8"]]
+ 00c4db70 ["INT_ADD", "register:40f0:8", ["const:c4db70:8", "const:4:8"]]
+ 00c4db70 ["CALL", null, ["callee:00c3f470:8"]]
- 00c4d8ec bytes 40c6ff97
+ 00c4db70 bytes 40c6ff97
~~~


<a id="compare-5b1b495a4b3d47c96dfa828f93a96745"></a>

### [`00c4d938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d938.md) → [`00c4dbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dbbc.md) FUN_00c4dbbc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4d960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d938.md#insn-00c4d960) · [`00c4d98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d938.md#insn-00c4d98c) · [`00c4d9f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4d938.md#insn-00c4d9f4)
- 新版 [`00c4dbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dbbc.md#insn-00c4dbe4) · [`00c4dc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dbbc.md#insn-00c4dc10) · [`00c4dc78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dbbc.md#insn-00c4dc78)

~~~diff
- 00c4d960 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4d960 ["INT_ADD", "register:40f0:8", ["const:c4d960:8", "const:4:8"]]
- 00c4d960 ["CALLIND", null, ["register:0:8"]]
+ 00c4dbe4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4dbe4 ["INT_ADD", "register:40f0:8", ["const:c4dbe4:8", "const:4:8"]]
+ 00c4dbe4 ["CALLIND", null, ["register:0:8"]]
- 00c4d960 bytes 00013fd6
+ 00c4dbe4 bytes 00013fd6
- 00c4d98c ["INT_ADD", "register:40f0:8", ["const:c4d98c:8", "const:4:8"]]
- 00c4d98c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4dc10 ["INT_ADD", "register:40f0:8", ["const:c4dc10:8", "const:4:8"]]
+ 00c4dc10 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4d98c bytes ed350094
+ 00c4dc10 bytes f0350094
- 00c4d9f4 ["INT_ADD", "register:40f0:8", ["const:c4d9f4:8", "const:4:8"]]
- 00c4d9f4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4dc78 ["INT_ADD", "register:40f0:8", ["const:c4dc78:8", "const:4:8"]]
+ 00c4dc78 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4d9f4 bytes d3350094
+ 00c4dc78 bytes d6350094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddcda3cac445d6c4cefcafd6a0dc7731"></a>

### [`00c4daa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4daa8.md) → [`00c4dd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dd2c.md) FUN_00c4dd2c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4daf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4daa8.md#insn-00c4daf4) · [`00c4db1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4daa8.md#insn-00c4db1c) · [`00c4db54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4daa8.md#insn-00c4db54)
- 新版 [`00c4dd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dd2c.md#insn-00c4dd78) · [`00c4dda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dd2c.md#insn-00c4dda0) · [`00c4ddd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dd2c.md#insn-00c4ddd8)

~~~diff
- 00c4daf4 ["INT_ADD", "register:40f0:8", ["const:c4daf4:8", "const:4:8"]]
- 00c4daf4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4dd78 ["INT_ADD", "register:40f0:8", ["const:c4dd78:8", "const:4:8"]]
+ 00c4dd78 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4daf4 bytes 93350094
+ 00c4dd78 bytes 96350094
- 00c4db1c ["INT_ADD", "register:40f0:8", ["const:c4db1c:8", "const:4:8"]]
- 00c4db1c ["CALL", null, ["callee:00c46458:8"]]
+ 00c4dda0 ["INT_ADD", "register:40f0:8", ["const:c4dda0:8", "const:4:8"]]
+ 00c4dda0 ["CALL", null, ["callee:00c46458:8"]]
- 00c4db1c bytes aee1ff97
+ 00c4dda0 bytes aee1ff97
- 00c4db54 ["INT_ADD", "register:40f0:8", ["const:c4db54:8", "const:4:8"]]
- 00c4db54 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4ddd8 ["INT_ADD", "register:40f0:8", ["const:c4ddd8:8", "const:4:8"]]
+ 00c4ddd8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4db54 bytes 7b350094
+ 00c4ddd8 bytes 7e350094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2c1e6ffe88c2f94e2dca7ac90311029"></a>

### [`00c4dc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dc54.md) → [`00c4ded8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4ded8.md) FUN_00c4ded8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4dca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dc54.md#insn-00c4dca4) · [`00c4dcd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dc54.md#insn-00c4dcd8) · [`00c4dd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dc54.md#insn-00c4dd10)
- 新版 [`00c4df28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4ded8.md#insn-00c4df28) · [`00c4df5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4ded8.md#insn-00c4df5c) · [`00c4df94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4ded8.md#insn-00c4df94)

~~~diff
- 00c4dca4 ["INT_ADD", "register:40f0:8", ["const:c4dca4:8", "const:4:8"]]
- 00c4dca4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4df28 ["INT_ADD", "register:40f0:8", ["const:c4df28:8", "const:4:8"]]
+ 00c4df28 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4dca4 bytes 27350094
+ 00c4df28 bytes 2a350094
- 00c4dcd8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4dcd8 ["INT_ADD", "register:40f0:8", ["const:c4dcd8:8", "const:4:8"]]
- 00c4dcd8 ["CALLIND", null, ["register:0:8"]]
+ 00c4df5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4df5c ["INT_ADD", "register:40f0:8", ["const:c4df5c:8", "const:4:8"]]
+ 00c4df5c ["CALLIND", null, ["register:0:8"]]
- 00c4dcd8 bytes 00013fd6
+ 00c4df5c bytes 00013fd6
- 00c4dd10 ["INT_ADD", "register:40f0:8", ["const:c4dd10:8", "const:4:8"]]
- 00c4dd10 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4df94 ["INT_ADD", "register:40f0:8", ["const:c4df94:8", "const:4:8"]]
+ 00c4df94 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4dd10 bytes 0c350094
+ 00c4df94 bytes 0f350094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a040f102573cfb6611daf50b79316b07"></a>

### [`00c4dd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dd60.md) → [`00c4dfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dfe4.md) FUN_00c4dfe4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4dd8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dd60.md#insn-00c4dd8c) · [`00c4ddb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dd60.md#insn-00c4ddb0) · [`00c4dddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dd60.md#insn-00c4dddc)
- 新版 [`00c4e010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dfe4.md#insn-00c4e010) · [`00c4e034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dfe4.md#insn-00c4e034) · [`00c4e060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4d/00c4dfe4.md#insn-00c4e060)

~~~diff
- 00c4dd8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4dd8c ["INT_ADD", "register:40f0:8", ["const:c4dd8c:8", "const:4:8"]]
- 00c4dd8c ["CALLIND", null, ["register:0:8"]]
+ 00c4e010 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e010 ["INT_ADD", "register:40f0:8", ["const:c4e010:8", "const:4:8"]]
+ 00c4e010 ["CALLIND", null, ["register:0:8"]]
- 00c4dd8c bytes 00013fd6
+ 00c4e010 bytes 00013fd6
- 00c4ddb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4ddb0 ["INT_ADD", "register:40f0:8", ["const:c4ddb0:8", "const:4:8"]]
- 00c4ddb0 ["CALLIND", null, ["register:0:8"]]
+ 00c4e034 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e034 ["INT_ADD", "register:40f0:8", ["const:c4e034:8", "const:4:8"]]
+ 00c4e034 ["CALLIND", null, ["register:0:8"]]
- 00c4ddb0 bytes 00013fd6
+ 00c4e034 bytes 00013fd6
- 00c4dddc ["INT_ADD", "register:40f0:8", ["const:c4dddc:8", "const:4:8"]]
- 00c4dddc ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4e060 ["INT_ADD", "register:40f0:8", ["const:c4e060:8", "const:4:8"]]
+ 00c4e060 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4dddc bytes d9340094
+ 00c4e060 bytes dc340094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c03e510117c1a4a44fe50e5e8df0aba1"></a>

### [`00c4dfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dfb0.md) → [`00c4e234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e234.md) FUN_00c4e234

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4dfdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dfb0.md#insn-00c4dfdc) · [`00c4e000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dfb0.md#insn-00c4e000) · [`00c4e02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4d/00c4dfb0.md#insn-00c4e02c)
- 新版 [`00c4e260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e234.md#insn-00c4e260) · [`00c4e284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e234.md#insn-00c4e284) · [`00c4e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e234.md#insn-00c4e2b0)

~~~diff
- 00c4dfdc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4dfdc ["INT_ADD", "register:40f0:8", ["const:c4dfdc:8", "const:4:8"]]
- 00c4dfdc ["CALLIND", null, ["register:0:8"]]
+ 00c4e260 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e260 ["INT_ADD", "register:40f0:8", ["const:c4e260:8", "const:4:8"]]
+ 00c4e260 ["CALLIND", null, ["register:0:8"]]
- 00c4dfdc bytes 00013fd6
+ 00c4e260 bytes 00013fd6
- 00c4e000 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e000 ["INT_ADD", "register:40f0:8", ["const:c4e000:8", "const:4:8"]]
- 00c4e000 ["CALLIND", null, ["register:0:8"]]
+ 00c4e284 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e284 ["INT_ADD", "register:40f0:8", ["const:c4e284:8", "const:4:8"]]
+ 00c4e284 ["CALLIND", null, ["register:0:8"]]
- 00c4e000 bytes 00013fd6
+ 00c4e284 bytes 00013fd6
- 00c4e02c ["INT_ADD", "register:40f0:8", ["const:c4e02c:8", "const:4:8"]]
- 00c4e02c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4e2b0 ["INT_ADD", "register:40f0:8", ["const:c4e2b0:8", "const:4:8"]]
+ 00c4e2b0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4e02c bytes 45340094
+ 00c4e2b0 bytes 48340094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b047832857519706cb343fc10d6be1e"></a>

### [`00c4e2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e2d4.md) → [`00c4e558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e558.md) FUN_00c4e558

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4e300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e2d4.md#insn-00c4e300) · [`00c4e324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e2d4.md#insn-00c4e324) · [`00c4e350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e2d4.md#insn-00c4e350)
- 新版 [`00c4e584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e558.md#insn-00c4e584) · [`00c4e5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e558.md#insn-00c4e5a8) · [`00c4e5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e558.md#insn-00c4e5d4)

~~~diff
- 00c4e300 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e300 ["INT_ADD", "register:40f0:8", ["const:c4e300:8", "const:4:8"]]
- 00c4e300 ["CALLIND", null, ["register:0:8"]]
+ 00c4e584 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e584 ["INT_ADD", "register:40f0:8", ["const:c4e584:8", "const:4:8"]]
+ 00c4e584 ["CALLIND", null, ["register:0:8"]]
- 00c4e300 bytes 00013fd6
+ 00c4e584 bytes 00013fd6
- 00c4e324 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e324 ["INT_ADD", "register:40f0:8", ["const:c4e324:8", "const:4:8"]]
- 00c4e324 ["CALLIND", null, ["register:0:8"]]
+ 00c4e5a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e5a8 ["INT_ADD", "register:40f0:8", ["const:c4e5a8:8", "const:4:8"]]
+ 00c4e5a8 ["CALLIND", null, ["register:0:8"]]
- 00c4e324 bytes 00013fd6
+ 00c4e5a8 bytes 00013fd6
- 00c4e350 ["INT_ADD", "register:40f0:8", ["const:c4e350:8", "const:4:8"]]
- 00c4e350 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4e5d4 ["INT_ADD", "register:40f0:8", ["const:c4e5d4:8", "const:4:8"]]
+ 00c4e5d4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4e350 bytes 7c330094
+ 00c4e5d4 bytes 7f330094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1ce821f76787960e80fe8c8b6cb80f74"></a>

### [`00c4e610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e610.md) → [`00c4e894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e894.md) FUN_00c4e894

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4e65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e610.md#insn-00c4e65c) · [`00c4e688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e610.md#insn-00c4e688) · [`00c4e6b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e610.md#insn-00c4e6b4)
- 新版 [`00c4e8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e894.md#insn-00c4e8e0) · [`00c4e90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e894.md#insn-00c4e90c) · [`00c4e938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e894.md#insn-00c4e938)

~~~diff
- 00c4e65c ["INT_ADD", "register:40f0:8", ["const:c4e65c:8", "const:4:8"]]
- 00c4e65c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4e8e0 ["INT_ADD", "register:40f0:8", ["const:c4e8e0:8", "const:4:8"]]
+ 00c4e8e0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4e65c bytes b9320094
+ 00c4e8e0 bytes bc320094
- 00c4e688 ["INT_ADD", "register:40f0:8", ["const:c4e688:8", "const:4:8"]]
- 00c4e688 ["CALL", null, ["callee:00c46458:8"]]
+ 00c4e90c ["INT_ADD", "register:40f0:8", ["const:c4e90c:8", "const:4:8"]]
+ 00c4e90c ["CALL", null, ["callee:00c46458:8"]]
- 00c4e688 bytes d3deff97
+ 00c4e90c bytes d3deff97
- 00c4e6b4 ["INT_ADD", "register:40f0:8", ["const:c4e6b4:8", "const:4:8"]]
- 00c4e6b4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4e938 ["INT_ADD", "register:40f0:8", ["const:c4e938:8", "const:4:8"]]
+ 00c4e938 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4e6b4 bytes a3320094
+ 00c4e938 bytes a6320094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f061c429c224a92b5815a098ccbce000"></a>

### [`00c4e708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e708.md) → [`00c4e98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e98c.md) FUN_00c4e98c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4e734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e708.md#insn-00c4e734) · [`00c4e758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e708.md#insn-00c4e758) · [`00c4e770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e708.md#insn-00c4e770)
- 新版 [`00c4e9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e98c.md#insn-00c4e9b8) · [`00c4e9dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e98c.md#insn-00c4e9dc) · [`00c4e9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4e98c.md#insn-00c4e9f4)

~~~diff
- 00c4e734 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e734 ["INT_ADD", "register:40f0:8", ["const:c4e734:8", "const:4:8"]]
- 00c4e734 ["CALLIND", null, ["register:0:8"]]
+ 00c4e9b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e9b8 ["INT_ADD", "register:40f0:8", ["const:c4e9b8:8", "const:4:8"]]
+ 00c4e9b8 ["CALLIND", null, ["register:0:8"]]
- 00c4e734 bytes 00013fd6
+ 00c4e9b8 bytes 00013fd6
- 00c4e758 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e758 ["INT_ADD", "register:40f0:8", ["const:c4e758:8", "const:4:8"]]
- 00c4e758 ["CALLIND", null, ["register:0:8"]]
+ 00c4e9dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e9dc ["INT_ADD", "register:40f0:8", ["const:c4e9dc:8", "const:4:8"]]
+ 00c4e9dc ["CALLIND", null, ["register:0:8"]]
- 00c4e758 bytes 00013fd6
+ 00c4e9dc bytes 00013fd6
- 00c4e770 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e770 ["INT_ADD", "register:40f0:8", ["const:c4e770:8", "const:4:8"]]
- 00c4e770 ["CALLIND", null, ["register:0:8"]]
+ 00c4e9f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4e9f4 ["INT_ADD", "register:40f0:8", ["const:c4e9f4:8", "const:4:8"]]
+ 00c4e9f4 ["CALLIND", null, ["register:0:8"]]
- 00c4e770 bytes 00013fd6
+ 00c4e9f4 bytes 00013fd6
~~~


<a id="compare-6a93c2b9f93c200dec787c300aa36713"></a>

### [`00c4e954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e954.md) → [`00c4ebd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ebd8.md) FUN_00c4ebd8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4e998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e954.md#insn-00c4e998) · [`00c4e9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e954.md#insn-00c4e9e4) · [`00c4ea28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4e954.md#insn-00c4ea28)
- 新版 [`00c4ec1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ebd8.md#insn-00c4ec1c) · [`00c4ec68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ebd8.md#insn-00c4ec68) · [`00c4ecac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ebd8.md#insn-00c4ecac)

~~~diff
- 00c4e998 ["INT_ADD", "register:40f0:8", ["const:c4e998:8", "const:4:8"]]
- 00c4e998 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4ec1c ["INT_ADD", "register:40f0:8", ["const:c4ec1c:8", "const:4:8"]]
+ 00c4ec1c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4e998 bytes ea310094
+ 00c4ec1c bytes ed310094
- 00c4e9e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4e9e4 ["INT_ADD", "register:40f0:8", ["const:c4e9e4:8", "const:4:8"]]
- 00c4e9e4 ["CALLIND", null, ["register:0:8"]]
+ 00c4ec68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4ec68 ["INT_ADD", "register:40f0:8", ["const:c4ec68:8", "const:4:8"]]
+ 00c4ec68 ["CALLIND", null, ["register:0:8"]]
- 00c4e9e4 bytes 00013fd6
+ 00c4ec68 bytes 00013fd6
- 00c4ea28 ["INT_ADD", "register:40f0:8", ["const:c4ea28:8", "const:4:8"]]
- 00c4ea28 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c4ecac ["INT_ADD", "register:40f0:8", ["const:c4ecac:8", "const:4:8"]]
+ 00c4ecac ["CALL", null, ["callee:00c5c470:8"]]
- 00c4ea28 bytes ee350094
+ 00c4ecac bytes f1350094
~~~


<a id="compare-5fde770a98fa6e2e20b3fff8c3ea801d"></a>

### [`00c4ea4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4ea4c.md) → [`00c4ecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ecd0.md) FUN_00c4ecd0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4ea78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4ea4c.md#insn-00c4ea78) · [`00c4ea9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4ea4c.md#insn-00c4ea9c) · [`00c4ead8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4ea4c.md#insn-00c4ead8)
- 新版 [`00c4ecfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ecd0.md#insn-00c4ecfc) · [`00c4ed20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ecd0.md#insn-00c4ed20) · [`00c4ed5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4e/00c4ecd0.md#insn-00c4ed5c)

~~~diff
- 00c4ea78 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4ea78 ["INT_ADD", "register:40f0:8", ["const:c4ea78:8", "const:4:8"]]
- 00c4ea78 ["CALLIND", null, ["register:0:8"]]
+ 00c4ecfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4ecfc ["INT_ADD", "register:40f0:8", ["const:c4ecfc:8", "const:4:8"]]
+ 00c4ecfc ["CALLIND", null, ["register:0:8"]]
- 00c4ea78 bytes 00013fd6
+ 00c4ecfc bytes 00013fd6
- 00c4ea9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4ea9c ["INT_ADD", "register:40f0:8", ["const:c4ea9c:8", "const:4:8"]]
- 00c4ea9c ["CALLIND", null, ["register:0:8"]]
+ 00c4ed20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4ed20 ["INT_ADD", "register:40f0:8", ["const:c4ed20:8", "const:4:8"]]
+ 00c4ed20 ["CALLIND", null, ["register:0:8"]]
- 00c4ea9c bytes 00013fd6
+ 00c4ed20 bytes 00013fd6
- 00c4ead8 ["INT_ADD", "register:40f0:8", ["const:c4ead8:8", "const:4:8"]]
- 00c4ead8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4ed5c ["INT_ADD", "register:40f0:8", ["const:c4ed5c:8", "const:4:8"]]
+ 00c4ed5c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4ead8 bytes 9a310094
+ 00c4ed5c bytes 9d310094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9d130703350b92d4c17b6bf2c6b6601"></a>

### [`00c4ef5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4ef5c.md) → [`00c4f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f1e0.md) FUN_00c4f1e0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c4ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4ef5c.md#insn-00c4ef88) · [`00c4efac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4ef5c.md#insn-00c4efac) · [`00c4efd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c4e/00c4ef5c.md#insn-00c4efd8)
- 新版 [`00c4f20c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f1e0.md#insn-00c4f20c) · [`00c4f230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f1e0.md#insn-00c4f230) · [`00c4f25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c4f/00c4f1e0.md#insn-00c4f25c)

~~~diff
- 00c4ef88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4ef88 ["INT_ADD", "register:40f0:8", ["const:c4ef88:8", "const:4:8"]]
- 00c4ef88 ["CALLIND", null, ["register:0:8"]]
+ 00c4f20c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4f20c ["INT_ADD", "register:40f0:8", ["const:c4f20c:8", "const:4:8"]]
+ 00c4f20c ["CALLIND", null, ["register:0:8"]]
- 00c4ef88 bytes 00013fd6
+ 00c4f20c bytes 00013fd6
- 00c4efac ["COPY", "register:0:8", ["register:4040:8"]]
- 00c4efac ["INT_ADD", "register:40f0:8", ["const:c4efac:8", "const:4:8"]]
- 00c4efac ["CALLIND", null, ["register:0:8"]]
+ 00c4f230 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c4f230 ["INT_ADD", "register:40f0:8", ["const:c4f230:8", "const:4:8"]]
+ 00c4f230 ["CALLIND", null, ["register:0:8"]]
- 00c4efac bytes 00013fd6
+ 00c4f230 bytes 00013fd6
- 00c4efd8 ["INT_ADD", "register:40f0:8", ["const:c4efd8:8", "const:4:8"]]
- 00c4efd8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c4f25c ["INT_ADD", "register:40f0:8", ["const:c4f25c:8", "const:4:8"]]
+ 00c4f25c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c4efd8 bytes 5a300094
+ 00c4f25c bytes 5d300094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d5b7c40856636e8753f65cbd0382f71"></a>

### [`00c505cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c505cc.md) → [`00c50850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50850.md) FUN_00c50850

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c50610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c505cc.md#insn-00c50610) · [`00c50674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c505cc.md#insn-00c50674) · [`00c506b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c505cc.md#insn-00c506b8)
- 新版 [`00c50894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50850.md#insn-00c50894) · [`00c508f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50850.md#insn-00c508f8) · [`00c5093c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50850.md#insn-00c5093c)

~~~diff
- 00c50610 ["INT_ADD", "register:40f0:8", ["const:c50610:8", "const:4:8"]]
- 00c50610 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c50894 ["INT_ADD", "register:40f0:8", ["const:c50894:8", "const:4:8"]]
+ 00c50894 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c50610 bytes cc2a0094
+ 00c50894 bytes cf2a0094
- 00c50674 ["INT_ADD", "register:40f0:8", ["const:c50674:8", "const:4:8"]]
- 00c50674 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c508f8 ["INT_ADD", "register:40f0:8", ["const:c508f8:8", "const:4:8"]]
+ 00c508f8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c50674 bytes b32a0094
+ 00c508f8 bytes b62a0094
- 00c506b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c506b8 ["INT_ADD", "register:40f0:8", ["const:c506b8:8", "const:4:8"]]
- 00c506b8 ["CALLIND", null, ["register:0:8"]]
+ 00c5093c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5093c ["INT_ADD", "register:40f0:8", ["const:c5093c:8", "const:4:8"]]
+ 00c5093c ["CALLIND", null, ["register:0:8"]]
- 00c506b8 bytes 00013fd6
+ 00c5093c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a8ffd8451079b5c3a076fcea95ea9cc"></a>

### [`00c50844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50844.md) → [`00c50ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50ac8.md) FUN_00c50ac8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c461d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c46/00c461d4.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c46458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c46/00c46458.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c50888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50844.md#insn-00c50888) · [`00c508f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50844.md#insn-00c508f0) · [`00c50918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50844.md#insn-00c50918)
- 新版 [`00c50b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50ac8.md#insn-00c50b0c) · [`00c50b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50ac8.md#insn-00c50b74) · [`00c50b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50ac8.md#insn-00c50b9c)

~~~diff
- 00c50888 ["INT_ADD", "register:40f0:8", ["const:c50888:8", "const:4:8"]]
- 00c50888 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c50b0c ["INT_ADD", "register:40f0:8", ["const:c50b0c:8", "const:4:8"]]
+ 00c50b0c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c50888 bytes 2e2a0094
+ 00c50b0c bytes 312a0094
- 00c508f0 ["INT_ADD", "register:40f0:8", ["const:c508f0:8", "const:4:8"]]
- 00c508f0 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c50b74 ["INT_ADD", "register:40f0:8", ["const:c50b74:8", "const:4:8"]]
+ 00c50b74 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c508f0 bytes 142a0094
+ 00c50b74 bytes 172a0094
- 00c50918 ["INT_ADD", "register:40f0:8", ["const:c50918:8", "const:4:8"]]
- 00c50918 ["CALL", null, ["callee:00c46458:8"]]
+ 00c50b9c ["INT_ADD", "register:40f0:8", ["const:c50b9c:8", "const:4:8"]]
+ 00c50b9c ["CALL", null, ["callee:00c46458:8"]]
- 00c50918 bytes 2fd6ff97
+ 00c50b9c bytes 2fd6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67ac84620528a0187761b738dd84510f"></a>

### [`00c509ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c509ac.md) → [`00c50c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50c30.md) FUN_00c50c30

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c509cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c509ac.md#insn-00c509cc) · [`00c509f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c509ac.md#insn-00c509f8) · [`00c50a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c509ac.md#insn-00c50a2c)
- 新版 [`00c50c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50c30.md#insn-00c50c50) · [`00c50c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50c30.md#insn-00c50c7c) · [`00c50cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c50/00c50c30.md#insn-00c50cb0)

~~~diff
- 00c509cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c509cc ["INT_ADD", "register:40f0:8", ["const:c509cc:8", "const:4:8"]]
- 00c509cc ["CALLIND", null, ["register:0:8"]]
+ 00c50c50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c50c50 ["INT_ADD", "register:40f0:8", ["const:c50c50:8", "const:4:8"]]
+ 00c50c50 ["CALLIND", null, ["register:0:8"]]
- 00c509cc bytes 00013fd6
+ 00c50c50 bytes 00013fd6
- 00c509f8 ["INT_ADD", "register:40f0:8", ["const:c509f8:8", "const:4:8"]]
- 00c509f8 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c50c7c ["INT_ADD", "register:40f0:8", ["const:c50c7c:8", "const:4:8"]]
+ 00c50c7c ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c509f8 bytes d2290094
+ 00c50c7c bytes d5290094
- 00c50a2c ["INT_ADD", "register:40f0:8", ["const:c50a2c:8", "const:4:8"]]
- 00c50a2c ["CALL", null, ["callee:00c5c470:8"]]
+ 00c50cb0 ["INT_ADD", "register:40f0:8", ["const:c50cb0:8", "const:4:8"]]
+ 00c50cb0 ["CALL", null, ["callee:00c5c470:8"]]
- 00c50a2c bytes ed2d0094
+ 00c50cb0 bytes f02d0094
~~~


<a id="compare-447fd225d01997b662f11a764e2228fa"></a>

### [`00c50dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50dcc.md) → [`00c51050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51050.md) FUN_00c51050

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c50df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50dcc.md#insn-00c50df8) · [`00c50e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50dcc.md#insn-00c50e1c) · [`00c50e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50dcc.md#insn-00c50e48)
- 新版 [`00c5107c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51050.md#insn-00c5107c) · [`00c510a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51050.md#insn-00c510a0) · [`00c510cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51050.md#insn-00c510cc)

~~~diff
- 00c50df8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c50df8 ["INT_ADD", "register:40f0:8", ["const:c50df8:8", "const:4:8"]]
- 00c50df8 ["CALLIND", null, ["register:0:8"]]
+ 00c5107c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5107c ["INT_ADD", "register:40f0:8", ["const:c5107c:8", "const:4:8"]]
+ 00c5107c ["CALLIND", null, ["register:0:8"]]
- 00c50df8 bytes 00013fd6
+ 00c5107c bytes 00013fd6
- 00c50e1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c50e1c ["INT_ADD", "register:40f0:8", ["const:c50e1c:8", "const:4:8"]]
- 00c50e1c ["CALLIND", null, ["register:0:8"]]
+ 00c510a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c510a0 ["INT_ADD", "register:40f0:8", ["const:c510a0:8", "const:4:8"]]
+ 00c510a0 ["CALLIND", null, ["register:0:8"]]
- 00c50e1c bytes 00013fd6
+ 00c510a0 bytes 00013fd6
- 00c50e48 ["INT_ADD", "register:40f0:8", ["const:c50e48:8", "const:4:8"]]
- 00c50e48 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c510cc ["INT_ADD", "register:40f0:8", ["const:c510cc:8", "const:4:8"]]
+ 00c510cc ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c50e48 bytes be280094
+ 00c510cc bytes c1280094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0f0e77c5f75dd961fb8a886864204b3"></a>

### [`00c50f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50f40.md) → [`00c511c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c511c4.md) FUN_00c511c4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c50f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50f40.md#insn-00c50f6c) · [`00c50f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50f40.md#insn-00c50f90) · [`00c50fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c50/00c50f40.md#insn-00c50fbc)
- 新版 [`00c511f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c511c4.md#insn-00c511f0) · [`00c51214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c511c4.md#insn-00c51214) · [`00c51240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c511c4.md#insn-00c51240)

~~~diff
- 00c50f6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c50f6c ["INT_ADD", "register:40f0:8", ["const:c50f6c:8", "const:4:8"]]
- 00c50f6c ["CALLIND", null, ["register:0:8"]]
+ 00c511f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c511f0 ["INT_ADD", "register:40f0:8", ["const:c511f0:8", "const:4:8"]]
+ 00c511f0 ["CALLIND", null, ["register:0:8"]]
- 00c50f6c bytes 00013fd6
+ 00c511f0 bytes 00013fd6
- 00c50f90 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c50f90 ["INT_ADD", "register:40f0:8", ["const:c50f90:8", "const:4:8"]]
- 00c50f90 ["CALLIND", null, ["register:0:8"]]
+ 00c51214 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51214 ["INT_ADD", "register:40f0:8", ["const:c51214:8", "const:4:8"]]
+ 00c51214 ["CALLIND", null, ["register:0:8"]]
- 00c50f90 bytes 00013fd6
+ 00c51214 bytes 00013fd6
- 00c50fbc ["INT_ADD", "register:40f0:8", ["const:c50fbc:8", "const:4:8"]]
- 00c50fbc ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c51240 ["INT_ADD", "register:40f0:8", ["const:c51240:8", "const:4:8"]]
+ 00c51240 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c50fbc bytes 61280094
+ 00c51240 bytes 64280094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d9de5c25346998d25ce7ee5e6f5b09e"></a>

### [`00c512d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c512d8.md) → [`00c5155c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c5155c.md) FUN_00c5155c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5132c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c512d8.md#insn-00c5132c) · [`00c51348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c512d8.md#insn-00c51348) · [`00c51380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c512d8.md#insn-00c51380)
- 新版 [`00c515b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c5155c.md#insn-00c515b0) · [`00c515cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c5155c.md#insn-00c515cc) · [`00c51604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c5155c.md#insn-00c51604)

~~~diff
- 00c5132c ["INT_ADD", "register:40f0:8", ["const:c5132c:8", "const:4:8"]]
- 00c5132c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c515b0 ["INT_ADD", "register:40f0:8", ["const:c515b0:8", "const:4:8"]]
+ 00c515b0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c5132c bytes 85270094
+ 00c515b0 bytes 88270094
- 00c51348 ["INT_ADD", "register:40f0:8", ["const:c51348:8", "const:4:8"]]
- 00c51348 ["CALL", null, ["callee:00c59330:8"]]
+ 00c515cc ["INT_ADD", "register:40f0:8", ["const:c515cc:8", "const:4:8"]]
+ 00c515cc ["CALL", null, ["callee:00c59330:8"]]
- 00c51348 bytes 561f0094
+ 00c515cc bytes 591f0094
- 00c51380 ["INT_ADD", "register:40f0:8", ["const:c51380:8", "const:4:8"]]
- 00c51380 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c51604 ["INT_ADD", "register:40f0:8", ["const:c51604:8", "const:4:8"]]
+ 00c51604 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c51380 bytes 70270094
+ 00c51604 bytes 73270094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-267dc90e2760616abcb256fe609d5361"></a>

### [`00c5144c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c5144c.md) → [`00c516d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c516d0.md) FUN_00c516d0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c51490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c5144c.md#insn-00c51490) · [`00c514dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c5144c.md#insn-00c514dc) · [`00c51520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c5144c.md#insn-00c51520)
- 新版 [`00c51714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c516d0.md#insn-00c51714) · [`00c51760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c516d0.md#insn-00c51760) · [`00c517a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c516d0.md#insn-00c517a4)

~~~diff
- 00c51490 ["INT_ADD", "register:40f0:8", ["const:c51490:8", "const:4:8"]]
- 00c51490 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c51714 ["INT_ADD", "register:40f0:8", ["const:c51714:8", "const:4:8"]]
+ 00c51714 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c51490 bytes 2c270094
+ 00c51714 bytes 2f270094
- 00c514dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c514dc ["INT_ADD", "register:40f0:8", ["const:c514dc:8", "const:4:8"]]
- 00c514dc ["CALLIND", null, ["register:0:8"]]
+ 00c51760 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51760 ["INT_ADD", "register:40f0:8", ["const:c51760:8", "const:4:8"]]
+ 00c51760 ["CALLIND", null, ["register:0:8"]]
- 00c514dc bytes 00013fd6
+ 00c51760 bytes 00013fd6
- 00c51520 ["INT_ADD", "register:40f0:8", ["const:c51520:8", "const:4:8"]]
- 00c51520 ["CALL", null, ["callee:00c5c470:8"]]
+ 00c517a4 ["INT_ADD", "register:40f0:8", ["const:c517a4:8", "const:4:8"]]
+ 00c517a4 ["CALL", null, ["callee:00c5c470:8"]]
- 00c51520 bytes 302b0094
+ 00c517a4 bytes 332b0094
~~~


<a id="compare-9728e4b089b206bd8350e9e9f4ee2a85"></a>

### [`00c51814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51814.md) → [`00c51a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51a98.md) FUN_00c51a98

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5183c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51814.md#insn-00c5183c) · [`00c51874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51814.md#insn-00c51874) · [`00c51890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51814.md#insn-00c51890)
- 新版 [`00c51ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51a98.md#insn-00c51ac0) · [`00c51af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51a98.md#insn-00c51af8) · [`00c51b14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51a98.md#insn-00c51b14)

~~~diff
- 00c5183c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5183c ["INT_ADD", "register:40f0:8", ["const:c5183c:8", "const:4:8"]]
- 00c5183c ["CALLIND", null, ["register:0:8"]]
+ 00c51ac0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51ac0 ["INT_ADD", "register:40f0:8", ["const:c51ac0:8", "const:4:8"]]
+ 00c51ac0 ["CALLIND", null, ["register:0:8"]]
- 00c5183c bytes 00013fd6
+ 00c51ac0 bytes 00013fd6
- 00c51874 ["INT_ADD", "register:40f0:8", ["const:c51874:8", "const:4:8"]]
- 00c51874 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c51af8 ["INT_ADD", "register:40f0:8", ["const:c51af8:8", "const:4:8"]]
+ 00c51af8 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c51874 bytes 33260094
+ 00c51af8 bytes 36260094
- 00c51890 ["INT_ADD", "register:40f0:8", ["const:c51890:8", "const:4:8"]]
- 00c51890 ["CALL", null, ["callee:00c59330:8"]]
+ 00c51b14 ["INT_ADD", "register:40f0:8", ["const:c51b14:8", "const:4:8"]]
+ 00c51b14 ["CALL", null, ["callee:00c59330:8"]]
- 00c51890 bytes 041e0094
+ 00c51b14 bytes 071e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de42d8393fb08c606d882472e8f2dce7"></a>

### [`00c51a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51a08.md) → [`00c51c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51c8c.md) FUN_00c51c8c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c51a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51a08.md#insn-00c51a4c) · [`00c51a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51a08.md#insn-00c51a9c) · [`00c51ac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51a08.md#insn-00c51ac0)
- 新版 [`00c51cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51c8c.md#insn-00c51cd0) · [`00c51d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51c8c.md#insn-00c51d20) · [`00c51d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51c8c.md#insn-00c51d44)

~~~diff
- 00c51a4c ["INT_ADD", "register:40f0:8", ["const:c51a4c:8", "const:4:8"]]
- 00c51a4c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c51cd0 ["INT_ADD", "register:40f0:8", ["const:c51cd0:8", "const:4:8"]]
+ 00c51cd0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c51a4c bytes bd250094
+ 00c51cd0 bytes c0250094
- 00c51a9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51a9c ["INT_ADD", "register:40f0:8", ["const:c51a9c:8", "const:4:8"]]
- 00c51a9c ["CALLIND", null, ["register:0:8"]]
+ 00c51d20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51d20 ["INT_ADD", "register:40f0:8", ["const:c51d20:8", "const:4:8"]]
+ 00c51d20 ["CALLIND", null, ["register:0:8"]]
- 00c51a9c bytes 00013fd6
+ 00c51d20 bytes 00013fd6
- 00c51ac0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51ac0 ["INT_ADD", "register:40f0:8", ["const:c51ac0:8", "const:4:8"]]
- 00c51ac0 ["CALLIND", null, ["register:0:8"]]
+ 00c51d44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51d44 ["INT_ADD", "register:40f0:8", ["const:c51d44:8", "const:4:8"]]
+ 00c51d44 ["CALLIND", null, ["register:0:8"]]
- 00c51ac0 bytes 00013fd6
+ 00c51d44 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bf269e195e8288d158b995ec816fceb"></a>

### [`00c51b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51b30.md) → [`00c51db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51db4.md) FUN_00c51db4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c51b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51b30.md#insn-00c51b5c) · [`00c51b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51b30.md#insn-00c51b80) · [`00c51bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51b30.md#insn-00c51bac)
- 新版 [`00c51de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51db4.md#insn-00c51de0) · [`00c51e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51db4.md#insn-00c51e04) · [`00c51e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c51/00c51db4.md#insn-00c51e30)

~~~diff
- 00c51b5c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51b5c ["INT_ADD", "register:40f0:8", ["const:c51b5c:8", "const:4:8"]]
- 00c51b5c ["CALLIND", null, ["register:0:8"]]
+ 00c51de0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51de0 ["INT_ADD", "register:40f0:8", ["const:c51de0:8", "const:4:8"]]
+ 00c51de0 ["CALLIND", null, ["register:0:8"]]
- 00c51b5c bytes 00013fd6
+ 00c51de0 bytes 00013fd6
- 00c51b80 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c51b80 ["INT_ADD", "register:40f0:8", ["const:c51b80:8", "const:4:8"]]
- 00c51b80 ["CALLIND", null, ["register:0:8"]]
+ 00c51e04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c51e04 ["INT_ADD", "register:40f0:8", ["const:c51e04:8", "const:4:8"]]
+ 00c51e04 ["CALLIND", null, ["register:0:8"]]
- 00c51b80 bytes 00013fd6
+ 00c51e04 bytes 00013fd6
- 00c51bac ["INT_ADD", "register:40f0:8", ["const:c51bac:8", "const:4:8"]]
- 00c51bac ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c51e30 ["INT_ADD", "register:40f0:8", ["const:c51e30:8", "const:4:8"]]
+ 00c51e30 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c51bac bytes 65250094
+ 00c51e30 bytes 68250094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aecd6ba0fb4a79feb1d65855f3656cc2"></a>

### [`00c51fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51fec.md) → [`00c52270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52270.md) FUN_00c52270

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51fec.md#insn-00c52010) · [`00c52038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51fec.md#insn-00c52038) · [`00c52068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c51/00c51fec.md#insn-00c52068)
- 新版 [`00c52294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52270.md#insn-00c52294) · [`00c522bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52270.md#insn-00c522bc) · [`00c522ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52270.md#insn-00c522ec)

~~~diff
- 00c52010 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52010 ["INT_ADD", "register:40f0:8", ["const:c52010:8", "const:4:8"]]
- 00c52010 ["CALLIND", null, ["register:0:8"]]
+ 00c52294 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52294 ["INT_ADD", "register:40f0:8", ["const:c52294:8", "const:4:8"]]
+ 00c52294 ["CALLIND", null, ["register:0:8"]]
- 00c52010 bytes 00013fd6
+ 00c52294 bytes 00013fd6
- 00c52038 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52038 ["INT_ADD", "register:40f0:8", ["const:c52038:8", "const:4:8"]]
- 00c52038 ["CALLIND", null, ["register:0:8"]]
+ 00c522bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c522bc ["INT_ADD", "register:40f0:8", ["const:c522bc:8", "const:4:8"]]
+ 00c522bc ["CALLIND", null, ["register:0:8"]]
- 00c52038 bytes 00013fd6
+ 00c522bc bytes 00013fd6
- 00c52068 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52068 ["INT_ADD", "register:40f0:8", ["const:c52068:8", "const:4:8"]]
- 00c52068 ["CALLIND", null, ["register:0:8"]]
+ 00c522ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c522ec ["INT_ADD", "register:40f0:8", ["const:c522ec:8", "const:4:8"]]
+ 00c522ec ["CALLIND", null, ["register:0:8"]]
- 00c52068 bytes 00013fd6
+ 00c522ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e85c3cd158c9efc05e00b7519dc89c2a"></a>

### [`00c521ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c521ac.md) → [`00c52430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52430.md) FUN_00c52430

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c521e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c521ac.md#insn-00c521e8) · [`00c52218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c521ac.md#insn-00c52218) · [`00c52248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c521ac.md#insn-00c52248)
- 新版 [`00c5246c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52430.md#insn-00c5246c) · [`00c5249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52430.md#insn-00c5249c) · [`00c524cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52430.md#insn-00c524cc)

~~~diff
- 00c521e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c521e8 ["INT_ADD", "register:40f0:8", ["const:c521e8:8", "const:4:8"]]
- 00c521e8 ["CALLIND", null, ["register:0:8"]]
+ 00c5246c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5246c ["INT_ADD", "register:40f0:8", ["const:c5246c:8", "const:4:8"]]
+ 00c5246c ["CALLIND", null, ["register:0:8"]]
- 00c521e8 bytes 00013fd6
+ 00c5246c bytes 00013fd6
- 00c52218 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52218 ["INT_ADD", "register:40f0:8", ["const:c52218:8", "const:4:8"]]
- 00c52218 ["CALLIND", null, ["register:0:8"]]
+ 00c5249c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c5249c ["INT_ADD", "register:40f0:8", ["const:c5249c:8", "const:4:8"]]
+ 00c5249c ["CALLIND", null, ["register:0:8"]]
- 00c52218 bytes 00013fd6
+ 00c5249c bytes 00013fd6
- 00c52248 ["INT_ADD", "register:40f0:8", ["const:c52248:8", "const:4:8"]]
- 00c52248 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c524cc ["INT_ADD", "register:40f0:8", ["const:c524cc:8", "const:4:8"]]
+ 00c524cc ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c52248 bytes be230094
+ 00c524cc bytes c1230094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a6ef29b1eea13666369ea5ff7c8430b8"></a>

### [`00c52298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52298.md) → [`00c5251c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5251c.md) FUN_00c5251c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c522ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52298.md#insn-00c522ec) · [`00c52308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52298.md#insn-00c52308) · [`00c52340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52298.md#insn-00c52340)
- 新版 [`00c52570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5251c.md#insn-00c52570) · [`00c5258c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5251c.md#insn-00c5258c) · [`00c525c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c5251c.md#insn-00c525c4)

~~~diff
- 00c522ec ["INT_ADD", "register:40f0:8", ["const:c522ec:8", "const:4:8"]]
- 00c522ec ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c52570 ["INT_ADD", "register:40f0:8", ["const:c52570:8", "const:4:8"]]
+ 00c52570 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c522ec bytes 95230094
+ 00c52570 bytes 98230094
- 00c52308 ["INT_ADD", "register:40f0:8", ["const:c52308:8", "const:4:8"]]
- 00c52308 ["CALL", null, ["callee:00c59330:8"]]
+ 00c5258c ["INT_ADD", "register:40f0:8", ["const:c5258c:8", "const:4:8"]]
+ 00c5258c ["CALL", null, ["callee:00c59330:8"]]
- 00c52308 bytes 661b0094
+ 00c5258c bytes 691b0094
- 00c52340 ["INT_ADD", "register:40f0:8", ["const:c52340:8", "const:4:8"]]
- 00c52340 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c525c4 ["INT_ADD", "register:40f0:8", ["const:c525c4:8", "const:4:8"]]
+ 00c525c4 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c52340 bytes 80230094
+ 00c525c4 bytes 83230094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1a7c753b02ca1d8244ef5acf970581c"></a>

### [`00c52400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52400.md) → [`00c52684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52684.md) FUN_00c52684

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c5248c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52400.md#insn-00c5248c) · [`00c524b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52400.md#insn-00c524b4) · [`00c524e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52400.md#insn-00c524e4)
- 新版 [`00c52710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52684.md#insn-00c52710) · [`00c52738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52684.md#insn-00c52738) · [`00c52768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52684.md#insn-00c52768)

~~~diff
- 00c5248c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5248c ["INT_ADD", "register:40f0:8", ["const:c5248c:8", "const:4:8"]]
- 00c5248c ["CALLIND", null, ["register:0:8"]]
+ 00c52710 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52710 ["INT_ADD", "register:40f0:8", ["const:c52710:8", "const:4:8"]]
+ 00c52710 ["CALLIND", null, ["register:0:8"]]
- 00c5248c bytes 00013fd6
+ 00c52710 bytes 00013fd6
- 00c524b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c524b4 ["INT_ADD", "register:40f0:8", ["const:c524b4:8", "const:4:8"]]
- 00c524b4 ["CALLIND", null, ["register:0:8"]]
+ 00c52738 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52738 ["INT_ADD", "register:40f0:8", ["const:c52738:8", "const:4:8"]]
+ 00c52738 ["CALLIND", null, ["register:0:8"]]
- 00c524b4 bytes 00013fd6
+ 00c52738 bytes 00013fd6
- 00c524e4 ["INT_ADD", "register:40f0:8", ["const:c524e4:8", "const:4:8"]]
- 00c524e4 ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c52768 ["INT_ADD", "register:40f0:8", ["const:c52768:8", "const:4:8"]]
+ 00c52768 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c524e4 bytes 17230094
+ 00c52768 bytes 1a230094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a0a419fac2e7fa5094ba3eed985e3641"></a>

### [`00c52740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52740.md) → [`00c529c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c529c4.md) FUN_00c529c4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c527dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52740.md#insn-00c527dc) · [`00c5280c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52740.md#insn-00c5280c) · [`00c5283c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52740.md#insn-00c5283c)
- 新版 [`00c52a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c529c4.md#insn-00c52a60) · [`00c52a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c529c4.md#insn-00c52a90) · [`00c52ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c529c4.md#insn-00c52ac0)

~~~diff
- 00c527dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c527dc ["INT_ADD", "register:40f0:8", ["const:c527dc:8", "const:4:8"]]
- 00c527dc ["CALLIND", null, ["register:0:8"]]
+ 00c52a60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52a60 ["INT_ADD", "register:40f0:8", ["const:c52a60:8", "const:4:8"]]
+ 00c52a60 ["CALLIND", null, ["register:0:8"]]
- 00c527dc bytes 00013fd6
+ 00c52a60 bytes 00013fd6
- 00c5280c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c5280c ["INT_ADD", "register:40f0:8", ["const:c5280c:8", "const:4:8"]]
- 00c5280c ["CALLIND", null, ["register:0:8"]]
+ 00c52a90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52a90 ["INT_ADD", "register:40f0:8", ["const:c52a90:8", "const:4:8"]]
+ 00c52a90 ["CALLIND", null, ["register:0:8"]]
- 00c5280c bytes 00013fd6
+ 00c52a90 bytes 00013fd6
- 00c5283c ["INT_ADD", "register:40f0:8", ["const:c5283c:8", "const:4:8"]]
- 00c5283c ["CALL", null, ["callee:00c5b3d0:8"]]
+ 00c52ac0 ["INT_ADD", "register:40f0:8", ["const:c52ac0:8", "const:4:8"]]
+ 00c52ac0 ["CALL", null, ["callee:00c5b3d0:8"]]
- 00c5283c bytes 41220094
+ 00c52ac0 bytes 44220094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1aebb6eeb8dd1b9eb18eb0b6cb438c4f"></a>

### [`00c52adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52adc.md) → [`00c52d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md) FUN_00c52d60

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c52c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52c04.md) [`00c5b140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c52e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52e88.md) [`00c5b3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52adc.md#insn-00c52b08) · [`00c52b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52adc.md#insn-00c52b38) · [`00c52b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52adc.md#insn-00c52b68)
- 新版 [`00c52d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md#insn-00c52d8c) · [`00c52dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md#insn-00c52dbc) · [`00c52dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c52/00c52d60.md#insn-00c52dec)

~~~diff
- 00c52b08 ["INT_ADD", "register:40f0:8", ["const:c52b08:8", "const:4:8"]]
- 00c52b08 ["CALL", null, ["callee:00c52e88:8"]]
+ 00c52d8c ["INT_ADD", "register:40f0:8", ["const:c52d8c:8", "const:4:8"]]
+ 00c52d8c ["CALL", null, ["callee:00c52e88:8"]]
- 00c52b08 bytes 3f000094
+ 00c52d8c bytes 3f000094
- 00c52b38 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52b38 ["INT_ADD", "register:40f0:8", ["const:c52b38:8", "const:4:8"]]
- 00c52b38 ["CALLIND", null, ["register:0:8"]]
+ 00c52dbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52dbc ["INT_ADD", "register:40f0:8", ["const:c52dbc:8", "const:4:8"]]
+ 00c52dbc ["CALLIND", null, ["register:0:8"]]
- 00c52b38 bytes 00013fd6
+ 00c52dbc bytes 00013fd6
- 00c52b68 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c52b68 ["INT_ADD", "register:40f0:8", ["const:c52b68:8", "const:4:8"]]
- 00c52b68 ["CALLIND", null, ["register:0:8"]]
+ 00c52dec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c52dec ["INT_ADD", "register:40f0:8", ["const:c52dec:8", "const:4:8"]]
+ 00c52dec ["CALLIND", null, ["register:0:8"]]
- 00c52b68 bytes 00013fd6
+ 00c52dec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db8b934bcdc04a907a479841d64fb69c"></a>

### [`00c52db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52db0.md) → [`00c53034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53034.md) _ZnwmRKSt9nothrow_t

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8f0.md) · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00c5bb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb80.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52db0.md#insn-00c52dbc)
- 新版 [`00c53040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53034.md#insn-00c53040)

~~~diff
- 00c52dbc ["INT_ADD", "register:40f0:8", ["const:c52dbc:8", "const:4:8"]]
- 00c52dbc ["CALL", null, ["callee:00c591c0:8"]]
+ 00c53040 ["INT_ADD", "register:40f0:8", ["const:c53040:8", "const:4:8"]]
+ 00c53040 ["CALL", null, ["callee:00c591c0:8"]]
- 00c52dbc bytes 5d180094
+ 00c53040 bytes 60180094
~~~


<a id="compare-850bdda7f419dec0cb5438b9b20d1c07"></a>

### [`00c52de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52de0.md) → [`00c53064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53064.md) _ZnamRKSt9nothrow_t

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5cef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cef0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5d180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d180.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52de0.md#insn-00c52dec)
- 新版 [`00c53070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53064.md#insn-00c53070)

~~~diff
- 00c52dec ["INT_ADD", "register:40f0:8", ["const:c52dec:8", "const:4:8"]]
- 00c52dec ["CALL", null, ["callee:00c5d180:8"]]
+ 00c53070 ["INT_ADD", "register:40f0:8", ["const:c53070:8", "const:4:8"]]
+ 00c53070 ["CALL", null, ["callee:00c5d180:8"]]
- 00c52dec bytes 41280094
+ 00c53070 bytes 44280094
~~~


<a id="compare-249af5fc544e964a6be329b5125ce740"></a>

### [`00c52e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52e40.md) → [`00c530c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c530c4.md) _ZnwmSt11align_val_tRKSt9nothrow_t

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ff60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ff60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c601f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c601f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52e40.md#insn-00c52e4c)
- 新版 [`00c530d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c530c4.md#insn-00c530d0)

~~~diff
- 00c52e4c ["INT_ADD", "register:40f0:8", ["const:c52e4c:8", "const:4:8"]]
- 00c52e4c ["CALL", null, ["callee:00c601f0:8"]]
+ 00c530d0 ["INT_ADD", "register:40f0:8", ["const:c530d0:8", "const:4:8"]]
+ 00c530d0 ["CALL", null, ["callee:00c601f0:8"]]
- 00c52e4c bytes 45340094
+ 00c530d0 bytes 48340094
~~~


<a id="compare-bf97a82aafb1c9a3bbdce788a089f0c6"></a>

### [`00c52e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52e70.md) → [`00c530f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c530f4.md) _ZnamSt11align_val_tRKSt9nothrow_t

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ff80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5ff80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c60210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c60/00c60210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52e70.md#insn-00c52e7c)
- 新版 [`00c53100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c530f4.md#insn-00c53100)

~~~diff
- 00c52e7c ["INT_ADD", "register:40f0:8", ["const:c52e7c:8", "const:4:8"]]
- 00c52e7c ["CALL", null, ["callee:00c60210:8"]]
+ 00c53100 ["INT_ADD", "register:40f0:8", ["const:c53100:8", "const:4:8"]]
+ 00c53100 ["CALL", null, ["callee:00c60210:8"]]
- 00c52e7c bytes 41340094
+ 00c53100 bytes 44340094
~~~


<a id="compare-6be1aa3d68d54e9ce525850ba29dc0c3"></a>

### [`00c52f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52f08.md) → [`00c5318c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md) __cxa_allocate_exception

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c58f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f90.md) · 呼出先 3件 [`00c536d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c53/00c536d4.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c59220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59220.md) · 呼出先 3件 [`00c53958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c53958.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c52f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52f08.md#insn-00c52f20) · [`00c52f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52f08.md#insn-00c52f38) · [`00c52f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c52/00c52f08.md#insn-00c52f50)
- 新版 [`00c531a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md#insn-00c531a4) · [`00c531bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md#insn-00c531bc) · [`00c531d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c53/00c5318c.md#insn-00c531d4)

~~~diff
- 00c52f20 ["INT_ADD", "register:40f0:8", ["const:c52f20:8", "const:4:8"]]
- 00c52f20 ["CALL", null, ["callee:00c53958:8"]]
+ 00c531a4 ["INT_ADD", "register:40f0:8", ["const:c531a4:8", "const:4:8"]]
+ 00c531a4 ["CALL", null, ["callee:00c53958:8"]]
- 00c52f20 bytes ed010094
+ 00c531a4 bytes ed010094
- 00c52f38 ["INT_ADD", "register:40f0:8", ["const:c52f38:8", "const:4:8"]]
- 00c52f38 ["CALL", null, ["callee:00c593c0:8"]]
+ 00c531bc ["INT_ADD", "register:40f0:8", ["const:c531bc:8", "const:4:8"]]
+ 00c531bc ["CALL", null, ["callee:00c593c0:8"]]
- 00c52f38 bytes 7e180094
+ 00c531bc bytes 81180094
- 00c52f50 ["INT_ADD", "register:40f0:8", ["const:c52f50:8", "const:4:8"]]
- 00c52f50 ["CALL", null, ["callee:00c59350:8"]]
+ 00c531d4 ["INT_ADD", "register:40f0:8", ["const:c531d4:8", "const:4:8"]]
+ 00c531d4 ["CALL", null, ["callee:00c59350:8"]]
- 00c52f50 bytes 5c180094
+ 00c531d4 bytes 5f180094
~~~


