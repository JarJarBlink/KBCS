# v16.0.3 → v16.0.4 · 要調査の変更候補 (28)

[一覧の目次](README.md)

<a id="compare-72a9be196edbeabfac024a836c9e3c12"></a>

### [`009212b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00921/009212b4.md) → [`0092161c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/0092161c.md) FUN_0092161c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00920f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00920/00920f5c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`009212c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/009212c4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009212c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00921/009212b4.md#insn-009212c4)
- 新版 [`0092162c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00921/0092161c.md#insn-0092162c)

~~~diff
- 009212c4 ["INT_ADD", "register:40f0:8", ["const:9212c4:8", "const:4:8"]]
- 009212c4 ["CALL", null, ["callee:009212c4:8"]]
+ 0092162c ["INT_ADD", "register:40f0:8", ["const:92162c:8", "const:4:8"]]
+ 0092162c ["CALL", null, ["callee:009212c4:8"]]
- 009212c4 bytes 26ffff97
+ 0092162c bytes 26ffff97
~~~


<a id="compare-0f6230d3da03b5e32dcf9378fa26a2ce"></a>

### [`0092809c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00928/0092809c.md) → [`00928404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928404.md) FUN_00928404

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00927e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00927/00927e60.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`009281c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/009281c8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009280ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00928/0092809c.md#insn-009280ac)
- 新版 [`00928414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00928/00928404.md#insn-00928414)

~~~diff
- 009280ac ["INT_ADD", "register:40f0:8", ["const:9280ac:8", "const:4:8"]]
- 009280ac ["CALL", null, ["callee:009281c8:8"]]
+ 00928414 ["INT_ADD", "register:40f0:8", ["const:928414:8", "const:4:8"]]
+ 00928414 ["CALL", null, ["callee:009281c8:8"]]
- 009280ac bytes 6dffff97
+ 00928414 bytes 6dffff97
~~~


<a id="compare-dc49d65245c9b5ca10493b525019da11"></a>

### [`0092a19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092a/0092a19c.md) → [`0092a504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a504.md) FUN_0092a504

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`00773cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773cc8.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0092a1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092a/0092a19c.md#insn-0092a1e0)
- 新版 [`0092a548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a504.md#insn-0092a548)

~~~diff
- 0092a1e0 ["INT_ADD", "register:40f0:8", ["const:92a1e0:8", "const:4:8"]]
- 0092a1e0 ["CALL", null, ["callee:00442ca0:8"]]
+ 0092a548 ["INT_ADD", "register:40f0:8", ["const:92a548:8", "const:4:8"]]
+ 0092a548 ["CALL", null, ["callee:00442ca0:8"]]
- 0092a1e0 bytes ac62ec97
+ 0092a548 bytes d661ec97
~~~


<a id="compare-eb8001517b9a82c8b483804a2b4f0fbb"></a>

### [`0092a1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092a/0092a1f0.md) → [`0092a558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a558.md) FUN_0092a558

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) · 呼出先 3件 [`0048d1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1e4.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 1件 [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) · 呼出先 3件 [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0092a208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092a/0092a1f0.md#insn-0092a208) · [`0092a210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092a/0092a1f0.md#insn-0092a210) · [`0092a21c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092a/0092a1f0.md#insn-0092a21c)
- 新版 [`0092a570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a558.md#insn-0092a570) · [`0092a578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a558.md#insn-0092a578) · [`0092a584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092a/0092a558.md#insn-0092a584)

~~~diff
- 0092a208 ["INT_ADD", "register:40f0:8", ["const:92a208:8", "const:4:8"]]
- 0092a208 ["CALL", null, ["callee:00c59410:8"]]
+ 0092a570 ["INT_ADD", "register:40f0:8", ["const:92a570:8", "const:4:8"]]
+ 0092a570 ["CALL", null, ["callee:00c59410:8"]]
- 0092a208 bytes debb0c94
+ 0092a570 bytes a8bb0c94
- 0092a210 ["INT_ADD", "register:40f0:8", ["const:92a210:8", "const:4:8"]]
- 0092a210 ["CALL", null, ["callee:0048d1f4:8"]]
+ 0092a578 ["INT_ADD", "register:40f0:8", ["const:92a578:8", "const:4:8"]]
+ 0092a578 ["CALL", null, ["callee:0048d1f4:8"]]
- 0092a210 bytes f58bed97
+ 0092a578 bytes 1f8bed97
- 0092a21c ["INT_ADD", "register:40f0:8", ["const:92a21c:8", "const:4:8"]]
- 0092a21c ["CALL", null, ["callee:00c59420:8"]]
+ 0092a584 ["INT_ADD", "register:40f0:8", ["const:92a584:8", "const:4:8"]]
+ 0092a584 ["CALL", null, ["callee:00c59420:8"]]
- 0092a21c bytes ddbb0c94
+ 0092a584 bytes a7bb0c94
~~~


<a id="compare-7904cb34334265c019e2585f3c732d24"></a>

### [`0092b010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092b/0092b010.md) → [`0092b378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b378.md) FUN_0092b378

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`0092b050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092b/0092b050.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0092b3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b3b8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0092b018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092b/0092b010.md#insn-0092b018)
- 新版 [`0092b380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092b378.md#insn-0092b380)

~~~diff
- 0092b018 ["INT_ADD", "register:40f0:8", ["const:92b018:8", "const:4:8"]]
- 0092b018 ["CALL", null, ["callee:00852654:8"]]
+ 0092b380 ["INT_ADD", "register:40f0:8", ["const:92b380:8", "const:4:8"]]
+ 0092b380 ["CALL", null, ["callee:00852654:8"]]
- 0092b018 bytes 399dfc97
+ 0092b380 bytes b59cfc97
~~~


<a id="compare-5b3a144aa0239c4c376598588bf0c1cb"></a>

### [`00931290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931290.md) → [`009315f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009315f8.md) FUN_009315f8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0093147c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/0093147c.md) [`00935604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00935/00935604.md) · 呼出先 3件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f1c.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md)
- 新版 呼出元 2件 [`009317e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009317e4.md) [`0093596c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/0093596c.md) · 呼出先 3件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8284.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009312a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931290.md#insn-009312a8) · [`009312b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931290.md#insn-009312b8) · [`009312c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931290.md#insn-009312c0)
- 新版 [`00931610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009315f8.md#insn-00931610) · [`00931620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009315f8.md#insn-00931620) · [`00931628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009315f8.md#insn-00931628)

~~~diff
- 009312a8 ["INT_ADD", "register:40f0:8", ["const:9312a8:8", "const:4:8"]]
- 009312a8 ["CALL", null, ["callee:00852654:8"]]
+ 00931610 ["INT_ADD", "register:40f0:8", ["const:931610:8", "const:4:8"]]
+ 00931610 ["CALL", null, ["callee:00852654:8"]]
- 009312a8 bytes 9584fc97
+ 00931610 bytes 1184fc97
- 009312b8 ["INT_ADD", "register:40f0:8", ["const:9312b8:8", "const:4:8"]]
- 009312b8 ["CALL", null, ["callee:008b8d34:8"]]
+ 00931620 ["INT_ADD", "register:40f0:8", ["const:931620:8", "const:4:8"]]
+ 00931620 ["CALL", null, ["callee:008b8d34:8"]]
- 009312b8 bytes c51dfe97
+ 00931620 bytes c51dfe97
- 009312c0 ["INT_ADD", "register:40f0:8", ["const:9312c0:8", "const:4:8"]]
- 009312c0 ["CALL", null, ["callee:008b8284:8"]]
+ 00931628 ["INT_ADD", "register:40f0:8", ["const:931628:8", "const:4:8"]]
+ 00931628 ["CALL", null, ["callee:008b8284:8"]]
- 009312c0 bytes 171bfe97
+ 00931628 bytes 171bfe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb41f114d2e5a47837f591cede268061"></a>

### [`00931394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931394.md) → [`009316fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009316fc.md) FUN_009316fc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) [`00a99db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a99/00a99db0.md) [`00a99f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a99/00a99f64.md) · 呼出先 3件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 3件 [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) [`00a9a034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a034.md) [`00a9a1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a1e8.md) · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009313c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931394.md#insn-009313c0) · [`009313d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931394.md#insn-009313d8) · [`009313fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931394.md#insn-009313fc)
- 新版 [`00931728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009316fc.md#insn-00931728) · [`00931740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009316fc.md#insn-00931740) · [`00931764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/009316fc.md#insn-00931764)

~~~diff
- 009313c0 ["INT_ADD", "register:40f0:8", ["const:9313c0:8", "const:4:8"]]
- 009313c0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00931728 ["INT_ADD", "register:40f0:8", ["const:931728:8", "const:4:8"]]
+ 00931728 ["CALL", null, ["callee:00c54ff0:8"]]
- 009313c0 bytes 688e0c94
+ 00931728 bytes 328e0c94
- 009313d8 ["INT_ADD", "register:40f0:8", ["const:9313d8:8", "const:4:8"]]
- 009313d8 ["CALL", null, ["callee:00c55020:8"]]
+ 00931740 ["INT_ADD", "register:40f0:8", ["const:931740:8", "const:4:8"]]
+ 00931740 ["CALL", null, ["callee:00c55020:8"]]
- 009313d8 bytes 6e8e0c94
+ 00931740 bytes 388e0c94
- 009313fc ["COPY", "register:0:8", ["register:4040:8"]]
- 009313fc ["INT_ADD", "register:40f0:8", ["const:9313fc:8", "const:4:8"]]
- 009313fc ["CALLIND", null, ["register:0:8"]]
+ 00931764 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00931764 ["INT_ADD", "register:40f0:8", ["const:931764:8", "const:4:8"]]
+ 00931764 ["CALLIND", null, ["register:0:8"]]
- 009313fc bytes 00013fd6
+ 00931764 bytes 00013fd6
~~~


<a id="compare-168772a564bf3fa4609c1aedaeac733e"></a>

### [`00931414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931414.md) → [`0093177c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/0093177c.md) FUN_0093177c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) [`00854c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00854/00854c7c.md) [`00a99db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a99/00a99db0.md) [`00a99f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a99/00a99f64.md) · 呼出先 4件 [`00727350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00727/00727350.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`0092b7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092b/0092b7a4.md) [`0092f66c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0092f/0092f66c.md)
- 新版 呼出元 4件 [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`00854dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/00854dd4.md) [`00a9a034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a034.md) [`00a9a1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a1e8.md) · 呼出先 4件 [`0072735c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/0072735c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0092bb0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092b/0092bb0c.md) [`0092f9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0092f/0092f9d4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093143c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931414.md#insn-0093143c) · [`00931444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00931/00931414.md#insn-00931444)
- 新版 [`009317a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/0093177c.md#insn-009317a4) · [`009317ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00931/0093177c.md#insn-009317ac)

~~~diff
- 0093143c ["INT_ADD", "register:40f0:8", ["const:93143c:8", "const:4:8"]]
- 0093143c ["CALL", null, ["callee:00852654:8"]]
+ 009317a4 ["INT_ADD", "register:40f0:8", ["const:9317a4:8", "const:4:8"]]
+ 009317a4 ["CALL", null, ["callee:00852654:8"]]
- 0093143c bytes 3084fc97
+ 009317a4 bytes ac83fc97
- 00931444 ["INT_ADD", "register:40f0:8", ["const:931444:8", "const:4:8"]]
- 00931444 ["CALL", null, ["callee:0072735c:8"]]
+ 009317ac ["INT_ADD", "register:40f0:8", ["const:9317ac:8", "const:4:8"]]
+ 009317ac ["CALL", null, ["callee:0072735c:8"]]
- 00931444 bytes c3d7f797
+ 009317ac bytes ecd6f797
~~~


<a id="compare-65f94f55731ad720c38144070420ead4"></a>

### [`009324b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00932/009324b4.md) → [`0093281c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00932/0093281c.md) FUN_0093281c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009324bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00932/009324b4.md#insn-009324bc) · [`009324cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00932/009324b4.md#insn-009324cc)
- 新版 [`00932824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00932/0093281c.md#insn-00932824) · [`00932834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00932/0093281c.md#insn-00932834)

~~~diff
- 009324bc ["INT_ADD", "register:40f0:8", ["const:9324bc:8", "const:4:8"]]
- 009324bc ["CALL", null, ["callee:00852654:8"]]
+ 00932824 ["INT_ADD", "register:40f0:8", ["const:932824:8", "const:4:8"]]
+ 00932824 ["CALL", null, ["callee:00852654:8"]]
- 009324bc bytes 1080fc97
+ 00932824 bytes 8c7ffc97
- 009324cc ["INT_ADD", "register:40f0:8", ["const:9324cc:8", "const:4:8"]]
- 009324cc ["CALL", null, ["callee:00852654:8"]]
+ 00932834 ["INT_ADD", "register:40f0:8", ["const:932834:8", "const:4:8"]]
+ 00932834 ["CALL", null, ["callee:00852654:8"]]
- 009324cc bytes 0c80fc97
+ 00932834 bytes 887ffc97
~~~


<a id="compare-cbefea83af5e0efce09e63dcddf61e2f"></a>

### [`00936a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00936/00936a70.md) → [`00936dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936dd8.md) FUN_00936dd8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00936a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00936/00936a70.md#insn-00936a8c) · [`00936aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00936/00936a70.md#insn-00936aac)
- 新版 [`00936df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936dd8.md#insn-00936df4) · [`00936e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00936/00936dd8.md#insn-00936e14)

~~~diff
- 00936a8c ["INT_ADD", "register:40f0:8", ["const:936a8c:8", "const:4:8"]]
- 00936a8c ["CALL", null, ["callee:00c55020:8"]]
+ 00936df4 ["INT_ADD", "register:40f0:8", ["const:936df4:8", "const:4:8"]]
+ 00936df4 ["CALL", null, ["callee:00c55020:8"]]
- 00936a8c bytes c1780c94
+ 00936df4 bytes 8b780c94
- 00936aac ["COPY", "register:0:8", ["register:4040:8"]]
- 00936aac ["INT_ADD", "register:40f0:8", ["const:936aac:8", "const:4:8"]]
- 00936aac ["CALLIND", null, ["register:0:8"]]
+ 00936e14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00936e14 ["INT_ADD", "register:40f0:8", ["const:936e14:8", "const:4:8"]]
+ 00936e14 ["CALLIND", null, ["register:0:8"]]
- 00936aac bytes 00013fd6
+ 00936e14 bytes 00013fd6
~~~


<a id="compare-e93141502e772ca2e3fbda62fb0e9efb"></a>

### [`00936e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00936/00936e3c.md) → [`009371a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md) FUN_009371a4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b98d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b9/009b98d8.md) · 呼出先 2件 [`0057c9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c9b4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009b9c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b9/009b9c40.md) · 呼出先 2件 [`0057c9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00936e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00936/00936e3c.md#insn-00936e78) · [`00936ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00936/00936e3c.md#insn-00936ea4) · [`00936eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00936/00936e3c.md#insn-00936eb4)
- 新版 [`009371e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md#insn-009371e0) · [`0093720c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md#insn-0093720c) · [`0093721c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md#insn-0093721c)

~~~diff
- 00936e78 ["COPY", "register:0:8", ["register:4048:8"]]
- 00936e78 ["INT_ADD", "register:40f0:8", ["const:936e78:8", "const:4:8"]]
- 00936e78 ["CALLIND", null, ["register:0:8"]]
+ 009371e0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 009371e0 ["INT_ADD", "register:40f0:8", ["const:9371e0:8", "const:4:8"]]
+ 009371e0 ["CALLIND", null, ["register:0:8"]]
- 00936e78 bytes 20013fd6
+ 009371e0 bytes 20013fd6
- 00936ea4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00936ea4 ["INT_ADD", "register:40f0:8", ["const:936ea4:8", "const:4:8"]]
- 00936ea4 ["CALLIND", null, ["register:0:8"]]
+ 0093720c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0093720c ["INT_ADD", "register:40f0:8", ["const:93720c:8", "const:4:8"]]
+ 0093720c ["CALLIND", null, ["register:0:8"]]
- 00936ea4 bytes 00013fd6
+ 0093720c bytes 00013fd6
- 00936eb4 ["INT_ADD", "register:40f0:8", ["const:936eb4:8", "const:4:8"]]
- 00936eb4 ["CALL", null, ["callee:0057c9c4:8"]]
+ 0093721c ["INT_ADD", "register:40f0:8", ["const:93721c:8", "const:4:8"]]
+ 0093721c ["CALL", null, ["callee:0057c9c4:8"]]
- 00936eb4 bytes c016f197
+ 0093721c bytes ea15f197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e67d19f62617dd7381943cd329c96b81"></a>

### [`00938fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00938/00938fe4.md) → [`0093934c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/0093934c.md) FUN_0093934c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 2件 [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md) [`00480f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480f48.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093900c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00938/00938fe4.md#insn-0093900c) · [`00939048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00938/00938fe4.md#insn-00939048) · [`0093905c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00938/00938fe4.md#insn-0093905c)
- 新版 [`00939374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/0093934c.md#insn-00939374) · [`009393b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/0093934c.md#insn-009393b0) · [`009393c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00939/0093934c.md#insn-009393c4)

~~~diff
- 0093900c ["INT_ADD", "register:40f0:8", ["const:93900c:8", "const:4:8"]]
- 0093900c ["CALL", null, ["callee:00480f00:8"]]
+ 00939374 ["INT_ADD", "register:40f0:8", ["const:939374:8", "const:4:8"]]
+ 00939374 ["CALL", null, ["callee:00480f00:8"]]
- 0093900c bytes b91fed97
+ 00939374 bytes e31eed97
- 00939048 ["INT_ADD", "register:40f0:8", ["const:939048:8", "const:4:8"]]
- 00939048 ["CALL", null, ["callee:00480f58:8"]]
+ 009393b0 ["INT_ADD", "register:40f0:8", ["const:9393b0:8", "const:4:8"]]
+ 009393b0 ["CALL", null, ["callee:00480f58:8"]]
- 00939048 bytes c01fed97
+ 009393b0 bytes ea1eed97
- 0093905c ["INT_ADD", "register:40f0:8", ["const:93905c:8", "const:4:8"]]
- 0093905c ["CALL", null, ["callee:00480f00:8"]]
+ 009393c4 ["INT_ADD", "register:40f0:8", ["const:9393c4:8", "const:4:8"]]
+ 009393c4 ["CALL", null, ["callee:00480f00:8"]]
- 0093905c bytes a51fed97
+ 009393c4 bytes cf1eed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f88875fc479bbf7d1f6fc24bbee03acc"></a>

### [`0093b178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b178.md) → [`0093b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b4e0.md) FUN_0093b4e0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b178.md#insn-0093b194)
- 新版 [`0093b4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b4e0.md#insn-0093b4fc)

~~~diff
- 0093b194 ["INT_ADD", "register:40f0:8", ["const:93b194:8", "const:4:8"]]
- 0093b194 ["CALL", null, ["callee:00c591e0:8"]]
+ 0093b4fc ["INT_ADD", "register:40f0:8", ["const:93b4fc:8", "const:4:8"]]
+ 0093b4fc ["CALL", null, ["callee:00c591e0:8"]]
- 0093b194 bytes 6f770c94
+ 0093b4fc bytes 39770c94
~~~


<a id="compare-9a6fb446c7bc42afb77a04200b92a580"></a>

### [`0093b1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b1bc.md) → [`0093b524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b524.md) FUN_0093b524

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 2件 [`005c426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md) [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 2件 [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b1bc.md#insn-0093b1d8) · [`0093b1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b1bc.md#insn-0093b1f0)
- 新版 [`0093b540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b524.md#insn-0093b540) · [`0093b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b524.md#insn-0093b558)

~~~diff
- 0093b1d8 ["INT_ADD", "register:40f0:8", ["const:93b1d8:8", "const:4:8"]]
- 0093b1d8 ["CALL", null, ["callee:005c427c:8"]]
+ 0093b540 ["INT_ADD", "register:40f0:8", ["const:93b540:8", "const:4:8"]]
+ 0093b540 ["CALL", null, ["callee:005c427c:8"]]
- 0093b1d8 bytes 2524f297
+ 0093b540 bytes 4f23f297
- 0093b1f0 ["INT_ADD", "register:40f0:8", ["const:93b1f0:8", "const:4:8"]]
- 0093b1f0 ["CALL", null, ["callee:00676e60:8"]]
+ 0093b558 ["INT_ADD", "register:40f0:8", ["const:93b558:8", "const:4:8"]]
+ 0093b558 ["CALL", null, ["callee:00676e60:8"]]
- 0093b1f0 bytes 18eff497
+ 0093b558 bytes 42eef497
~~~


<a id="compare-e4e0b96f5b1436888978aad26ebeb705"></a>

### [`0093b208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b208.md) → [`0093b570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b570.md) FUN_0093b570

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 9件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00480538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480538.md) [`005c426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 9件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b208.md#insn-0093b240) · [`0093b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b208.md#insn-0093b250) · [`0093b284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b208.md#insn-0093b284)
- 新版 [`0093b5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b570.md#insn-0093b5a8) · [`0093b5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b570.md#insn-0093b5b8) · [`0093b5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b570.md#insn-0093b5ec)

~~~diff
- 0093b240 ["INT_ADD", "register:40f0:8", ["const:93b240:8", "const:4:8"]]
- 0093b240 ["CALL", null, ["callee:005c427c:8"]]
+ 0093b5a8 ["INT_ADD", "register:40f0:8", ["const:93b5a8:8", "const:4:8"]]
+ 0093b5a8 ["CALL", null, ["callee:005c427c:8"]]
- 0093b240 bytes 0b24f297
+ 0093b5a8 bytes 3523f297
- 0093b250 ["INT_ADD", "register:40f0:8", ["const:93b250:8", "const:4:8"]]
- 0093b250 ["CALL", null, ["callee:00480548:8"]]
+ 0093b5b8 ["INT_ADD", "register:40f0:8", ["const:93b5b8:8", "const:4:8"]]
+ 0093b5b8 ["CALL", null, ["callee:00480548:8"]]
- 0093b250 bytes ba14ed97
+ 0093b5b8 bytes e413ed97
- 0093b284 ["INT_ADD", "register:40f0:8", ["const:93b284:8", "const:4:8"]]
- 0093b284 ["CALL", null, ["callee:00480548:8"]]
+ 0093b5ec ["INT_ADD", "register:40f0:8", ["const:93b5ec:8", "const:4:8"]]
+ 0093b5ec ["CALL", null, ["callee:00480548:8"]]
- 0093b284 bytes ad14ed97
+ 0093b5ec bytes d713ed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd801e08c7416db3bea5a7faf8bf51d7"></a>

### [`0093b540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b540.md) → [`0093b8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b8a8.md) FUN_0093b8a8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 6件 [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00480f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480f48.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 6件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b540.md#insn-0093b584) · [`0093b5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b540.md#insn-0093b5d0) · [`0093b5e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b540.md#insn-0093b5e4)
- 新版 [`0093b8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b8a8.md#insn-0093b8ec) · [`0093b938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b8a8.md#insn-0093b938) · [`0093b94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093b8a8.md#insn-0093b94c)

~~~diff
- 0093b584 ["INT_ADD", "register:40f0:8", ["const:93b584:8", "const:4:8"]]
- 0093b584 ["CALL", null, ["callee:00480f58:8"]]
+ 0093b8ec ["INT_ADD", "register:40f0:8", ["const:93b8ec:8", "const:4:8"]]
+ 0093b8ec ["CALL", null, ["callee:00480f58:8"]]
- 0093b584 bytes 7116ed97
+ 0093b8ec bytes 9b15ed97
- 0093b5d0 ["INT_ADD", "register:40f0:8", ["const:93b5d0:8", "const:4:8"]]
- 0093b5d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0093b938 ["INT_ADD", "register:40f0:8", ["const:93b938:8", "const:4:8"]]
+ 0093b938 ["CALL", null, ["callee:00c591c0:8"]]
- 0093b5d0 bytes 58760c94
+ 0093b938 bytes 22760c94
- 0093b5e4 ["INT_ADD", "register:40f0:8", ["const:93b5e4:8", "const:4:8"]]
- 0093b5e4 ["CALL", null, ["callee:00c59330:8"]]
+ 0093b94c ["INT_ADD", "register:40f0:8", ["const:93b94c:8", "const:4:8"]]
+ 0093b94c ["CALL", null, ["callee:00c59330:8"]]
- 0093b5e4 bytes af760c94
+ 0093b94c bytes 79760c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc0b224802a8c61496aef54d01be842f"></a>

### [`0093b7d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b7d8.md) → [`0093bb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bb40.md) FUN_0093bb40

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b7d8.md#insn-0093b870) · [`0093b8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b7d8.md#insn-0093b8b0)
- 新版 [`0093bbd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bb40.md#insn-0093bbd8) · [`0093bc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bb40.md#insn-0093bc18)

~~~diff
- 0093b870 ["INT_ADD", "register:40f0:8", ["const:93b870:8", "const:4:8"]]
- 0093b870 ["CALL", null, ["callee:00c591c0:8"]]
+ 0093bbd8 ["INT_ADD", "register:40f0:8", ["const:93bbd8:8", "const:4:8"]]
+ 0093bbd8 ["CALL", null, ["callee:00c591c0:8"]]
- 0093b870 bytes b0750c94
+ 0093bbd8 bytes 7a750c94
- 0093b8b0 ["INT_ADD", "register:40f0:8", ["const:93b8b0:8", "const:4:8"]]
- 0093b8b0 ["CALL", null, ["callee:0043bf14:8"]]
+ 0093bc18 ["INT_ADD", "register:40f0:8", ["const:93bc18:8", "const:4:8"]]
+ 0093bc18 ["CALL", null, ["callee:0043bf14:8"]]
- 0093b8b0 bytes 9501ec97
+ 0093bc18 bytes bf00ec97
~~~


<a id="compare-6a170e67b8dadc28bf397fe94cbc2d3b"></a>

### [`0093b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b8e0.md) → [`0093bc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bc48.md) FUN_0093bc48

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0061491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093b958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b8e0.md#insn-0093b958) · [`0093b9cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b8e0.md#insn-0093b9cc) · [`0093ba0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093b8e0.md#insn-0093ba0c)
- 新版 [`0093bcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bc48.md#insn-0093bcc0) · [`0093bd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bc48.md#insn-0093bd34) · [`0093bd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093bc48.md#insn-0093bd74)

~~~diff
- 0093b958 ["INT_ADD", "register:40f0:8", ["const:93b958:8", "const:4:8"]]
- 0093b958 ["CALL", null, ["callee:0043bf14:8"]]
+ 0093bcc0 ["INT_ADD", "register:40f0:8", ["const:93bcc0:8", "const:4:8"]]
+ 0093bcc0 ["CALL", null, ["callee:0043bf14:8"]]
- 0093b958 bytes 6b01ec97
+ 0093bcc0 bytes 9500ec97
- 0093b9cc ["INT_ADD", "register:40f0:8", ["const:93b9cc:8", "const:4:8"]]
- 0093b9cc ["CALL", null, ["callee:00c591c0:8"]]
+ 0093bd34 ["INT_ADD", "register:40f0:8", ["const:93bd34:8", "const:4:8"]]
+ 0093bd34 ["CALL", null, ["callee:00c591c0:8"]]
- 0093b9cc bytes 59750c94
+ 0093bd34 bytes 23750c94
- 0093ba0c ["INT_ADD", "register:40f0:8", ["const:93ba0c:8", "const:4:8"]]
- 0093ba0c ["CALL", null, ["callee:0043bf14:8"]]
+ 0093bd74 ["INT_ADD", "register:40f0:8", ["const:93bd74:8", "const:4:8"]]
+ 0093bd74 ["CALL", null, ["callee:0043bf14:8"]]
- 0093ba0c bytes 3e01ec97
+ 0093bd74 bytes 6800ec97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d1d54d752ea980758029d6c59cc388f9"></a>

### [`0093bb84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093bb84.md) → [`0093beec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093beec.md) FUN_0093beec

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) [`0093c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c770.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 3件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093bc24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093bb84.md#insn-0093bc24) · [`0093bc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093bb84.md#insn-0093bc60) · [`0093bcc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093bb84.md#insn-0093bcc8)
- 新版 [`0093bf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093beec.md#insn-0093bf8c) · [`0093bfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093beec.md#insn-0093bfc8) · [`0093c030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093b/0093beec.md#insn-0093c030)

~~~diff
- 0093bc24 ["INT_ADD", "register:40f0:8", ["const:93bc24:8", "const:4:8"]]
- 0093bc24 ["CALL", null, ["callee:00c591c0:8"]]
+ 0093bf8c ["INT_ADD", "register:40f0:8", ["const:93bf8c:8", "const:4:8"]]
+ 0093bf8c ["CALL", null, ["callee:00c591c0:8"]]
- 0093bc24 bytes c3740c94
+ 0093bf8c bytes 8d740c94
- 0093bc60 ["INT_ADD", "register:40f0:8", ["const:93bc60:8", "const:4:8"]]
- 0093bc60 ["CALL", null, ["callee:0043bf14:8"]]
+ 0093bfc8 ["INT_ADD", "register:40f0:8", ["const:93bfc8:8", "const:4:8"]]
+ 0093bfc8 ["CALL", null, ["callee:0043bf14:8"]]
- 0093bc60 bytes a900ec97
+ 0093bfc8 bytes d3ffeb97
- 0093bcc8 ["INT_ADD", "register:40f0:8", ["const:93bcc8:8", "const:4:8"]]
- 0093bcc8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0093c030 ["INT_ADD", "register:40f0:8", ["const:93c030:8", "const:4:8"]]
+ 0093c030 ["CALL", null, ["callee:00c591c0:8"]]
- 0093bcc8 bytes 9a740c94
+ 0093c030 bytes 64740c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2345bfe7929487110d5b76c32cea9221"></a>

### [`0093bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093bdf0.md) → [`0093c158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c158.md) FUN_0093c158

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) · 呼出先 8件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) · 呼出先 8件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093be6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093bdf0.md#insn-0093be6c) · [`0093bea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093bdf0.md#insn-0093bea8) · [`0093bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093b/0093bdf0.md#insn-0093bf00)
- 新版 [`0093c1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c158.md#insn-0093c1d4) · [`0093c210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c158.md#insn-0093c210) · [`0093c268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c158.md#insn-0093c268)

~~~diff
- 0093be6c ["INT_ADD", "register:40f0:8", ["const:93be6c:8", "const:4:8"]]
- 0093be6c ["CALL", null, ["callee:00c591c0:8"]]
+ 0093c1d4 ["INT_ADD", "register:40f0:8", ["const:93c1d4:8", "const:4:8"]]
+ 0093c1d4 ["CALL", null, ["callee:00c591c0:8"]]
- 0093be6c bytes 31740c94
+ 0093c1d4 bytes fb730c94
- 0093bea8 ["INT_ADD", "register:40f0:8", ["const:93bea8:8", "const:4:8"]]
- 0093bea8 ["CALL", null, ["callee:0043bf14:8"]]
+ 0093c210 ["INT_ADD", "register:40f0:8", ["const:93c210:8", "const:4:8"]]
+ 0093c210 ["CALL", null, ["callee:0043bf14:8"]]
- 0093bea8 bytes 1700ec97
+ 0093c210 bytes 41ffeb97
- 0093bf00 ["INT_ADD", "register:40f0:8", ["const:93bf00:8", "const:4:8"]]
- 0093bf00 ["CALL", null, ["callee:00c591c0:8"]]
+ 0093c268 ["INT_ADD", "register:40f0:8", ["const:93c268:8", "const:4:8"]]
+ 0093c268 ["CALL", null, ["callee:00c591c0:8"]]
- 0093bf00 bytes 0c740c94
+ 0093c268 bytes d6730c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ca22f970b486cd2f1154dd478efd8d0"></a>

### [`0093c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c460.md) → [`0093c7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c7c8.md) FUN_0093c7c8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 6件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00719b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00719/00719b40.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00a6a514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a6a/00a6a514.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 6件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00719b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a6a798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a6a/00a6a798.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093c4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c460.md#insn-0093c4d0) · [`0093c564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c460.md#insn-0093c564) · [`0093c56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c460.md#insn-0093c56c)
- 新版 [`0093c838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c7c8.md#insn-0093c838) · [`0093c8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c7c8.md#insn-0093c8cc) · [`0093c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c7c8.md#insn-0093c8d4)

~~~diff
- 0093c4d0 ["INT_ADD", "register:40f0:8", ["const:93c4d0:8", "const:4:8"]]
- 0093c4d0 ["CALL", null, ["callee:00719b4c:8"]]
+ 0093c838 ["INT_ADD", "register:40f0:8", ["const:93c838:8", "const:4:8"]]
+ 0093c838 ["CALL", null, ["callee:00719b4c:8"]]
- 0093c4d0 bytes 9c75f797
+ 0093c838 bytes c574f797
- 0093c564 ["INT_ADD", "register:40f0:8", ["const:93c564:8", "const:4:8"]]
- 0093c564 ["CALL", null, ["callee:00494980:8"]]
+ 0093c8cc ["INT_ADD", "register:40f0:8", ["const:93c8cc:8", "const:4:8"]]
+ 0093c8cc ["CALL", null, ["callee:00494980:8"]]
- 0093c564 bytes 0361ed97
+ 0093c8cc bytes 2d60ed97
- 0093c56c ["INT_ADD", "register:40f0:8", ["const:93c56c:8", "const:4:8"]]
- 0093c56c ["CALL", null, ["callee:00c591e0:8"]]
+ 0093c8d4 ["INT_ADD", "register:40f0:8", ["const:93c8d4:8", "const:4:8"]]
+ 0093c8d4 ["CALL", null, ["callee:00c591e0:8"]]
- 0093c56c bytes 79720c94
+ 0093c8d4 bytes 43720c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa205ad835f3c1201a03d7f60b06d189"></a>

### [`0093c5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c5e0.md) → [`0093c948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c948.md) FUN_0093c948

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093c644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c5e0.md#insn-0093c644) · [`0093c67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c5e0.md#insn-0093c67c)
- 新版 [`0093c9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c948.md#insn-0093c9ac) · [`0093c9e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093c948.md#insn-0093c9e4)

~~~diff
- 0093c644 ["INT_ADD", "register:40f0:8", ["const:93c644:8", "const:4:8"]]
- 0093c644 ["CALL", null, ["callee:00c591c0:8"]]
+ 0093c9ac ["INT_ADD", "register:40f0:8", ["const:93c9ac:8", "const:4:8"]]
+ 0093c9ac ["CALL", null, ["callee:00c591c0:8"]]
- 0093c644 bytes 3b720c94
+ 0093c9ac bytes 05720c94
- 0093c67c ["INT_ADD", "register:40f0:8", ["const:93c67c:8", "const:4:8"]]
- 0093c67c ["CALL", null, ["callee:0043bf14:8"]]
+ 0093c9e4 ["INT_ADD", "register:40f0:8", ["const:93c9e4:8", "const:4:8"]]
+ 0093c9e4 ["CALL", null, ["callee:0043bf14:8"]]
- 0093c67c bytes 22feeb97
+ 0093c9e4 bytes 4cfdeb97
~~~


<a id="compare-422439da38ad38dcd995241e5bf524f4"></a>

### [`0093c6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c6a4.md) → [`0093ca0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093ca0c.md) FUN_0093ca0c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093c70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c6a4.md#insn-0093c70c) · [`0093c744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c6a4.md#insn-0093c744)
- 新版 [`0093ca74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093ca0c.md#insn-0093ca74) · [`0093caac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093ca0c.md#insn-0093caac)

~~~diff
- 0093c70c ["INT_ADD", "register:40f0:8", ["const:93c70c:8", "const:4:8"]]
- 0093c70c ["CALL", null, ["callee:00c591c0:8"]]
+ 0093ca74 ["INT_ADD", "register:40f0:8", ["const:93ca74:8", "const:4:8"]]
+ 0093ca74 ["CALL", null, ["callee:00c591c0:8"]]
- 0093c70c bytes 09720c94
+ 0093ca74 bytes d3710c94
- 0093c744 ["INT_ADD", "register:40f0:8", ["const:93c744:8", "const:4:8"]]
- 0093c744 ["CALL", null, ["callee:0043bf14:8"]]
+ 0093caac ["INT_ADD", "register:40f0:8", ["const:93caac:8", "const:4:8"]]
+ 0093caac ["CALL", null, ["callee:0043bf14:8"]]
- 0093c744 bytes f0fdeb97
+ 0093caac bytes 1afdeb97
~~~


<a id="compare-00a5b13d0ebfd9020e4838a3f50b16f1"></a>

### [`0093fe40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093f/0093fe40.md) → [`009401a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/009401a8.md) FUN_009401a8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0093c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c770.md) [`00ab5d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ab5/00ab5d64.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 2件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) [`00ab5fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab5/00ab5fe8.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093fe64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093f/0093fe40.md#insn-0093fe64) · [`0093feac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093f/0093fe40.md#insn-0093feac) · [`0093fecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093f/0093fe40.md#insn-0093fecc)
- 新版 [`009401cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/009401a8.md#insn-009401cc) · [`00940214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/009401a8.md#insn-00940214) · [`00940234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/009401a8.md#insn-00940234)

~~~diff
- 0093fe64 ["INT_ADD", "register:40f0:8", ["const:93fe64:8", "const:4:8"]]
- 0093fe64 ["CALL", null, ["callee:00c59310:8"]]
+ 009401cc ["INT_ADD", "register:40f0:8", ["const:9401cc:8", "const:4:8"]]
+ 009401cc ["CALL", null, ["callee:00c59310:8"]]
- 0093fe64 bytes 87640c94
+ 009401cc bytes 51640c94
- 0093feac ["INT_ADD", "register:40f0:8", ["const:93feac:8", "const:4:8"]]
- 0093feac ["CALL", null, ["callee:00c591c0:8"]]
+ 00940214 ["INT_ADD", "register:40f0:8", ["const:940214:8", "const:4:8"]]
+ 00940214 ["CALL", null, ["callee:00c591c0:8"]]
- 0093feac bytes 21640c94
+ 00940214 bytes eb630c94
- 0093fecc ["INT_ADD", "register:40f0:8", ["const:93fecc:8", "const:4:8"]]
- 0093fecc ["CALL", null, ["callee:00c59270:8"]]
+ 00940234 ["INT_ADD", "register:40f0:8", ["const:940234:8", "const:4:8"]]
+ 00940234 ["CALL", null, ["callee:00c59270:8"]]
- 0093fecc bytes 45640c94
+ 00940234 bytes 0f640c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e42c5ca093eec158e9afa9fd58cfb266"></a>

### [`0093ff34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093f/0093ff34.md) → [`0094029c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/0094029c.md) FUN_0094029c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0093c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c770.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0093ffac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093f/0093ff34.md#insn-0093ffac) · [`0093ffbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093f/0093ff34.md#insn-0093ffbc) · [`0093ffd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093f/0093ff34.md#insn-0093ffd0)
- 新版 [`00940314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/0094029c.md#insn-00940314) · [`00940324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/0094029c.md#insn-00940324) · [`00940338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/0094029c.md#insn-00940338)

~~~diff
- 0093ffac ["INT_ADD", "register:40f0:8", ["const:93ffac:8", "const:4:8"]]
- 0093ffac ["CALL", null, ["callee:00c591e0:8"]]
+ 00940314 ["INT_ADD", "register:40f0:8", ["const:940314:8", "const:4:8"]]
+ 00940314 ["CALL", null, ["callee:00c591e0:8"]]
- 0093ffac bytes e9630c94
+ 00940314 bytes b3630c94
- 0093ffbc ["INT_ADD", "register:40f0:8", ["const:93ffbc:8", "const:4:8"]]
- 0093ffbc ["CALL", null, ["callee:00c591e0:8"]]
+ 00940324 ["INT_ADD", "register:40f0:8", ["const:940324:8", "const:4:8"]]
+ 00940324 ["CALL", null, ["callee:00c591e0:8"]]
- 0093ffbc bytes e5630c94
+ 00940324 bytes af630c94
- 0093ffd0 ["INT_ADD", "register:40f0:8", ["const:93ffd0:8", "const:4:8"]]
- 0093ffd0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00940338 ["INT_ADD", "register:40f0:8", ["const:940338:8", "const:4:8"]]
+ 00940338 ["CALL", null, ["callee:00c591e0:8"]]
- 0093ffd0 bytes e0630c94
+ 00940338 bytes aa630c94
~~~


<a id="compare-8bd87a8e5509c6d5a7568b7ee3fe12d3"></a>

### [`0094001c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00940/0094001c.md) → [`00940384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/00940384.md) FUN_00940384

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00940064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00940/0094001c.md#insn-00940064)
- 新版 [`009403cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/00940384.md#insn-009403cc)

~~~diff
- 00940064 ["INT_ADD", "register:40f0:8", ["const:940064:8", "const:4:8"]]
- 00940064 ["CALL", null, ["callee:00c591e0:8"]]
+ 009403cc ["INT_ADD", "register:40f0:8", ["const:9403cc:8", "const:4:8"]]
+ 009403cc ["CALL", null, ["callee:00c591e0:8"]]
- 00940064 bytes bb630c94
+ 009403cc bytes 85630c94
~~~


<a id="compare-f0e523ade6507dda2b9635571332c7dd"></a>

### [`00940094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00940/00940094.md) → [`009403fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/009403fc.md) FUN_009403fc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0093c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c770.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009400e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00940/00940094.md#insn-009400e0) · [`009400f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00940/00940094.md#insn-009400f0) · [`00940100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00940/00940094.md#insn-00940100)
- 新版 [`00940448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/009403fc.md#insn-00940448) · [`00940458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/009403fc.md#insn-00940458) · [`00940468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/009403fc.md#insn-00940468)

~~~diff
- 009400e0 ["INT_ADD", "register:40f0:8", ["const:9400e0:8", "const:4:8"]]
- 009400e0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00940448 ["INT_ADD", "register:40f0:8", ["const:940448:8", "const:4:8"]]
+ 00940448 ["CALL", null, ["callee:00c591e0:8"]]
- 009400e0 bytes 9c630c94
+ 00940448 bytes 66630c94
- 009400f0 ["INT_ADD", "register:40f0:8", ["const:9400f0:8", "const:4:8"]]
- 009400f0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00940458 ["INT_ADD", "register:40f0:8", ["const:940458:8", "const:4:8"]]
+ 00940458 ["CALL", null, ["callee:00c591e0:8"]]
- 009400f0 bytes 98630c94
+ 00940458 bytes 62630c94
- 00940100 ["INT_ADD", "register:40f0:8", ["const:940100:8", "const:4:8"]]
- 00940100 ["CALL", null, ["callee:00c591e0:8"]]
+ 00940468 ["INT_ADD", "register:40f0:8", ["const:940468:8", "const:4:8"]]
+ 00940468 ["CALL", null, ["callee:00c591e0:8"]]
- 00940100 bytes 94630c94
+ 00940468 bytes 5e630c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-26f08b7f58a6127cb89c88cc8acc2a38"></a>

### [`00945178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/00945178.md) → [`009454e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/009454e0.md) FUN_009454e0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009403c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00940/009403c4.md) [`0094388c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00943/0094388c.md) [`00944998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00944/00944998.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0094370c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00943/0094370c.md) [`00943f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00943/00943f94.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`0094072c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00940/0094072c.md) [`00943bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00943/00943bf4.md) [`00944d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00944/00944d00.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00943a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00943/00943a74.md) [`009442fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00944/009442fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009451b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/00945178.md#insn-009451b0) · [`009451f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/00945178.md#insn-009451f0) · [`00945220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/00945178.md#insn-00945220)
- 新版 [`00945518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/009454e0.md#insn-00945518) · [`00945558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/009454e0.md#insn-00945558) · [`00945588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/009454e0.md#insn-00945588)

~~~diff
- 009451b0 ["INT_ADD", "register:40f0:8", ["const:9451b0:8", "const:4:8"]]
- 009451b0 ["CALL", null, ["callee:009442fc:8"]]
+ 00945518 ["INT_ADD", "register:40f0:8", ["const:945518:8", "const:4:8"]]
+ 00945518 ["CALL", null, ["callee:009442fc:8"]]
- 009451b0 bytes 79fbff97
+ 00945518 bytes 79fbff97
- 009451f0 ["INT_ADD", "register:40f0:8", ["const:9451f0:8", "const:4:8"]]
- 009451f0 ["CALL", null, ["callee:0043be90:8"]]
+ 00945558 ["INT_ADD", "register:40f0:8", ["const:945558:8", "const:4:8"]]
+ 00945558 ["CALL", null, ["callee:0043be90:8"]]
- 009451f0 bytes 24dbeb97
+ 00945558 bytes 4edaeb97
- 00945220 ["INT_ADD", "register:40f0:8", ["const:945220:8", "const:4:8"]]
- 00945220 ["CALL", null, ["callee:0043be90:8"]]
+ 00945588 ["INT_ADD", "register:40f0:8", ["const:945588:8", "const:4:8"]]
+ 00945588 ["CALL", null, ["callee:0043be90:8"]]
- 00945220 bytes 18dbeb97
+ 00945588 bytes 42daeb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5635a54b985d1b0bc33ac8df72ef131b"></a>

### [`009456d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/009456d8.md) → [`00945a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/00945a40.md) FUN_00945a40

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0093c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c770.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00945744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/009456d8.md#insn-00945744) · [`00945754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/009456d8.md#insn-00945754) · [`00945764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/009456d8.md#insn-00945764)
- 新版 [`00945aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/00945a40.md#insn-00945aac) · [`00945abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/00945a40.md#insn-00945abc) · [`00945acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00945/00945a40.md#insn-00945acc)

~~~diff
- 00945744 ["INT_ADD", "register:40f0:8", ["const:945744:8", "const:4:8"]]
- 00945744 ["CALL", null, ["callee:00c591e0:8"]]
+ 00945aac ["INT_ADD", "register:40f0:8", ["const:945aac:8", "const:4:8"]]
+ 00945aac ["CALL", null, ["callee:00c591e0:8"]]
- 00945744 bytes 034e0c94
+ 00945aac bytes cd4d0c94
- 00945754 ["INT_ADD", "register:40f0:8", ["const:945754:8", "const:4:8"]]
- 00945754 ["CALL", null, ["callee:00c591e0:8"]]
+ 00945abc ["INT_ADD", "register:40f0:8", ["const:945abc:8", "const:4:8"]]
+ 00945abc ["CALL", null, ["callee:00c591e0:8"]]
- 00945754 bytes ff4d0c94
+ 00945abc bytes c94d0c94
- 00945764 ["INT_ADD", "register:40f0:8", ["const:945764:8", "const:4:8"]]
- 00945764 ["CALL", null, ["callee:00c591e0:8"]]
+ 00945acc ["INT_ADD", "register:40f0:8", ["const:945acc:8", "const:4:8"]]
+ 00945acc ["CALL", null, ["callee:00c591e0:8"]]
- 00945764 bytes fb4d0c94
+ 00945acc bytes c54d0c94
~~~


<a id="compare-53151861f9b0b8294a457c20b989e5f2"></a>

### [`00945fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/00945fb4.md) → [`0094631c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/0094631c.md) FUN_0094631c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0093c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c770.md) · 呼出先 6件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0046d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md) [`0053c010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053c/0053c010.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`0053c020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0094608c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/00945fb4.md#insn-0094608c) · [`009460a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/00945fb4.md#insn-009460a4) · [`009460b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00945/00945fb4.md#insn-009460b0)
- 新版 [`009463f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/0094631c.md#insn-009463f4) · [`0094640c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/0094631c.md#insn-0094640c) · [`00946418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/0094631c.md#insn-00946418)

~~~diff
- 0094608c ["INT_ADD", "register:40f0:8", ["const:94608c:8", "const:4:8"]]
- 0094608c ["CALL", null, ["callee:0046d918:8"]]
+ 009463f4 ["INT_ADD", "register:40f0:8", ["const:9463f4:8", "const:4:8"]]
+ 009463f4 ["CALL", null, ["callee:0046d918:8"]]
- 0094608c bytes 1f9eec97
+ 009463f4 bytes 499dec97
- 009460a4 ["INT_ADD", "register:40f0:8", ["const:9460a4:8", "const:4:8"]]
- 009460a4 ["CALL", null, ["callee:00c59760:8"]]
+ 0094640c ["INT_ADD", "register:40f0:8", ["const:94640c:8", "const:4:8"]]
+ 0094640c ["CALL", null, ["callee:00c59760:8"]]
- 009460a4 bytes 0b4d0c94
+ 0094640c bytes d54c0c94
- 009460b0 ["INT_ADD", "register:40f0:8", ["const:9460b0:8", "const:4:8"]]
- 009460b0 ["CALL", null, ["callee:00c59760:8"]]
+ 00946418 ["INT_ADD", "register:40f0:8", ["const:946418:8", "const:4:8"]]
+ 00946418 ["CALL", null, ["callee:00c59760:8"]]
- 009460b0 bytes 084d0c94
+ 00946418 bytes d24c0c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72ed815af5613a6f8b860d8d8e259afd"></a>

### [`00946288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00946/00946288.md) → [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) FUN_009465f0

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0093c770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0093c/0093c770.md) [`00946288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00946/00946288.md) · 呼出先 7件 [`00946288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00946/00946288.md) [`00947288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/00947288.md) [`009475c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/009475c4.md) [`0094791c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/0094791c.md) [`00947c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/00947c50.md)
- 新版 呼出元 2件 [`0093cad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0093c/0093cad8.md) [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) · 呼出先 7件 [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) [`009475f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/009475f0.md) [`0094792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/0094792c.md) [`00947c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md) [`00947fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00946360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00946/00946288.md#insn-00946360) · [`00946384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00946/00946288.md#insn-00946384) · [`00946394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00946/00946288.md#insn-00946394)
- 新版 [`009466c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md#insn-009466c8) · [`009466ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md#insn-009466ec) · [`009466fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md#insn-009466fc)

~~~diff
- 00946360 ["INT_ADD", "register:40f0:8", ["const:946360:8", "const:4:8"]]
- 00946360 ["CALL", null, ["callee:0094792c:8"]]
+ 009466c8 ["INT_ADD", "register:40f0:8", ["const:9466c8:8", "const:4:8"]]
+ 009466c8 ["CALL", null, ["callee:0094792c:8"]]
- 00946360 bytes 99040094
+ 009466c8 bytes 99040094
- 00946384 ["INT_ADD", "register:40f0:8", ["const:946384:8", "const:4:8"]]
- 00946384 ["CALL", null, ["callee:0094792c:8"]]
+ 009466ec ["INT_ADD", "register:40f0:8", ["const:9466ec:8", "const:4:8"]]
+ 009466ec ["CALL", null, ["callee:0094792c:8"]]
- 00946384 bytes 90040094
+ 009466ec bytes 90040094
- 00946394 ["INT_ADD", "register:40f0:8", ["const:946394:8", "const:4:8"]]
- 00946394 ["CALL", null, ["callee:0094792c:8"]]
+ 009466fc ["INT_ADD", "register:40f0:8", ["const:9466fc:8", "const:4:8"]]
+ 009466fc ["CALL", null, ["callee:0094792c:8"]]
- 00946394 bytes 8c040094
+ 009466fc bytes 8c040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bfcf66c0c00fcfbc9d429f7c2a12c80f"></a>

### [`0094791c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/0094791c.md) → [`00947c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md) FUN_00947c84

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00946288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00946/00946288.md) · 呼出先 5件 [`00947288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/00947288.md) [`009475c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/009475c4.md) [`00947c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/00947c50.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) · 呼出先 5件 [`009475f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/009475f0.md) [`0094792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/0094792c.md) [`00947fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009479a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/0094791c.md#insn-009479a4) · [`00947a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/0094791c.md#insn-00947a3c) · [`00947a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/0094791c.md#insn-00947a70)
- 新版 [`00947d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md#insn-00947d0c) · [`00947da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md#insn-00947da4) · [`00947dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md#insn-00947dd8)

~~~diff
- 009479a4 ["INT_ADD", "register:40f0:8", ["const:9479a4:8", "const:4:8"]]
- 009479a4 ["CALL", null, ["callee:009475f0:8"]]
+ 00947d0c ["INT_ADD", "register:40f0:8", ["const:947d0c:8", "const:4:8"]]
+ 00947d0c ["CALL", null, ["callee:009475f0:8"]]
- 009479a4 bytes 39feff97
+ 00947d0c bytes 39feff97
- 00947a3c ["INT_ADD", "register:40f0:8", ["const:947a3c:8", "const:4:8"]]
- 00947a3c ["CALL", null, ["callee:00c591e0:8"]]
+ 00947da4 ["INT_ADD", "register:40f0:8", ["const:947da4:8", "const:4:8"]]
+ 00947da4 ["CALL", null, ["callee:00c591e0:8"]]
- 00947a3c bytes 45450c94
+ 00947da4 bytes 0f450c94
- 00947a70 ["INT_ADD", "register:40f0:8", ["const:947a70:8", "const:4:8"]]
- 00947a70 ["CALL", null, ["callee:0094792c:8"]]
+ 00947dd8 ["INT_ADD", "register:40f0:8", ["const:947dd8:8", "const:4:8"]]
+ 00947dd8 ["CALL", null, ["callee:0094792c:8"]]
- 00947a70 bytes d5feff97
+ 00947dd8 bytes d5feff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-29aa1783c5d20ad5ec601f8384983984"></a>

### [`00947c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/00947c50.md) → [`00947fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md) FUN_00947fb8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00946288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00946/00946288.md) [`00947288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/00947288.md) [`0094791c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/0094791c.md) · 呼出先 3件 [`009475c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/009475c4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`009465f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00946/009465f0.md) [`009475f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/009475f0.md) [`00947c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947c84.md) · 呼出先 3件 [`0094792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/0094792c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00947c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/00947c50.md#insn-00947c8c) · [`00947d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/00947c50.md#insn-00947d20) · [`00947dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00947/00947c50.md#insn-00947dd4)
- 新版 [`00947ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md#insn-00947ff4) · [`00948088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md#insn-00948088) · [`0094813c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00947/00947fb8.md#insn-0094813c)

~~~diff
- 00947c8c ["INT_ADD", "register:40f0:8", ["const:947c8c:8", "const:4:8"]]
- 00947c8c ["CALL", null, ["callee:0094792c:8"]]
+ 00947ff4 ["INT_ADD", "register:40f0:8", ["const:947ff4:8", "const:4:8"]]
+ 00947ff4 ["CALL", null, ["callee:0094792c:8"]]
- 00947c8c bytes 4efeff97
+ 00947ff4 bytes 4efeff97
- 00947d20 ["INT_ADD", "register:40f0:8", ["const:947d20:8", "const:4:8"]]
- 00947d20 ["CALL", null, ["callee:00c591e0:8"]]
+ 00948088 ["INT_ADD", "register:40f0:8", ["const:948088:8", "const:4:8"]]
+ 00948088 ["CALL", null, ["callee:00c591e0:8"]]
- 00947d20 bytes 8c440c94
+ 00948088 bytes 56440c94
- 00947dd4 ["INT_ADD", "register:40f0:8", ["const:947dd4:8", "const:4:8"]]
- 00947dd4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0094813c ["INT_ADD", "register:40f0:8", ["const:94813c:8", "const:4:8"]]
+ 0094813c ["CALL", null, ["callee:00c591e0:8"]]
- 00947dd4 bytes 5f440c94
+ 0094813c bytes 29440c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c906ca065cb92fddbfea79c6c18eead"></a>

### [`009622bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009622bc.md) → [`00962624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962624.md) FUN_00962624

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`009791a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00979/009791a8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00979510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00979/00979510.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00962330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009622bc.md#insn-00962330) · [`0096235c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009622bc.md#insn-0096235c) · [`00962388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009622bc.md#insn-00962388)
- 新版 [`00962698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962624.md#insn-00962698) · [`009626c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962624.md#insn-009626c4) · [`009626f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962624.md#insn-009626f0)

~~~diff
- 00962330 ["INT_ADD", "register:40f0:8", ["const:962330:8", "const:4:8"]]
- 00962330 ["CALL", null, ["callee:0043be90:8"]]
+ 00962698 ["INT_ADD", "register:40f0:8", ["const:962698:8", "const:4:8"]]
+ 00962698 ["CALL", null, ["callee:0043be90:8"]]
- 00962330 bytes d466eb97
+ 00962698 bytes fe65eb97
- 0096235c ["INT_ADD", "register:40f0:8", ["const:96235c:8", "const:4:8"]]
- 0096235c ["CALL", null, ["callee:0043be90:8"]]
+ 009626c4 ["INT_ADD", "register:40f0:8", ["const:9626c4:8", "const:4:8"]]
+ 009626c4 ["CALL", null, ["callee:0043be90:8"]]
- 0096235c bytes c966eb97
+ 009626c4 bytes f365eb97
- 00962388 ["INT_ADD", "register:40f0:8", ["const:962388:8", "const:4:8"]]
- 00962388 ["CALL", null, ["callee:0043be90:8"]]
+ 009626f0 ["INT_ADD", "register:40f0:8", ["const:9626f0:8", "const:4:8"]]
+ 009626f0 ["CALL", null, ["callee:0043be90:8"]]
- 00962388 bytes be66eb97
+ 009626f0 bytes e865eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fe56e218763322d41b56f3f538247096"></a>

### [`009625f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009625f8.md) → [`00962960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962960.md) FUN_00962960

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0096261c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009625f8.md#insn-0096261c) · [`00962664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009625f8.md#insn-00962664) · [`00962684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009625f8.md#insn-00962684)
- 新版 [`00962984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962960.md#insn-00962984) · [`009629cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962960.md#insn-009629cc) · [`009629ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962960.md#insn-009629ec)

~~~diff
- 0096261c ["INT_ADD", "register:40f0:8", ["const:96261c:8", "const:4:8"]]
- 0096261c ["CALL", null, ["callee:00c59310:8"]]
+ 00962984 ["INT_ADD", "register:40f0:8", ["const:962984:8", "const:4:8"]]
+ 00962984 ["CALL", null, ["callee:00c59310:8"]]
- 0096261c bytes 99da0b94
+ 00962984 bytes 63da0b94
- 00962664 ["INT_ADD", "register:40f0:8", ["const:962664:8", "const:4:8"]]
- 00962664 ["CALL", null, ["callee:00c591c0:8"]]
+ 009629cc ["INT_ADD", "register:40f0:8", ["const:9629cc:8", "const:4:8"]]
+ 009629cc ["CALL", null, ["callee:00c591c0:8"]]
- 00962664 bytes 33da0b94
+ 009629cc bytes fdd90b94
- 00962684 ["INT_ADD", "register:40f0:8", ["const:962684:8", "const:4:8"]]
- 00962684 ["CALL", null, ["callee:00c59270:8"]]
+ 009629ec ["INT_ADD", "register:40f0:8", ["const:9629ec:8", "const:4:8"]]
+ 009629ec ["CALL", null, ["callee:00c59270:8"]]
- 00962684 bytes 57da0b94
+ 009629ec bytes 21da0b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08b599fd78bd498f31334010bbb830c2"></a>

### [`00962734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/00962734.md) → [`00962a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962a9c.md) FUN_00962a9c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0094826c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00948/0094826c.md) [`009627a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009627a0.md) [`0098ec08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098e/0098ec08.md) · 呼出先 1件 [`005e8588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8588.md)
- 新版 呼出元 3件 [`009485d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00948/009485d4.md) [`00962b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962b08.md) [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 1件 [`005e8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0096278c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/00962734.md#insn-0096278c)
- 新版 [`00962af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962a9c.md#insn-00962af4)

~~~diff
- 0096278c ["INT_ADD", "register:40f0:8", ["const:96278c:8", "const:4:8"]]
- 0096278c ["CALL", null, ["callee:005e8598:8"]]
+ 00962af4 ["INT_ADD", "register:40f0:8", ["const:962af4:8", "const:4:8"]]
+ 00962af4 ["CALL", null, ["callee:005e8598:8"]]
- 0096278c bytes 7f17f297
+ 00962af4 bytes a916f297
~~~


<a id="compare-e3404a01c09ff6e66a5cc81e4aa43557"></a>

### [`00964f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00964/00964f2c.md) → [`00965294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00965/00965294.md) FUN_00965294

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00964f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00964/00964f2c.md#insn-00964f7c) · [`00964f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00964/00964f2c.md#insn-00964f8c) · [`00964f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00964/00964f2c.md#insn-00964f9c)
- 新版 [`009652e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00965/00965294.md#insn-009652e4) · [`009652f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00965/00965294.md#insn-009652f4) · [`00965304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00965/00965294.md#insn-00965304)

~~~diff
- 00964f7c ["INT_ADD", "register:40f0:8", ["const:964f7c:8", "const:4:8"]]
- 00964f7c ["CALL", null, ["callee:00c591e0:8"]]
+ 009652e4 ["INT_ADD", "register:40f0:8", ["const:9652e4:8", "const:4:8"]]
+ 009652e4 ["CALL", null, ["callee:00c591e0:8"]]
- 00964f7c bytes f5cf0b94
+ 009652e4 bytes bfcf0b94
- 00964f8c ["INT_ADD", "register:40f0:8", ["const:964f8c:8", "const:4:8"]]
- 00964f8c ["CALL", null, ["callee:00c591e0:8"]]
+ 009652f4 ["INT_ADD", "register:40f0:8", ["const:9652f4:8", "const:4:8"]]
+ 009652f4 ["CALL", null, ["callee:00c591e0:8"]]
- 00964f8c bytes f1cf0b94
+ 009652f4 bytes bbcf0b94
- 00964f9c ["INT_ADD", "register:40f0:8", ["const:964f9c:8", "const:4:8"]]
- 00964f9c ["CALL", null, ["callee:00c591e0:8"]]
+ 00965304 ["INT_ADD", "register:40f0:8", ["const:965304:8", "const:4:8"]]
+ 00965304 ["CALL", null, ["callee:00c591e0:8"]]
- 00964f9c bytes edcf0b94
+ 00965304 bytes b7cf0b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-64367fe6966169edac0c5cb0c78c6341"></a>

### [`009791a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00979/009791a8.md) → [`00979510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00979/00979510.md) FUN_00979510

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009622bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009622bc.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`009794e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00979/009794e8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00962624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962624.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00979850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00979/00979850.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0097921c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00979/009791a8.md#insn-0097921c) · [`00979248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00979/009791a8.md#insn-00979248) · [`00979274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00979/009791a8.md#insn-00979274)
- 新版 [`00979584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00979/00979510.md#insn-00979584) · [`009795b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00979/00979510.md#insn-009795b0) · [`009795dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00979/00979510.md#insn-009795dc)

~~~diff
- 0097921c ["INT_ADD", "register:40f0:8", ["const:97921c:8", "const:4:8"]]
- 0097921c ["CALL", null, ["callee:0043be90:8"]]
+ 00979584 ["INT_ADD", "register:40f0:8", ["const:979584:8", "const:4:8"]]
+ 00979584 ["CALL", null, ["callee:0043be90:8"]]
- 0097921c bytes 190beb97
+ 00979584 bytes 430aeb97
- 00979248 ["INT_ADD", "register:40f0:8", ["const:979248:8", "const:4:8"]]
- 00979248 ["CALL", null, ["callee:0043be90:8"]]
+ 009795b0 ["INT_ADD", "register:40f0:8", ["const:9795b0:8", "const:4:8"]]
+ 009795b0 ["CALL", null, ["callee:0043be90:8"]]
- 00979248 bytes 0e0beb97
+ 009795b0 bytes 380aeb97
- 00979274 ["INT_ADD", "register:40f0:8", ["const:979274:8", "const:4:8"]]
- 00979274 ["CALL", null, ["callee:0043be90:8"]]
+ 009795dc ["INT_ADD", "register:40f0:8", ["const:9795dc:8", "const:4:8"]]
+ 009795dc ["CALL", null, ["callee:0043be90:8"]]
- 00979274 bytes 030beb97
+ 009795dc bytes 2d0aeb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-271957e290eb3e8a2a24f94ebc5da3be"></a>

### [`00981738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981738.md) → [`00981aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981aa0.md) FUN_00981aa0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00981770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981738.md#insn-00981770) · [`00981780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981738.md#insn-00981780)
- 新版 [`00981ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981aa0.md#insn-00981ad8) · [`00981ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981aa0.md#insn-00981ae8)

~~~diff
- 00981770 ["INT_ADD", "register:40f0:8", ["const:981770:8", "const:4:8"]]
- 00981770 ["CALL", null, ["callee:00c591e0:8"]]
+ 00981ad8 ["INT_ADD", "register:40f0:8", ["const:981ad8:8", "const:4:8"]]
+ 00981ad8 ["CALL", null, ["callee:00c591e0:8"]]
- 00981770 bytes f85d0b94
+ 00981ad8 bytes c25d0b94
- 00981780 ["INT_ADD", "register:40f0:8", ["const:981780:8", "const:4:8"]]
- 00981780 ["CALL", null, ["callee:00c591e0:8"]]
+ 00981ae8 ["INT_ADD", "register:40f0:8", ["const:981ae8:8", "const:4:8"]]
+ 00981ae8 ["CALL", null, ["callee:00c591e0:8"]]
- 00981780 bytes f45d0b94
+ 00981ae8 bytes be5d0b94
~~~


<a id="compare-01ce95c29f1e74d93d49ab2105bfd6fd"></a>

### [`0098179c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/0098179c.md) → [`00981b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981b04.md) FUN_00981b04

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009817b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/0098179c.md#insn-009817b8)
- 新版 [`00981b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981b04.md#insn-00981b20)

~~~diff
- 009817b8 ["INT_ADD", "register:40f0:8", ["const:9817b8:8", "const:4:8"]]
- 009817b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00981b20 ["INT_ADD", "register:40f0:8", ["const:981b20:8", "const:4:8"]]
+ 00981b20 ["CALL", null, ["callee:00c591e0:8"]]
- 009817b8 bytes e65d0b94
+ 00981b20 bytes b05d0b94
~~~


<a id="compare-2473173be76e42639c423389ccac2077"></a>

### [`009817e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/009817e0.md) → [`00981b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981b48.md) FUN_00981b48

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`00773cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773cc8.md) · 呼出先 1件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 2件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009817e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/009817e0.md#insn-009817e8)
- 新版 [`00981b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981b48.md#insn-00981b50)

~~~diff
- 009817e8 ["INT_ADD", "register:40f0:8", ["const:9817e8:8", "const:4:8"]]
- 009817e8 ["CALL", null, ["callee:00852654:8"]]
+ 00981b50 ["INT_ADD", "register:40f0:8", ["const:981b50:8", "const:4:8"]]
+ 00981b50 ["CALL", null, ["callee:00852654:8"]]
- 009817e8 bytes 4543fb97
+ 00981b50 bytes c142fb97
~~~


<a id="compare-f980c778b601484aab9b397c29412553"></a>

### [`00981800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981800.md) → [`00981b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981b68.md) FUN_00981b68

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006107ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 2件 [`00981868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981868.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`00981bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981bd0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00981848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981800.md#insn-00981848)
- 新版 [`00981bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981b68.md#insn-00981bb0)

~~~diff
- 00981848 ["INT_ADD", "register:40f0:8", ["const:981848:8", "const:4:8"]]
- 00981848 ["CALL", null, ["callee:00c591e0:8"]]
+ 00981bb0 ["INT_ADD", "register:40f0:8", ["const:981bb0:8", "const:4:8"]]
+ 00981bb0 ["CALL", null, ["callee:00c591e0:8"]]
- 00981848 bytes c25d0b94
+ 00981bb0 bytes 8c5d0b94
~~~


<a id="compare-59123445354ea2f04dd878bfde67155a"></a>

### [`00981d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981d04.md) → [`0098206c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/0098206c.md) FUN_0098206c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00981868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981868.md) [`00981f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981f2c.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 2件 [`00981bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981bd0.md) [`00982294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982294.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00981d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981d04.md#insn-00981d3c) · [`00981d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981d04.md#insn-00981d68) · [`00981d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981d04.md#insn-00981d94)
- 新版 [`009820a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/0098206c.md#insn-009820a4) · [`009820d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/0098206c.md#insn-009820d0) · [`009820fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/0098206c.md#insn-009820fc)

~~~diff
- 00981d3c ["INT_ADD", "register:40f0:8", ["const:981d3c:8", "const:4:8"]]
- 00981d3c ["CALL", null, ["callee:0043be90:8"]]
+ 009820a4 ["INT_ADD", "register:40f0:8", ["const:9820a4:8", "const:4:8"]]
+ 009820a4 ["CALL", null, ["callee:0043be90:8"]]
- 00981d3c bytes 51e8ea97
+ 009820a4 bytes 7be7ea97
- 00981d68 ["INT_ADD", "register:40f0:8", ["const:981d68:8", "const:4:8"]]
- 00981d68 ["CALL", null, ["callee:0043be90:8"]]
+ 009820d0 ["INT_ADD", "register:40f0:8", ["const:9820d0:8", "const:4:8"]]
+ 009820d0 ["CALL", null, ["callee:0043be90:8"]]
- 00981d68 bytes 46e8ea97
+ 009820d0 bytes 70e7ea97
- 00981d94 ["INT_ADD", "register:40f0:8", ["const:981d94:8", "const:4:8"]]
- 00981d94 ["CALL", null, ["callee:0043be90:8"]]
+ 009820fc ["INT_ADD", "register:40f0:8", ["const:9820fc:8", "const:4:8"]]
+ 009820fc ["CALL", null, ["callee:0043be90:8"]]
- 00981d94 bytes 3be8ea97
+ 009820fc bytes 65e7ea97
~~~


<a id="compare-2b7d30b4375f886badbd3c9f1aab0508"></a>

### [`00981e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981e10.md) → [`00982178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982178.md) FUN_00982178

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00981868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981868.md) · 呼出先 4件 [`0048d1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1e4.md) [`00982720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982720.md) [`009831cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009831cc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00981bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00981/00981bd0.md) · 呼出先 4件 [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) [`00982a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982a88.md) [`00983534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983534.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00981e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981e10.md#insn-00981e44) · [`00981e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981e10.md#insn-00981e70) · [`00981e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981e10.md#insn-00981e98)
- 新版 [`009821ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982178.md#insn-009821ac) · [`009821d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982178.md#insn-009821d8) · [`00982200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982178.md#insn-00982200)

~~~diff
- 00981e44 ["INT_ADD", "register:40f0:8", ["const:981e44:8", "const:4:8"]]
- 00981e44 ["CALL", null, ["callee:00982a88:8"]]
+ 009821ac ["INT_ADD", "register:40f0:8", ["const:9821ac:8", "const:4:8"]]
+ 009821ac ["CALL", null, ["callee:00982a88:8"]]
- 00981e44 bytes 37020094
+ 009821ac bytes 37020094
- 00981e70 ["INT_ADD", "register:40f0:8", ["const:981e70:8", "const:4:8"]]
- 00981e70 ["CALL", null, ["callee:00983534:8"]]
+ 009821d8 ["INT_ADD", "register:40f0:8", ["const:9821d8:8", "const:4:8"]]
+ 009821d8 ["CALL", null, ["callee:00983534:8"]]
- 00981e70 bytes d7040094
+ 009821d8 bytes d7040094
- 00981e98 ["INT_ADD", "register:40f0:8", ["const:981e98:8", "const:4:8"]]
- 00981e98 ["CALL", null, ["callee:00983534:8"]]
+ 00982200 ["INT_ADD", "register:40f0:8", ["const:982200:8", "const:4:8"]]
+ 00982200 ["CALL", null, ["callee:00983534:8"]]
- 00981e98 bytes cd040094
+ 00982200 bytes cd040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a6d89dce4d6dfc197bb673105df390a"></a>

### [`00981f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981f2c.md) → [`00982294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982294.md) FUN_00982294

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006b904c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b9/006b904c.md) [`00981d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981d04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006b905c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b9/006b905c.md) [`0098206c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/0098206c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00981fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981f2c.md#insn-00981fa4) · [`00982028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981f2c.md#insn-00982028) · [`00982054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981f2c.md#insn-00982054)
- 新版 [`0098230c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982294.md#insn-0098230c) · [`00982390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982294.md#insn-00982390) · [`009823bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982294.md#insn-009823bc)

~~~diff
- 00981fa4 ["INT_ADD", "register:40f0:8", ["const:981fa4:8", "const:4:8"]]
- 00981fa4 ["CALL", null, ["callee:0098206c:8"]]
+ 0098230c ["INT_ADD", "register:40f0:8", ["const:98230c:8", "const:4:8"]]
+ 0098230c ["CALL", null, ["callee:0098206c:8"]]
- 00981fa4 bytes 58ffff97
+ 0098230c bytes 58ffff97
- 00982028 ["INT_ADD", "register:40f0:8", ["const:982028:8", "const:4:8"]]
- 00982028 ["CALL", null, ["callee:00c591c0:8"]]
+ 00982390 ["INT_ADD", "register:40f0:8", ["const:982390:8", "const:4:8"]]
+ 00982390 ["CALL", null, ["callee:00c591c0:8"]]
- 00982028 bytes c25b0b94
+ 00982390 bytes 8c5b0b94
- 00982054 ["INT_ADD", "register:40f0:8", ["const:982054:8", "const:4:8"]]
- 00982054 ["CALL", null, ["callee:00c59330:8"]]
+ 009823bc ["INT_ADD", "register:40f0:8", ["const:9823bc:8", "const:4:8"]]
+ 009823bc ["CALL", null, ["callee:00c59330:8"]]
- 00982054 bytes 135c0b94
+ 009823bc bytes dd5b0b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4000f0586e1bb64ee0d21b19a9c02c1a"></a>

### [`009821a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/009821a4.md) → [`0098250c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/0098250c.md) FUN_0098250c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) [`0075bdcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075b/0075bdcc.md) [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 4件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`0075bdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075b/0075bdd8.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00982208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/009821a4.md#insn-00982208) · [`00982240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/009821a4.md#insn-00982240)
- 新版 [`00982570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/0098250c.md#insn-00982570) · [`009825a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/0098250c.md#insn-009825a8)

~~~diff
- 00982208 ["INT_ADD", "register:40f0:8", ["const:982208:8", "const:4:8"]]
- 00982208 ["CALL", null, ["callee:00c591c0:8"]]
+ 00982570 ["INT_ADD", "register:40f0:8", ["const:982570:8", "const:4:8"]]
+ 00982570 ["CALL", null, ["callee:00c591c0:8"]]
- 00982208 bytes 4a5b0b94
+ 00982570 bytes 145b0b94
- 00982240 ["INT_ADD", "register:40f0:8", ["const:982240:8", "const:4:8"]]
- 00982240 ["CALL", null, ["callee:0043bf14:8"]]
+ 009825a8 ["INT_ADD", "register:40f0:8", ["const:9825a8:8", "const:4:8"]]
+ 009825a8 ["CALL", null, ["callee:0043bf14:8"]]
- 00982240 bytes 31e7ea97
+ 009825a8 bytes 5be6ea97
~~~


<a id="compare-48f947273f1d7365d80e03303a9b95b0"></a>

### [`0098226c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/0098226c.md) → [`009825d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009825d4.md) FUN_009825d4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006107ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009822d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/0098226c.md#insn-009822d0) · [`00982308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/0098226c.md#insn-00982308)
- 新版 [`00982638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009825d4.md#insn-00982638) · [`00982670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009825d4.md#insn-00982670)

~~~diff
- 009822d0 ["INT_ADD", "register:40f0:8", ["const:9822d0:8", "const:4:8"]]
- 009822d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00982638 ["INT_ADD", "register:40f0:8", ["const:982638:8", "const:4:8"]]
+ 00982638 ["CALL", null, ["callee:00c591c0:8"]]
- 009822d0 bytes 185b0b94
+ 00982638 bytes e25a0b94
- 00982308 ["INT_ADD", "register:40f0:8", ["const:982308:8", "const:4:8"]]
- 00982308 ["CALL", null, ["callee:0043bf14:8"]]
+ 00982670 ["INT_ADD", "register:40f0:8", ["const:982670:8", "const:4:8"]]
+ 00982670 ["CALL", null, ["callee:0043bf14:8"]]
- 00982308 bytes ffe6ea97
+ 00982670 bytes 29e6ea97
~~~


<a id="compare-16df602f7a3ffd989910e7de062942b2"></a>

### [`00982330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982330.md) → [`00982698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982698.md) FUN_00982698

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006107ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009823d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982330.md#insn-009823d8) · [`00982410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982330.md#insn-00982410)
- 新版 [`00982740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982698.md#insn-00982740) · [`00982778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982698.md#insn-00982778)

~~~diff
- 009823d8 ["INT_ADD", "register:40f0:8", ["const:9823d8:8", "const:4:8"]]
- 009823d8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00982740 ["INT_ADD", "register:40f0:8", ["const:982740:8", "const:4:8"]]
+ 00982740 ["CALL", null, ["callee:00c591c0:8"]]
- 009823d8 bytes d65a0b94
+ 00982740 bytes a05a0b94
- 00982410 ["INT_ADD", "register:40f0:8", ["const:982410:8", "const:4:8"]]
- 00982410 ["CALL", null, ["callee:0043bf14:8"]]
+ 00982778 ["INT_ADD", "register:40f0:8", ["const:982778:8", "const:4:8"]]
+ 00982778 ["CALL", null, ["callee:0043bf14:8"]]
- 00982410 bytes bde6ea97
+ 00982778 bytes e7e5ea97
~~~


<a id="compare-ef9a816b68d870e5beeaad602639c30c"></a>

### [`00982440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982440.md) → [`009827a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009827a8.md) FUN_009827a8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 7件 [`00480750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480750.md) [`00480aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480aa4.md) [`00480b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480b2c.md) [`0086b464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086b464.md) [`009831cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009831cc.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 7件 [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md) [`00480b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480b3c.md) [`0086b7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b7cc.md) [`00983534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983534.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00982480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982440.md#insn-00982480) · [`00982490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982440.md#insn-00982490) · [`009824c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982440.md#insn-009824c0)
- 新版 [`009827e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009827a8.md#insn-009827e8) · [`009827f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009827a8.md#insn-009827f8) · [`00982828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009827a8.md#insn-00982828)

~~~diff
- 00982480 ["INT_ADD", "register:40f0:8", ["const:982480:8", "const:4:8"]]
- 00982480 ["CALL", null, ["callee:0086b7cc:8"]]
+ 009827e8 ["INT_ADD", "register:40f0:8", ["const:9827e8:8", "const:4:8"]]
+ 009827e8 ["CALL", null, ["callee:0086b7cc:8"]]
- 00982480 bytes f9a3fb97
+ 009827e8 bytes f9a3fb97
- 00982490 ["INT_ADD", "register:40f0:8", ["const:982490:8", "const:4:8"]]
- 00982490 ["CALL", null, ["callee:00480760:8"]]
+ 009827f8 ["INT_ADD", "register:40f0:8", ["const:9827f8:8", "const:4:8"]]
+ 009827f8 ["CALL", null, ["callee:00480760:8"]]
- 00982490 bytes b0f8eb97
+ 009827f8 bytes daf7eb97
- 009824c0 ["INT_ADD", "register:40f0:8", ["const:9824c0:8", "const:4:8"]]
- 009824c0 ["CALL", null, ["callee:00480b3c:8"]]
+ 00982828 ["INT_ADD", "register:40f0:8", ["const:982828:8", "const:4:8"]]
+ 00982828 ["CALL", null, ["callee:00480b3c:8"]]
- 009824c0 bytes 9bf9eb97
+ 00982828 bytes c5f8eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5f84e0fb1b64f4a2b3da8401ac0d1c1"></a>

### [`0098257c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/0098257c.md) → [`009828e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009828e4.md) FUN_009828e4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00481188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/00481188.md) [`004813f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004813f8.md) [`00481488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/00481488.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md) [`00481498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481498.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009825b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/0098257c.md#insn-009825b4) · [`00982604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/0098257c.md#insn-00982604) · [`00982618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/0098257c.md#insn-00982618)
- 新版 [`0098291c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009828e4.md#insn-0098291c) · [`0098296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009828e4.md#insn-0098296c) · [`00982980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009828e4.md#insn-00982980)

~~~diff
- 009825b4 ["INT_ADD", "register:40f0:8", ["const:9825b4:8", "const:4:8"]]
- 009825b4 ["CALL", null, ["callee:00481198:8"]]
+ 0098291c ["INT_ADD", "register:40f0:8", ["const:98291c:8", "const:4:8"]]
+ 0098291c ["CALL", null, ["callee:00481198:8"]]
- 009825b4 bytes f5faeb97
+ 0098291c bytes 1ffaeb97
- 00982604 ["INT_ADD", "register:40f0:8", ["const:982604:8", "const:4:8"]]
- 00982604 ["CALL", null, ["callee:0043be90:8"]]
+ 0098296c ["INT_ADD", "register:40f0:8", ["const:98296c:8", "const:4:8"]]
+ 0098296c ["CALL", null, ["callee:0043be90:8"]]
- 00982604 bytes 1fe6ea97
+ 0098296c bytes 49e5ea97
- 00982618 ["INT_ADD", "register:40f0:8", ["const:982618:8", "const:4:8"]]
- 00982618 ["CALL", null, ["callee:00481498:8"]]
+ 00982980 ["INT_ADD", "register:40f0:8", ["const:982980:8", "const:4:8"]]
+ 00982980 ["CALL", null, ["callee:00481498:8"]]
- 00982618 bytes 9cfbeb97
+ 00982980 bytes c6faeb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13af508ff7d9d392278298ba6af89abe"></a>

### [`009826cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/009826cc.md) → [`00982a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982a34.md) FUN_00982a34

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 2件 [`0086b464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086b464.md) [`0086b4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086b4b4.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 2件 [`0086b7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b7cc.md) [`0086b81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b81c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009826e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/009826cc.md#insn-009826e8) · [`00982700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/009826cc.md#insn-00982700)
- 新版 [`00982a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982a34.md#insn-00982a50) · [`00982a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982a34.md#insn-00982a68)

~~~diff
- 009826e8 ["INT_ADD", "register:40f0:8", ["const:9826e8:8", "const:4:8"]]
- 009826e8 ["CALL", null, ["callee:0086b7cc:8"]]
+ 00982a50 ["INT_ADD", "register:40f0:8", ["const:982a50:8", "const:4:8"]]
+ 00982a50 ["CALL", null, ["callee:0086b7cc:8"]]
- 009826e8 bytes 5fa3fb97
+ 00982a50 bytes 5fa3fb97
- 00982700 ["INT_ADD", "register:40f0:8", ["const:982700:8", "const:4:8"]]
- 00982700 ["CALL", null, ["callee:0086b81c:8"]]
+ 00982a68 ["INT_ADD", "register:40f0:8", ["const:982a68:8", "const:4:8"]]
+ 00982a68 ["CALL", null, ["callee:0086b81c:8"]]
- 00982700 bytes 6da3fb97
+ 00982a68 bytes 6da3fb97
~~~


<a id="compare-e16d18f65b1e9ada0c396aa882b8e04c"></a>

### [`00982720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982720.md) → [`00982a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982a88.md) FUN_00982a88

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0098077c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00980/0098077c.md) [`00980b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00980/00980b20.md) [`00981e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981e10.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 3件 [`00980ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00980/00980ae4.md) [`00980e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00980/00980e88.md) [`00982178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982178.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0098278c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982720.md#insn-0098278c) · [`009827e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982720.md#insn-009827e8)
- 新版 [`00982af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982a88.md#insn-00982af4) · [`00982b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982a88.md#insn-00982b50)

~~~diff
- 0098278c ["INT_ADD", "register:40f0:8", ["const:98278c:8", "const:4:8"]]
- 0098278c ["CALL", null, ["callee:00c59380:8"]]
+ 00982af4 ["INT_ADD", "register:40f0:8", ["const:982af4:8", "const:4:8"]]
+ 00982af4 ["CALL", null, ["callee:00c59380:8"]]
- 0098278c bytes 595a0b94
+ 00982af4 bytes 235a0b94
- 009827e8 ["INT_ADD", "register:40f0:8", ["const:9827e8:8", "const:4:8"]]
- 009827e8 ["CALL", null, ["callee:00c59380:8"]]
+ 00982b50 ["INT_ADD", "register:40f0:8", ["const:982b50:8", "const:4:8"]]
+ 00982b50 ["CALL", null, ["callee:00c59380:8"]]
- 009827e8 bytes 425a0b94
+ 00982b50 bytes 0c5a0b94
~~~


<a id="compare-9e4588fd81b22acdbfeadb77b04f677f"></a>

### [`00982dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982dbc.md) → [`00983124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983124.md) FUN_00983124

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00980b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00980/00980b20.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00982fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982fc0.md) [`009831b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009831b8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00980e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00980/00980e88.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00983328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983328.md) [`00983520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983520.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00982e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982dbc.md#insn-00982e3c) · [`00982ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982dbc.md#insn-00982ec8) · [`00982f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982dbc.md#insn-00982f0c)
- 新版 [`009831a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983124.md#insn-009831a4) · [`00983230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983124.md#insn-00983230) · [`00983274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983124.md#insn-00983274)

~~~diff
- 00982e3c ["INT_ADD", "register:40f0:8", ["const:982e3c:8", "const:4:8"]]
- 00982e3c ["CALL", null, ["callee:00c591c0:8"]]
+ 009831a4 ["INT_ADD", "register:40f0:8", ["const:9831a4:8", "const:4:8"]]
+ 009831a4 ["CALL", null, ["callee:00c591c0:8"]]
- 00982e3c bytes 3d580b94
+ 009831a4 bytes 07580b94
- 00982ec8 ["INT_ADD", "register:40f0:8", ["const:982ec8:8", "const:4:8"]]
- 00982ec8 ["CALL", null, ["callee:00983328:8"]]
+ 00983230 ["INT_ADD", "register:40f0:8", ["const:983230:8", "const:4:8"]]
+ 00983230 ["CALL", null, ["callee:00983328:8"]]
- 00982ec8 bytes 3e000094
+ 00983230 bytes 3e000094
- 00982f0c ["INT_ADD", "register:40f0:8", ["const:982f0c:8", "const:4:8"]]
- 00982f0c ["CALL", null, ["callee:00c591e0:8"]]
+ 00983274 ["INT_ADD", "register:40f0:8", ["const:983274:8", "const:4:8"]]
+ 00983274 ["CALL", null, ["callee:00c591e0:8"]]
- 00982f0c bytes 11580b94
+ 00983274 bytes db570b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7bec8895be684e3214877d1eef9f476"></a>

### [`00982fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982fc0.md) → [`00983328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983328.md) FUN_00983328

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00982dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982dbc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00983124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983124.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009830a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982fc0.md#insn-009830a4) · [`009830b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982fc0.md#insn-009830b4) · [`009830c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982fc0.md#insn-009830c4)
- 新版 [`0098340c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983328.md#insn-0098340c) · [`0098341c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983328.md#insn-0098341c) · [`0098342c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983328.md#insn-0098342c)

~~~diff
- 009830a4 ["INT_ADD", "register:40f0:8", ["const:9830a4:8", "const:4:8"]]
- 009830a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0098340c ["INT_ADD", "register:40f0:8", ["const:98340c:8", "const:4:8"]]
+ 0098340c ["CALL", null, ["callee:00c591e0:8"]]
- 009830a4 bytes ab570b94
+ 0098340c bytes 75570b94
- 009830b4 ["INT_ADD", "register:40f0:8", ["const:9830b4:8", "const:4:8"]]
- 009830b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0098341c ["INT_ADD", "register:40f0:8", ["const:98341c:8", "const:4:8"]]
+ 0098341c ["CALL", null, ["callee:00c591e0:8"]]
- 009830b4 bytes a7570b94
+ 0098341c bytes 71570b94
- 009830c4 ["INT_ADD", "register:40f0:8", ["const:9830c4:8", "const:4:8"]]
- 009830c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0098342c ["INT_ADD", "register:40f0:8", ["const:98342c:8", "const:4:8"]]
+ 0098342c ["CALL", null, ["callee:00c591e0:8"]]
- 009830c4 bytes a3570b94
+ 0098342c bytes 6d570b94
~~~


<a id="compare-29ce4cf8b4aed6427185d95bad48b172"></a>

### [`00983118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983118.md) → [`00983480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983480.md) FUN_00983480

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00983168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983118.md#insn-00983168) · [`00983178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983118.md#insn-00983178) · [`00983188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983118.md#insn-00983188)
- 新版 [`009834d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983480.md#insn-009834d0) · [`009834e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983480.md#insn-009834e0) · [`009834f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983480.md#insn-009834f0)

~~~diff
- 00983168 ["INT_ADD", "register:40f0:8", ["const:983168:8", "const:4:8"]]
- 00983168 ["CALL", null, ["callee:00c591e0:8"]]
+ 009834d0 ["INT_ADD", "register:40f0:8", ["const:9834d0:8", "const:4:8"]]
+ 009834d0 ["CALL", null, ["callee:00c591e0:8"]]
- 00983168 bytes 7a570b94
+ 009834d0 bytes 44570b94
- 00983178 ["INT_ADD", "register:40f0:8", ["const:983178:8", "const:4:8"]]
- 00983178 ["CALL", null, ["callee:00c591e0:8"]]
+ 009834e0 ["INT_ADD", "register:40f0:8", ["const:9834e0:8", "const:4:8"]]
+ 009834e0 ["CALL", null, ["callee:00c591e0:8"]]
- 00983178 bytes 76570b94
+ 009834e0 bytes 40570b94
- 00983188 ["INT_ADD", "register:40f0:8", ["const:983188:8", "const:4:8"]]
- 00983188 ["CALL", null, ["callee:00c591e0:8"]]
+ 009834f0 ["INT_ADD", "register:40f0:8", ["const:9834f0:8", "const:4:8"]]
+ 009834f0 ["CALL", null, ["callee:00c591e0:8"]]
- 00983188 bytes 72570b94
+ 009834f0 bytes 3c570b94
~~~


<a id="compare-f937a0b56636fcda3bc51d8d150aff36"></a>

### [`009831cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009831cc.md) → [`00983534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983534.md) FUN_00983534

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00980b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00980/00980b20.md) [`00981e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00981/00981e10.md) [`00982440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982440.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`009832fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009832fc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`00980e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00980/00980e88.md) [`00982178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982178.md) [`009827a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/009827a8.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00983664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983664.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00983200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009831cc.md#insn-00983200) · [`00983220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009831cc.md#insn-00983220) · [`0098325c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009831cc.md#insn-0098325c)
- 新版 [`00983568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983534.md#insn-00983568) · [`00983588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983534.md#insn-00983588) · [`009835c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983534.md#insn-009835c4)

~~~diff
- 00983200 ["INT_ADD", "register:40f0:8", ["const:983200:8", "const:4:8"]]
- 00983200 ["CALL", null, ["callee:00983664:8"]]
+ 00983568 ["INT_ADD", "register:40f0:8", ["const:983568:8", "const:4:8"]]
+ 00983568 ["CALL", null, ["callee:00983664:8"]]
- 00983200 bytes 3f000094
+ 00983568 bytes 3f000094
- 00983220 ["INT_ADD", "register:40f0:8", ["const:983220:8", "const:4:8"]]
- 00983220 ["CALL", null, ["callee:00c591c0:8"]]
+ 00983588 ["INT_ADD", "register:40f0:8", ["const:983588:8", "const:4:8"]]
+ 00983588 ["CALL", null, ["callee:00c591c0:8"]]
- 00983220 bytes 44570b94
+ 00983588 bytes 0e570b94
- 0098325c ["INT_ADD", "register:40f0:8", ["const:98325c:8", "const:4:8"]]
- 0098325c ["CALL", null, ["callee:0043be90:8"]]
+ 009835c4 ["INT_ADD", "register:40f0:8", ["const:9835c4:8", "const:4:8"]]
+ 009835c4 ["CALL", null, ["callee:0043be90:8"]]
- 0098325c bytes 09e3ea97
+ 009835c4 bytes 33e2ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ece0043dd01c985873bb281127803736"></a>

### [`009832fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009832fc.md) → [`00983664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983664.md) FUN_00983664

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009831cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009831cc.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00983534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983534.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00983380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009832fc.md#insn-00983380) · [`009833ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009832fc.md#insn-009833ac)
- 新版 [`009836e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983664.md#insn-009836e8) · [`00983714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983664.md#insn-00983714)

~~~diff
- 00983380 ["INT_ADD", "register:40f0:8", ["const:983380:8", "const:4:8"]]
- 00983380 ["CALL", null, ["callee:00c59380:8"]]
+ 009836e8 ["INT_ADD", "register:40f0:8", ["const:9836e8:8", "const:4:8"]]
+ 009836e8 ["CALL", null, ["callee:00c59380:8"]]
- 00983380 bytes 5c570b94
+ 009836e8 bytes 26570b94
- 009833ac ["INT_ADD", "register:40f0:8", ["const:9833ac:8", "const:4:8"]]
- 009833ac ["CALL", null, ["callee:00c59380:8"]]
+ 00983714 ["INT_ADD", "register:40f0:8", ["const:983714:8", "const:4:8"]]
+ 00983714 ["CALL", null, ["callee:00c59380:8"]]
- 009833ac bytes 51570b94
+ 00983714 bytes 1b570b94
~~~


<a id="compare-4a89c04984f41a312104eeecff9ae660"></a>

### [`00983400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983400.md) → [`00983768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983768.md) FUN_00983768

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00983438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983400.md#insn-00983438)
- 新版 [`009837a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983768.md#insn-009837a0)

~~~diff
- 00983438 ["INT_ADD", "register:40f0:8", ["const:983438:8", "const:4:8"]]
- 00983438 ["CALL", null, ["callee:00c591e0:8"]]
+ 009837a0 ["INT_ADD", "register:40f0:8", ["const:9837a0:8", "const:4:8"]]
+ 009837a0 ["CALL", null, ["callee:00c591e0:8"]]
- 00983438 bytes c6560b94
+ 009837a0 bytes 90560b94
~~~


<a id="compare-2052ffdb27c15bb5a1db6cbe88f02268"></a>

### [`00983450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983450.md) → [`009837b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/009837b8.md) FUN_009837b8

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00980b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00980/00980b20.md) · 呼出先 5件 [`0086b464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086b464.md) [`009836e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009836e0.md) [`00983840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983840.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c594d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594d0.md)
- 新版 呼出元 1件 [`00980e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00980/00980e88.md) · 呼出先 5件 [`0086b7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b7cc.md) [`00983a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983a48.md) [`00983ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983ba8.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00983538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983450.md#insn-00983538) · [`0098354c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983450.md#insn-0098354c) · [`00983614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983450.md#insn-00983614)
- 新版 [`009838a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/009837b8.md#insn-009838a0) · [`009838b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/009837b8.md#insn-009838b4) · [`0098397c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/009837b8.md#insn-0098397c)

~~~diff
- 00983538 ["INT_ADD", "register:40f0:8", ["const:983538:8", "const:4:8"]]
- 00983538 ["CALL", null, ["callee:00c59760:8"]]
+ 009838a0 ["INT_ADD", "register:40f0:8", ["const:9838a0:8", "const:4:8"]]
+ 009838a0 ["CALL", null, ["callee:00c59760:8"]]
- 00983538 bytes e6570b94
+ 009838a0 bytes b0570b94
- 0098354c ["INT_ADD", "register:40f0:8", ["const:98354c:8", "const:4:8"]]
- 0098354c ["CALL", null, ["callee:00983a48:8"]]
+ 009838b4 ["INT_ADD", "register:40f0:8", ["const:9838b4:8", "const:4:8"]]
+ 009838b4 ["CALL", null, ["callee:00983a48:8"]]
- 0098354c bytes 65000094
+ 009838b4 bytes 65000094
- 00983614 ["INT_ADD", "register:40f0:8", ["const:983614:8", "const:4:8"]]
- 00983614 ["CALL", null, ["callee:0086b7cc:8"]]
+ 0098397c ["INT_ADD", "register:40f0:8", ["const:98397c:8", "const:4:8"]]
+ 0098397c ["CALL", null, ["callee:0086b7cc:8"]]
- 00983614 bytes 949ffb97
+ 0098397c bytes 949ffb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5bdeff046dc31e351f59dd9aa21b510a"></a>

### [`009836e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009836e0.md) → [`00983a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983a48.md) FUN_00983a48

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00983450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983450.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`009837b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/009837b8.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0098375c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009836e0.md#insn-0098375c) · [`009837c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009836e0.md#insn-009837c0)
- 新版 [`00983ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983a48.md#insn-00983ac4) · [`00983b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983a48.md#insn-00983b28)

~~~diff
- 0098375c ["INT_ADD", "register:40f0:8", ["const:98375c:8", "const:4:8"]]
- 0098375c ["CALL", null, ["callee:00c59380:8"]]
+ 00983ac4 ["INT_ADD", "register:40f0:8", ["const:983ac4:8", "const:4:8"]]
+ 00983ac4 ["CALL", null, ["callee:00c59380:8"]]
- 0098375c bytes 65560b94
+ 00983ac4 bytes 2f560b94
- 009837c0 ["INT_ADD", "register:40f0:8", ["const:9837c0:8", "const:4:8"]]
- 009837c0 ["CALL", null, ["callee:0043bf14:8"]]
+ 00983b28 ["INT_ADD", "register:40f0:8", ["const:983b28:8", "const:4:8"]]
+ 00983b28 ["CALL", null, ["callee:0043bf14:8"]]
- 009837c0 bytes d1e1ea97
+ 00983b28 bytes fbe0ea97
~~~


<a id="compare-4b4b64f3c94248ea97323fe9dceb60db"></a>

### [`009837e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009837e8.md) → [`00983b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983b50.md) FUN_00983b50

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0086b464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086b464.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0086b7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b7cc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00983800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/009837e8.md#insn-00983800)
- 新版 [`00983b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983b50.md#insn-00983b68)

~~~diff
- 00983800 ["INT_ADD", "register:40f0:8", ["const:983800:8", "const:4:8"]]
- 00983800 ["CALL", null, ["callee:0086b7cc:8"]]
+ 00983b68 ["INT_ADD", "register:40f0:8", ["const:983b68:8", "const:4:8"]]
+ 00983b68 ["CALL", null, ["callee:0086b7cc:8"]]
- 00983800 bytes 199ffb97
+ 00983b68 bytes 199ffb97
~~~


<a id="compare-ca1ca189d07415566f2e042824958210"></a>

### [`00983840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983840.md) → [`00983ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983ba8.md) FUN_00983ba8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00983450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983450.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`009837b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/009837b8.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00983878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983840.md#insn-00983878) · [`009838ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983840.md#insn-009838ac) · [`00983918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983840.md#insn-00983918)
- 新版 [`00983be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983ba8.md#insn-00983be0) · [`00983c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983ba8.md#insn-00983c14) · [`00983c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00983/00983ba8.md#insn-00983c80)

~~~diff
- 00983878 ["INT_ADD", "register:40f0:8", ["const:983878:8", "const:4:8"]]
- 00983878 ["CALL", null, ["callee:00c591c0:8"]]
+ 00983be0 ["INT_ADD", "register:40f0:8", ["const:983be0:8", "const:4:8"]]
+ 00983be0 ["CALL", null, ["callee:00c591c0:8"]]
- 00983878 bytes ae550b94
+ 00983be0 bytes 78550b94
- 009838ac ["INT_ADD", "register:40f0:8", ["const:9838ac:8", "const:4:8"]]
- 009838ac ["CALL", null, ["callee:0043be90:8"]]
+ 00983c14 ["INT_ADD", "register:40f0:8", ["const:983c14:8", "const:4:8"]]
+ 00983c14 ["CALL", null, ["callee:0043be90:8"]]
- 009838ac bytes 75e1ea97
+ 00983c14 bytes 9fe0ea97
- 00983918 ["INT_ADD", "register:40f0:8", ["const:983918:8", "const:4:8"]]
- 00983918 ["CALL", null, ["callee:00c59380:8"]]
+ 00983c80 ["INT_ADD", "register:40f0:8", ["const:983c80:8", "const:4:8"]]
+ 00983c80 ["CALL", null, ["callee:00c59380:8"]]
- 00983918 bytes f6550b94
+ 00983c80 bytes c0550b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d83102c8f83c85c1864502b98b9c8056"></a>

### [`00985a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00985/00985a08.md) → [`00985d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00985/00985d70.md) FUN_00985d70

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00986418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00986/00986418.md) [`0098df8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098d/0098df8c.md) [`0098ec08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098e/0098ec08.md) · 呼出先 6件 [`00695fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00695/00695fb4.md) [`009a3b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3b34.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 3件 [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) [`0098e2f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098e2f4.md) [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 6件 [`00695fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00695/00695fc4.md) [`009a3e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a3/009a3e9c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00985a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00985/00985a08.md#insn-00985a5c) · [`00985a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00985/00985a08.md#insn-00985a74) · [`00985a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00985/00985a08.md#insn-00985a8c)
- 新版 [`00985dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00985/00985d70.md#insn-00985dc4) · [`00985ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00985/00985d70.md#insn-00985ddc) · [`00985df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00985/00985d70.md#insn-00985df4)

~~~diff
- 00985a5c ["INT_ADD", "register:40f0:8", ["const:985a5c:8", "const:4:8"]]
- 00985a5c ["CALL", null, ["callee:00695fc4:8"]]
+ 00985dc4 ["INT_ADD", "register:40f0:8", ["const:985dc4:8", "const:4:8"]]
+ 00985dc4 ["CALL", null, ["callee:00695fc4:8"]]
- 00985a5c bytes 5641f497
+ 00985dc4 bytes 8040f497
- 00985a74 ["INT_ADD", "register:40f0:8", ["const:985a74:8", "const:4:8"]]
- 00985a74 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00985ddc ["INT_ADD", "register:40f0:8", ["const:985ddc:8", "const:4:8"]]
+ 00985ddc ["CALL", null, ["callee:00c54ff0:8"]]
- 00985a74 bytes bb3c0b94
+ 00985ddc bytes 853c0b94
- 00985a8c ["INT_ADD", "register:40f0:8", ["const:985a8c:8", "const:4:8"]]
- 00985a8c ["CALL", null, ["callee:00c55020:8"]]
+ 00985df4 ["INT_ADD", "register:40f0:8", ["const:985df4:8", "const:4:8"]]
+ 00985df4 ["CALL", null, ["callee:00c55020:8"]]
- 00985a8c bytes c13c0b94
+ 00985df4 bytes 8b3c0b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88f7756b8ecd4ef56617ec412eca2705"></a>

### [`0098d954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098d/0098d954.md) → [`0098dcbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098d/0098dcbc.md) FUN_0098dcbc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0099803c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00998/0099803c.md) [`00ae231c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ae2/00ae231c.md) · 呼出先 1件 [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md)
- 新版 呼出元 2件 [`009983a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009983a4.md) [`00ae25a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae2/00ae25a0.md) · 呼出先 1件 [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0098d978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098d/0098d954.md#insn-0098d978)
- 新版 [`0098dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098d/0098dcbc.md#insn-0098dce0)

~~~diff
- 0098d978 ["INT_ADD", "register:40f0:8", ["const:98d978:8", "const:4:8"]]
- 0098d978 ["CALL", null, ["callee:00676e60:8"]]
+ 0098dce0 ["INT_ADD", "register:40f0:8", ["const:98dce0:8", "const:4:8"]]
+ 0098dce0 ["CALL", null, ["callee:00676e60:8"]]
- 0098d978 bytes 36a5f397
+ 0098dce0 bytes 60a4f397
~~~


<a id="compare-c1320d0fdf7644bab125fb0a08d38c1e"></a>

### [`0098d9c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098d/0098d9c4.md) → [`0098dd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098d/0098dd2c.md) FUN_0098dd2c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00986418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00986/00986418.md) [`00ad19bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ad1/00ad19bc.md) · 呼出先 3件 [`00664e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664e7c.md) [`00664f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664f20.md) [`00b00ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b00/00b00ff4.md)
- 新版 呼出元 2件 [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) [`00ad1c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad1/00ad1c40.md) · 呼出先 3件 [`00664e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664e8c.md) [`00664f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664f30.md) [`00b01278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b01/00b01278.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0098dbfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098d/0098d9c4.md#insn-0098dbfc) · [`0098dc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098d/0098d9c4.md#insn-0098dc44) · [`0098dc94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098d/0098d9c4.md#insn-0098dc94)
- 新版 [`0098df64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098d/0098dd2c.md#insn-0098df64) · [`0098dfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098d/0098dd2c.md#insn-0098dfac) · [`0098dffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098d/0098dd2c.md#insn-0098dffc)

~~~diff
- 0098dbfc ["INT_ADD", "register:40f0:8", ["const:98dbfc:8", "const:4:8"]]
- 0098dbfc ["CALL", null, ["callee:00664e8c:8"]]
+ 0098df64 ["INT_ADD", "register:40f0:8", ["const:98df64:8", "const:4:8"]]
+ 0098df64 ["CALL", null, ["callee:00664e8c:8"]]
- 0098dbfc bytes a05cf397
+ 0098df64 bytes ca5bf397
- 0098dc44 ["INT_ADD", "register:40f0:8", ["const:98dc44:8", "const:4:8"]]
- 0098dc44 ["CALL", null, ["callee:00664e8c:8"]]
+ 0098dfac ["INT_ADD", "register:40f0:8", ["const:98dfac:8", "const:4:8"]]
+ 0098dfac ["CALL", null, ["callee:00664e8c:8"]]
- 0098dc44 bytes 8e5cf397
+ 0098dfac bytes b85bf397
- 0098dc94 ["INT_ADD", "register:40f0:8", ["const:98dc94:8", "const:4:8"]]
- 0098dc94 ["CALL", null, ["callee:00664e8c:8"]]
+ 0098dffc ["INT_ADD", "register:40f0:8", ["const:98dffc:8", "const:4:8"]]
+ 0098dffc ["CALL", null, ["callee:00664e8c:8"]]
- 0098dc94 bytes 7a5cf397
+ 0098dffc bytes a45bf397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-787dd8345ff96611cfdeee3834cbefe9"></a>

### [`00997b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00997/00997b58.md) → [`00997ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00997/00997ec0.md) FUN_00997ec0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0098ec08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098e/0098ec08.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00997bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00997/00997b58.md#insn-00997bc0) · [`00997bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00997/00997b58.md#insn-00997bf4)
- 新版 [`00997f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00997/00997ec0.md#insn-00997f28) · [`00997f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00997/00997ec0.md#insn-00997f5c)

~~~diff
- 00997bc0 ["INT_ADD", "register:40f0:8", ["const:997bc0:8", "const:4:8"]]
- 00997bc0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00997f28 ["INT_ADD", "register:40f0:8", ["const:997f28:8", "const:4:8"]]
+ 00997f28 ["CALL", null, ["callee:00c591c0:8"]]
- 00997bc0 bytes dc040b94
+ 00997f28 bytes a6040b94
- 00997bf4 ["INT_ADD", "register:40f0:8", ["const:997bf4:8", "const:4:8"]]
- 00997bf4 ["CALL", null, ["callee:0043bf14:8"]]
+ 00997f5c ["INT_ADD", "register:40f0:8", ["const:997f5c:8", "const:4:8"]]
+ 00997f5c ["CALL", null, ["callee:0043bf14:8"]]
- 00997bf4 bytes c490ea97
+ 00997f5c bytes ee8fea97
~~~


<a id="compare-8e841ebcfc31c1f3c0b4b7d5d395807b"></a>

### [`00997f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00997/00997f60.md) → [`009982c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009982c8.md) FUN_009982c8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0098ec08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098e/0098ec08.md) · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 1件 [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00998030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00997/00997f60.md#insn-00998030)
- 新版 [`00998398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009982c8.md#insn-00998398)

~~~diff
- 00998030 ["INT_ADD", "register:40f0:8", ["const:998030:8", "const:4:8"]]
- 00998030 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00998398 ["INT_ADD", "register:40f0:8", ["const:998398:8", "const:4:8"]]
+ 00998398 ["CALL", null, ["callee:00c54ff0:8"]]
- 00998030 bytes 4cf30a94
+ 00998398 bytes 16f30a94
~~~


<a id="compare-8db6d6596e3781aa965d75a7261d067c"></a>

### [`009a237c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a2/009a237c.md) → [`009a26e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a2/009a26e4.md) FUN_009a26e4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0099803c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00998/0099803c.md) [`0099ca70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0099c/0099ca70.md) · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 2件 [`009983a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00998/009983a4.md) [`0099cdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0099c/0099cdd8.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a244c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a2/009a237c.md#insn-009a244c)
- 新版 [`009a27b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a2/009a26e4.md#insn-009a27b4)

~~~diff
- 009a244c ["INT_ADD", "register:40f0:8", ["const:9a244c:8", "const:4:8"]]
- 009a244c ["CALL", null, ["callee:00c54ff0:8"]]
+ 009a27b4 ["INT_ADD", "register:40f0:8", ["const:9a27b4:8", "const:4:8"]]
+ 009a27b4 ["CALL", null, ["callee:00c54ff0:8"]]
- 009a244c bytes 45ca0a94
+ 009a27b4 bytes 0fca0a94
~~~


<a id="compare-57e084cbc40bb1e1b5ea983f8ab0d3c7"></a>

### [`009a3b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3b34.md) → [`009a3e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a3/009a3e9c.md) FUN_009a3e9c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 10件 [`00983d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00983/00983d6c.md) [`00985a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00985/00985a08.md) [`00985c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00985/00985c34.md) [`00986418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00986/00986418.md) [`0098ec08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098e/0098ec08.md) · 呼出先 5件 [`009a3c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3c84.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 10件 [`009840d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00984/009840d4.md) [`00985d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00985/00985d70.md) [`00985f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00985/00985f9c.md) [`00986780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00986/00986780.md) [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 5件 [`009a3fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a3/009a3fec.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a3c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3b34.md#insn-009a3c28) · [`009a3c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3b34.md#insn-009a3c50) · [`009a3c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3b34.md#insn-009a3c64)
- 新版 [`009a3f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a3/009a3e9c.md#insn-009a3f90) · [`009a3fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a3/009a3e9c.md#insn-009a3fb8) · [`009a3fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a3/009a3e9c.md#insn-009a3fcc)

~~~diff
- 009a3c28 ["INT_ADD", "register:40f0:8", ["const:9a3c28:8", "const:4:8"]]
- 009a3c28 ["CALL", null, ["callee:009a3fec:8"]]
+ 009a3f90 ["INT_ADD", "register:40f0:8", ["const:9a3f90:8", "const:4:8"]]
+ 009a3f90 ["CALL", null, ["callee:009a3fec:8"]]
- 009a3c28 bytes 17000094
+ 009a3f90 bytes 17000094
- 009a3c50 ["INT_ADD", "register:40f0:8", ["const:9a3c50:8", "const:4:8"]]
- 009a3c50 ["CALL", null, ["callee:00c55020:8"]]
+ 009a3fb8 ["INT_ADD", "register:40f0:8", ["const:9a3fb8:8", "const:4:8"]]
+ 009a3fb8 ["CALL", null, ["callee:00c55020:8"]]
- 009a3c50 bytes 50c40a94
+ 009a3fb8 bytes 1ac40a94
- 009a3c64 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a3c64 ["INT_ADD", "register:40f0:8", ["const:9a3c64:8", "const:4:8"]]
- 009a3c64 ["CALLIND", null, ["register:0:8"]]
+ 009a3fcc ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a3fcc ["INT_ADD", "register:40f0:8", ["const:9a3fcc:8", "const:4:8"]]
+ 009a3fcc ["CALLIND", null, ["register:0:8"]]
- 009a3c64 bytes 00013fd6
+ 009a3fcc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f295349939fb7ece857b825b66bb9702"></a>

### [`009a3e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3e0c.md) → [`009a4174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4174.md) FUN_009a4174

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 8件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00467ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00467/00467ec0.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00664bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664bb0.md) [`009c8cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009c8/009c8cb0.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00467ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00467/00467ed0.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00664bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664bc0.md) [`009c9018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009c9/009c9018.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a3e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3e0c.md#insn-009a3e80) · [`009a3ef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3e0c.md#insn-009a3ef4) · [`009a3f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a3/009a3e0c.md#insn-009a3f00)
- 新版 [`009a41e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4174.md#insn-009a41e8) · [`009a425c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4174.md#insn-009a425c) · [`009a4268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a4/009a4174.md#insn-009a4268)

~~~diff
- 009a3e80 ["INT_ADD", "register:40f0:8", ["const:9a3e80:8", "const:4:8"]]
- 009a3e80 ["CALL", null, ["callee:0043bf14:8"]]
+ 009a41e8 ["INT_ADD", "register:40f0:8", ["const:9a41e8:8", "const:4:8"]]
+ 009a41e8 ["CALL", null, ["callee:0043bf14:8"]]
- 009a3e80 bytes 2160ea97
+ 009a41e8 bytes 4b5fea97
- 009a3ef4 ["INT_ADD", "register:40f0:8", ["const:9a3ef4:8", "const:4:8"]]
- 009a3ef4 ["CALL", null, ["callee:009c9018:8"]]
+ 009a425c ["INT_ADD", "register:40f0:8", ["const:9a425c:8", "const:4:8"]]
+ 009a425c ["CALL", null, ["callee:009c9018:8"]]
- 009a3ef4 bytes 6f930094
+ 009a425c bytes 6f930094
- 009a3f00 ["INT_ADD", "register:40f0:8", ["const:9a3f00:8", "const:4:8"]]
- 009a3f00 ["CALL", null, ["callee:009c9018:8"]]
+ 009a4268 ["INT_ADD", "register:40f0:8", ["const:9a4268:8", "const:4:8"]]
+ 009a4268 ["CALL", null, ["callee:009c9018:8"]]
- 009a3f00 bytes 6c930094
+ 009a4268 bytes 6c930094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-057bf20061ac7bd5314ef4e1f1dac223"></a>

### [`009a77d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a77d4.md) → [`009a7b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7b3c.md) FUN_009a7b3c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a77f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a77d4.md#insn-009a77f0) · [`009a7810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a77d4.md#insn-009a7810)
- 新版 [`009a7b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7b3c.md#insn-009a7b58) · [`009a7b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7b3c.md#insn-009a7b78)

~~~diff
- 009a77f0 ["INT_ADD", "register:40f0:8", ["const:9a77f0:8", "const:4:8"]]
- 009a77f0 ["CALL", null, ["callee:00c55020:8"]]
+ 009a7b58 ["INT_ADD", "register:40f0:8", ["const:9a7b58:8", "const:4:8"]]
+ 009a7b58 ["CALL", null, ["callee:00c55020:8"]]
- 009a77f0 bytes 68b50a94
+ 009a7b58 bytes 32b50a94
- 009a7810 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a7810 ["INT_ADD", "register:40f0:8", ["const:9a7810:8", "const:4:8"]]
- 009a7810 ["CALLIND", null, ["register:0:8"]]
+ 009a7b78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a7b78 ["INT_ADD", "register:40f0:8", ["const:9a7b78:8", "const:4:8"]]
+ 009a7b78 ["CALLIND", null, ["register:0:8"]]
- 009a7810 bytes 00013fd6
+ 009a7b78 bytes 00013fd6
~~~


<a id="compare-f2320116037e03e4616be3d0d13f5059"></a>

### [`009a7824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7824.md) → [`009a7b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7b8c.md) FUN_009a7b8c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a786c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7824.md#insn-009a786c)
- 新版 [`009a7bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7b8c.md#insn-009a7bd4)

~~~diff
- 009a786c ["INT_ADD", "register:40f0:8", ["const:9a786c:8", "const:4:8"]]
- 009a786c ["CALL", null, ["callee:00c591e0:8"]]
+ 009a7bd4 ["INT_ADD", "register:40f0:8", ["const:9a7bd4:8", "const:4:8"]]
+ 009a7bd4 ["CALL", null, ["callee:00c591e0:8"]]
- 009a786c bytes b9c50a94
+ 009a7bd4 bytes 83c50a94
~~~


<a id="compare-2b1845ccd5de7624c1c8b122415dbfdc"></a>

### [`009a789c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a789c.md) → [`009a7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7c04.md) FUN_009a7c04

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009a73a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a73a0.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009a79e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a79e4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009a7708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7708.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009a7d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7d4c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a7904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a789c.md#insn-009a7904) · [`009a79a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a789c.md#insn-009a79a0) · [`009a79bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a789c.md#insn-009a79bc)
- 新版 [`009a7c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7c04.md#insn-009a7c6c) · [`009a7d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7c04.md#insn-009a7d08) · [`009a7d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7c04.md#insn-009a7d24)

~~~diff
- 009a7904 ["INT_ADD", "register:40f0:8", ["const:9a7904:8", "const:4:8"]]
- 009a7904 ["CALL", null, ["callee:00c591c0:8"]]
+ 009a7c6c ["INT_ADD", "register:40f0:8", ["const:9a7c6c:8", "const:4:8"]]
+ 009a7c6c ["CALL", null, ["callee:00c591c0:8"]]
- 009a7904 bytes 8bc50a94
+ 009a7c6c bytes 55c50a94
- 009a79a0 ["INT_ADD", "register:40f0:8", ["const:9a79a0:8", "const:4:8"]]
- 009a79a0 ["CALL", null, ["callee:00c591e0:8"]]
+ 009a7d08 ["INT_ADD", "register:40f0:8", ["const:9a7d08:8", "const:4:8"]]
+ 009a7d08 ["CALL", null, ["callee:00c591e0:8"]]
- 009a79a0 bytes 6cc50a94
+ 009a7d08 bytes 36c50a94
- 009a79bc ["INT_ADD", "register:40f0:8", ["const:9a79bc:8", "const:4:8"]]
- 009a79bc ["CALL", null, ["callee:00c591e0:8"]]
+ 009a7d24 ["INT_ADD", "register:40f0:8", ["const:9a7d24:8", "const:4:8"]]
+ 009a7d24 ["CALL", null, ["callee:00c591e0:8"]]
- 009a79bc bytes 65c50a94
+ 009a7d24 bytes 2fc50a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e07d5416ee8796e92b4ebc8ceb6dc45b"></a>

### [`009a79f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a79f8.md) → [`009a7d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7d60.md) FUN_009a7d60

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a7a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a79f8.md#insn-009a7a38)
- 新版 [`009a7da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7d60.md#insn-009a7da0)

~~~diff
- 009a7a38 ["INT_ADD", "register:40f0:8", ["const:9a7a38:8", "const:4:8"]]
- 009a7a38 ["CALL", null, ["callee:00c591e0:8"]]
+ 009a7da0 ["INT_ADD", "register:40f0:8", ["const:9a7da0:8", "const:4:8"]]
+ 009a7da0 ["CALL", null, ["callee:00c591e0:8"]]
- 009a7a38 bytes 46c50a94
+ 009a7da0 bytes 10c50a94
~~~


<a id="compare-67da4992c384de922020d2204e151bb5"></a>

### [`009a7a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7a4c.md) → [`009a7db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7db4.md) FUN_009a7db4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009a73a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a73a0.md) · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`009a79e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a79e4.md) [`009a7ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ba8.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009a7708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7708.md) · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`009a7d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7d4c.md) [`009a7f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7f10.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a7a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7a4c.md#insn-009a7a98) · [`009a7b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7a4c.md#insn-009a7b18) · [`009a7b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7a4c.md#insn-009a7b68)
- 新版 [`009a7e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7db4.md#insn-009a7e00) · [`009a7e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7db4.md#insn-009a7e80) · [`009a7ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7db4.md#insn-009a7ed0)

~~~diff
- 009a7a98 ["INT_ADD", "register:40f0:8", ["const:9a7a98:8", "const:4:8"]]
- 009a7a98 ["CALL", null, ["callee:00c591c0:8"]]
+ 009a7e00 ["INT_ADD", "register:40f0:8", ["const:9a7e00:8", "const:4:8"]]
+ 009a7e00 ["CALL", null, ["callee:00c591c0:8"]]
- 009a7a98 bytes 26c50a94
+ 009a7e00 bytes f0c40a94
- 009a7b18 ["INT_ADD", "register:40f0:8", ["const:9a7b18:8", "const:4:8"]]
- 009a7b18 ["CALL", null, ["callee:0043be90:8"]]
+ 009a7e80 ["INT_ADD", "register:40f0:8", ["const:9a7e80:8", "const:4:8"]]
+ 009a7e80 ["CALL", null, ["callee:0043be90:8"]]
- 009a7b18 bytes da50ea97
+ 009a7e80 bytes 0450ea97
- 009a7b68 ["INT_ADD", "register:40f0:8", ["const:9a7b68:8", "const:4:8"]]
- 009a7b68 ["CALL", null, ["callee:009a7d4c:8"]]
+ 009a7ed0 ["INT_ADD", "register:40f0:8", ["const:9a7ed0:8", "const:4:8"]]
+ 009a7ed0 ["CALL", null, ["callee:009a7d4c:8"]]
- 009a7b68 bytes 9fffff97
+ 009a7ed0 bytes 9fffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7bb2a56ab6cd9ee4e2b99bf1377fde4d"></a>

### [`009a7ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ba8.md) → [`009a7f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7f10.md) FUN_009a7f10

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009a7a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7a4c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009a7db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7db4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a7c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7ba8.md#insn-009a7c0c)
- 新版 [`009a7f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a7/009a7f10.md#insn-009a7f74)

~~~diff
- 009a7c0c ["INT_ADD", "register:40f0:8", ["const:9a7c0c:8", "const:4:8"]]
- 009a7c0c ["CALL", null, ["callee:00c591e0:8"]]
+ 009a7f74 ["INT_ADD", "register:40f0:8", ["const:9a7f74:8", "const:4:8"]]
+ 009a7f74 ["CALL", null, ["callee:00c591e0:8"]]
- 009a7c0c bytes d1c40a94
+ 009a7f74 bytes 9bc40a94
~~~


<a id="compare-ccdab561b63ffe5c84cbfd7218684dcf"></a>

### [`009a7e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7e2c.md) → [`009a8194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8194.md) FUN_009a8194

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a7e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7e2c.md#insn-009a7e48) · [`009a7e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a7/009a7e2c.md#insn-009a7e68)
- 新版 [`009a81b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8194.md#insn-009a81b0) · [`009a81d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a8/009a8194.md#insn-009a81d0)

~~~diff
- 009a7e48 ["INT_ADD", "register:40f0:8", ["const:9a7e48:8", "const:4:8"]]
- 009a7e48 ["CALL", null, ["callee:00c55020:8"]]
+ 009a81b0 ["INT_ADD", "register:40f0:8", ["const:9a81b0:8", "const:4:8"]]
+ 009a81b0 ["CALL", null, ["callee:00c55020:8"]]
- 009a7e48 bytes d2b30a94
+ 009a81b0 bytes 9cb30a94
- 009a7e68 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a7e68 ["INT_ADD", "register:40f0:8", ["const:9a7e68:8", "const:4:8"]]
- 009a7e68 ["CALLIND", null, ["register:0:8"]]
+ 009a81d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a81d0 ["INT_ADD", "register:40f0:8", ["const:9a81d0:8", "const:4:8"]]
+ 009a81d0 ["CALLIND", null, ["register:0:8"]]
- 009a7e68 bytes 00013fd6
+ 009a81d0 bytes 00013fd6
~~~


<a id="compare-91fd6bbba41ee9f74ab5fcec47d953e9"></a>

### [`009a9548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9548.md) → [`009a98b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a98b0.md) FUN_009a98b0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009a60c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a60c0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009a6428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6428.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a9588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9548.md#insn-009a9588) · [`009a95b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9548.md#insn-009a95b4)
- 新版 [`009a98f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a98b0.md#insn-009a98f0) · [`009a991c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a98b0.md#insn-009a991c)

~~~diff
- 009a9588 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a9588 ["INT_ADD", "register:40f0:8", ["const:9a9588:8", "const:4:8"]]
- 009a9588 ["CALLIND", null, ["register:0:8"]]
+ 009a98f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a98f0 ["INT_ADD", "register:40f0:8", ["const:9a98f0:8", "const:4:8"]]
+ 009a98f0 ["CALLIND", null, ["register:0:8"]]
- 009a9588 bytes 00013fd6
+ 009a98f0 bytes 00013fd6
- 009a95b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a95b4 ["INT_ADD", "register:40f0:8", ["const:9a95b4:8", "const:4:8"]]
- 009a95b4 ["CALLIND", null, ["register:0:8"]]
+ 009a991c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a991c ["INT_ADD", "register:40f0:8", ["const:9a991c:8", "const:4:8"]]
+ 009a991c ["CALLIND", null, ["register:0:8"]]
- 009a95b4 bytes 00013fd6
+ 009a991c bytes 00013fd6
~~~


<a id="compare-2d3747ed22b99bff8a5cb5604effb05d"></a>

### [`009a95c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a95c8.md) → [`009a9930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9930.md) FUN_009a9930

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a9600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a95c8.md#insn-009a9600) · [`009a9614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a95c8.md#insn-009a9614) · [`009a962c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a95c8.md#insn-009a962c)
- 新版 [`009a9968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9930.md#insn-009a9968) · [`009a997c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9930.md#insn-009a997c) · [`009a9994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a9/009a9930.md#insn-009a9994)

~~~diff
- 009a9600 ["INT_ADD", "register:40f0:8", ["const:9a9600:8", "const:4:8"]]
- 009a9600 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009a9968 ["INT_ADD", "register:40f0:8", ["const:9a9968:8", "const:4:8"]]
+ 009a9968 ["CALL", null, ["callee:00c54ff0:8"]]
- 009a9600 bytes d8ad0a94
+ 009a9968 bytes a2ad0a94
- 009a9614 ["INT_ADD", "register:40f0:8", ["const:9a9614:8", "const:4:8"]]
- 009a9614 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009a997c ["INT_ADD", "register:40f0:8", ["const:9a997c:8", "const:4:8"]]
+ 009a997c ["CALL", null, ["callee:00c54ff0:8"]]
- 009a9614 bytes d3ad0a94
+ 009a997c bytes 9dad0a94
- 009a962c ["COPY", "register:0:8", ["register:4040:8"]]
- 009a962c ["INT_ADD", "register:40f0:8", ["const:9a962c:8", "const:4:8"]]
- 009a962c ["CALLIND", null, ["register:0:8"]]
+ 009a9994 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009a9994 ["INT_ADD", "register:40f0:8", ["const:9a9994:8", "const:4:8"]]
+ 009a9994 ["CALLIND", null, ["register:0:8"]]
- 009a962c bytes 00013fd6
+ 009a9994 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8af8e4776b88d257f1b7165a05e6803c"></a>

### [`009a9ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9ca4.md) → [`009aa00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa00c.md) FUN_009aa00c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009a67b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a6/009a67b4.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009a6b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a6b1c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a9ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9ca4.md#insn-009a9ce4) · [`009a9d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9ca4.md#insn-009a9d10)
- 新版 [`009aa04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa00c.md#insn-009aa04c) · [`009aa078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa00c.md#insn-009aa078)

~~~diff
- 009a9ce4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a9ce4 ["INT_ADD", "register:40f0:8", ["const:9a9ce4:8", "const:4:8"]]
- 009a9ce4 ["CALLIND", null, ["register:0:8"]]
+ 009aa04c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009aa04c ["INT_ADD", "register:40f0:8", ["const:9aa04c:8", "const:4:8"]]
+ 009aa04c ["CALLIND", null, ["register:0:8"]]
- 009a9ce4 bytes 00013fd6
+ 009aa04c bytes 00013fd6
- 009a9d10 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a9d10 ["INT_ADD", "register:40f0:8", ["const:9a9d10:8", "const:4:8"]]
- 009a9d10 ["CALLIND", null, ["register:0:8"]]
+ 009aa078 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009aa078 ["INT_ADD", "register:40f0:8", ["const:9aa078:8", "const:4:8"]]
+ 009aa078 ["CALLIND", null, ["register:0:8"]]
- 009a9d10 bytes 00013fd6
+ 009aa078 bytes 00013fd6
~~~


<a id="compare-3ea7116ac8610f6e0f6942c5910fd7f9"></a>

### [`009a9d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9d24.md) → [`009aa08c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa08c.md) FUN_009aa08c

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009a9d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9d24.md#insn-009a9d5c) · [`009a9d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9d24.md#insn-009a9d70) · [`009a9d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a9/009a9d24.md#insn-009a9d88)
- 新版 [`009aa0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa08c.md#insn-009aa0c4) · [`009aa0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa08c.md#insn-009aa0d8) · [`009aa0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa08c.md#insn-009aa0f0)

~~~diff
- 009a9d5c ["INT_ADD", "register:40f0:8", ["const:9a9d5c:8", "const:4:8"]]
- 009a9d5c ["CALL", null, ["callee:00c54ff0:8"]]
+ 009aa0c4 ["INT_ADD", "register:40f0:8", ["const:9aa0c4:8", "const:4:8"]]
+ 009aa0c4 ["CALL", null, ["callee:00c54ff0:8"]]
- 009a9d5c bytes 01ac0a94
+ 009aa0c4 bytes cbab0a94
- 009a9d70 ["INT_ADD", "register:40f0:8", ["const:9a9d70:8", "const:4:8"]]
- 009a9d70 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009aa0d8 ["INT_ADD", "register:40f0:8", ["const:9aa0d8:8", "const:4:8"]]
+ 009aa0d8 ["CALL", null, ["callee:00c54ff0:8"]]
- 009a9d70 bytes fcab0a94
+ 009aa0d8 bytes c6ab0a94
- 009a9d88 ["COPY", "register:0:8", ["register:4040:8"]]
- 009a9d88 ["INT_ADD", "register:40f0:8", ["const:9a9d88:8", "const:4:8"]]
- 009a9d88 ["CALLIND", null, ["register:0:8"]]
+ 009aa0f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009aa0f0 ["INT_ADD", "register:40f0:8", ["const:9aa0f0:8", "const:4:8"]]
+ 009aa0f0 ["CALLIND", null, ["register:0:8"]]
- 009a9d88 bytes 00013fd6
+ 009aa0f0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7465a91b2bac29d343e89ba41df318ba"></a>

### [`009aa364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa364.md) → [`009aa6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa6cc.md) FUN_009aa6cc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009b6b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6b78.md) [`00a15d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a15/00a15d8c.md) · 呼出先 3件 [`004810a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004810a8.md) [`00481188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/00481188.md) [`00481488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/00481488.md)
- 新版 呼出元 2件 [`009b6ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ee0.md) [`00a160f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a16/00a160f4.md) · 呼出先 3件 [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`00481498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481498.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009aa388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa364.md#insn-009aa388) · [`009aa394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa364.md#insn-009aa394) · [`009aa3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa364.md#insn-009aa3a0)
- 新版 [`009aa6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa6cc.md#insn-009aa6f0) · [`009aa6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa6cc.md#insn-009aa6fc) · [`009aa708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa6cc.md#insn-009aa708)

~~~diff
- 009aa388 ["INT_ADD", "register:40f0:8", ["const:9aa388:8", "const:4:8"]]
- 009aa388 ["CALL", null, ["callee:00481198:8"]]
+ 009aa6f0 ["INT_ADD", "register:40f0:8", ["const:9aa6f0:8", "const:4:8"]]
+ 009aa6f0 ["CALL", null, ["callee:00481198:8"]]
- 009aa388 bytes 805beb97
+ 009aa6f0 bytes aa5aeb97
- 009aa394 ["INT_ADD", "register:40f0:8", ["const:9aa394:8", "const:4:8"]]
- 009aa394 ["CALL", null, ["callee:00481198:8"]]
+ 009aa6fc ["INT_ADD", "register:40f0:8", ["const:9aa6fc:8", "const:4:8"]]
+ 009aa6fc ["CALL", null, ["callee:00481198:8"]]
- 009aa394 bytes 7d5beb97
+ 009aa6fc bytes a75aeb97
- 009aa3a0 ["INT_ADD", "register:40f0:8", ["const:9aa3a0:8", "const:4:8"]]
- 009aa3a0 ["CALL", null, ["callee:004810b8:8"]]
+ 009aa708 ["INT_ADD", "register:40f0:8", ["const:9aa708:8", "const:4:8"]]
+ 009aa708 ["CALL", null, ["callee:004810b8:8"]]
- 009aa3a0 bytes 425beb97
+ 009aa708 bytes 6c5aeb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8467fb286f73f35478a6432c7ed92c4"></a>

### [`009aa5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa5c4.md) → [`009aa92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa92c.md) FUN_009aa92c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009b6bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6bb8.md) [`00a07d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07d9c.md) · 呼出先 1件 [`00480658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480658.md)
- 新版 呼出元 2件 [`009b6f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6f20.md) [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 1件 [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009aa5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa5c4.md#insn-009aa5d8)
- 新版 [`009aa940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aa92c.md#insn-009aa940)

~~~diff
- 009aa5d8 ["INT_ADD", "register:40f0:8", ["const:9aa5d8:8", "const:4:8"]]
- 009aa5d8 ["CALL", null, ["callee:00480668:8"]]
+ 009aa940 ["INT_ADD", "register:40f0:8", ["const:9aa940:8", "const:4:8"]]
+ 009aa940 ["CALL", null, ["callee:00480668:8"]]
- 009aa5d8 bytes 2058eb97
+ 009aa940 bytes 4a57eb97
~~~


<a id="compare-eef503d3c2fae3f093939a42cd0d9a02"></a>

### [`009aafe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aafe0.md) → [`009ab348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab348.md) FUN_009ab348

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009b3210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b3/009b3210.md) [`009b7270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7270.md) [`009b7848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b7/009b7848.md) · 呼出先 1件 [`00c594d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594d0.md)
- 新版 呼出元 3件 [`009b3578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b3/009b3578.md) [`009b75d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b75d8.md) [`009b7bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b7/009b7bb0.md) · 呼出先 1件 [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ab00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aafe0.md#insn-009ab00c)
- 新版 [`009ab374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab348.md#insn-009ab374)

~~~diff
- 009ab00c ["INT_ADD", "register:40f0:8", ["const:9ab00c:8", "const:4:8"]]
- 009ab00c ["CALL", null, ["callee:00c59760:8"]]
+ 009ab374 ["INT_ADD", "register:40f0:8", ["const:9ab374:8", "const:4:8"]]
+ 009ab374 ["CALL", null, ["callee:00c59760:8"]]
- 009ab00c bytes 31b90a94
+ 009ab374 bytes fbb80a94
~~~


<a id="compare-d480193e33375b109557a6ad56b42977"></a>

### [`009abe00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abe00.md) → [`009ac168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac168.md) FUN_009ac168

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009b1504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b1/009b1504.md) · 呼出先 3件 [`0074abdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0074a/0074abdc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009b186c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b1/009b186c.md) · 呼出先 3件 [`0074abe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074abe8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009abe38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abe00.md#insn-009abe38) · [`009abe78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abe00.md#insn-009abe78) · [`009abe88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abe00.md#insn-009abe88)
- 新版 [`009ac1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac168.md#insn-009ac1a0) · [`009ac1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac168.md#insn-009ac1e0) · [`009ac1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac168.md#insn-009ac1f0)

~~~diff
- 009abe38 ["INT_ADD", "register:40f0:8", ["const:9abe38:8", "const:4:8"]]
- 009abe38 ["CALL", null, ["callee:0074abe8:8"]]
+ 009ac1a0 ["INT_ADD", "register:40f0:8", ["const:9ac1a0:8", "const:4:8"]]
+ 009ac1a0 ["CALL", null, ["callee:0074abe8:8"]]
- 009abe38 bytes 697bf697
+ 009ac1a0 bytes 927af697
- 009abe78 ["INT_ADD", "register:40f0:8", ["const:9abe78:8", "const:4:8"]]
- 009abe78 ["CALL", null, ["callee:00c591e0:8"]]
+ 009ac1e0 ["INT_ADD", "register:40f0:8", ["const:9ac1e0:8", "const:4:8"]]
+ 009ac1e0 ["CALL", null, ["callee:00c591e0:8"]]
- 009abe78 bytes 36b40a94
+ 009ac1e0 bytes 00b40a94
- 009abe88 ["INT_ADD", "register:40f0:8", ["const:9abe88:8", "const:4:8"]]
- 009abe88 ["CALL", null, ["callee:00c591e0:8"]]
+ 009ac1f0 ["INT_ADD", "register:40f0:8", ["const:9ac1f0:8", "const:4:8"]]
+ 009ac1f0 ["CALL", null, ["callee:00c591e0:8"]]
- 009abe88 bytes 32b40a94
+ 009ac1f0 bytes fcb30a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46532da2d3a5b37bef6026b619f64c47"></a>

### [`009ac0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac0e8.md) → [`009ac450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac450.md) FUN_009ac450

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009aa790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009aa/009aa790.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009aaaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009aa/009aaaf8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ac124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009ac0e8.md#insn-009ac124)
- 新版 [`009ac48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac450.md#insn-009ac48c)

~~~diff
- 009ac124 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ac124 ["INT_ADD", "register:40f0:8", ["const:9ac124:8", "const:4:8"]]
- 009ac124 ["CALLIND", null, ["register:0:8"]]
+ 009ac48c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ac48c ["INT_ADD", "register:40f0:8", ["const:9ac48c:8", "const:4:8"]]
+ 009ac48c ["CALLIND", null, ["register:0:8"]]
- 009ac124 bytes 00013fd6
+ 009ac48c bytes 00013fd6
~~~


<a id="compare-d909d7ec9b1abf43475ff55fa44a8491"></a>

### [`009accc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009accc0.md) → [`009ad028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad028.md) FUN_009ad028

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ab624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009ab624.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009acea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009acea0.md) [`009ad048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad048.md) [`009ad1f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad1f4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009ab98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ab/009ab98c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009ad208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad208.md) [`009ad3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3b0.md) [`009ad55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad55c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009acd78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009accc0.md#insn-009acd78) · [`009ace00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009accc0.md#insn-009ace00) · [`009ace10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009accc0.md#insn-009ace10)
- 新版 [`009ad0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad028.md#insn-009ad0e0) · [`009ad168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad028.md#insn-009ad168) · [`009ad178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad028.md#insn-009ad178)

~~~diff
- 009acd78 ["INT_ADD", "register:40f0:8", ["const:9acd78:8", "const:4:8"]]
- 009acd78 ["CALL", null, ["callee:00c591c0:8"]]
+ 009ad0e0 ["INT_ADD", "register:40f0:8", ["const:9ad0e0:8", "const:4:8"]]
+ 009ad0e0 ["CALL", null, ["callee:00c591c0:8"]]
- 009acd78 bytes 6eb00a94
+ 009ad0e0 bytes 38b00a94
- 009ace00 ["INT_ADD", "register:40f0:8", ["const:9ace00:8", "const:4:8"]]
- 009ace00 ["CALL", null, ["callee:009ad208:8"]]
+ 009ad168 ["INT_ADD", "register:40f0:8", ["const:9ad168:8", "const:4:8"]]
+ 009ad168 ["CALL", null, ["callee:009ad208:8"]]
- 009ace00 bytes 28000094
+ 009ad168 bytes 28000094
- 009ace10 ["INT_ADD", "register:40f0:8", ["const:9ace10:8", "const:4:8"]]
- 009ace10 ["CALL", null, ["callee:009ad55c:8"]]
+ 009ad178 ["INT_ADD", "register:40f0:8", ["const:9ad178:8", "const:4:8"]]
+ 009ad178 ["CALL", null, ["callee:009ad55c:8"]]
- 009ace10 bytes f9000094
+ 009ad178 bytes f9000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b2d5a5d9a5a488685ffae0e56fa0292"></a>

### [`009acea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009acea0.md) → [`009ad208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad208.md) FUN_009ad208

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009accc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009accc0.md) · 呼出先 2件 [`009ad05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad05c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009ad028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad028.md) · 呼出先 2件 [`009ad3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3c4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009acf80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009acea0.md#insn-009acf80) · [`009ad00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009acea0.md#insn-009ad00c)
- 新版 [`009ad2e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad208.md#insn-009ad2e8) · [`009ad374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad208.md#insn-009ad374)

~~~diff
- 009acf80 ["INT_ADD", "register:40f0:8", ["const:9acf80:8", "const:4:8"]]
- 009acf80 ["CALL", null, ["callee:009ad3c4:8"]]
+ 009ad2e8 ["INT_ADD", "register:40f0:8", ["const:9ad2e8:8", "const:4:8"]]
+ 009ad2e8 ["CALL", null, ["callee:009ad3c4:8"]]
- 009acf80 bytes 37000094
+ 009ad2e8 bytes 37000094
- 009ad00c ["INT_ADD", "register:40f0:8", ["const:9ad00c:8", "const:4:8"]]
- 009ad00c ["CALL", null, ["callee:00c59210:8"]]
+ 009ad374 ["INT_ADD", "register:40f0:8", ["const:9ad374:8", "const:4:8"]]
+ 009ad374 ["CALL", null, ["callee:00c59210:8"]]
- 009ad00c bytes ddaf0a94
+ 009ad374 bytes a7af0a94
~~~


<a id="compare-073143e0f12a38b4bee4a858ec7d6ac6"></a>

### [`009ad010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad010.md) → [`009ad378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad378.md) FUN_009ad378

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`009ad1f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad1f4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`009ad55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad55c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad010.md#insn-009ad024)
- 新版 [`009ad38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad378.md#insn-009ad38c)

~~~diff
- 009ad024 ["INT_ADD", "register:40f0:8", ["const:9ad024:8", "const:4:8"]]
- 009ad024 ["CALL", null, ["callee:009ad55c:8"]]
+ 009ad38c ["INT_ADD", "register:40f0:8", ["const:9ad38c:8", "const:4:8"]]
+ 009ad38c ["CALL", null, ["callee:009ad55c:8"]]
- 009ad024 bytes 74000094
+ 009ad38c bytes 74000094
~~~


<a id="compare-741dfa5b52cd8aedceb5b0ed934fb77c"></a>

### [`009ad05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad05c.md) → [`009ad3c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3c4.md) FUN_009ad3c4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009acea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009acea0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009ad208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad208.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad05c.md#insn-009ad0c4) · [`009ad0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad05c.md#insn-009ad0d4) · [`009ad0e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad05c.md#insn-009ad0e4)
- 新版 [`009ad42c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3c4.md#insn-009ad42c) · [`009ad43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3c4.md#insn-009ad43c) · [`009ad44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3c4.md#insn-009ad44c)

~~~diff
- 009ad0c4 ["INT_ADD", "register:40f0:8", ["const:9ad0c4:8", "const:4:8"]]
- 009ad0c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009ad42c ["INT_ADD", "register:40f0:8", ["const:9ad42c:8", "const:4:8"]]
+ 009ad42c ["CALL", null, ["callee:00c591e0:8"]]
- 009ad0c4 bytes a3af0a94
+ 009ad42c bytes 6daf0a94
- 009ad0d4 ["INT_ADD", "register:40f0:8", ["const:9ad0d4:8", "const:4:8"]]
- 009ad0d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009ad43c ["INT_ADD", "register:40f0:8", ["const:9ad43c:8", "const:4:8"]]
+ 009ad43c ["CALL", null, ["callee:00c591e0:8"]]
- 009ad0d4 bytes 9faf0a94
+ 009ad43c bytes 69af0a94
- 009ad0e4 ["INT_ADD", "register:40f0:8", ["const:9ad0e4:8", "const:4:8"]]
- 009ad0e4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009ad44c ["INT_ADD", "register:40f0:8", ["const:9ad44c:8", "const:4:8"]]
+ 009ad44c ["CALL", null, ["callee:00c591e0:8"]]
- 009ad0e4 bytes 9baf0a94
+ 009ad44c bytes 65af0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90af02b3b5b4a0cec542c903fbcd4b63"></a>

### [`009ad10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad10c.md) → [`009ad474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad474.md) FUN_009ad474

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`009ad144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad144.md)
- 新版 呼出元 0件  · 呼出先 1件 [`009ad4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad4ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad10c.md#insn-009ad134)
- 新版 [`009ad49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad474.md#insn-009ad49c)

~~~diff
- 009ad134 ["INT_ADD", "register:40f0:8", ["const:9ad134:8", "const:4:8"]]
- 009ad134 ["CALL", null, ["callee:009ad4ac:8"]]
+ 009ad49c ["INT_ADD", "register:40f0:8", ["const:9ad49c:8", "const:4:8"]]
+ 009ad49c ["CALL", null, ["callee:009ad4ac:8"]]
- 009ad134 bytes 04000094
+ 009ad49c bytes 04000094
~~~


<a id="compare-5c9d4091449b6395e6055c5168ad035a"></a>

### [`009ad144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad144.md) → [`009ad4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad4ac.md) FUN_009ad4ac

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ad10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad10c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009ad474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad474.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad144.md#insn-009ad1ac) · [`009ad1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad144.md#insn-009ad1bc) · [`009ad1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad144.md#insn-009ad1cc)
- 新版 [`009ad514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad4ac.md#insn-009ad514) · [`009ad524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad4ac.md#insn-009ad524) · [`009ad534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad4ac.md#insn-009ad534)

~~~diff
- 009ad1ac ["INT_ADD", "register:40f0:8", ["const:9ad1ac:8", "const:4:8"]]
- 009ad1ac ["CALL", null, ["callee:00c591e0:8"]]
+ 009ad514 ["INT_ADD", "register:40f0:8", ["const:9ad514:8", "const:4:8"]]
+ 009ad514 ["CALL", null, ["callee:00c591e0:8"]]
- 009ad1ac bytes 69af0a94
+ 009ad514 bytes 33af0a94
- 009ad1bc ["INT_ADD", "register:40f0:8", ["const:9ad1bc:8", "const:4:8"]]
- 009ad1bc ["CALL", null, ["callee:00c591e0:8"]]
+ 009ad524 ["INT_ADD", "register:40f0:8", ["const:9ad524:8", "const:4:8"]]
+ 009ad524 ["CALL", null, ["callee:00c591e0:8"]]
- 009ad1bc bytes 65af0a94
+ 009ad524 bytes 2faf0a94
- 009ad1cc ["INT_ADD", "register:40f0:8", ["const:9ad1cc:8", "const:4:8"]]
- 009ad1cc ["CALL", null, ["callee:00c591e0:8"]]
+ 009ad534 ["INT_ADD", "register:40f0:8", ["const:9ad534:8", "const:4:8"]]
+ 009ad534 ["CALL", null, ["callee:00c591e0:8"]]
- 009ad1cc bytes 61af0a94
+ 009ad534 bytes 2baf0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-22753cb94ec9e0411550cba52a56abcb"></a>

### [`009ad1f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad1f4.md) → [`009ad55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad55c.md) FUN_009ad55c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009accc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ac/009accc0.md) [`009ad010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad010.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009ad028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad028.md) [`009ad378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad378.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad1f4.md#insn-009ad26c) · [`009ad27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad1f4.md#insn-009ad27c) · [`009ad28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad1f4.md#insn-009ad28c)
- 新版 [`009ad5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad55c.md#insn-009ad5d4) · [`009ad5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad55c.md#insn-009ad5e4) · [`009ad5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad55c.md#insn-009ad5f4)

~~~diff
- 009ad26c ["INT_ADD", "register:40f0:8", ["const:9ad26c:8", "const:4:8"]]
- 009ad26c ["CALL", null, ["callee:00c591e0:8"]]
+ 009ad5d4 ["INT_ADD", "register:40f0:8", ["const:9ad5d4:8", "const:4:8"]]
+ 009ad5d4 ["CALL", null, ["callee:00c591e0:8"]]
- 009ad26c bytes 39af0a94
+ 009ad5d4 bytes 03af0a94
- 009ad27c ["INT_ADD", "register:40f0:8", ["const:9ad27c:8", "const:4:8"]]
- 009ad27c ["CALL", null, ["callee:00c591e0:8"]]
+ 009ad5e4 ["INT_ADD", "register:40f0:8", ["const:9ad5e4:8", "const:4:8"]]
+ 009ad5e4 ["CALL", null, ["callee:00c591e0:8"]]
- 009ad27c bytes 35af0a94
+ 009ad5e4 bytes ffae0a94
- 009ad28c ["INT_ADD", "register:40f0:8", ["const:9ad28c:8", "const:4:8"]]
- 009ad28c ["CALL", null, ["callee:00c591e0:8"]]
+ 009ad5f4 ["INT_ADD", "register:40f0:8", ["const:9ad5f4:8", "const:4:8"]]
+ 009ad5f4 ["CALL", null, ["callee:00c591e0:8"]]
- 009ad28c bytes 31af0a94
+ 009ad5f4 bytes fbae0a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b5d9f5261464cacf21bb5af8ec7a2d9"></a>

### [`009ad2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad2b8.md) → [`009ad620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad620.md) FUN_009ad620

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009abdd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ab/009abdd0.md) [`009adc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adc30.md) [`009b68e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b68e8.md) · 呼出先 6件 [`0074abdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0074a/0074abdc.md) [`009ad048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad048.md) [`009ad400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad400.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`009ac138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ac/009ac138.md) [`009adf98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adf98.md) [`009b6c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6c50.md) · 呼出先 6件 [`0074abe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074a/0074abe8.md) [`009ad3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad3b0.md) [`009ad768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad768.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad2b8.md#insn-009ad318) · [`009ad35c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad2b8.md#insn-009ad35c) · [`009ad3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad2b8.md#insn-009ad3c0)
- 新版 [`009ad680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad620.md#insn-009ad680) · [`009ad6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad620.md#insn-009ad6c4) · [`009ad728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad620.md#insn-009ad728)

~~~diff
- 009ad318 ["INT_ADD", "register:40f0:8", ["const:9ad318:8", "const:4:8"]]
- 009ad318 ["CALL", null, ["callee:00c591c0:8"]]
+ 009ad680 ["INT_ADD", "register:40f0:8", ["const:9ad680:8", "const:4:8"]]
+ 009ad680 ["CALL", null, ["callee:00c591c0:8"]]
- 009ad318 bytes 06af0a94
+ 009ad680 bytes d0ae0a94
- 009ad35c ["INT_ADD", "register:40f0:8", ["const:9ad35c:8", "const:4:8"]]
- 009ad35c ["CALL", null, ["callee:0074abe8:8"]]
+ 009ad6c4 ["INT_ADD", "register:40f0:8", ["const:9ad6c4:8", "const:4:8"]]
+ 009ad6c4 ["CALL", null, ["callee:0074abe8:8"]]
- 009ad35c bytes 2076f697
+ 009ad6c4 bytes 4975f697
- 009ad3c0 ["INT_ADD", "register:40f0:8", ["const:9ad3c0:8", "const:4:8"]]
- 009ad3c0 ["CALL", null, ["callee:009ad3b0:8"]]
+ 009ad728 ["INT_ADD", "register:40f0:8", ["const:9ad728:8", "const:4:8"]]
+ 009ad728 ["CALL", null, ["callee:009ad3b0:8"]]
- 009ad3c0 bytes 22ffff97
+ 009ad728 bytes 22ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c29e39b535507eec45eeca9c4955568c"></a>

### [`009ad400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad400.md) → [`009ad768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad768.md) FUN_009ad768

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ad2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad2b8.md) · 呼出先 2件 [`0086aef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086aef8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009ad620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad620.md) · 呼出先 2件 [`0086b260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b260.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad42c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad400.md#insn-009ad42c)
- 新版 [`009ad794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009ad768.md#insn-009ad794)

~~~diff
- 009ad42c ["INT_ADD", "register:40f0:8", ["const:9ad42c:8", "const:4:8"]]
- 009ad42c ["CALL", null, ["callee:0086b260:8"]]
+ 009ad794 ["INT_ADD", "register:40f0:8", ["const:9ad794:8", "const:4:8"]]
+ 009ad794 ["CALL", null, ["callee:0086b260:8"]]
- 009ad42c bytes b3f6fa97
+ 009ad794 bytes b3f6fa97
~~~


<a id="compare-94b061a4e7ede7fc4af7a282c08c4ff8"></a>

### [`009ad7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad7f8.md) → [`009adb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adb60.md) FUN_009adb60

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0086e248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086e/0086e248.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0086e5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086e/0086e5b0.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad7f8.md#insn-009ad844) · [`009ad858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad7f8.md#insn-009ad858) · [`009ad860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad7f8.md#insn-009ad860)
- 新版 [`009adbac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adb60.md#insn-009adbac) · [`009adbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adb60.md#insn-009adbc0) · [`009adbc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adb60.md#insn-009adbc8)

~~~diff
- 009ad844 ["INT_ADD", "register:40f0:8", ["const:9ad844:8", "const:4:8"]]
- 009ad844 ["CALL", null, ["callee:00c55020:8"]]
+ 009adbac ["INT_ADD", "register:40f0:8", ["const:9adbac:8", "const:4:8"]]
+ 009adbac ["CALL", null, ["callee:00c55020:8"]]
- 009ad844 bytes 539d0a94
+ 009adbac bytes 1d9d0a94
- 009ad858 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ad858 ["INT_ADD", "register:40f0:8", ["const:9ad858:8", "const:4:8"]]
- 009ad858 ["CALLIND", null, ["register:0:8"]]
+ 009adbc0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009adbc0 ["INT_ADD", "register:40f0:8", ["const:9adbc0:8", "const:4:8"]]
+ 009adbc0 ["CALLIND", null, ["register:0:8"]]
- 009ad858 bytes 00013fd6
+ 009adbc0 bytes 00013fd6
- 009ad860 ["INT_ADD", "register:40f0:8", ["const:9ad860:8", "const:4:8"]]
- 009ad860 ["CALL", null, ["callee:00c591b0:8"]]
+ 009adbc8 ["INT_ADD", "register:40f0:8", ["const:9adbc8:8", "const:4:8"]]
+ 009adbc8 ["CALL", null, ["callee:00c591b0:8"]]
- 009ad860 bytes b0ad0a94
+ 009adbc8 bytes 7aad0a94
~~~


<a id="compare-27ba3f2cb4f62a415931b126b919cff0"></a>

### [`009ad890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad890.md) → [`009adbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adbf8.md) FUN_009adbf8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b0988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009b0cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad8dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad890.md#insn-009ad8dc) · [`009ad8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad890.md#insn-009ad8f0) · [`009ad8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad890.md#insn-009ad8f8)
- 新版 [`009adc44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adbf8.md#insn-009adc44) · [`009adc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adbf8.md#insn-009adc58) · [`009adc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adbf8.md#insn-009adc60)

~~~diff
- 009ad8dc ["INT_ADD", "register:40f0:8", ["const:9ad8dc:8", "const:4:8"]]
- 009ad8dc ["CALL", null, ["callee:00c55020:8"]]
+ 009adc44 ["INT_ADD", "register:40f0:8", ["const:9adc44:8", "const:4:8"]]
+ 009adc44 ["CALL", null, ["callee:00c55020:8"]]
- 009ad8dc bytes 2d9d0a94
+ 009adc44 bytes f79c0a94
- 009ad8f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ad8f0 ["INT_ADD", "register:40f0:8", ["const:9ad8f0:8", "const:4:8"]]
- 009ad8f0 ["CALLIND", null, ["register:0:8"]]
+ 009adc58 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009adc58 ["INT_ADD", "register:40f0:8", ["const:9adc58:8", "const:4:8"]]
+ 009adc58 ["CALLIND", null, ["register:0:8"]]
- 009ad8f0 bytes 00013fd6
+ 009adc58 bytes 00013fd6
- 009ad8f8 ["INT_ADD", "register:40f0:8", ["const:9ad8f8:8", "const:4:8"]]
- 009ad8f8 ["CALL", null, ["callee:00c591b0:8"]]
+ 009adc60 ["INT_ADD", "register:40f0:8", ["const:9adc60:8", "const:4:8"]]
+ 009adc60 ["CALL", null, ["callee:00c591b0:8"]]
- 009ad8f8 bytes 8aad0a94
+ 009adc60 bytes 54ad0a94
~~~


<a id="compare-ee8a293c37b8ed28216f79f577708cdd"></a>

### [`009ad928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad928.md) → [`009adc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adc90.md) FUN_009adc90

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 6件 [`00480e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480e98.md) [`009b6b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b6/009b6b78.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 6件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`009b6ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b6/009b6ee0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ad968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad928.md#insn-009ad968) · [`009ad994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad928.md#insn-009ad994) · [`009ad9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ad928.md#insn-009ad9a0)
- 新版 [`009adcd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adc90.md#insn-009adcd0) · [`009adcfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adc90.md#insn-009adcfc) · [`009add08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009adc90.md#insn-009add08)

~~~diff
- 009ad968 ["INT_ADD", "register:40f0:8", ["const:9ad968:8", "const:4:8"]]
- 009ad968 ["CALL", null, ["callee:00480ea8:8"]]
+ 009adcd0 ["INT_ADD", "register:40f0:8", ["const:9adcd0:8", "const:4:8"]]
+ 009adcd0 ["CALL", null, ["callee:00480ea8:8"]]
- 009ad968 bytes 4c4deb97
+ 009adcd0 bytes 764ceb97
- 009ad994 ["INT_ADD", "register:40f0:8", ["const:9ad994:8", "const:4:8"]]
- 009ad994 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009adcfc ["INT_ADD", "register:40f0:8", ["const:9adcfc:8", "const:4:8"]]
+ 009adcfc ["CALL", null, ["callee:00c54ff0:8"]]
- 009ad994 bytes f39c0a94
+ 009adcfc bytes bd9c0a94
- 009ad9a0 ["INT_ADD", "register:40f0:8", ["const:9ad9a0:8", "const:4:8"]]
- 009ad9a0 ["CALL", null, ["callee:009b6ee0:8"]]
+ 009add08 ["INT_ADD", "register:40f0:8", ["const:9add08:8", "const:4:8"]]
+ 009add08 ["CALL", null, ["callee:009b6ee0:8"]]
- 009ad9a0 bytes 76240094
+ 009add08 bytes 76240094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc23227fe2d8eee18f083adad4d98a14"></a>

### [`009ada24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ada24.md) → [`009add8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009add8c.md) FUN_009add8c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009b0988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b0/009b0988.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`009b0cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b0/009b0cf0.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ada40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ada24.md#insn-009ada40) · [`009ada60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009ada24.md#insn-009ada60)
- 新版 [`009adda8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009add8c.md#insn-009adda8) · [`009addc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ad/009add8c.md#insn-009addc8)

~~~diff
- 009ada40 ["INT_ADD", "register:40f0:8", ["const:9ada40:8", "const:4:8"]]
- 009ada40 ["CALL", null, ["callee:00c55020:8"]]
+ 009adda8 ["INT_ADD", "register:40f0:8", ["const:9adda8:8", "const:4:8"]]
+ 009adda8 ["CALL", null, ["callee:00c55020:8"]]
- 009ada40 bytes d49c0a94
+ 009adda8 bytes 9e9c0a94
- 009ada60 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ada60 ["INT_ADD", "register:40f0:8", ["const:9ada60:8", "const:4:8"]]
- 009ada60 ["CALLIND", null, ["register:0:8"]]
+ 009addc8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009addc8 ["INT_ADD", "register:40f0:8", ["const:9addc8:8", "const:4:8"]]
+ 009addc8 ["CALLIND", null, ["register:0:8"]]
- 009ada60 bytes 00013fd6
+ 009addc8 bytes 00013fd6
~~~


<a id="compare-a45388ac9b90337c4467360065b09b6b"></a>

### [`009adef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adef8.md) → [`009ae260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae260.md) FUN_009ae260

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009adf30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adef8.md#insn-009adf30) · [`009adf44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adef8.md#insn-009adf44) · [`009adf4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ad/009adef8.md#insn-009adf4c)
- 新版 [`009ae298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae260.md#insn-009ae298) · [`009ae2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae260.md#insn-009ae2ac) · [`009ae2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ae/009ae260.md#insn-009ae2b4)

~~~diff
- 009adf30 ["INT_ADD", "register:40f0:8", ["const:9adf30:8", "const:4:8"]]
- 009adf30 ["CALL", null, ["callee:00c55020:8"]]
+ 009ae298 ["INT_ADD", "register:40f0:8", ["const:9ae298:8", "const:4:8"]]
+ 009ae298 ["CALL", null, ["callee:00c55020:8"]]
- 009adf30 bytes 989b0a94
+ 009ae298 bytes 629b0a94
- 009adf44 ["COPY", "register:0:8", ["register:4040:8"]]
- 009adf44 ["INT_ADD", "register:40f0:8", ["const:9adf44:8", "const:4:8"]]
- 009adf44 ["CALLIND", null, ["register:0:8"]]
+ 009ae2ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ae2ac ["INT_ADD", "register:40f0:8", ["const:9ae2ac:8", "const:4:8"]]
+ 009ae2ac ["CALLIND", null, ["register:0:8"]]
- 009adf44 bytes 00013fd6
+ 009ae2ac bytes 00013fd6
- 009adf4c ["INT_ADD", "register:40f0:8", ["const:9adf4c:8", "const:4:8"]]
- 009adf4c ["CALL", null, ["callee:00c591b0:8"]]
+ 009ae2b4 ["INT_ADD", "register:40f0:8", ["const:9ae2b4:8", "const:4:8"]]
+ 009ae2b4 ["CALL", null, ["callee:00c591b0:8"]]
- 009adf4c bytes f5ab0a94
+ 009ae2b4 bytes bfab0a94
~~~


