# v16.0.3 → v16.0.4 · 要調査の変更候補 (31)

[一覧の目次](README.md)

<a id="compare-0c78c87764ca26a5bc55e635fb4a9b52"></a>

### [`009f4c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4c6c.md) → [`009f4fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4fd4.md) FUN_009f4fd4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f150c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f1/009f150c.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009f4ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4ab8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`009f1874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f1/009f1874.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f4e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4e20.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4c6c.md#insn-009f4cf0) · [`009f4d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4c6c.md#insn-009f4d28) · [`009f4e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4c6c.md#insn-009f4e30)
- 新版 [`009f5058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4fd4.md#insn-009f5058) · [`009f5090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4fd4.md#insn-009f5090) · [`009f5198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4fd4.md#insn-009f5198)

~~~diff
- 009f4cf0 ["INT_ADD", "register:40f0:8", ["const:9f4cf0:8", "const:4:8"]]
- 009f4cf0 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f5058 ["INT_ADD", "register:40f0:8", ["const:9f5058:8", "const:4:8"]]
+ 009f5058 ["CALL", null, ["callee:00c591c0:8"]]
- 009f4cf0 bytes 90900994
+ 009f5058 bytes 5a900994
- 009f4d28 ["INT_ADD", "register:40f0:8", ["const:9f4d28:8", "const:4:8"]]
- 009f4d28 ["CALL", null, ["callee:00c59270:8"]]
+ 009f5090 ["INT_ADD", "register:40f0:8", ["const:9f5090:8", "const:4:8"]]
+ 009f5090 ["CALL", null, ["callee:00c59270:8"]]
- 009f4d28 bytes ae900994
+ 009f5090 bytes 78900994
- 009f4e30 ["INT_ADD", "register:40f0:8", ["const:9f4e30:8", "const:4:8"]]
- 009f4e30 ["CALL", null, ["callee:00c59330:8"]]
+ 009f5198 ["INT_ADD", "register:40f0:8", ["const:9f5198:8", "const:4:8"]]
+ 009f5198 ["CALL", null, ["callee:00c59330:8"]]
- 009f4e30 bytes 9c900994
+ 009f5198 bytes 66900994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77de4714060bbf19699f2f262f7c9954"></a>

### [`009f4f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4f34.md) → [`009f529c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f529c.md) FUN_009f529c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009f1d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f1/009f1d34.md) [`009f2978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2978.md) [`009f2e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2e4c.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`009f5050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5050.md) [`009f51f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f51f8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`009f209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f209c.md) [`009f2ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2ce0.md) [`009f31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f31b4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009f53b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f53b8.md) [`009f5560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5560.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4f34.md#insn-009f4f90) · [`009f4fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4f34.md#insn-009f4fb8) · [`009f4fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4f34.md#insn-009f4fe4)
- 新版 [`009f52f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f529c.md#insn-009f52f8) · [`009f5320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f529c.md#insn-009f5320) · [`009f534c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f529c.md#insn-009f534c)

~~~diff
- 009f4f90 ["INT_ADD", "register:40f0:8", ["const:9f4f90:8", "const:4:8"]]
- 009f4f90 ["CALL", null, ["callee:009f53b8:8"]]
+ 009f52f8 ["INT_ADD", "register:40f0:8", ["const:9f52f8:8", "const:4:8"]]
+ 009f52f8 ["CALL", null, ["callee:009f53b8:8"]]
- 009f4f90 bytes 30000094
+ 009f52f8 bytes 30000094
- 009f4fb8 ["INT_ADD", "register:40f0:8", ["const:9f4fb8:8", "const:4:8"]]
- 009f4fb8 ["CALL", null, ["callee:009f5560:8"]]
+ 009f5320 ["INT_ADD", "register:40f0:8", ["const:9f5320:8", "const:4:8"]]
+ 009f5320 ["CALL", null, ["callee:009f5560:8"]]
- 009f4fb8 bytes 90000094
+ 009f5320 bytes 90000094
- 009f4fe4 ["INT_ADD", "register:40f0:8", ["const:9f4fe4:8", "const:4:8"]]
- 009f4fe4 ["CALL", null, ["callee:0043bf14:8"]]
+ 009f534c ["INT_ADD", "register:40f0:8", ["const:9f534c:8", "const:4:8"]]
+ 009f534c ["CALL", null, ["callee:0043bf14:8"]]
- 009f4fe4 bytes c81be997
+ 009f534c bytes f21ae997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1563ccf4884f73824059d92df5b075ee"></a>

### [`009f51f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f51f8.md) → [`009f5560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5560.md) FUN_009f5560

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f4f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4f34.md) · 呼出先 2件 [`009f566c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f566c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009f529c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f529c.md) · 呼出先 2件 [`009f59d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f521c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f51f8.md#insn-009f521c) · [`009f528c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f51f8.md#insn-009f528c)
- 新版 [`009f5584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5560.md#insn-009f5584) · [`009f55f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5560.md#insn-009f55f4)

~~~diff
- 009f521c ["INT_ADD", "register:40f0:8", ["const:9f521c:8", "const:4:8"]]
- 009f521c ["CALL", null, ["callee:00c591c0:8"]]
+ 009f5584 ["INT_ADD", "register:40f0:8", ["const:9f5584:8", "const:4:8"]]
+ 009f5584 ["CALL", null, ["callee:00c591c0:8"]]
- 009f521c bytes 458f0994
+ 009f5584 bytes 0f8f0994
- 009f528c ["INT_ADD", "register:40f0:8", ["const:9f528c:8", "const:4:8"]]
- 009f528c ["CALL", null, ["callee:009f59d4:8"]]
+ 009f55f4 ["INT_ADD", "register:40f0:8", ["const:9f55f4:8", "const:4:8"]]
+ 009f55f4 ["CALL", null, ["callee:009f59d4:8"]]
- 009f528c bytes f8000094
+ 009f55f4 bytes f8000094
~~~


<a id="compare-ce5f654d2dd63ebb3b36c934ae9a7d4d"></a>

### [`009f52e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f52e0.md) → [`009f5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md) FUN_009f5648

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009f2048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2048.md) [`009f2e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2e4c.md) [`009f566c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f566c.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`009f53fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f53fc.md) [`009f55a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f55a4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`009f23b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md) [`009f31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f31b4.md) [`009f59d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009f5764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5764.md) [`009f590c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f533c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f52e0.md#insn-009f533c) · [`009f5364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f52e0.md#insn-009f5364) · [`009f5390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f52e0.md#insn-009f5390)
- 新版 [`009f56a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md#insn-009f56a4) · [`009f56cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md#insn-009f56cc) · [`009f56f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md#insn-009f56f8)

~~~diff
- 009f533c ["INT_ADD", "register:40f0:8", ["const:9f533c:8", "const:4:8"]]
- 009f533c ["CALL", null, ["callee:009f5764:8"]]
+ 009f56a4 ["INT_ADD", "register:40f0:8", ["const:9f56a4:8", "const:4:8"]]
+ 009f56a4 ["CALL", null, ["callee:009f5764:8"]]
- 009f533c bytes 30000094
+ 009f56a4 bytes 30000094
- 009f5364 ["INT_ADD", "register:40f0:8", ["const:9f5364:8", "const:4:8"]]
- 009f5364 ["CALL", null, ["callee:009f590c:8"]]
+ 009f56cc ["INT_ADD", "register:40f0:8", ["const:9f56cc:8", "const:4:8"]]
+ 009f56cc ["CALL", null, ["callee:009f590c:8"]]
- 009f5364 bytes 90000094
+ 009f56cc bytes 90000094
- 009f5390 ["INT_ADD", "register:40f0:8", ["const:9f5390:8", "const:4:8"]]
- 009f5390 ["CALL", null, ["callee:0043bf14:8"]]
+ 009f56f8 ["INT_ADD", "register:40f0:8", ["const:9f56f8:8", "const:4:8"]]
+ 009f56f8 ["CALL", null, ["callee:0043bf14:8"]]
- 009f5390 bytes dd1ae997
+ 009f56f8 bytes 071ae997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3bc743bceac6d33cb0e5e4463c8adcc1"></a>

### [`009f55a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f55a4.md) → [`009f590c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md) FUN_009f590c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f52e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f52e0.md) · 呼出先 6件 [`009f3de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3de4.md) [`009f4718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4718.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009f5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md) · 呼出先 6件 [`009f414c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f414c.md) [`009f4a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4a80.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f55c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f55a4.md#insn-009f55c8) · [`009f5600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f55a4.md#insn-009f5600) · [`009f5618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f55a4.md#insn-009f5618)
- 新版 [`009f5930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md#insn-009f5930) · [`009f5968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md#insn-009f5968) · [`009f5980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md#insn-009f5980)

~~~diff
- 009f55c8 ["INT_ADD", "register:40f0:8", ["const:9f55c8:8", "const:4:8"]]
- 009f55c8 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f5930 ["INT_ADD", "register:40f0:8", ["const:9f5930:8", "const:4:8"]]
+ 009f5930 ["CALL", null, ["callee:00c591c0:8"]]
- 009f55c8 bytes 5a8e0994
+ 009f5930 bytes 248e0994
- 009f5600 ["INT_ADD", "register:40f0:8", ["const:9f5600:8", "const:4:8"]]
- 009f5600 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f5968 ["INT_ADD", "register:40f0:8", ["const:9f5968:8", "const:4:8"]]
+ 009f5968 ["CALL", null, ["callee:00c591c0:8"]]
- 009f5600 bytes 4c8e0994
+ 009f5968 bytes 168e0994
- 009f5618 ["INT_ADD", "register:40f0:8", ["const:9f5618:8", "const:4:8"]]
- 009f5618 ["CALL", null, ["callee:00c59330:8"]]
+ 009f5980 ["INT_ADD", "register:40f0:8", ["const:9f5980:8", "const:4:8"]]
+ 009f5980 ["CALL", null, ["callee:00c59330:8"]]
- 009f5618 bytes a28e0994
+ 009f5980 bytes 6c8e0994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00a92a5afc1b41657d25641edf692fae"></a>

### [`009f566c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f566c.md) → [`009f59d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md) FUN_009f59d4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009f1d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f1/009f1d34.md) [`009f2e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2e4c.md) [`009f51f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f51f8.md) · 呼出先 5件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`009f52e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f52e0.md) [`009f57a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f57a8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`009f209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f209c.md) [`009f31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f31b4.md) [`009f5560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5560.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009f5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md) [`009f5b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5b10.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f56a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f566c.md#insn-009f56a8) · [`009f56c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f566c.md#insn-009f56c8) · [`009f5700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f566c.md#insn-009f5700)
- 新版 [`009f5a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md#insn-009f5a10) · [`009f5a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md#insn-009f5a30) · [`009f5a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f59d4.md#insn-009f5a68)

~~~diff
- 009f56a8 ["INT_ADD", "register:40f0:8", ["const:9f56a8:8", "const:4:8"]]
- 009f56a8 ["CALL", null, ["callee:009f5b10:8"]]
+ 009f5a10 ["INT_ADD", "register:40f0:8", ["const:9f5a10:8", "const:4:8"]]
+ 009f5a10 ["CALL", null, ["callee:009f5b10:8"]]
- 009f56a8 bytes 40000094
+ 009f5a10 bytes 40000094
- 009f56c8 ["INT_ADD", "register:40f0:8", ["const:9f56c8:8", "const:4:8"]]
- 009f56c8 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f5a30 ["INT_ADD", "register:40f0:8", ["const:9f5a30:8", "const:4:8"]]
+ 009f5a30 ["CALL", null, ["callee:00c591c0:8"]]
- 009f56c8 bytes 1a8e0994
+ 009f5a30 bytes e48d0994
- 009f5700 ["INT_ADD", "register:40f0:8", ["const:9f5700:8", "const:4:8"]]
- 009f5700 ["CALL", null, ["callee:009f5648:8"]]
+ 009f5a68 ["INT_ADD", "register:40f0:8", ["const:9f5a68:8", "const:4:8"]]
+ 009f5a68 ["CALL", null, ["callee:009f5648:8"]]
- 009f5700 bytes f8feff97
+ 009f5a68 bytes f8feff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6a95a3432eb86c0520b11fa12d82bde"></a>

### [`009f5950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5950.md) → [`009f5cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5cb8.md) FUN_009f5cb8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f2200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2200.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009f4c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4c58.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009f2568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2568.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f4fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4fc0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f59dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5950.md#insn-009f59dc) · [`009f5a94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5950.md#insn-009f5a94) · [`009f5ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5950.md#insn-009f5ab0)
- 新版 [`009f5d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5cb8.md#insn-009f5d44) · [`009f5dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5cb8.md#insn-009f5dfc) · [`009f5e18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5cb8.md#insn-009f5e18)

~~~diff
- 009f59dc ["INT_ADD", "register:40f0:8", ["const:9f59dc:8", "const:4:8"]]
- 009f59dc ["CALL", null, ["callee:00c591c0:8"]]
+ 009f5d44 ["INT_ADD", "register:40f0:8", ["const:9f5d44:8", "const:4:8"]]
+ 009f5d44 ["CALL", null, ["callee:00c591c0:8"]]
- 009f59dc bytes 558d0994
+ 009f5d44 bytes 1f8d0994
- 009f5a94 ["INT_ADD", "register:40f0:8", ["const:9f5a94:8", "const:4:8"]]
- 009f5a94 ["CALL", null, ["callee:00c591e0:8"]]
+ 009f5dfc ["INT_ADD", "register:40f0:8", ["const:9f5dfc:8", "const:4:8"]]
+ 009f5dfc ["CALL", null, ["callee:00c591e0:8"]]
- 009f5a94 bytes 2f8d0994
+ 009f5dfc bytes f98c0994
- 009f5ab0 ["INT_ADD", "register:40f0:8", ["const:9f5ab0:8", "const:4:8"]]
- 009f5ab0 ["CALL", null, ["callee:00c591e0:8"]]
+ 009f5e18 ["INT_ADD", "register:40f0:8", ["const:9f5e18:8", "const:4:8"]]
+ 009f5e18 ["CALL", null, ["callee:00c591e0:8"]]
- 009f5ab0 bytes 288d0994
+ 009f5e18 bytes f28c0994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b29d5eada06e950b6a6d4d8b8a82485"></a>

### [`009fad10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fa/009fad10.md) → [`009fb078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb078.md) FUN_009fb078

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a0040c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a00/00a0040c.md) · 呼出先 6件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`009e08c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e08c4.md) [`009e3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3f94.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00a00774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00774.md) · 呼出先 6件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009e0c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md) [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fad3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fa/009fad10.md#insn-009fad3c) · [`009fad4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fa/009fad10.md#insn-009fad4c) · [`009fad68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fa/009fad10.md#insn-009fad68)
- 新版 [`009fb0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb078.md#insn-009fb0a4) · [`009fb0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb078.md#insn-009fb0b4) · [`009fb0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb078.md#insn-009fb0d0)

~~~diff
- 009fad3c ["INT_ADD", "register:40f0:8", ["const:9fad3c:8", "const:4:8"]]
- 009fad3c ["CALL", null, ["callee:00852654:8"]]
+ 009fb0a4 ["INT_ADD", "register:40f0:8", ["const:9fb0a4:8", "const:4:8"]]
+ 009fb0a4 ["CALL", null, ["callee:00852654:8"]]
- 009fad3c bytes f05df997
+ 009fb0a4 bytes 6c5df997
- 009fad4c ["INT_ADD", "register:40f0:8", ["const:9fad4c:8", "const:4:8"]]
- 009fad4c ["CALL", null, ["callee:009e42fc:8"]]
+ 009fb0b4 ["INT_ADD", "register:40f0:8", ["const:9fb0b4:8", "const:4:8"]]
+ 009fb0b4 ["CALL", null, ["callee:009e42fc:8"]]
- 009fad4c bytes 92a4ff97
+ 009fb0b4 bytes 92a4ff97
- 009fad68 ["COPY", "register:0:8", ["register:4040:8"]]
- 009fad68 ["INT_ADD", "register:40f0:8", ["const:9fad68:8", "const:4:8"]]
- 009fad68 ["CALLIND", null, ["register:0:8"]]
+ 009fb0d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009fb0d0 ["INT_ADD", "register:40f0:8", ["const:9fb0d0:8", "const:4:8"]]
+ 009fb0d0 ["CALLIND", null, ["register:0:8"]]
- 009fad68 bytes 00013fd6
+ 009fb0d0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-992f35793164b29721b9c2db9acb37a6"></a>

### [`009fdd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fd/009fdd04.md) → [`009fe06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe06c.md) FUN_009fe06c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fdd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fd/009fdd04.md#insn-009fdd40)
- 新版 [`009fe0a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe06c.md#insn-009fe0a8)

~~~diff
- 009fdd40 ["COPY", "register:0:8", ["register:4040:8"]]
- 009fdd40 ["INT_ADD", "register:40f0:8", ["const:9fdd40:8", "const:4:8"]]
- 009fdd40 ["CALLIND", null, ["register:0:8"]]
+ 009fe0a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009fe0a8 ["INT_ADD", "register:40f0:8", ["const:9fe0a8:8", "const:4:8"]]
+ 009fe0a8 ["CALLIND", null, ["register:0:8"]]
- 009fdd40 bytes 00013fd6
+ 009fe0a8 bytes 00013fd6
~~~


<a id="compare-c0cfeb2a3aac5b792c35a5ed1004162a"></a>

### [`009fddf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fd/009fddf8.md) → [`009fe160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md) FUN_009fe160

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f7214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f7/009f7214.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`009fdf14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fd/009fdf14.md) [`009fe0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe0bc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009f757c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f7/009f757c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009fe27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe27c.md) [`009fe424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fde54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fd/009fddf8.md#insn-009fde54) · [`009fde7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fd/009fddf8.md#insn-009fde7c) · [`009fdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fd/009fddf8.md#insn-009fdea8)
- 新版 [`009fe1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md#insn-009fe1bc) · [`009fe1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md#insn-009fe1e4) · [`009fe210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md#insn-009fe210)

~~~diff
- 009fde54 ["INT_ADD", "register:40f0:8", ["const:9fde54:8", "const:4:8"]]
- 009fde54 ["CALL", null, ["callee:009fe27c:8"]]
+ 009fe1bc ["INT_ADD", "register:40f0:8", ["const:9fe1bc:8", "const:4:8"]]
+ 009fe1bc ["CALL", null, ["callee:009fe27c:8"]]
- 009fde54 bytes 30000094
+ 009fe1bc bytes 30000094
- 009fde7c ["INT_ADD", "register:40f0:8", ["const:9fde7c:8", "const:4:8"]]
- 009fde7c ["CALL", null, ["callee:009fe424:8"]]
+ 009fe1e4 ["INT_ADD", "register:40f0:8", ["const:9fe1e4:8", "const:4:8"]]
+ 009fe1e4 ["CALL", null, ["callee:009fe424:8"]]
- 009fde7c bytes 90000094
+ 009fe1e4 bytes 90000094
- 009fdea8 ["INT_ADD", "register:40f0:8", ["const:9fdea8:8", "const:4:8"]]
- 009fdea8 ["CALL", null, ["callee:0043bf14:8"]]
+ 009fe210 ["INT_ADD", "register:40f0:8", ["const:9fe210:8", "const:4:8"]]
+ 009fe210 ["CALL", null, ["callee:0043bf14:8"]]
- 009fdea8 bytes 17f8e897
+ 009fe210 bytes 41f7e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cce3190555464fa1ab01aeeec9388e1d"></a>

### [`009fe0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe0bc.md) → [`009fe424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md) FUN_009fe424

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009fddf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fd/009fddf8.md) · 呼出先 3件 [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`009fe160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe160.md) · 呼出先 3件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fe0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe0bc.md#insn-009fe0e0) · [`009fe118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe0bc.md#insn-009fe118) · [`009fe130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe0bc.md#insn-009fe130)
- 新版 [`009fe448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md#insn-009fe448) · [`009fe480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md#insn-009fe480) · [`009fe498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe424.md#insn-009fe498)

~~~diff
- 009fe0e0 ["INT_ADD", "register:40f0:8", ["const:9fe0e0:8", "const:4:8"]]
- 009fe0e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 009fe448 ["INT_ADD", "register:40f0:8", ["const:9fe448:8", "const:4:8"]]
+ 009fe448 ["CALL", null, ["callee:00c591c0:8"]]
- 009fe0e0 bytes 946b0994
+ 009fe448 bytes 5e6b0994
- 009fe118 ["INT_ADD", "register:40f0:8", ["const:9fe118:8", "const:4:8"]]
- 009fe118 ["CALL", null, ["callee:00c591c0:8"]]
+ 009fe480 ["INT_ADD", "register:40f0:8", ["const:9fe480:8", "const:4:8"]]
+ 009fe480 ["CALL", null, ["callee:00c591c0:8"]]
- 009fe118 bytes 866b0994
+ 009fe480 bytes 506b0994
- 009fe130 ["INT_ADD", "register:40f0:8", ["const:9fe130:8", "const:4:8"]]
- 009fe130 ["CALL", null, ["callee:00c59330:8"]]
+ 009fe498 ["INT_ADD", "register:40f0:8", ["const:9fe498:8", "const:4:8"]]
+ 009fe498 ["CALL", null, ["callee:00c59330:8"]]
- 009fe130 bytes dc6b0994
+ 009fe498 bytes a66b0994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41ef26798bd960ff30605b81b430b008"></a>

### [`009fe1c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe1c4.md) → [`009fe52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe52c.md) FUN_009fe52c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b894c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b894c.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b8cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8cb4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fe1dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe1c4.md#insn-009fe1dc) · [`009fe1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe1c4.md#insn-009fe1ec) · [`009fe1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe1c4.md#insn-009fe1f0)
- 新版 [`009fe544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe52c.md#insn-009fe544) · [`009fe554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe52c.md#insn-009fe554) · [`009fe558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe52c.md#insn-009fe558)

~~~diff
- 009fe1dc ["INT_ADD", "register:40f0:8", ["const:9fe1dc:8", "const:4:8"]]
- 009fe1dc ["CALL", null, ["callee:00852654:8"]]
+ 009fe544 ["INT_ADD", "register:40f0:8", ["const:9fe544:8", "const:4:8"]]
+ 009fe544 ["CALL", null, ["callee:00852654:8"]]
- 009fe1dc bytes c850f997
+ 009fe544 bytes 4450f997
- 009fe1ec ["INT_ADD", "register:40f0:8", ["const:9fe1ec:8", "const:4:8"]]
- 009fe1ec ["CALL", null, ["callee:008b8cb4:8"]]
+ 009fe554 ["INT_ADD", "register:40f0:8", ["const:9fe554:8", "const:4:8"]]
+ 009fe554 ["CALL", null, ["callee:008b8cb4:8"]]
- 009fe1ec bytes d8e9fa97
+ 009fe554 bytes d8e9fa97
- 009fe1f0 ["INT_ADD", "register:40f0:8", ["const:9fe1f0:8", "const:4:8"]]
- 009fe1f0 ["CALL", null, ["callee:00852654:8"]]
+ 009fe558 ["INT_ADD", "register:40f0:8", ["const:9fe558:8", "const:4:8"]]
+ 009fe558 ["CALL", null, ["callee:00852654:8"]]
- 009fe1f0 bytes c350f997
+ 009fe558 bytes 3f50f997
~~~


<a id="compare-7d029c4fae65eac5a1e3a12f2e9b31cd"></a>

### [`009fe290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe290.md) → [`009fe5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe5f8.md) FUN_009fe5f8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 14件 [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`00664c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664c90.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`0085ab50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085a/0085ab50.md) [`008b7a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7a60.md)
- 新版 呼出元 0件  · 呼出先 14件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`00664ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664ca0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0085aca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085a/0085aca8.md) [`008b7dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b7/008b7dc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fe2e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe290.md#insn-009fe2e8) · [`009fe2f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe290.md#insn-009fe2f4) · [`009fe300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fe290.md#insn-009fe300)
- 新版 [`009fe650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe5f8.md#insn-009fe650) · [`009fe65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe5f8.md#insn-009fe65c) · [`009fe668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fe/009fe5f8.md#insn-009fe668)

~~~diff
- 009fe2e8 ["INT_ADD", "register:40f0:8", ["const:9fe2e8:8", "const:4:8"]]
- 009fe2e8 ["CALL", null, ["callee:008ba604:8"]]
+ 009fe650 ["INT_ADD", "register:40f0:8", ["const:9fe650:8", "const:4:8"]]
+ 009fe650 ["CALL", null, ["callee:008ba604:8"]]
- 009fe2e8 bytes edeffa97
+ 009fe650 bytes edeffa97
- 009fe2f4 ["INT_ADD", "register:40f0:8", ["const:9fe2f4:8", "const:4:8"]]
- 009fe2f4 ["CALL", null, ["callee:008ba604:8"]]
+ 009fe65c ["INT_ADD", "register:40f0:8", ["const:9fe65c:8", "const:4:8"]]
+ 009fe65c ["CALL", null, ["callee:008ba604:8"]]
- 009fe2f4 bytes eaeffa97
+ 009fe65c bytes eaeffa97
- 009fe300 ["INT_ADD", "register:40f0:8", ["const:9fe300:8", "const:4:8"]]
- 009fe300 ["CALL", null, ["callee:008ba604:8"]]
+ 009fe668 ["INT_ADD", "register:40f0:8", ["const:9fe668:8", "const:4:8"]]
+ 009fe668 ["CALL", null, ["callee:008ba604:8"]]
- 009fe300 bytes e7effa97
+ 009fe668 bytes e7effa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ed620291a6f721fba60914ddc9a9a34e"></a>

### [`009feccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feccc.md) → [`009ff034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md) FUN_009ff034

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009fa2c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fa/009fa2c8.md) [`009feccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feccc.md) [`009fef94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fef94.md) · 呼出先 4件 [`009feccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feccc.md) [`009fef94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fef94.md) [`009ff20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff20c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`009fa630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fa630.md) [`009ff034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md) [`009ff2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff2fc.md) · 呼出先 4件 [`009ff034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md) [`009ff2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff2fc.md) [`009ff574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fee38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feccc.md#insn-009fee38) · [`009fee58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feccc.md#insn-009fee58) · [`009feeb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feccc.md#insn-009feeb4)
- 新版 [`009ff1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md#insn-009ff1a0) · [`009ff1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md#insn-009ff1c0) · [`009ff21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md#insn-009ff21c)

~~~diff
- 009fee38 ["INT_ADD", "register:40f0:8", ["const:9fee38:8", "const:4:8"]]
- 009fee38 ["CALL", null, ["local:b0:8"]]
+ 009ff1a0 ["INT_ADD", "register:40f0:8", ["const:9ff1a0:8", "const:4:8"]]
+ 009ff1a0 ["CALL", null, ["local:b0:8"]]
- 009fee38 bytes a5ffff97
+ 009ff1a0 bytes a5ffff97
- 009fee58 ["INT_ADD", "register:40f0:8", ["const:9fee58:8", "const:4:8"]]
- 009fee58 ["CALL", null, ["local:b0:8"]]
+ 009ff1c0 ["INT_ADD", "register:40f0:8", ["const:9ff1c0:8", "const:4:8"]]
+ 009ff1c0 ["CALL", null, ["local:b0:8"]]
- 009fee58 bytes 9dffff97
+ 009ff1c0 bytes 9dffff97
- 009feeb4 ["INT_ADD", "register:40f0:8", ["const:9feeb4:8", "const:4:8"]]
- 009feeb4 ["CALL", null, ["callee:009ff2fc:8"]]
+ 009ff21c ["INT_ADD", "register:40f0:8", ["const:9ff21c:8", "const:4:8"]]
+ 009ff21c ["CALL", null, ["callee:009ff2fc:8"]]
- 009feeb4 bytes 38000094
+ 009ff21c bytes 38000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2bea4df61e4bc95b33e7c5451f231b2"></a>

### [`009fef94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fef94.md) → [`009ff2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff2fc.md) FUN_009ff2fc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009feccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feccc.md) · 呼出先 1件 [`009feccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feccc.md)
- 新版 呼出元 1件 [`009ff034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md) · 呼出先 1件 [`009ff034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ff124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fef94.md#insn-009ff124) · [`009ff13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009fef94.md#insn-009ff13c)
- 新版 [`009ff48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff2fc.md#insn-009ff48c) · [`009ff4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff2fc.md#insn-009ff4a4)

~~~diff
- 009ff124 ["INT_ADD", "register:40f0:8", ["const:9ff124:8", "const:4:8"]]
- 009ff124 ["CALL", null, ["callee:009ff034:8"]]
+ 009ff48c ["INT_ADD", "register:40f0:8", ["const:9ff48c:8", "const:4:8"]]
+ 009ff48c ["CALL", null, ["callee:009ff034:8"]]
- 009ff124 bytes eafeff97
+ 009ff48c bytes eafeff97
- 009ff13c ["INT_ADD", "register:40f0:8", ["const:9ff13c:8", "const:4:8"]]
- 009ff13c ["CALL", null, ["callee:009ff034:8"]]
+ 009ff4a4 ["INT_ADD", "register:40f0:8", ["const:9ff4a4:8", "const:4:8"]]
+ 009ff4a4 ["CALL", null, ["callee:009ff034:8"]]
- 009ff13c bytes e4feff97
+ 009ff4a4 bytes e4feff97
~~~


<a id="compare-d7f483fb5950f4ec6270ac54c3a2bee2"></a>

### [`009ff20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff20c.md) → [`009ff574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md) FUN_009ff574

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009feccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fe/009feccc.md) [`009ff20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff20c.md) · 呼出先 4件 [`009ff20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff20c.md) [`009ff630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff630.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`009ff034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff034.md) [`009ff574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md) · 呼出先 4件 [`009ff574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md) [`009ff998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff998.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ff3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff20c.md#insn-009ff3a0) · [`009ff3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff20c.md#insn-009ff3e0) · [`009ff41c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff20c.md#insn-009ff41c)
- 新版 [`009ff708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md#insn-009ff708) · [`009ff748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md#insn-009ff748) · [`009ff784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md#insn-009ff784)

~~~diff
- 009ff3a0 ["INT_ADD", "register:40f0:8", ["const:9ff3a0:8", "const:4:8"]]
- 009ff3a0 ["CALL", null, ["callee:009ff998:8"]]
+ 009ff708 ["INT_ADD", "register:40f0:8", ["const:9ff708:8", "const:4:8"]]
+ 009ff708 ["CALL", null, ["callee:009ff998:8"]]
- 009ff3a0 bytes a4000094
+ 009ff708 bytes a4000094
- 009ff3e0 ["INT_ADD", "register:40f0:8", ["const:9ff3e0:8", "const:4:8"]]
- 009ff3e0 ["CALL", null, ["local:b0:8"]]
+ 009ff748 ["INT_ADD", "register:40f0:8", ["const:9ff748:8", "const:4:8"]]
+ 009ff748 ["CALL", null, ["local:b0:8"]]
- 009ff3e0 bytes 8bffff97
+ 009ff748 bytes 8bffff97
- 009ff41c ["INT_ADD", "register:40f0:8", ["const:9ff41c:8", "const:4:8"]]
- 009ff41c ["CALL", null, ["local:b0:8"]]
+ 009ff784 ["INT_ADD", "register:40f0:8", ["const:9ff784:8", "const:4:8"]]
+ 009ff784 ["CALL", null, ["local:b0:8"]]
- 009ff41c bytes 7cffff97
+ 009ff784 bytes 7cffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5fb92e4518cb5c637fcbb7e993ee8e3"></a>

### [`009ff630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff630.md) → [`009ff998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff998.md) FUN_009ff998

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009ff20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff20c.md) [`009ffd94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffd94.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`009ff574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff574.md) [`00a000fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ff714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff630.md#insn-009ff714) · [`009ff76c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff630.md#insn-009ff76c) · [`009ff850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff630.md#insn-009ff850)
- 新版 [`009ffa7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff998.md#insn-009ffa7c) · [`009ffad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff998.md#insn-009ffad4) · [`009ffbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff998.md#insn-009ffbb8)

~~~diff
- 009ff714 ["INT_ADD", "register:40f0:8", ["const:9ff714:8", "const:4:8"]]
- 009ff714 ["CALL", null, ["callee:00c59270:8"]]
+ 009ffa7c ["INT_ADD", "register:40f0:8", ["const:9ffa7c:8", "const:4:8"]]
+ 009ffa7c ["CALL", null, ["callee:00c59270:8"]]
- 009ff714 bytes 33660994
+ 009ffa7c bytes fd650994
- 009ff76c ["INT_ADD", "register:40f0:8", ["const:9ff76c:8", "const:4:8"]]
- 009ff76c ["CALL", null, ["callee:00c59270:8"]]
+ 009ffad4 ["INT_ADD", "register:40f0:8", ["const:9ffad4:8", "const:4:8"]]
+ 009ffad4 ["CALL", null, ["callee:00c59270:8"]]
- 009ff76c bytes 1d660994
+ 009ffad4 bytes e7650994
- 009ff850 ["INT_ADD", "register:40f0:8", ["const:9ff850:8", "const:4:8"]]
- 009ff850 ["CALL", null, ["callee:00c59210:8"]]
+ 009ffbb8 ["INT_ADD", "register:40f0:8", ["const:9ffbb8:8", "const:4:8"]]
+ 009ffbb8 ["CALL", null, ["callee:00c59210:8"]]
- 009ff850 bytes cc650994
+ 009ffbb8 bytes 96650994
~~~


<a id="compare-dda3b9ca067376904f5d7be54379ec3b"></a>

### [`009ff854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md) → [`009ffbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md) FUN_009ffbbc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009fa81c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fa/009fa81c.md) [`009ff854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md) [`009ffb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffb1c.md) · 呼出先 4件 [`009ff854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md) [`009ffb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffb1c.md) [`009ffd94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffd94.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`009fab84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fa/009fab84.md) [`009ffbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md) [`009ffe84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffe84.md) · 呼出先 4件 [`009ffbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md) [`009ffe84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffe84.md) [`00a000fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ff9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md#insn-009ff9c0) · [`009ff9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md#insn-009ff9e0) · [`009ffa3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md#insn-009ffa3c)
- 新版 [`009ffd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md#insn-009ffd28) · [`009ffd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md#insn-009ffd48) · [`009ffda4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md#insn-009ffda4)

~~~diff
- 009ff9c0 ["INT_ADD", "register:40f0:8", ["const:9ff9c0:8", "const:4:8"]]
- 009ff9c0 ["CALL", null, ["local:b0:8"]]
+ 009ffd28 ["INT_ADD", "register:40f0:8", ["const:9ffd28:8", "const:4:8"]]
+ 009ffd28 ["CALL", null, ["local:b0:8"]]
- 009ff9c0 bytes a5ffff97
+ 009ffd28 bytes a5ffff97
- 009ff9e0 ["INT_ADD", "register:40f0:8", ["const:9ff9e0:8", "const:4:8"]]
- 009ff9e0 ["CALL", null, ["local:b0:8"]]
+ 009ffd48 ["INT_ADD", "register:40f0:8", ["const:9ffd48:8", "const:4:8"]]
+ 009ffd48 ["CALL", null, ["local:b0:8"]]
- 009ff9e0 bytes 9dffff97
+ 009ffd48 bytes 9dffff97
- 009ffa3c ["INT_ADD", "register:40f0:8", ["const:9ffa3c:8", "const:4:8"]]
- 009ffa3c ["CALL", null, ["callee:009ffe84:8"]]
+ 009ffda4 ["INT_ADD", "register:40f0:8", ["const:9ffda4:8", "const:4:8"]]
+ 009ffda4 ["CALL", null, ["callee:009ffe84:8"]]
- 009ffa3c bytes 38000094
+ 009ffda4 bytes 38000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3a1986a9c2d19800b15576a9a1a3515b"></a>

### [`009ffb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffb1c.md) → [`009ffe84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffe84.md) FUN_009ffe84

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ff854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md) · 呼出先 1件 [`009ff854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md)
- 新版 呼出元 1件 [`009ffbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md) · 呼出先 1件 [`009ffbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ffcac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffb1c.md#insn-009ffcac) · [`009ffcc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffb1c.md#insn-009ffcc4)
- 新版 [`00a00014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffe84.md#insn-00a00014) · [`00a0002c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffe84.md#insn-00a0002c)

~~~diff
- 009ffcac ["INT_ADD", "register:40f0:8", ["const:9ffcac:8", "const:4:8"]]
- 009ffcac ["CALL", null, ["callee:009ffbbc:8"]]
+ 00a00014 ["INT_ADD", "register:40f0:8", ["const:a00014:8", "const:4:8"]]
+ 00a00014 ["CALL", null, ["callee:009ffbbc:8"]]
- 009ffcac bytes eafeff97
+ 00a00014 bytes eafeff97
- 009ffcc4 ["INT_ADD", "register:40f0:8", ["const:9ffcc4:8", "const:4:8"]]
- 009ffcc4 ["CALL", null, ["callee:009ffbbc:8"]]
+ 00a0002c ["INT_ADD", "register:40f0:8", ["const:a0002c:8", "const:4:8"]]
+ 00a0002c ["CALL", null, ["callee:009ffbbc:8"]]
- 009ffcc4 bytes e4feff97
+ 00a0002c bytes e4feff97
~~~


<a id="compare-ba6cf6472493dc1798ea653eb20091aa"></a>

### [`009ffd94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffd94.md) → [`00a000fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md) FUN_00a000fc

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009ff854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff854.md) [`009ffd94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffd94.md) · 呼出先 4件 [`009ff630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ff630.md) [`009ffd94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffd94.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`009ffbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ffbbc.md) [`00a000fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md) · 呼出先 4件 [`009ff998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ff/009ff998.md) [`00a000fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009fff28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffd94.md#insn-009fff28) · [`009fff68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffd94.md#insn-009fff68) · [`009fffa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ff/009ffd94.md#insn-009fffa4)
- 新版 [`00a00290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md#insn-00a00290) · [`00a002d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md#insn-00a002d0) · [`00a0030c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a000fc.md#insn-00a0030c)

~~~diff
- 009fff28 ["INT_ADD", "register:40f0:8", ["const:9fff28:8", "const:4:8"]]
- 009fff28 ["CALL", null, ["callee:009ff998:8"]]
+ 00a00290 ["INT_ADD", "register:40f0:8", ["const:a00290:8", "const:4:8"]]
+ 00a00290 ["CALL", null, ["callee:009ff998:8"]]
- 009fff28 bytes c2fdff97
+ 00a00290 bytes c2fdff97
- 009fff68 ["INT_ADD", "register:40f0:8", ["const:9fff68:8", "const:4:8"]]
- 009fff68 ["CALL", null, ["local:b0:8"]]
+ 00a002d0 ["INT_ADD", "register:40f0:8", ["const:a002d0:8", "const:4:8"]]
+ 00a002d0 ["CALL", null, ["local:b0:8"]]
- 009fff68 bytes 8bffff97
+ 00a002d0 bytes 8bffff97
- 009fffa4 ["INT_ADD", "register:40f0:8", ["const:9fffa4:8", "const:4:8"]]
- 009fffa4 ["CALL", null, ["local:b0:8"]]
+ 00a0030c ["INT_ADD", "register:40f0:8", ["const:a0030c:8", "const:4:8"]]
+ 00a0030c ["CALL", null, ["local:b0:8"]]
- 009fffa4 bytes 7cffff97
+ 00a0030c bytes 7cffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-759439f3ff928a61fdaa864580bded18"></a>

### [`00a003bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a00/00a003bc.md) → [`00a00724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00724.md) FUN_00a00724

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009faee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fa/009faee0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009fb248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fb/009fb248.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a003f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a00/00a003bc.md#insn-00a003f8)
- 新版 [`00a00760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00724.md#insn-00a00760)

~~~diff
- 00a003f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a003f8 ["INT_ADD", "register:40f0:8", ["const:a003f8:8", "const:4:8"]]
- 00a003f8 ["CALLIND", null, ["register:0:8"]]
+ 00a00760 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a00760 ["INT_ADD", "register:40f0:8", ["const:a00760:8", "const:4:8"]]
+ 00a00760 ["CALLIND", null, ["register:0:8"]]
- 00a003f8 bytes 00013fd6
+ 00a00760 bytes 00013fd6
~~~


<a id="compare-78a4262e115c9c9c309119294814b39a"></a>

### [`00a00fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a00/00a00fa4.md) → [`00a0130c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a0130c.md) FUN_00a0130c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a0040c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a00/00a0040c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a00774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a00/00a00774.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a00fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a00/00a00fa4.md#insn-00a00fe0)
- 新版 [`00a01348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a0130c.md#insn-00a01348)

~~~diff
- 00a00fe0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a00fe0 ["INT_ADD", "register:40f0:8", ["const:a00fe0:8", "const:4:8"]]
- 00a00fe0 ["CALLIND", null, ["register:0:8"]]
+ 00a01348 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a01348 ["INT_ADD", "register:40f0:8", ["const:a01348:8", "const:4:8"]]
+ 00a01348 ["CALLIND", null, ["register:0:8"]]
- 00a00fe0 bytes 00013fd6
+ 00a01348 bytes 00013fd6
~~~


<a id="compare-ec0516c3e83fc81b6b4ee0a813b62a4d"></a>

### [`00a011a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a01/00a011a0.md) → [`00a01508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a01508.md) FUN_00a01508

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008ba294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba294.md) [`008ba29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba29c.md) [`00a845ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a84/00a845ec.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008ba5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba5fc.md) [`008ba604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008ba604.md) [`00a84870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a84/00a84870.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a011c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a01/00a011a0.md#insn-00a011c4) · [`00a011d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a01/00a011a0.md#insn-00a011d4) · [`00a011e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a01/00a011a0.md#insn-00a011e4)
- 新版 [`00a0152c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a01508.md#insn-00a0152c) · [`00a0153c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a01508.md#insn-00a0153c) · [`00a0154c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a01508.md#insn-00a0154c)

~~~diff
- 00a011c4 ["INT_ADD", "register:40f0:8", ["const:a011c4:8", "const:4:8"]]
- 00a011c4 ["CALL", null, ["callee:008ba5fc:8"]]
+ 00a0152c ["INT_ADD", "register:40f0:8", ["const:a0152c:8", "const:4:8"]]
+ 00a0152c ["CALL", null, ["callee:008ba5fc:8"]]
- 00a011c4 bytes 34e4fa97
+ 00a0152c bytes 34e4fa97
- 00a011d4 ["INT_ADD", "register:40f0:8", ["const:a011d4:8", "const:4:8"]]
- 00a011d4 ["CALL", null, ["callee:008ba5fc:8"]]
+ 00a0153c ["INT_ADD", "register:40f0:8", ["const:a0153c:8", "const:4:8"]]
+ 00a0153c ["CALL", null, ["callee:008ba5fc:8"]]
- 00a011d4 bytes 30e4fa97
+ 00a0153c bytes 30e4fa97
- 00a011e4 ["INT_ADD", "register:40f0:8", ["const:a011e4:8", "const:4:8"]]
- 00a011e4 ["CALL", null, ["callee:008ba604:8"]]
+ 00a0154c ["INT_ADD", "register:40f0:8", ["const:a0154c:8", "const:4:8"]]
+ 00a0154c ["CALL", null, ["callee:008ba604:8"]]
- 00a011e4 bytes 2ee4fa97
+ 00a0154c bytes 2ee4fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4a3bae6c89fb56f35a0198c39f8290e"></a>

### [`00a0135c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a01/00a0135c.md) → [`00a016c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a016c4.md) FUN_00a016c4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 17件 [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`00664c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664c90.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`0085ab50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085a/0085ab50.md) [`008b7a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7a60.md)
- 新版 呼出元 0件  · 呼出先 17件 [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`00664ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664ca0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0085aca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085a/0085aca8.md) [`008b7dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b7/008b7dc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a01394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a01/00a0135c.md#insn-00a01394) · [`00a013c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a01/00a0135c.md#insn-00a013c0) · [`00a013cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a01/00a0135c.md#insn-00a013cc)
- 新版 [`00a016fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a016c4.md#insn-00a016fc) · [`00a01728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a016c4.md#insn-00a01728) · [`00a01734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a01/00a016c4.md#insn-00a01734)

~~~diff
- 00a01394 ["INT_ADD", "register:40f0:8", ["const:a01394:8", "const:4:8"]]
- 00a01394 ["CALL", null, ["callee:008ba5fc:8"]]
+ 00a016fc ["INT_ADD", "register:40f0:8", ["const:a016fc:8", "const:4:8"]]
+ 00a016fc ["CALL", null, ["callee:008ba5fc:8"]]
- 00a01394 bytes c0e3fa97
+ 00a016fc bytes c0e3fa97
- 00a013c0 ["INT_ADD", "register:40f0:8", ["const:a013c0:8", "const:4:8"]]
- 00a013c0 ["CALL", null, ["callee:008ba604:8"]]
+ 00a01728 ["INT_ADD", "register:40f0:8", ["const:a01728:8", "const:4:8"]]
+ 00a01728 ["CALL", null, ["callee:008ba604:8"]]
- 00a013c0 bytes b7e3fa97
+ 00a01728 bytes b7e3fa97
- 00a013cc ["INT_ADD", "register:40f0:8", ["const:a013cc:8", "const:4:8"]]
- 00a013cc ["CALL", null, ["callee:008ba604:8"]]
+ 00a01734 ["INT_ADD", "register:40f0:8", ["const:a01734:8", "const:4:8"]]
+ 00a01734 ["CALL", null, ["callee:008ba604:8"]]
- 00a013cc bytes b4e3fa97
+ 00a01734 bytes b4e3fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-94be56b7cbf70c160d9abf4448870502"></a>

### [`00a03ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a03/00a03ae4.md) → [`00a03e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03e4c.md) FUN_00a03e4c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a03b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a03/00a03ae4.md#insn-00a03b20)
- 新版 [`00a03e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03e4c.md#insn-00a03e88)

~~~diff
- 00a03b20 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a03b20 ["INT_ADD", "register:40f0:8", ["const:a03b20:8", "const:4:8"]]
- 00a03b20 ["CALLIND", null, ["register:0:8"]]
+ 00a03e88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a03e88 ["INT_ADD", "register:40f0:8", ["const:a03e88:8", "const:4:8"]]
+ 00a03e88 ["CALLIND", null, ["register:0:8"]]
- 00a03b20 bytes 00013fd6
+ 00a03e88 bytes 00013fd6
~~~


<a id="compare-79018aceac5f9270a28f60eba483702a"></a>

### [`00a03b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a03/00a03b68.md) → [`00a03ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03ed0.md) FUN_00a03ed0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009fc44c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009fc/009fc44c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009fc7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009fc/009fc7b4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a03ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a03/00a03b68.md#insn-00a03ba4) · [`00a03bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a03/00a03b68.md#insn-00a03bd4)
- 新版 [`00a03f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03ed0.md#insn-00a03f0c) · [`00a03f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03ed0.md#insn-00a03f3c)

~~~diff
- 00a03ba4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a03ba4 ["INT_ADD", "register:40f0:8", ["const:a03ba4:8", "const:4:8"]]
- 00a03ba4 ["CALLIND", null, ["register:0:8"]]
+ 00a03f0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a03f0c ["INT_ADD", "register:40f0:8", ["const:a03f0c:8", "const:4:8"]]
+ 00a03f0c ["CALLIND", null, ["register:0:8"]]
- 00a03ba4 bytes 00013fd6
+ 00a03f0c bytes 00013fd6
- 00a03bd4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a03bd4 ["INT_ADD", "register:40f0:8", ["const:a03bd4:8", "const:4:8"]]
- 00a03bd4 ["CALLIND", null, ["register:0:8"]]
+ 00a03f3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a03f3c ["INT_ADD", "register:40f0:8", ["const:a03f3c:8", "const:4:8"]]
+ 00a03f3c ["CALLIND", null, ["register:0:8"]]
- 00a03bd4 bytes 00013fd6
+ 00a03f3c bytes 00013fd6
~~~


<a id="compare-10643e1f40c4bf1de52ff88251cba304"></a>

### [`00a04974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a04/00a04974.md) → [`00a04cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04cdc.md) FUN_00a04cdc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a03be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a03/00a03be8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a03f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03f50.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a049b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a04/00a04974.md#insn-00a049b0)
- 新版 [`00a04d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a04/00a04cdc.md#insn-00a04d18)

~~~diff
- 00a049b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a049b0 ["INT_ADD", "register:40f0:8", ["const:a049b0:8", "const:4:8"]]
- 00a049b0 ["CALLIND", null, ["register:0:8"]]
+ 00a04d18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a04d18 ["INT_ADD", "register:40f0:8", ["const:a04d18:8", "const:4:8"]]
+ 00a04d18 ["CALLIND", null, ["register:0:8"]]
- 00a049b0 bytes 00013fd6
+ 00a04d18 bytes 00013fd6
~~~


<a id="compare-e984c8057560127588e6e7e3e3f8572c"></a>

### [`00a04cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a04/00a04cb4.md) → [`00a0501c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a0501c.md) FUN_00a0501c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a03be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a03/00a03be8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a03f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a03/00a03f50.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a04cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a04/00a04cb4.md#insn-00a04cf0)
- 新版 [`00a05058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a05/00a0501c.md#insn-00a05058)

~~~diff
- 00a04cf0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00a04cf0 ["INT_ADD", "register:40f0:8", ["const:a04cf0:8", "const:4:8"]]
- 00a04cf0 ["CALLIND", null, ["register:0:8"]]
+ 00a05058 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00a05058 ["INT_ADD", "register:40f0:8", ["const:a05058:8", "const:4:8"]]
+ 00a05058 ["CALLIND", null, ["register:0:8"]]
- 00a04cf0 bytes 00013fd6
+ 00a05058 bytes 00013fd6
~~~


<a id="compare-4e15225de7aad1637ffad96d89a81b13"></a>

### [`00a05e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a05/00a05e2c.md) → [`00a06194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06194.md) FUN_00a06194

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`008ba7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008ba/008ba7a4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`008bab0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008ba/008bab0c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a05e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a05/00a05e2c.md#insn-00a05e50)
- 新版 [`00a061b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a06/00a06194.md#insn-00a061b8)

~~~diff
- 00a05e50 ["INT_ADD", "register:40f0:8", ["const:a05e50:8", "const:4:8"]]
- 00a05e50 ["CALL", null, ["callee:008bab0c:8"]]
+ 00a061b8 ["INT_ADD", "register:40f0:8", ["const:a061b8:8", "const:4:8"]]
+ 00a061b8 ["CALL", null, ["callee:008bab0c:8"]]
- 00a05e50 bytes 55d2fa97
+ 00a061b8 bytes 55d2fa97
~~~


<a id="compare-846a888b658800b60d1d8d529a67c6c1"></a>

### [`00a07274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07274.md) → [`00a075dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md) FUN_00a075dc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 8件 [`005979bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979bc.md) [`00597ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597ad8.md) [`00597dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dac.md) [`00597db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597db8.md) [`00597dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dc4.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 8件 [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dc8.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a0729c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07274.md#insn-00a0729c) · [`00a07308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07274.md#insn-00a07308) · [`00a07310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07274.md#insn-00a07310)
- 新版 [`00a07604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md#insn-00a07604) · [`00a07670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md#insn-00a07670) · [`00a07678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md#insn-00a07678)

~~~diff
- 00a0729c ["INT_ADD", "register:40f0:8", ["const:a0729c:8", "const:4:8"]]
- 00a0729c ["CALL", null, ["callee:00a0773c:8"]]
+ 00a07604 ["INT_ADD", "register:40f0:8", ["const:a07604:8", "const:4:8"]]
+ 00a07604 ["CALL", null, ["callee:00a0773c:8"]]
- 00a0729c bytes 4e000094
+ 00a07604 bytes 4e000094
- 00a07308 ["INT_ADD", "register:40f0:8", ["const:a07308:8", "const:4:8"]]
- 00a07308 ["CALL", null, ["callee:00597ae8:8"]]
+ 00a07670 ["INT_ADD", "register:40f0:8", ["const:a07670:8", "const:4:8"]]
+ 00a07670 ["CALL", null, ["callee:00597ae8:8"]]
- 00a07308 bytes f441ee97
+ 00a07670 bytes 1e41ee97
- 00a07310 ["INT_ADD", "register:40f0:8", ["const:a07310:8", "const:4:8"]]
- 00a07310 ["CALL", null, ["callee:005979cc:8"]]
+ 00a07678 ["INT_ADD", "register:40f0:8", ["const:a07678:8", "const:4:8"]]
+ 00a07678 ["CALL", null, ["callee:005979cc:8"]]
- 00a07310 bytes ab41ee97
+ 00a07678 bytes d540ee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b614b9d87ac98ebf7a7727e39c057c99"></a>

### [`00a073d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a073d4.md) → [`00a0773c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a0773c.md) FUN_00a0773c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`00a07274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07274.md) · 呼出先 9件 [`005979bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/005979bc.md) [`00597ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597ad8.md) [`00597dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dac.md) [`00597db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597db8.md) [`00597dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dc4.md)
- 新版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00a075dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a075dc.md) · 呼出先 9件 [`005979cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/005979cc.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dc8.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a073f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a073d4.md#insn-00a073f8) · [`00a07404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a073d4.md#insn-00a07404) · [`00a0747c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a073d4.md#insn-00a0747c)
- 新版 [`00a07760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a0773c.md#insn-00a07760) · [`00a0776c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a0773c.md#insn-00a0776c) · [`00a077e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a0773c.md#insn-00a077e4)

~~~diff
- 00a073f8 ["INT_ADD", "register:40f0:8", ["const:a073f8:8", "const:4:8"]]
- 00a073f8 ["CALL", null, ["callee:00852654:8"]]
+ 00a07760 ["INT_ADD", "register:40f0:8", ["const:a07760:8", "const:4:8"]]
+ 00a07760 ["CALL", null, ["callee:00852654:8"]]
- 00a073f8 bytes 412cf997
+ 00a07760 bytes bd2bf997
- 00a07404 ["INT_ADD", "register:40f0:8", ["const:a07404:8", "const:4:8"]]
- 00a07404 ["CALL", null, ["callee:00a88438:8"]]
+ 00a0776c ["INT_ADD", "register:40f0:8", ["const:a0776c:8", "const:4:8"]]
+ 00a0776c ["CALL", null, ["callee:00a88438:8"]]
- 00a07404 bytes 6c030294
+ 00a0776c bytes 33030294
- 00a0747c ["INT_ADD", "register:40f0:8", ["const:a0747c:8", "const:4:8"]]
- 00a0747c ["CALL", null, ["callee:00597ae8:8"]]
+ 00a077e4 ["INT_ADD", "register:40f0:8", ["const:a077e4:8", "const:4:8"]]
+ 00a077e4 ["CALL", null, ["callee:00597ae8:8"]]
- 00a0747c bytes 9741ee97
+ 00a077e4 bytes c140ee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66bafd26b6bc48a9a4ade9b7038bdb6d"></a>

### [`00a07510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07510.md) → [`00a07878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07878.md) FUN_00a07878

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007f0c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f0/007f0c64.md) · 呼出先 4件 [`0071c868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0071c/0071c868.md) [`0073308c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00733/0073308c.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008d45ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008d4/008d45ac.md)
- 新版 呼出元 1件 [`007f0da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f0da4.md) · 呼出先 4件 [`0071c874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071c/0071c874.md) [`00733098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00733/00733098.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008d4914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4914.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a07520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07510.md#insn-00a07520) · [`00a07530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07510.md#insn-00a07530) · [`00a07538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07510.md#insn-00a07538)
- 新版 [`00a07888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07878.md#insn-00a07888) · [`00a07898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07878.md#insn-00a07898) · [`00a078a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07878.md#insn-00a078a0)

~~~diff
- 00a07520 ["INT_ADD", "register:40f0:8", ["const:a07520:8", "const:4:8"]]
- 00a07520 ["CALL", null, ["callee:00852654:8"]]
+ 00a07888 ["INT_ADD", "register:40f0:8", ["const:a07888:8", "const:4:8"]]
+ 00a07888 ["CALL", null, ["callee:00852654:8"]]
- 00a07520 bytes f72bf997
+ 00a07888 bytes 732bf997
- 00a07530 ["INT_ADD", "register:40f0:8", ["const:a07530:8", "const:4:8"]]
- 00a07530 ["CALL", null, ["callee:00733098:8"]]
+ 00a07898 ["INT_ADD", "register:40f0:8", ["const:a07898:8", "const:4:8"]]
+ 00a07898 ["CALL", null, ["callee:00733098:8"]]
- 00a07530 bytes d7aef497
+ 00a07898 bytes 00aef497
- 00a07538 ["INT_ADD", "register:40f0:8", ["const:a07538:8", "const:4:8"]]
- 00a07538 ["CALL", null, ["callee:00852654:8"]]
+ 00a078a0 ["INT_ADD", "register:40f0:8", ["const:a078a0:8", "const:4:8"]]
+ 00a078a0 ["CALL", null, ["callee:00852654:8"]]
- 00a07538 bytes f12bf997
+ 00a078a0 bytes 6d2bf997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ce5a19987dc4d0b534c613dfe104e8e"></a>

### [`00a075dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a075dc.md) → [`00a07944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07944.md) FUN_00a07944

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008d45ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008d4/008d45ac.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008d4914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4914.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a075ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a075dc.md#insn-00a075ec) · [`00a075f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a075dc.md#insn-00a075f8) · [`00a0760c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a075dc.md#insn-00a0760c)
- 新版 [`00a07954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07944.md#insn-00a07954) · [`00a07960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07944.md#insn-00a07960) · [`00a07974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07944.md#insn-00a07974)

~~~diff
- 00a075ec ["INT_ADD", "register:40f0:8", ["const:a075ec:8", "const:4:8"]]
- 00a075ec ["CALL", null, ["callee:00852654:8"]]
+ 00a07954 ["INT_ADD", "register:40f0:8", ["const:a07954:8", "const:4:8"]]
+ 00a07954 ["CALL", null, ["callee:00852654:8"]]
- 00a075ec bytes c42bf997
+ 00a07954 bytes 402bf997
- 00a075f8 ["INT_ADD", "register:40f0:8", ["const:a075f8:8", "const:4:8"]]
- 00a075f8 ["CALL", null, ["callee:008d4914:8"]]
+ 00a07960 ["INT_ADD", "register:40f0:8", ["const:a07960:8", "const:4:8"]]
+ 00a07960 ["CALL", null, ["callee:008d4914:8"]]
- 00a075f8 bytes ed33fb97
+ 00a07960 bytes ed33fb97
- 00a0760c ["INT_ADD", "register:40f0:8", ["const:a0760c:8", "const:4:8"]]
- 00a0760c ["CALL", null, ["callee:00852654:8"]]
+ 00a07974 ["INT_ADD", "register:40f0:8", ["const:a07974:8", "const:4:8"]]
+ 00a07974 ["CALL", null, ["callee:00852654:8"]]
- 00a0760c bytes bc2bf997
+ 00a07974 bytes 382bf997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7354a39d84b8036419a4ed3b5ca0e035"></a>

### [`00a07674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07674.md) → [`00a079dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a079dc.md) FUN_00a079dc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007f02dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f0/007f02dc.md) · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008d45ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008d4/008d45ac.md)
- 新版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007f041c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f041c.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008d4914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008d4/008d4914.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a07684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07674.md#insn-00a07684) · [`00a07690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07674.md#insn-00a07690) · [`00a076a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07674.md#insn-00a076a4)
- 新版 [`00a079ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a079dc.md#insn-00a079ec) · [`00a079f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a079dc.md#insn-00a079f8) · [`00a07a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a079dc.md#insn-00a07a0c)

~~~diff
- 00a07684 ["INT_ADD", "register:40f0:8", ["const:a07684:8", "const:4:8"]]
- 00a07684 ["CALL", null, ["callee:00852654:8"]]
+ 00a079ec ["INT_ADD", "register:40f0:8", ["const:a079ec:8", "const:4:8"]]
+ 00a079ec ["CALL", null, ["callee:00852654:8"]]
- 00a07684 bytes 9e2bf997
+ 00a079ec bytes 1a2bf997
- 00a07690 ["INT_ADD", "register:40f0:8", ["const:a07690:8", "const:4:8"]]
- 00a07690 ["CALL", null, ["callee:008d4914:8"]]
+ 00a079f8 ["INT_ADD", "register:40f0:8", ["const:a079f8:8", "const:4:8"]]
+ 00a079f8 ["CALL", null, ["callee:008d4914:8"]]
- 00a07690 bytes c733fb97
+ 00a079f8 bytes c733fb97
- 00a076a4 ["INT_ADD", "register:40f0:8", ["const:a076a4:8", "const:4:8"]]
- 00a076a4 ["CALL", null, ["callee:00852654:8"]]
+ 00a07a0c ["INT_ADD", "register:40f0:8", ["const:a07a0c:8", "const:4:8"]]
+ 00a07a0c ["CALL", null, ["callee:00852654:8"]]
- 00a076a4 bytes 962bf997
+ 00a07a0c bytes 122bf997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfa9ffd15a50a7abea66fc82b7961939"></a>

### [`00a07830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07830.md) → [`00a07b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07b98.md) FUN_00a07b98

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00b3f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b3f/00b3f4a0.md)
- 新版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00b3f724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3f/00b3f724.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a07838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07830.md#insn-00a07838)
- 新版 [`00a07ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07b98.md#insn-00a07ba0)

~~~diff
- 00a07838 ["INT_ADD", "register:40f0:8", ["const:a07838:8", "const:4:8"]]
- 00a07838 ["CALL", null, ["callee:00852654:8"]]
+ 00a07ba0 ["INT_ADD", "register:40f0:8", ["const:a07ba0:8", "const:4:8"]]
+ 00a07ba0 ["CALL", null, ["callee:00852654:8"]]
- 00a07838 bytes 312bf997
+ 00a07ba0 bytes ad2af997
~~~


<a id="compare-40a8f8136474b28e9fca3c0f5dc5556f"></a>

### [`00a07850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07850.md) → [`00a07bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07bb8.md) FUN_00a07bb8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a87f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a87/00a87f00.md) · 呼出先 7件 [`00597a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597a48.md) [`00597ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597ad8.md) [`00597dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dac.md) [`00597db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597db8.md) [`00597dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dc4.md)
- 新版 呼出元 1件 [`00a88184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88184.md) · 呼出先 7件 [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dc8.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a078e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07850.md#insn-00a078e0) · [`00a078e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07850.md#insn-00a078e8) · [`00a07914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07850.md#insn-00a07914)
- 新版 [`00a07c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07bb8.md#insn-00a07c48) · [`00a07c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07bb8.md#insn-00a07c50) · [`00a07c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07bb8.md#insn-00a07c7c)

~~~diff
- 00a078e0 ["INT_ADD", "register:40f0:8", ["const:a078e0:8", "const:4:8"]]
- 00a078e0 ["CALL", null, ["callee:00597ae8:8"]]
+ 00a07c48 ["INT_ADD", "register:40f0:8", ["const:a07c48:8", "const:4:8"]]
+ 00a07c48 ["CALL", null, ["callee:00597ae8:8"]]
- 00a078e0 bytes 7e40ee97
+ 00a07c48 bytes a83fee97
- 00a078e8 ["INT_ADD", "register:40f0:8", ["const:a078e8:8", "const:4:8"]]
- 00a078e8 ["CALL", null, ["callee:00597dfc:8"]]
+ 00a07c50 ["INT_ADD", "register:40f0:8", ["const:a07c50:8", "const:4:8"]]
+ 00a07c50 ["CALL", null, ["callee:00597dfc:8"]]
- 00a078e8 bytes 4141ee97
+ 00a07c50 bytes 6b40ee97
- 00a07914 ["INT_ADD", "register:40f0:8", ["const:a07914:8", "const:4:8"]]
- 00a07914 ["CALL", null, ["callee:00597a58:8"]]
+ 00a07c7c ["INT_ADD", "register:40f0:8", ["const:a07c7c:8", "const:4:8"]]
+ 00a07c7c ["CALL", null, ["callee:00597a58:8"]]
- 00a07914 bytes 4d40ee97
+ 00a07c7c bytes 773fee97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16033a3d38830efbca7f2bfa0f517cff"></a>

### [`00a07970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07970.md) → [`00a07cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07cd8.md) FUN_00a07cd8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 2件 [`00480e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480e98.md) [`00480f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480f48.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a07990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07970.md#insn-00a07990)
- 新版 [`00a07cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07cd8.md#insn-00a07cf8)

~~~diff
- 00a07990 ["INT_ADD", "register:40f0:8", ["const:a07990:8", "const:4:8"]]
- 00a07990 ["CALL", null, ["callee:00480f58:8"]]
+ 00a07cf8 ["INT_ADD", "register:40f0:8", ["const:a07cf8:8", "const:4:8"]]
+ 00a07cf8 ["CALL", null, ["callee:00480f58:8"]]
- 00a07990 bytes 6ee5e997
+ 00a07cf8 bytes 98e4e997
~~~


<a id="compare-696136cb1f55c821bfabe766f3e8608a"></a>

### [`00a079a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a079a8.md) → [`00a07d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d10.md) FUN_00a07d10

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 2件 [`00480478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480478.md) [`00480538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480538.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 2件 [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a079c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a079a8.md#insn-00a079c0) · [`00a079cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a079a8.md#insn-00a079cc)
- 新版 [`00a07d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d10.md#insn-00a07d28) · [`00a07d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07d10.md#insn-00a07d34)

~~~diff
- 00a079c0 ["INT_ADD", "register:40f0:8", ["const:a079c0:8", "const:4:8"]]
- 00a079c0 ["CALL", null, ["callee:00480548:8"]]
+ 00a07d28 ["INT_ADD", "register:40f0:8", ["const:a07d28:8", "const:4:8"]]
+ 00a07d28 ["CALL", null, ["callee:00480548:8"]]
- 00a079c0 bytes dee2e997
+ 00a07d28 bytes 08e2e997
- 00a079cc ["INT_ADD", "register:40f0:8", ["const:a079cc:8", "const:4:8"]]
- 00a079cc ["CALL", null, ["callee:00480488:8"]]
+ 00a07d34 ["INT_ADD", "register:40f0:8", ["const:a07d34:8", "const:4:8"]]
+ 00a07d34 ["CALL", null, ["callee:00480488:8"]]
- 00a079cc bytes abe2e997
+ 00a07d34 bytes d5e1e997
~~~


<a id="compare-0c5ee39ea16de3926b24eb7dd9670eb8"></a>

### [`00a2b858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2b/00a2b858.md) → [`00a2bbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2b/00a2bbc0.md) FUN_00a2bbc0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 14件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`004804d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/004804d8.md) [`00480658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480658.md) [`00480750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480750.md) [`00480aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480aa4.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 14件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a2b898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2b/00a2b858.md#insn-00a2b898) · [`00a2b8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2b/00a2b858.md#insn-00a2b8b0) · [`00a2b8d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2b/00a2b858.md#insn-00a2b8d8)
- 新版 [`00a2bc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2b/00a2bbc0.md#insn-00a2bc00) · [`00a2bc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2b/00a2bbc0.md#insn-00a2bc18) · [`00a2bc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2b/00a2bbc0.md#insn-00a2bc40)

~~~diff
- 00a2b898 ["INT_ADD", "register:40f0:8", ["const:a2b898:8", "const:4:8"]]
- 00a2b898 ["CALL", null, ["callee:004804e8:8"]]
+ 00a2bc00 ["INT_ADD", "register:40f0:8", ["const:a2bc00:8", "const:4:8"]]
+ 00a2bc00 ["CALL", null, ["callee:004804e8:8"]]
- 00a2b898 bytes 1053e997
+ 00a2bc00 bytes 3a52e997
- 00a2b8b0 ["INT_ADD", "register:40f0:8", ["const:a2b8b0:8", "const:4:8"]]
- 00a2b8b0 ["CALL", null, ["callee:00676e60:8"]]
+ 00a2bc18 ["INT_ADD", "register:40f0:8", ["const:a2bc18:8", "const:4:8"]]
+ 00a2bc18 ["CALL", null, ["callee:00676e60:8"]]
- 00a2b8b0 bytes 682df197
+ 00a2bc18 bytes 922cf197
- 00a2b8d8 ["INT_ADD", "register:40f0:8", ["const:a2b8d8:8", "const:4:8"]]
- 00a2b8d8 ["CALL", null, ["callee:0043bf14:8"]]
+ 00a2bc40 ["INT_ADD", "register:40f0:8", ["const:a2bc40:8", "const:4:8"]]
+ 00a2bc40 ["CALL", null, ["callee:0043bf14:8"]]
- 00a2b8d8 bytes 8b41e897
+ 00a2bc40 bytes b540e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d4988820294a7bba2227d7165cb600c7"></a>

### [`00a2bdb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2b/00a2bdb4.md) → [`00a2c11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c11c.md) FUN_00a2c11c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 14件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`004804d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/004804d8.md) [`00480658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480658.md) [`00480750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480750.md) [`00480aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480aa4.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 14件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a2bdf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2b/00a2bdb4.md#insn-00a2bdf4) · [`00a2be0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2b/00a2bdb4.md#insn-00a2be0c) · [`00a2be34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2b/00a2bdb4.md#insn-00a2be34)
- 新版 [`00a2c15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c11c.md#insn-00a2c15c) · [`00a2c174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c11c.md#insn-00a2c174) · [`00a2c19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c11c.md#insn-00a2c19c)

~~~diff
- 00a2bdf4 ["INT_ADD", "register:40f0:8", ["const:a2bdf4:8", "const:4:8"]]
- 00a2bdf4 ["CALL", null, ["callee:004804e8:8"]]
+ 00a2c15c ["INT_ADD", "register:40f0:8", ["const:a2c15c:8", "const:4:8"]]
+ 00a2c15c ["CALL", null, ["callee:004804e8:8"]]
- 00a2bdf4 bytes b951e997
+ 00a2c15c bytes e350e997
- 00a2be0c ["INT_ADD", "register:40f0:8", ["const:a2be0c:8", "const:4:8"]]
- 00a2be0c ["CALL", null, ["callee:00676e60:8"]]
+ 00a2c174 ["INT_ADD", "register:40f0:8", ["const:a2c174:8", "const:4:8"]]
+ 00a2c174 ["CALL", null, ["callee:00676e60:8"]]
- 00a2be0c bytes 112cf197
+ 00a2c174 bytes 3b2bf197
- 00a2be34 ["INT_ADD", "register:40f0:8", ["const:a2be34:8", "const:4:8"]]
- 00a2be34 ["CALL", null, ["callee:0043bf14:8"]]
+ 00a2c19c ["INT_ADD", "register:40f0:8", ["const:a2c19c:8", "const:4:8"]]
+ 00a2c19c ["CALL", null, ["callee:0043bf14:8"]]
- 00a2be34 bytes 3440e897
+ 00a2c19c bytes 5e3fe897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4531958fce12e5d07382ac97b968639b"></a>

### [`00a2eb9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2e/00a2eb9c.md) → [`00a2ef04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2e/00a2ef04.md) FUN_00a2ef04

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 6件 [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md) [`004810a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004810a8.md) [`00481188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/00481188.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00691c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00691/00691c08.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 6件 [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00691c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a2ebdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2e/00a2eb9c.md#insn-00a2ebdc) · [`00a2ebf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2e/00a2eb9c.md#insn-00a2ebf8) · [`00a2ec30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2e/00a2eb9c.md#insn-00a2ec30)
- 新版 [`00a2ef44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2e/00a2ef04.md#insn-00a2ef44) · [`00a2ef60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2e/00a2ef04.md#insn-00a2ef60) · [`00a2ef98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2e/00a2ef04.md#insn-00a2ef98)

~~~diff
- 00a2ebdc ["INT_ADD", "register:40f0:8", ["const:a2ebdc:8", "const:4:8"]]
- 00a2ebdc ["CALL", null, ["callee:00480f00:8"]]
+ 00a2ef44 ["INT_ADD", "register:40f0:8", ["const:a2ef44:8", "const:4:8"]]
+ 00a2ef44 ["CALL", null, ["callee:00480f00:8"]]
- 00a2ebdc bytes c548e997
+ 00a2ef44 bytes ef47e997
- 00a2ebf8 ["INT_ADD", "register:40f0:8", ["const:a2ebf8:8", "const:4:8"]]
- 00a2ebf8 ["CALL", null, ["callee:00480f00:8"]]
+ 00a2ef60 ["INT_ADD", "register:40f0:8", ["const:a2ef60:8", "const:4:8"]]
+ 00a2ef60 ["CALL", null, ["callee:00480f00:8"]]
- 00a2ebf8 bytes be48e997
+ 00a2ef60 bytes e847e997
- 00a2ec30 ["INT_ADD", "register:40f0:8", ["const:a2ec30:8", "const:4:8"]]
- 00a2ec30 ["CALL", null, ["callee:00480f00:8"]]
+ 00a2ef98 ["INT_ADD", "register:40f0:8", ["const:a2ef98:8", "const:4:8"]]
+ 00a2ef98 ["CALL", null, ["callee:00480f00:8"]]
- 00a2ec30 bytes b048e997
+ 00a2ef98 bytes da47e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-39bb58639e7734b30f672e177f98df23"></a>

### [`00a2ee24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2e/00a2ee24.md) → [`00a2f18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f18c.md) FUN_00a2f18c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 6件 [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md) [`004810a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004810a8.md) [`00481188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/00481188.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00691c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00691/00691c08.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 6件 [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00691c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00691/00691c18.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a2ee64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2e/00a2ee24.md#insn-00a2ee64) · [`00a2ee80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2e/00a2ee24.md#insn-00a2ee80) · [`00a2eeb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2e/00a2ee24.md#insn-00a2eeb8)
- 新版 [`00a2f1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f18c.md#insn-00a2f1cc) · [`00a2f1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f18c.md#insn-00a2f1e8) · [`00a2f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f18c.md#insn-00a2f220)

~~~diff
- 00a2ee64 ["INT_ADD", "register:40f0:8", ["const:a2ee64:8", "const:4:8"]]
- 00a2ee64 ["CALL", null, ["callee:00480f00:8"]]
+ 00a2f1cc ["INT_ADD", "register:40f0:8", ["const:a2f1cc:8", "const:4:8"]]
+ 00a2f1cc ["CALL", null, ["callee:00480f00:8"]]
- 00a2ee64 bytes 2348e997
+ 00a2f1cc bytes 4d47e997
- 00a2ee80 ["INT_ADD", "register:40f0:8", ["const:a2ee80:8", "const:4:8"]]
- 00a2ee80 ["CALL", null, ["callee:00480f00:8"]]
+ 00a2f1e8 ["INT_ADD", "register:40f0:8", ["const:a2f1e8:8", "const:4:8"]]
+ 00a2f1e8 ["CALL", null, ["callee:00480f00:8"]]
- 00a2ee80 bytes 1c48e997
+ 00a2f1e8 bytes 4647e997
- 00a2eeb8 ["INT_ADD", "register:40f0:8", ["const:a2eeb8:8", "const:4:8"]]
- 00a2eeb8 ["CALL", null, ["callee:00480f00:8"]]
+ 00a2f220 ["INT_ADD", "register:40f0:8", ["const:a2f220:8", "const:4:8"]]
+ 00a2f220 ["CALL", null, ["callee:00480f00:8"]]
- 00a2eeb8 bytes 0e48e997
+ 00a2f220 bytes 3847e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-72bf11b43dd46d21fca52fccb12954f7"></a>

### [`00a2fa10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fa10.md) → [`00a2fd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2fd78.md) FUN_00a2fd78

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00a2fb3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fb3c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00a2fea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2fea4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a2fa6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fa10.md#insn-00a2fa6c) · [`00a2fa8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fa10.md#insn-00a2fa8c) · [`00a2fad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fa10.md#insn-00a2fad0)
- 新版 [`00a2fdd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2fd78.md#insn-00a2fdd4) · [`00a2fdf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2fd78.md#insn-00a2fdf4) · [`00a2fe38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2fd78.md#insn-00a2fe38)

~~~diff
- 00a2fa6c ["INT_ADD", "register:40f0:8", ["const:a2fa6c:8", "const:4:8"]]
- 00a2fa6c ["CALL", null, ["callee:00a2fea4:8"]]
+ 00a2fdd4 ["INT_ADD", "register:40f0:8", ["const:a2fdd4:8", "const:4:8"]]
+ 00a2fdd4 ["CALL", null, ["callee:00a2fea4:8"]]
- 00a2fa6c bytes 34000094
+ 00a2fdd4 bytes 34000094
- 00a2fa8c ["INT_ADD", "register:40f0:8", ["const:a2fa8c:8", "const:4:8"]]
- 00a2fa8c ["CALL", null, ["callee:00c591c0:8"]]
+ 00a2fdf4 ["INT_ADD", "register:40f0:8", ["const:a2fdf4:8", "const:4:8"]]
+ 00a2fdf4 ["CALL", null, ["callee:00c591c0:8"]]
- 00a2fa8c bytes 29a50894
+ 00a2fdf4 bytes f3a40894
- 00a2fad0 ["INT_ADD", "register:40f0:8", ["const:a2fad0:8", "const:4:8"]]
- 00a2fad0 ["CALL", null, ["callee:0043bf14:8"]]
+ 00a2fe38 ["INT_ADD", "register:40f0:8", ["const:a2fe38:8", "const:4:8"]]
+ 00a2fe38 ["CALL", null, ["callee:0043bf14:8"]]
- 00a2fad0 bytes 0d31e897
+ 00a2fe38 bytes 3730e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2d0b29407f72bcf0e2eb44ddc4e3da22"></a>

### [`00a2fce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fce4.md) → [`00a3004c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3004c.md) FUN_00a3004c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00a2fe08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fe08.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00a30170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30170.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a2fd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fce4.md#insn-00a2fd40) · [`00a2fd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fce4.md#insn-00a2fd60) · [`00a2fd9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2fce4.md#insn-00a2fd9c)
- 新版 [`00a300a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3004c.md#insn-00a300a8) · [`00a300c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3004c.md#insn-00a300c8) · [`00a30104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a3004c.md#insn-00a30104)

~~~diff
- 00a2fd40 ["INT_ADD", "register:40f0:8", ["const:a2fd40:8", "const:4:8"]]
- 00a2fd40 ["CALL", null, ["callee:00a30170:8"]]
+ 00a300a8 ["INT_ADD", "register:40f0:8", ["const:a300a8:8", "const:4:8"]]
+ 00a300a8 ["CALL", null, ["callee:00a30170:8"]]
- 00a2fd40 bytes 32000094
+ 00a300a8 bytes 32000094
- 00a2fd60 ["INT_ADD", "register:40f0:8", ["const:a2fd60:8", "const:4:8"]]
- 00a2fd60 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a300c8 ["INT_ADD", "register:40f0:8", ["const:a300c8:8", "const:4:8"]]
+ 00a300c8 ["CALL", null, ["callee:00c591c0:8"]]
- 00a2fd60 bytes 74a40894
+ 00a300c8 bytes 3ea40894
- 00a2fd9c ["INT_ADD", "register:40f0:8", ["const:a2fd9c:8", "const:4:8"]]
- 00a2fd9c ["CALL", null, ["callee:0043bf14:8"]]
+ 00a30104 ["INT_ADD", "register:40f0:8", ["const:a30104:8", "const:4:8"]]
+ 00a30104 ["CALL", null, ["callee:0043bf14:8"]]
- 00a2fd9c bytes 5a30e897
+ 00a30104 bytes 842fe897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-264ef3f3a79517387cbfd262c422e1ce"></a>

### [`00a2ffb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2ffb0.md) → [`00a30318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30318.md) FUN_00a30318

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0086d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086d/0086d2b8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0086d620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086d/0086d620.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a300f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2ffb0.md#insn-00a300f0) · [`00a301ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2ffb0.md#insn-00a301ac) · [`00a301d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2ffb0.md#insn-00a301d0)
- 新版 [`00a30458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30318.md#insn-00a30458) · [`00a30514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30318.md#insn-00a30514) · [`00a30538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a30/00a30318.md#insn-00a30538)

~~~diff
- 00a300f0 ["INT_ADD", "register:40f0:8", ["const:a300f0:8", "const:4:8"]]
- 00a300f0 ["CALL", null, ["callee:0043bf14:8"]]
+ 00a30458 ["INT_ADD", "register:40f0:8", ["const:a30458:8", "const:4:8"]]
+ 00a30458 ["CALL", null, ["callee:0043bf14:8"]]
- 00a300f0 bytes 852fe897
+ 00a30458 bytes af2ee897
- 00a301ac ["INT_ADD", "register:40f0:8", ["const:a301ac:8", "const:4:8"]]
- 00a301ac ["CALL", null, ["callee:0086d620:8"]]
+ 00a30514 ["INT_ADD", "register:40f0:8", ["const:a30514:8", "const:4:8"]]
+ 00a30514 ["CALL", null, ["callee:0086d620:8"]]
- 00a301ac bytes 43f4f897
+ 00a30514 bytes 43f4f897
- 00a301d0 ["INT_ADD", "register:40f0:8", ["const:a301d0:8", "const:4:8"]]
- 00a301d0 ["CALL", null, ["callee:0086d620:8"]]
+ 00a30538 ["INT_ADD", "register:40f0:8", ["const:a30538:8", "const:4:8"]]
+ 00a30538 ["CALL", null, ["callee:0086d620:8"]]
- 00a301d0 bytes 3af4f897
+ 00a30538 bytes 3af4f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4c2bf5c9648f7d8509c5c771b0563fb"></a>

### [`00a30d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a30/00a30d64.md) → [`00a310cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a310cc.md) FUN_00a310cc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`008969d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00896/008969d4.md) [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) · 呼出先 6件 [`00448254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00448/00448254.md) [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) [`00597988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597988.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 6件 [`00448264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00448/00448264.md) [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) [`00597998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597998.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a30d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a30/00a30d64.md#insn-00a30d88) · [`00a30dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a30/00a30d64.md#insn-00a30dc8) · [`00a30dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a30/00a30d64.md#insn-00a30dd4)
- 新版 [`00a310f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a310cc.md#insn-00a310f0) · [`00a31130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a310cc.md#insn-00a31130) · [`00a3113c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a310cc.md#insn-00a3113c)

~~~diff
- 00a30d88 ["INT_ADD", "register:40f0:8", ["const:a30d88:8", "const:4:8"]]
- 00a30d88 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a310f0 ["INT_ADD", "register:40f0:8", ["const:a310f0:8", "const:4:8"]]
+ 00a310f0 ["CALL", null, ["callee:00c591c0:8"]]
- 00a30d88 bytes 6aa00894
+ 00a310f0 bytes 34a00894
- 00a30dc8 ["INT_ADD", "register:40f0:8", ["const:a30dc8:8", "const:4:8"]]
- 00a30dc8 ["CALL", null, ["callee:00448264:8"]]
+ 00a31130 ["INT_ADD", "register:40f0:8", ["const:a31130:8", "const:4:8"]]
+ 00a31130 ["CALL", null, ["callee:00448264:8"]]
- 00a30dc8 bytes 235de897
+ 00a31130 bytes 4d5ce897
- 00a30dd4 ["INT_ADD", "register:40f0:8", ["const:a30dd4:8", "const:4:8"]]
- 00a30dd4 ["CALL", null, ["callee:0048d1c4:8"]]
+ 00a3113c ["INT_ADD", "register:40f0:8", ["const:a3113c:8", "const:4:8"]]
+ 00a3113c ["CALL", null, ["callee:0048d1c4:8"]]
- 00a30dd4 bytes f870e997
+ 00a3113c bytes 2270e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a178e7b59ec9496efa09ee8b4332c56b"></a>

### [`00a31478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a31/00a31478.md) → [`00a317e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a317e0.md) FUN_00a317e0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`008969d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00896/008969d4.md) [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) · 呼出先 1件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 2件 [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a31480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a31/00a31478.md#insn-00a31480)
- 新版 [`00a317e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a31/00a317e0.md#insn-00a317e8)

~~~diff
- 00a31480 ["INT_ADD", "register:40f0:8", ["const:a31480:8", "const:4:8"]]
- 00a31480 ["CALL", null, ["callee:00852654:8"]]
+ 00a317e8 ["INT_ADD", "register:40f0:8", ["const:a317e8:8", "const:4:8"]]
+ 00a317e8 ["CALL", null, ["callee:00852654:8"]]
- 00a31480 bytes 1f84f897
+ 00a317e8 bytes 9b83f897
~~~


<a id="compare-f27e953ca00ed91a0d2ab29ec1f12f62"></a>

### [`00a32b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32b64.md) → [`00a32ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32ecc.md) FUN_00a32ecc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 11件 [`005e1298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1298.md) [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) [`00626e24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00626/00626e24.md) [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) [`007106e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00710/007106e0.md) · 呼出先 1件 [`00803b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803b14.md)
- 新版 呼出元 11件 [`005e12a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e12a8.md) [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) [`00626e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00626/00626e34.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`007106ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00710/007106ec.md) · 呼出先 1件 [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a32b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32b64.md#insn-00a32b78)
- 新版 [`00a32ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32ecc.md#insn-00a32ee0)

~~~diff
- 00a32b78 ["INT_ADD", "register:40f0:8", ["const:a32b78:8", "const:4:8"]]
- 00a32b78 ["CALL", null, ["callee:00803c54:8"]]
+ 00a32ee0 ["INT_ADD", "register:40f0:8", ["const:a32ee0:8", "const:4:8"]]
+ 00a32ee0 ["CALL", null, ["callee:00803c54:8"]]
- 00a32b78 bytes e743f797
+ 00a32ee0 bytes 5d43f797
~~~


<a id="compare-954542b425ee1a710abfac1310f71554"></a>

### [`00a32bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32bc0.md) → [`00a32f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32f28.md) FUN_00a32f28

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cb028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cb/007cb028.md) [`00a9fe50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a9f/00a9fe50.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00803b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803b14.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`007cb168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cb/007cb168.md) [`00aa00d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa0/00aa00d4.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a32bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32bc0.md#insn-00a32bf0) · [`00a32c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32bc0.md#insn-00a32c74) · [`00a32cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32bc0.md#insn-00a32cc8)
- 新版 [`00a32f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32f28.md#insn-00a32f58) · [`00a32fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32f28.md#insn-00a32fdc) · [`00a33030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a32/00a32f28.md#insn-00a33030)

~~~diff
- 00a32bf0 ["INT_ADD", "register:40f0:8", ["const:a32bf0:8", "const:4:8"]]
- 00a32bf0 ["CALL", null, ["callee:00803c54:8"]]
+ 00a32f58 ["INT_ADD", "register:40f0:8", ["const:a32f58:8", "const:4:8"]]
+ 00a32f58 ["CALL", null, ["callee:00803c54:8"]]
- 00a32bf0 bytes c943f797
+ 00a32f58 bytes 3f43f797
- 00a32c74 ["INT_ADD", "register:40f0:8", ["const:a32c74:8", "const:4:8"]]
- 00a32c74 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a32fdc ["INT_ADD", "register:40f0:8", ["const:a32fdc:8", "const:4:8"]]
+ 00a32fdc ["CALL", null, ["callee:00c591c0:8"]]
- 00a32c74 bytes af980894
+ 00a32fdc bytes 79980894
- 00a32cc8 ["INT_ADD", "register:40f0:8", ["const:a32cc8:8", "const:4:8"]]
- 00a32cc8 ["CALL", null, ["callee:0043bf14:8"]]
+ 00a33030 ["INT_ADD", "register:40f0:8", ["const:a33030:8", "const:4:8"]]
+ 00a33030 ["CALL", null, ["callee:0043bf14:8"]]
- 00a32cc8 bytes 8f24e897
+ 00a33030 bytes b923e897
~~~


<a id="compare-896b73ec06ac577ec753fb3c25ebf84f"></a>

### [`00a32cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32cf8.md) → [`00a33060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33060.md) FUN_00a33060

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a32f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32f9c.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00803b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803b14.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00a33304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33304.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a32d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32cf8.md#insn-00a32d1c) · [`00a32d98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32cf8.md#insn-00a32d98) · [`00a32dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32cf8.md#insn-00a32dec)
- 新版 [`00a33084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33060.md#insn-00a33084) · [`00a33100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33060.md#insn-00a33100) · [`00a33154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33060.md#insn-00a33154)

~~~diff
- 00a32d1c ["INT_ADD", "register:40f0:8", ["const:a32d1c:8", "const:4:8"]]
- 00a32d1c ["CALL", null, ["callee:00803c54:8"]]
+ 00a33084 ["INT_ADD", "register:40f0:8", ["const:a33084:8", "const:4:8"]]
+ 00a33084 ["CALL", null, ["callee:00803c54:8"]]
- 00a32d1c bytes 7e43f797
+ 00a33084 bytes f442f797
- 00a32d98 ["INT_ADD", "register:40f0:8", ["const:a32d98:8", "const:4:8"]]
- 00a32d98 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a33100 ["INT_ADD", "register:40f0:8", ["const:a33100:8", "const:4:8"]]
+ 00a33100 ["CALL", null, ["callee:00c591c0:8"]]
- 00a32d98 bytes 66980894
+ 00a33100 bytes 30980894
- 00a32dec ["INT_ADD", "register:40f0:8", ["const:a32dec:8", "const:4:8"]]
- 00a32dec ["CALL", null, ["callee:0043bf14:8"]]
+ 00a33154 ["INT_ADD", "register:40f0:8", ["const:a33154:8", "const:4:8"]]
+ 00a33154 ["CALL", null, ["callee:0043bf14:8"]]
- 00a32dec bytes 4624e897
+ 00a33154 bytes 7023e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-953fe43160523615346b168925f827d2"></a>

### [`00a32f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32f9c.md) → [`00a33304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33304.md) FUN_00a33304

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0070ee64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0070e/0070ee64.md) [`007106e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00710/007106e0.md) [`00711df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00711/00711df8.md) · 呼出先 1件 [`00a32cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32cf8.md)
- 新版 呼出元 3件 [`0070ee70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070e/0070ee70.md) [`007106ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00710/007106ec.md) [`00711e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00711/00711e04.md) · 呼出先 1件 [`00a33060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a32fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32f9c.md#insn-00a32fac)
- 新版 [`00a33314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33304.md#insn-00a33314)

~~~diff
- 00a32fac ["INT_ADD", "register:40f0:8", ["const:a32fac:8", "const:4:8"]]
- 00a32fac ["CALL", null, ["callee:00a33060:8"]]
+ 00a33314 ["INT_ADD", "register:40f0:8", ["const:a33314:8", "const:4:8"]]
+ 00a33314 ["CALL", null, ["callee:00a33060:8"]]
- 00a32fac bytes 53ffff97
+ 00a33314 bytes 53ffff97
~~~


<a id="compare-97e24a02aa50abb41e63ee6994f56da5"></a>

### [`00a32fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32fe0.md) → [`00a33348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33348.md) FUN_00a33348

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 1件 [`00480658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480658.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 1件 [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a32ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a32/00a32fe0.md#insn-00a32ff4)
- 新版 [`00a3335c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33348.md#insn-00a3335c)

~~~diff
- 00a32ff4 ["INT_ADD", "register:40f0:8", ["const:a32ff4:8", "const:4:8"]]
- 00a32ff4 ["CALL", null, ["callee:00480668:8"]]
+ 00a3335c ["INT_ADD", "register:40f0:8", ["const:a3335c:8", "const:4:8"]]
+ 00a3335c ["CALL", null, ["callee:00480668:8"]]
- 00a32ff4 bytes 9935e997
+ 00a3335c bytes c334e997
~~~


<a id="compare-3b24bfb9b9375e553b32e3b84cab51d3"></a>

### [`00a333ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a333ac.md) → [`00a33714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33714.md) FUN_00a33714

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 1件 [`005c426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a333c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a333ac.md#insn-00a333c8)
- 新版 [`00a33730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33714.md#insn-00a33730)

~~~diff
- 00a333c8 ["INT_ADD", "register:40f0:8", ["const:a333c8:8", "const:4:8"]]
- 00a333c8 ["CALL", null, ["callee:005c427c:8"]]
+ 00a33730 ["INT_ADD", "register:40f0:8", ["const:a33730:8", "const:4:8"]]
+ 00a33730 ["CALL", null, ["callee:005c427c:8"]]
- 00a333c8 bytes a943ee97
+ 00a33730 bytes d342ee97
~~~


<a id="compare-b21955daef95118957d72714426b805e"></a>

### [`00a333e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a333e8.md) → [`00a33750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33750.md) FUN_00a33750

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0066b240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0066b/0066b240.md) · 呼出先 2件 [`00719b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00719/00719b40.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0066b250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0066b/0066b250.md) · 呼出先 2件 [`00719b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a33448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a333e8.md#insn-00a33448) · [`00a33490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a333e8.md#insn-00a33490) · [`00a334bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a333e8.md#insn-00a334bc)
- 新版 [`00a337b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33750.md#insn-00a337b0) · [`00a337f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33750.md#insn-00a337f8) · [`00a33824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33750.md#insn-00a33824)

~~~diff
- 00a33448 ["INT_ADD", "register:40f0:8", ["const:a33448:8", "const:4:8"]]
- 00a33448 ["CALL", null, ["callee:00719b4c:8"]]
+ 00a337b0 ["INT_ADD", "register:40f0:8", ["const:a337b0:8", "const:4:8"]]
+ 00a337b0 ["CALL", null, ["callee:00719b4c:8"]]
- 00a33448 bytes be99f397
+ 00a337b0 bytes e798f397
- 00a33490 ["INT_ADD", "register:40f0:8", ["const:a33490:8", "const:4:8"]]
- 00a33490 ["CALL", null, ["callee:00719b4c:8"]]
+ 00a337f8 ["INT_ADD", "register:40f0:8", ["const:a337f8:8", "const:4:8"]]
+ 00a337f8 ["CALL", null, ["callee:00719b4c:8"]]
- 00a33490 bytes ac99f397
+ 00a337f8 bytes d598f397
- 00a334bc ["INT_ADD", "register:40f0:8", ["const:a334bc:8", "const:4:8"]]
- 00a334bc ["CALL", null, ["callee:00c59210:8"]]
+ 00a33824 ["INT_ADD", "register:40f0:8", ["const:a33824:8", "const:4:8"]]
+ 00a33824 ["CALL", null, ["callee:00c59210:8"]]
- 00a334bc bytes b1960894
+ 00a33824 bytes 7b960894
~~~


<a id="compare-4a67f6a0b11112f8b551cd9921f2f2f4"></a>

### [`00a334c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a334c0.md) → [`00a33828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33828.md) FUN_00a33828

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 2件 [`00719b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00719/00719b40.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`00719b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00719/00719b4c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a33518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a334c0.md#insn-00a33518) · [`00a33544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a334c0.md#insn-00a33544)
- 新版 [`00a33880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33828.md#insn-00a33880) · [`00a338ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33828.md#insn-00a338ac)

~~~diff
- 00a33518 ["INT_ADD", "register:40f0:8", ["const:a33518:8", "const:4:8"]]
- 00a33518 ["CALL", null, ["callee:00719b4c:8"]]
+ 00a33880 ["INT_ADD", "register:40f0:8", ["const:a33880:8", "const:4:8"]]
+ 00a33880 ["CALL", null, ["callee:00719b4c:8"]]
- 00a33518 bytes 8a99f397
+ 00a33880 bytes b398f397
- 00a33544 ["INT_ADD", "register:40f0:8", ["const:a33544:8", "const:4:8"]]
- 00a33544 ["CALL", null, ["callee:00c59210:8"]]
+ 00a338ac ["INT_ADD", "register:40f0:8", ["const:a338ac:8", "const:4:8"]]
+ 00a338ac ["CALL", null, ["callee:00c59210:8"]]
- 00a33544 bytes 8f960894
+ 00a338ac bytes 59960894
~~~


<a id="compare-741ae9d389ce509544b65f834bb73187"></a>

### [`00a337f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a337f8.md) → [`00a33b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33b60.md) FUN_00a33b60

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a862f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a86/00a862f8.md) · 呼出先 11件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0046db10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046db10.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`005c426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md)
- 新版 呼出元 1件 [`00a8657c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a86/00a8657c.md) · 呼出先 11件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046db20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046db20.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a33828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a337f8.md#insn-00a33828) · [`00a33864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a337f8.md#insn-00a33864) · [`00a33870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a337f8.md#insn-00a33870)
- 新版 [`00a33b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33b60.md#insn-00a33b90) · [`00a33bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33b60.md#insn-00a33bcc) · [`00a33bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33b60.md#insn-00a33bd8)

~~~diff
- 00a33828 ["INT_ADD", "register:40f0:8", ["const:a33828:8", "const:4:8"]]
- 00a33828 ["CALL", null, ["callee:005c427c:8"]]
+ 00a33b90 ["INT_ADD", "register:40f0:8", ["const:a33b90:8", "const:4:8"]]
+ 00a33b90 ["CALL", null, ["callee:005c427c:8"]]
- 00a33828 bytes 9142ee97
+ 00a33b90 bytes bb41ee97
- 00a33864 ["INT_ADD", "register:40f0:8", ["const:a33864:8", "const:4:8"]]
- 00a33864 ["CALL", null, ["callee:00801474:8"]]
+ 00a33bcc ["INT_ADD", "register:40f0:8", ["const:a33bcc:8", "const:4:8"]]
+ 00a33bcc ["CALL", null, ["callee:00801474:8"]]
- 00a33864 bytes b436f797
+ 00a33bcc bytes 2a36f797
- 00a33870 ["INT_ADD", "register:40f0:8", ["const:a33870:8", "const:4:8"]]
- 00a33870 ["CALL", null, ["callee:00801728:8"]]
+ 00a33bd8 ["INT_ADD", "register:40f0:8", ["const:a33bd8:8", "const:4:8"]]
+ 00a33bd8 ["CALL", null, ["callee:00801728:8"]]
- 00a33870 bytes 5e37f797
+ 00a33bd8 bytes d436f797
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a4667ebdfc9c03223a649bd95c67fda"></a>

### [`00a33a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33a4c.md) → [`00a33db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md) FUN_00a33db4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 12件 [`006bf164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bf164.md) [`00773cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773cc8.md) [`007cc59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cc/007cc59c.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 5件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00803b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803b14.md) [`00803c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803c64.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 12件 [`006bf170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bf170.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) [`007cc6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc6dc.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md) [`00803da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803da4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a33b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33a4c.md#insn-00a33b28) · [`00a33b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33a4c.md#insn-00a33b3c) · [`00a33b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33a4c.md#insn-00a33b90)
- 新版 [`00a33e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md#insn-00a33e90) · [`00a33ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md#insn-00a33ea4) · [`00a33ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md#insn-00a33ef8)

~~~diff
- 00a33b28 ["INT_ADD", "register:40f0:8", ["const:a33b28:8", "const:4:8"]]
- 00a33b28 ["CALL", null, ["callee:00803c54:8"]]
+ 00a33e90 ["INT_ADD", "register:40f0:8", ["const:a33e90:8", "const:4:8"]]
+ 00a33e90 ["CALL", null, ["callee:00803c54:8"]]
- 00a33b28 bytes fb3ff797
+ 00a33e90 bytes 713ff797
- 00a33b3c ["INT_ADD", "register:40f0:8", ["const:a33b3c:8", "const:4:8"]]
- 00a33b3c ["CALL", null, ["callee:00803da4:8"]]
+ 00a33ea4 ["INT_ADD", "register:40f0:8", ["const:a33ea4:8", "const:4:8"]]
+ 00a33ea4 ["CALL", null, ["callee:00803da4:8"]]
- 00a33b3c bytes 4a40f797
+ 00a33ea4 bytes c03ff797
- 00a33b90 ["INT_ADD", "register:40f0:8", ["const:a33b90:8", "const:4:8"]]
- 00a33b90 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a33ef8 ["INT_ADD", "register:40f0:8", ["const:a33ef8:8", "const:4:8"]]
+ 00a33ef8 ["CALL", null, ["callee:00c591c0:8"]]
- 00a33b90 bytes e8940894
+ 00a33ef8 bytes b2940894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6375497208b0e693f2d58e94fa8fccc"></a>

### [`00a33ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33ddc.md) → [`00a34144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34144.md) FUN_00a34144

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007bea00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007bea00.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 1件 [`00803b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803b14.md)
- 新版 呼出元 2件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 1件 [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a33e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33ddc.md#insn-00a33e04)
- 新版 [`00a3416c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34144.md#insn-00a3416c)

~~~diff
- 00a33e04 ["INT_ADD", "register:40f0:8", ["const:a33e04:8", "const:4:8"]]
- 00a33e04 ["CALL", null, ["callee:00803c54:8"]]
+ 00a3416c ["INT_ADD", "register:40f0:8", ["const:a3416c:8", "const:4:8"]]
+ 00a3416c ["CALL", null, ["callee:00803c54:8"]]
- 00a33e04 bytes 443ff797
+ 00a3416c bytes ba3ef797
~~~


<a id="compare-69ea08cf8f0b3fe8aacf00830567b402"></a>

### [`00a33e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33e50.md) → [`00a341b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a341b8.md) FUN_00a341b8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`00612250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612250.md) [`007f0b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f0/007f0b6c.md) [`00935078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00935/00935078.md) [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) · 呼出先 1件 [`00803b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803b14.md)
- 新版 呼出元 7件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`00612260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612260.md) [`007f0cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f0cac.md) [`009353e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00935/009353e0.md) [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 1件 [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a33e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33e50.md#insn-00a33e64)
- 新版 [`00a341cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a341b8.md#insn-00a341cc)

~~~diff
- 00a33e64 ["INT_ADD", "register:40f0:8", ["const:a33e64:8", "const:4:8"]]
- 00a33e64 ["CALL", null, ["callee:00803c54:8"]]
+ 00a341cc ["INT_ADD", "register:40f0:8", ["const:a341cc:8", "const:4:8"]]
+ 00a341cc ["CALL", null, ["callee:00803c54:8"]]
- 00a33e64 bytes 2c3ff797
+ 00a341cc bytes a23ef797
~~~


<a id="compare-d5ec71eb01966ad226737974681994b6"></a>

### [`00a33ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33ee0.md) → [`00a34248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34248.md) FUN_00a34248

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`007cc59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cc/007cc59c.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) [`007f0640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f0/007f0640.md) [`00803d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803d34.md) [`009da92c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009da/009da92c.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 8件 [`007cc6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cc/007cc6dc.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`007f0780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f0/007f0780.md) [`00803e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e74.md) [`009dac94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009da/009dac94.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a33f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33ee0.md#insn-00a33f78) · [`00a33fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33ee0.md#insn-00a33fac)
- 新版 [`00a342e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34248.md#insn-00a342e0) · [`00a34314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34248.md#insn-00a34314)

~~~diff
- 00a33f78 ["INT_ADD", "register:40f0:8", ["const:a33f78:8", "const:4:8"]]
- 00a33f78 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a342e0 ["INT_ADD", "register:40f0:8", ["const:a342e0:8", "const:4:8"]]
+ 00a342e0 ["CALL", null, ["callee:00c591c0:8"]]
- 00a33f78 bytes ee930894
+ 00a342e0 bytes b8930894
- 00a33fac ["INT_ADD", "register:40f0:8", ["const:a33fac:8", "const:4:8"]]
- 00a33fac ["CALL", null, ["callee:0043bf14:8"]]
+ 00a34314 ["INT_ADD", "register:40f0:8", ["const:a34314:8", "const:4:8"]]
+ 00a34314 ["CALL", null, ["callee:0043bf14:8"]]
- 00a33fac bytes d61fe897
+ 00a34314 bytes 001fe897
~~~


<a id="compare-570024f731f93eb0a14444ff7be06981"></a>

### [`00a3441c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a3441c.md) → [`00a34784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34784.md) FUN_00a34784

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 11件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00480478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480478.md) [`00480538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480538.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 11件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a34448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a3441c.md#insn-00a34448) · [`00a34454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a3441c.md#insn-00a34454) · [`00a34460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a3441c.md#insn-00a34460)
- 新版 [`00a347b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34784.md#insn-00a347b0) · [`00a347bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34784.md#insn-00a347bc) · [`00a347c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34784.md#insn-00a347c8)

~~~diff
- 00a34448 ["INT_ADD", "register:40f0:8", ["const:a34448:8", "const:4:8"]]
- 00a34448 ["CALL", null, ["callee:00480548:8"]]
+ 00a347b0 ["INT_ADD", "register:40f0:8", ["const:a347b0:8", "const:4:8"]]
+ 00a347b0 ["CALL", null, ["callee:00480548:8"]]
- 00a34448 bytes 3c30e997
+ 00a347b0 bytes 662fe997
- 00a34454 ["INT_ADD", "register:40f0:8", ["const:a34454:8", "const:4:8"]]
- 00a34454 ["CALL", null, ["callee:00480ab4:8"]]
+ 00a347bc ["INT_ADD", "register:40f0:8", ["const:a347bc:8", "const:4:8"]]
+ 00a347bc ["CALL", null, ["callee:00480ab4:8"]]
- 00a34454 bytes 9431e997
+ 00a347bc bytes be30e997
- 00a34460 ["INT_ADD", "register:40f0:8", ["const:a34460:8", "const:4:8"]]
- 00a34460 ["CALL", null, ["callee:00480668:8"]]
+ 00a347c8 ["INT_ADD", "register:40f0:8", ["const:a347c8:8", "const:4:8"]]
+ 00a347c8 ["CALL", null, ["callee:00480668:8"]]
- 00a34460 bytes 7e30e997
+ 00a347c8 bytes a82fe997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fba5c4892621214ed592dd081a183c3f"></a>

### [`00a34674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34674.md) → [`00a349dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a349dc.md) FUN_00a349dc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 9件 [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00480e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480e98.md) [`00480f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480f48.md) [`004810a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004810a8.md) [`004813f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004813f8.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 9件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a346b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34674.md#insn-00a346b4) · [`00a346c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34674.md#insn-00a346c0) · [`00a346cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34674.md#insn-00a346cc)
- 新版 [`00a34a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a349dc.md#insn-00a34a1c) · [`00a34a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a349dc.md#insn-00a34a28) · [`00a34a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a349dc.md#insn-00a34a34)

~~~diff
- 00a346b4 ["INT_ADD", "register:40f0:8", ["const:a346b4:8", "const:4:8"]]
- 00a346b4 ["CALL", null, ["callee:00480f58:8"]]
+ 00a34a1c ["INT_ADD", "register:40f0:8", ["const:a34a1c:8", "const:4:8"]]
+ 00a34a1c ["CALL", null, ["callee:00480f58:8"]]
- 00a346b4 bytes 2532e997
+ 00a34a1c bytes 4f31e997
- 00a346c0 ["INT_ADD", "register:40f0:8", ["const:a346c0:8", "const:4:8"]]
- 00a346c0 ["CALL", null, ["callee:00481408:8"]]
+ 00a34a28 ["INT_ADD", "register:40f0:8", ["const:a34a28:8", "const:4:8"]]
+ 00a34a28 ["CALL", null, ["callee:00481408:8"]]
- 00a346c0 bytes 4e33e997
+ 00a34a28 bytes 7832e997
- 00a346cc ["INT_ADD", "register:40f0:8", ["const:a346cc:8", "const:4:8"]]
- 00a346cc ["CALL", null, ["callee:004810b8:8"]]
+ 00a34a34 ["INT_ADD", "register:40f0:8", ["const:a34a34:8", "const:4:8"]]
+ 00a34a34 ["CALL", null, ["callee:004810b8:8"]]
- 00a346cc bytes 7732e997
+ 00a34a34 bytes a131e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d6dd9774d8b1a1a8f7900900287beedc"></a>

### [`00a34c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34c64.md) → [`00a34fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md) FUN_00a34fcc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 12件 [`0062c4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062c/0062c4b0.md) [`0069a90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069a/0069a90c.md) [`00733100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00733/00733100.md) [`00745d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00745/00745d38.md) [`007477e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00747/007477e8.md) · 呼出先 3件 [`00597ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597ad8.md) [`00597dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dec.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 12件 [`0062c4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062c/0062c4c0.md) [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`0073310c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00733/0073310c.md) [`00745d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00745/00745d44.md) [`007477f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00747/007477f4.md) · 呼出先 3件 [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a34c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34c64.md#insn-00a34c98) · [`00a34ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34c64.md#insn-00a34ca0) · [`00a34cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34c64.md#insn-00a34cc8)
- 新版 [`00a35000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md#insn-00a35000) · [`00a35008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md#insn-00a35008) · [`00a35030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a34/00a34fcc.md#insn-00a35030)

~~~diff
- 00a34c98 ["INT_ADD", "register:40f0:8", ["const:a34c98:8", "const:4:8"]]
- 00a34c98 ["CALL", null, ["callee:00597ae8:8"]]
+ 00a35000 ["INT_ADD", "register:40f0:8", ["const:a35000:8", "const:4:8"]]
+ 00a35000 ["CALL", null, ["callee:00597ae8:8"]]
- 00a34c98 bytes 908bed97
+ 00a35000 bytes ba8aed97
- 00a34ca0 ["INT_ADD", "register:40f0:8", ["const:a34ca0:8", "const:4:8"]]
- 00a34ca0 ["CALL", null, ["callee:00597dfc:8"]]
+ 00a35008 ["INT_ADD", "register:40f0:8", ["const:a35008:8", "const:4:8"]]
+ 00a35008 ["CALL", null, ["callee:00597dfc:8"]]
- 00a34ca0 bytes 538ced97
+ 00a35008 bytes 7d8bed97
- 00a34cc8 ["INT_ADD", "register:40f0:8", ["const:a34cc8:8", "const:4:8"]]
- 00a34cc8 ["CALL", null, ["callee:00c59210:8"]]
+ 00a35030 ["INT_ADD", "register:40f0:8", ["const:a35030:8", "const:4:8"]]
+ 00a35030 ["CALL", null, ["callee:00c59210:8"]]
- 00a34cc8 bytes ae900894
+ 00a35030 bytes 78900894
~~~


<a id="compare-8f9d90fbb034548de58087dd8181148f"></a>

### [`00a34cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34cf4.md) → [`00a3505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md) FUN_00a3505c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a34fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34fc4.md) · 呼出先 2件 [`00487c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487c9c.md) [`00a39d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39d0c.md)
- 新版 呼出元 1件 [`00a3532c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md) · 呼出先 2件 [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00a3a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a074.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a34d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34cf4.md#insn-00a34d28) · [`00a34d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34cf4.md#insn-00a34d44) · [`00a34d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34cf4.md#insn-00a34d74)
- 新版 [`00a35090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md#insn-00a35090) · [`00a350ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md#insn-00a350ac) · [`00a350dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md#insn-00a350dc)

~~~diff
- 00a34d28 ["INT_ADD", "register:40f0:8", ["const:a34d28:8", "const:4:8"]]
- 00a34d28 ["CALL", null, ["callee:00487cac:8"]]
+ 00a35090 ["INT_ADD", "register:40f0:8", ["const:a35090:8", "const:4:8"]]
+ 00a35090 ["CALL", null, ["callee:00487cac:8"]]
- 00a34d28 bytes dd4be997
+ 00a35090 bytes 074be997
- 00a34d44 ["INT_ADD", "register:40f0:8", ["const:a34d44:8", "const:4:8"]]
- 00a34d44 ["CALL", null, ["callee:00487cac:8"]]
+ 00a350ac ["INT_ADD", "register:40f0:8", ["const:a350ac:8", "const:4:8"]]
+ 00a350ac ["CALL", null, ["callee:00487cac:8"]]
- 00a34d44 bytes d64be997
+ 00a350ac bytes 004be997
- 00a34d74 ["INT_ADD", "register:40f0:8", ["const:a34d74:8", "const:4:8"]]
- 00a34d74 ["CALL", null, ["callee:00487cac:8"]]
+ 00a350dc ["INT_ADD", "register:40f0:8", ["const:a350dc:8", "const:4:8"]]
+ 00a350dc ["CALL", null, ["callee:00487cac:8"]]
- 00a34d74 bytes ca4be997
+ 00a350dc bytes f44ae997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b040b7a024f6c8ade13f42a18f21e94"></a>

### [`00a34fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34fc4.md) → [`00a3532c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md) FUN_00a3532c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00a365dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a365dc.md) [`00a37164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37164.md) [`00a37b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37b60.md) · 呼出先 4件 [`00487c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487c9c.md) [`00a34cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34cf4.md) [`00a39ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39ea0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`00a36944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36944.md) [`00a374cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a374cc.md) [`00a37ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a37ec8.md) · 呼出先 4件 [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00a3505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md) [`00a3a208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a208.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a34ff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34fc4.md#insn-00a34ff0) · [`00a35058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34fc4.md#insn-00a35058) · [`00a35084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34fc4.md#insn-00a35084)
- 新版 [`00a35358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md#insn-00a35358) · [`00a353c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md#insn-00a353c0) · [`00a353ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md#insn-00a353ec)

~~~diff
- 00a34ff0 ["INT_ADD", "register:40f0:8", ["const:a34ff0:8", "const:4:8"]]
- 00a34ff0 ["CALL", null, ["callee:00487cac:8"]]
+ 00a35358 ["INT_ADD", "register:40f0:8", ["const:a35358:8", "const:4:8"]]
+ 00a35358 ["CALL", null, ["callee:00487cac:8"]]
- 00a34ff0 bytes 2b4be997
+ 00a35358 bytes 554ae997
- 00a35058 ["INT_ADD", "register:40f0:8", ["const:a35058:8", "const:4:8"]]
- 00a35058 ["CALL", null, ["callee:00487cac:8"]]
+ 00a353c0 ["INT_ADD", "register:40f0:8", ["const:a353c0:8", "const:4:8"]]
+ 00a353c0 ["CALL", null, ["callee:00487cac:8"]]
- 00a35058 bytes 114be997
+ 00a353c0 bytes 3b4ae997
- 00a35084 ["INT_ADD", "register:40f0:8", ["const:a35084:8", "const:4:8"]]
- 00a35084 ["CALL", null, ["callee:00487cac:8"]]
+ 00a353ec ["INT_ADD", "register:40f0:8", ["const:a353ec:8", "const:4:8"]]
+ 00a353ec ["CALL", null, ["callee:00487cac:8"]]
- 00a35084 bytes 064be997
+ 00a353ec bytes 304ae997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45c2e569c838e3436ea5c57f222a7cae"></a>

### [`00a356dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a356dc.md) → [`00a35a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35a44.md) FUN_00a35a44

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00866890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00866/00866890.md) · 呼出先 3件 [`00597ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597ad8.md) [`00597dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dec.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00866bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/00866bf8.md) · 呼出先 3件 [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dfc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3571c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a356dc.md#insn-00a3571c) · [`00a35724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a356dc.md#insn-00a35724) · [`00a35750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a356dc.md#insn-00a35750)
- 新版 [`00a35a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35a44.md#insn-00a35a84) · [`00a35a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35a44.md#insn-00a35a8c) · [`00a35ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35a44.md#insn-00a35ab8)

~~~diff
- 00a3571c ["INT_ADD", "register:40f0:8", ["const:a3571c:8", "const:4:8"]]
- 00a3571c ["CALL", null, ["callee:00597ae8:8"]]
+ 00a35a84 ["INT_ADD", "register:40f0:8", ["const:a35a84:8", "const:4:8"]]
+ 00a35a84 ["CALL", null, ["callee:00597ae8:8"]]
- 00a3571c bytes ef88ed97
+ 00a35a84 bytes 1988ed97
- 00a35724 ["INT_ADD", "register:40f0:8", ["const:a35724:8", "const:4:8"]]
- 00a35724 ["CALL", null, ["callee:00597dfc:8"]]
+ 00a35a8c ["INT_ADD", "register:40f0:8", ["const:a35a8c:8", "const:4:8"]]
+ 00a35a8c ["CALL", null, ["callee:00597dfc:8"]]
- 00a35724 bytes b289ed97
+ 00a35a8c bytes dc88ed97
- 00a35750 ["INT_ADD", "register:40f0:8", ["const:a35750:8", "const:4:8"]]
- 00a35750 ["CALL", null, ["callee:00597ae8:8"]]
+ 00a35ab8 ["INT_ADD", "register:40f0:8", ["const:a35ab8:8", "const:4:8"]]
+ 00a35ab8 ["CALL", null, ["callee:00597ae8:8"]]
- 00a35750 bytes e288ed97
+ 00a35ab8 bytes 0c88ed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e5d21e18a3862a401374789440f3d5c7"></a>

### [`00a35798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35798.md) → [`00a35b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35b00.md) FUN_00a35b00

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) [`009d4420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4420.md) [`009d4930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4930.md) [`009d4af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4af4.md) · 呼出先 10件 [`00597a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597a48.md) [`00597ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597ad8.md) [`00597dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dac.md) [`00597db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597db8.md) [`00597dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dc4.md)
- 新版 呼出元 4件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) [`009d4788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4788.md) [`009d4c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4c98.md) [`009d4e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4e5c.md) · 呼出先 10件 [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dc8.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a357e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35798.md#insn-00a357e0) · [`00a357fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35798.md#insn-00a357fc) · [`00a35804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35798.md#insn-00a35804)
- 新版 [`00a35b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35b00.md#insn-00a35b48) · [`00a35b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35b00.md#insn-00a35b64) · [`00a35b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a35b00.md#insn-00a35b6c)

~~~diff
- 00a357e0 ["INT_ADD", "register:40f0:8", ["const:a357e0:8", "const:4:8"]]
- 00a357e0 ["CALL", null, ["callee:00597a58:8"]]
+ 00a35b48 ["INT_ADD", "register:40f0:8", ["const:a35b48:8", "const:4:8"]]
+ 00a35b48 ["CALL", null, ["callee:00597a58:8"]]
- 00a357e0 bytes 9a88ed97
+ 00a35b48 bytes c487ed97
- 00a357fc ["INT_ADD", "register:40f0:8", ["const:a357fc:8", "const:4:8"]]
- 00a357fc ["CALL", null, ["callee:00597ae8:8"]]
+ 00a35b64 ["INT_ADD", "register:40f0:8", ["const:a35b64:8", "const:4:8"]]
+ 00a35b64 ["CALL", null, ["callee:00597ae8:8"]]
- 00a357fc bytes b788ed97
+ 00a35b64 bytes e187ed97
- 00a35804 ["INT_ADD", "register:40f0:8", ["const:a35804:8", "const:4:8"]]
- 00a35804 ["CALL", null, ["callee:00597dfc:8"]]
+ 00a35b6c ["INT_ADD", "register:40f0:8", ["const:a35b6c:8", "const:4:8"]]
+ 00a35b6c ["CALL", null, ["callee:00597dfc:8"]]
- 00a35804 bytes 7a89ed97
+ 00a35b6c bytes a488ed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc37ca7b925b28a1993d5952d8e4959d"></a>

### [`00a35e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35e5c.md) → [`00a361c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a361c4.md) FUN_00a361c4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 10件 [`00597a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597a48.md) [`00597ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597ad8.md) [`00597dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dac.md) [`00597db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597db8.md) [`00597dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597dc4.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 10件 [`00597a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597a58.md) [`00597ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597ae8.md) [`00597dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dbc.md) [`00597dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dc8.md) [`00597dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597dd4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a35ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35e5c.md#insn-00a35ea4) · [`00a35ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35e5c.md#insn-00a35ec0) · [`00a35ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a35/00a35e5c.md#insn-00a35ec8)
- 新版 [`00a3620c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a361c4.md#insn-00a3620c) · [`00a36228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a361c4.md#insn-00a36228) · [`00a36230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a361c4.md#insn-00a36230)

~~~diff
- 00a35ea4 ["INT_ADD", "register:40f0:8", ["const:a35ea4:8", "const:4:8"]]
- 00a35ea4 ["CALL", null, ["callee:00597a58:8"]]
+ 00a3620c ["INT_ADD", "register:40f0:8", ["const:a3620c:8", "const:4:8"]]
+ 00a3620c ["CALL", null, ["callee:00597a58:8"]]
- 00a35ea4 bytes e986ed97
+ 00a3620c bytes 1386ed97
- 00a35ec0 ["INT_ADD", "register:40f0:8", ["const:a35ec0:8", "const:4:8"]]
- 00a35ec0 ["CALL", null, ["callee:00597ae8:8"]]
+ 00a36228 ["INT_ADD", "register:40f0:8", ["const:a36228:8", "const:4:8"]]
+ 00a36228 ["CALL", null, ["callee:00597ae8:8"]]
- 00a35ec0 bytes 0687ed97
+ 00a36228 bytes 3086ed97
- 00a35ec8 ["INT_ADD", "register:40f0:8", ["const:a35ec8:8", "const:4:8"]]
- 00a35ec8 ["CALL", null, ["callee:00597dfc:8"]]
+ 00a36230 ["INT_ADD", "register:40f0:8", ["const:a36230:8", "const:4:8"]]
+ 00a36230 ["CALL", null, ["callee:00597dfc:8"]]
- 00a35ec8 bytes c987ed97
+ 00a36230 bytes f386ed97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a515d8faa0c455a96db11a54555d889e"></a>

### [`00a365dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a365dc.md) → [`00a36944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36944.md) FUN_00a36944

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a39150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39150.md) · 呼出先 6件 [`00470a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470a74.md) [`00487c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487c9c.md) [`00487dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487dc4.md) [`00a34fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34fc4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a394b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a394b8.md) · 呼出先 6件 [`00470a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470a84.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00a3532c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a36608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a365dc.md#insn-00a36608) · [`00a3661c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a365dc.md#insn-00a3661c) · [`00a3663c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a365dc.md#insn-00a3663c)
- 新版 [`00a36970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36944.md#insn-00a36970) · [`00a36984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36944.md#insn-00a36984) · [`00a369a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36944.md#insn-00a369a4)

~~~diff
- 00a36608 ["INT_ADD", "register:40f0:8", ["const:a36608:8", "const:4:8"]]
- 00a36608 ["CALL", null, ["callee:00a3532c:8"]]
+ 00a36970 ["INT_ADD", "register:40f0:8", ["const:a36970:8", "const:4:8"]]
+ 00a36970 ["CALL", null, ["callee:00a3532c:8"]]
- 00a36608 bytes 6ffaff97
+ 00a36970 bytes 6ffaff97
- 00a3661c ["INT_ADD", "register:40f0:8", ["const:a3661c:8", "const:4:8"]]
- 00a3661c ["CALL", null, ["callee:00487cac:8"]]
+ 00a36984 ["INT_ADD", "register:40f0:8", ["const:a36984:8", "const:4:8"]]
+ 00a36984 ["CALL", null, ["callee:00487cac:8"]]
- 00a3661c bytes a045e997
+ 00a36984 bytes ca44e997
- 00a3663c ["INT_ADD", "register:40f0:8", ["const:a3663c:8", "const:4:8"]]
- 00a3663c ["CALL", null, ["callee:00470a84:8"]]
+ 00a369a4 ["INT_ADD", "register:40f0:8", ["const:a369a4:8", "const:4:8"]]
+ 00a369a4 ["CALL", null, ["callee:00470a84:8"]]
- 00a3663c bytes 0ee9e897
+ 00a369a4 bytes 38e8e897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0c5602fe0d3d85bfdaa44f683811c201"></a>

### [`00a36740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a36740.md) → [`00a36aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36aa8.md) FUN_00a36aa8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d4af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d4/009d4af4.md) · 呼出先 4件 [`00727dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00727/00727dd8.md) [`00728124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00728/00728124.md) [`00728270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00728/00728270.md) [`007283bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00728/007283bc.md)
- 新版 呼出元 1件 [`009d4e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d4/009d4e5c.md) · 呼出先 4件 [`00727de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00727/00727de4.md) [`00728130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/00728130.md) [`0072827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/0072827c.md) [`007283c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00728/007283c8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a36764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a36740.md#insn-00a36764) · [`00a367a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a36740.md#insn-00a367a0) · [`00a367dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a36/00a36740.md#insn-00a367dc)
- 新版 [`00a36acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36aa8.md#insn-00a36acc) · [`00a36b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36aa8.md#insn-00a36b08) · [`00a36b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a36/00a36aa8.md#insn-00a36b44)

~~~diff
- 00a36764 ["INT_ADD", "register:40f0:8", ["const:a36764:8", "const:4:8"]]
- 00a36764 ["CALL", null, ["callee:00728130:8"]]
+ 00a36acc ["INT_ADD", "register:40f0:8", ["const:a36acc:8", "const:4:8"]]
+ 00a36acc ["CALL", null, ["callee:00728130:8"]]
- 00a36764 bytes 70c6f397
+ 00a36acc bytes 99c5f397
- 00a367a0 ["INT_ADD", "register:40f0:8", ["const:a367a0:8", "const:4:8"]]
- 00a367a0 ["CALL", null, ["callee:0072827c:8"]]
+ 00a36b08 ["INT_ADD", "register:40f0:8", ["const:a36b08:8", "const:4:8"]]
+ 00a36b08 ["CALL", null, ["callee:0072827c:8"]]
- 00a367a0 bytes b4c6f397
+ 00a36b08 bytes ddc5f397
- 00a367dc ["INT_ADD", "register:40f0:8", ["const:a367dc:8", "const:4:8"]]
- 00a367dc ["CALL", null, ["callee:007283c8:8"]]
+ 00a36b44 ["INT_ADD", "register:40f0:8", ["const:a36b44:8", "const:4:8"]]
+ 00a36b44 ["CALL", null, ["callee:007283c8:8"]]
- 00a367dc bytes f8c6f397
+ 00a36b44 bytes 21c6f397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bcb665a08e6b67f7e8c2181800132b2"></a>

### [`00a37164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37164.md) → [`00a374cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a374cc.md) FUN_00a374cc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a39150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39150.md) · 呼出先 11件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0046d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md) [`00487c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487c9c.md) [`00487dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487dc4.md)
- 新版 呼出元 1件 [`00a394b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a394b8.md) · 呼出先 11件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3719c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37164.md#insn-00a3719c) · [`00a371b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37164.md#insn-00a371b0) · [`00a371c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37164.md#insn-00a371c8)
- 新版 [`00a37504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a374cc.md#insn-00a37504) · [`00a37518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a374cc.md#insn-00a37518) · [`00a37530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a374cc.md#insn-00a37530)

~~~diff
- 00a3719c ["INT_ADD", "register:40f0:8", ["const:a3719c:8", "const:4:8"]]
- 00a3719c ["CALL", null, ["callee:00a3532c:8"]]
+ 00a37504 ["INT_ADD", "register:40f0:8", ["const:a37504:8", "const:4:8"]]
+ 00a37504 ["CALL", null, ["callee:00a3532c:8"]]
- 00a3719c bytes 8af7ff97
+ 00a37504 bytes 8af7ff97
- 00a371b0 ["INT_ADD", "register:40f0:8", ["const:a371b0:8", "const:4:8"]]
- 00a371b0 ["CALL", null, ["callee:00487cac:8"]]
+ 00a37518 ["INT_ADD", "register:40f0:8", ["const:a37518:8", "const:4:8"]]
+ 00a37518 ["CALL", null, ["callee:00487cac:8"]]
- 00a371b0 bytes bb42e997
+ 00a37518 bytes e541e997
- 00a371c8 ["INT_ADD", "register:40f0:8", ["const:a371c8:8", "const:4:8"]]
- 00a371c8 ["CALL", null, ["callee:00487cac:8"]]
+ 00a37530 ["INT_ADD", "register:40f0:8", ["const:a37530:8", "const:4:8"]]
+ 00a37530 ["CALL", null, ["callee:00487cac:8"]]
- 00a371c8 bytes b542e997
+ 00a37530 bytes df41e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88a4cb878752f8343fe6d750bc7c1826"></a>

### [`00a37b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37b60.md) → [`00a37ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a37ec8.md) FUN_00a37ec8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00a39150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39150.md) · 呼出先 9件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0046d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md) [`00487c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487c9c.md) [`00487dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487dc4.md) [`00494fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494fdc.md)
- 新版 呼出元 1件 [`00a394b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a394b8.md) · 呼出先 9件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00494fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a37b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37b60.md#insn-00a37b90) · [`00a37ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37b60.md#insn-00a37ba4) · [`00a37bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37b60.md#insn-00a37bbc)
- 新版 [`00a37ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a37ec8.md#insn-00a37ef8) · [`00a37f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a37ec8.md#insn-00a37f0c) · [`00a37f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a37ec8.md#insn-00a37f24)

~~~diff
- 00a37b90 ["INT_ADD", "register:40f0:8", ["const:a37b90:8", "const:4:8"]]
- 00a37b90 ["CALL", null, ["callee:00a3532c:8"]]
+ 00a37ef8 ["INT_ADD", "register:40f0:8", ["const:a37ef8:8", "const:4:8"]]
+ 00a37ef8 ["CALL", null, ["callee:00a3532c:8"]]
- 00a37b90 bytes 0df5ff97
+ 00a37ef8 bytes 0df5ff97
- 00a37ba4 ["INT_ADD", "register:40f0:8", ["const:a37ba4:8", "const:4:8"]]
- 00a37ba4 ["CALL", null, ["callee:00487cac:8"]]
+ 00a37f0c ["INT_ADD", "register:40f0:8", ["const:a37f0c:8", "const:4:8"]]
+ 00a37f0c ["CALL", null, ["callee:00487cac:8"]]
- 00a37ba4 bytes 3e40e997
+ 00a37f0c bytes 683fe997
- 00a37bbc ["INT_ADD", "register:40f0:8", ["const:a37bbc:8", "const:4:8"]]
- 00a37bbc ["CALL", null, ["callee:00487cac:8"]]
+ 00a37f24 ["INT_ADD", "register:40f0:8", ["const:a37f24:8", "const:4:8"]]
+ 00a37f24 ["CALL", null, ["callee:00487cac:8"]]
- 00a37bbc bytes 3840e997
+ 00a37f24 bytes 623fe997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-617947b68dc5d4caefa6073373a4f71d"></a>

### [`00a38e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a38/00a38e4c.md) → [`00a391b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a391b4.md) FUN_00a391b4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006316e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00631/006316e4.md) [`0075bdcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075b/0075bdcc.md) · 呼出先 4件 [`00562a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562a54.md) [`00a38b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a38/00a38b90.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`006316f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00631/006316f4.md) [`0075bdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075b/0075bdd8.md) · 呼出先 4件 [`00562a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/00562a64.md) [`00a38ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a38/00a38ef8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a38e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a38/00a38e4c.md#insn-00a38e70) · [`00a38e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a38/00a38e4c.md#insn-00a38e98) · [`00a38ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a38/00a38e4c.md#insn-00a38ea8)
- 新版 [`00a391d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a391b4.md#insn-00a391d8) · [`00a39200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a391b4.md#insn-00a39200) · [`00a39210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a391b4.md#insn-00a39210)

~~~diff
- 00a38e70 ["INT_ADD", "register:40f0:8", ["const:a38e70:8", "const:4:8"]]
- 00a38e70 ["CALL", null, ["callee:00a38ef8:8"]]
+ 00a391d8 ["INT_ADD", "register:40f0:8", ["const:a391d8:8", "const:4:8"]]
+ 00a391d8 ["CALL", null, ["callee:00a38ef8:8"]]
- 00a38e70 bytes 48ffff97
+ 00a391d8 bytes 48ffff97
- 00a38e98 ["INT_ADD", "register:40f0:8", ["const:a38e98:8", "const:4:8"]]
- 00a38e98 ["CALL", null, ["callee:00562a64:8"]]
+ 00a39200 ["INT_ADD", "register:40f0:8", ["const:a39200:8", "const:4:8"]]
+ 00a39200 ["CALL", null, ["callee:00562a64:8"]]
- 00a38e98 bytes efa6ec97
+ 00a39200 bytes 19a6ec97
- 00a38ea8 ["INT_ADD", "register:40f0:8", ["const:a38ea8:8", "const:4:8"]]
- 00a38ea8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a39210 ["INT_ADD", "register:40f0:8", ["const:a39210:8", "const:4:8"]]
+ 00a39210 ["CALL", null, ["callee:00c591e0:8"]]
- 00a38ea8 bytes 2a800894
+ 00a39210 bytes f47f0894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54b77033065191071713ce9d27906127"></a>

### [`00a38f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a38/00a38f30.md) → [`00a39298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39298.md) FUN_00a39298

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00733100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00733/00733100.md) · 呼出先 2件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 1件 [`0073310c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00733/0073310c.md) · 呼出先 2件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a38f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a38/00a38f30.md#insn-00a38f40) · [`00a38f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a38/00a38f30.md#insn-00a38f7c) · [`00a38fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a38/00a38f30.md#insn-00a38fbc)
- 新版 [`00a392a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39298.md#insn-00a392a8) · [`00a392e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39298.md#insn-00a392e4) · [`00a39324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39298.md#insn-00a39324)

~~~diff
- 00a38f40 ["INT_ADD", "register:40f0:8", ["const:a38f40:8", "const:4:8"]]
- 00a38f40 ["CALL", null, ["callee:00852654:8"]]
+ 00a392a8 ["INT_ADD", "register:40f0:8", ["const:a392a8:8", "const:4:8"]]
+ 00a392a8 ["CALL", null, ["callee:00852654:8"]]
- 00a38f40 bytes 6f65f897
+ 00a392a8 bytes eb64f897
- 00a38f7c ["INT_ADD", "register:40f0:8", ["const:a38f7c:8", "const:4:8"]]
- 00a38f7c ["CALL", null, ["callee:00852654:8"]]
+ 00a392e4 ["INT_ADD", "register:40f0:8", ["const:a392e4:8", "const:4:8"]]
+ 00a392e4 ["CALL", null, ["callee:00852654:8"]]
- 00a38f7c bytes 6065f897
+ 00a392e4 bytes dc64f897
- 00a38fbc ["INT_ADD", "register:40f0:8", ["const:a38fbc:8", "const:4:8"]]
- 00a38fbc ["CALL", null, ["callee:00442ca0:8"]]
+ 00a39324 ["INT_ADD", "register:40f0:8", ["const:a39324:8", "const:4:8"]]
+ 00a39324 ["CALL", null, ["callee:00442ca0:8"]]
- 00a38fbc bytes 3527e897
+ 00a39324 bytes 5f26e897
~~~


<a id="compare-f56d48f3c7c632051ab72b310e79545a"></a>

### [`00a39040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39040.md) → [`00a393a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a393a8.md) FUN_00a393a8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086a18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a18c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a4f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a39078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39040.md#insn-00a39078)
- 新版 [`00a393e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a393a8.md#insn-00a393e0)

~~~diff
- 00a39078 ["INT_ADD", "register:40f0:8", ["const:a39078:8", "const:4:8"]]
- 00a39078 ["CALL", null, ["callee:0086a4f4:8"]]
+ 00a393e0 ["INT_ADD", "register:40f0:8", ["const:a393e0:8", "const:4:8"]]
+ 00a393e0 ["CALL", null, ["callee:0086a4f4:8"]]
- 00a39078 bytes 45c4f897
+ 00a393e0 bytes 45c4f897
~~~


<a id="compare-fcac12315f6e2a0e73d6d275b620672f"></a>

### [`00a390ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a390ac.md) → [`00a39414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39414.md) FUN_00a39414

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086a22c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a22c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086a594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a594.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a390e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a390ac.md#insn-00a390e0)
- 新版 [`00a39448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a39414.md#insn-00a39448)

~~~diff
- 00a390e0 ["INT_ADD", "register:40f0:8", ["const:a390e0:8", "const:4:8"]]
- 00a390e0 ["CALL", null, ["callee:0086a594:8"]]
+ 00a39448 ["INT_ADD", "register:40f0:8", ["const:a39448:8", "const:4:8"]]
+ 00a39448 ["CALL", null, ["callee:0086a594:8"]]
- 00a390e0 bytes 53c4f897
+ 00a39448 bytes 53c4f897
~~~


<a id="compare-b37b1bef344b89b142c7220274d162f7"></a>

### [`00a39114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39114.md) → [`00a3947c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a3947c.md) FUN_00a3947c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086a310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a310.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086a678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a678.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3912c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39114.md#insn-00a3912c)
- 新版 [`00a39494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a3947c.md#insn-00a39494)

~~~diff
- 00a3912c ["INT_ADD", "register:40f0:8", ["const:a3912c:8", "const:4:8"]]
- 00a3912c ["CALL", null, ["callee:0086a678:8"]]
+ 00a39494 ["INT_ADD", "register:40f0:8", ["const:a39494:8", "const:4:8"]]
+ 00a39494 ["CALL", null, ["callee:0086a678:8"]]
- 00a3912c bytes 79c4f897
+ 00a39494 bytes 79c4f897
~~~


<a id="compare-11d5e82c091f09c4e667d4f6480b6bce"></a>

### [`00a39d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39d0c.md) → [`00a3a074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a074.md) FUN_00a3a074

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a34cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34cf4.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00726668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00726/00726668.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00a3505c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3505c.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00726674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/00726674.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a39db4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39d0c.md#insn-00a39db4) · [`00a39df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39d0c.md#insn-00a39df4) · [`00a39e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39d0c.md#insn-00a39e38)
- 新版 [`00a3a11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a074.md#insn-00a3a11c) · [`00a3a15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a074.md#insn-00a3a15c) · [`00a3a1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a074.md#insn-00a3a1a0)

~~~diff
- 00a39db4 ["INT_ADD", "register:40f0:8", ["const:a39db4:8", "const:4:8"]]
- 00a39db4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a3a11c ["INT_ADD", "register:40f0:8", ["const:a3a11c:8", "const:4:8"]]
+ 00a3a11c ["CALL", null, ["callee:00c591c0:8"]]
- 00a39db4 bytes 5f7c0894
+ 00a3a11c bytes 297c0894
- 00a39df4 ["INT_ADD", "register:40f0:8", ["const:a39df4:8", "const:4:8"]]
- 00a39df4 ["CALL", null, ["callee:00c593c0:8"]]
+ 00a3a15c ["INT_ADD", "register:40f0:8", ["const:a3a15c:8", "const:4:8"]]
+ 00a3a15c ["CALL", null, ["callee:00c593c0:8"]]
- 00a39df4 bytes cf7c0894
+ 00a3a15c bytes 997c0894
- 00a39e38 ["INT_ADD", "register:40f0:8", ["const:a39e38:8", "const:4:8"]]
- 00a39e38 ["CALL", null, ["callee:00c593c0:8"]]
+ 00a3a1a0 ["INT_ADD", "register:40f0:8", ["const:a3a1a0:8", "const:4:8"]]
+ 00a3a1a0 ["CALL", null, ["callee:00c593c0:8"]]
- 00a39e38 bytes be7c0894
+ 00a3a1a0 bytes 887c0894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b132f7f11bf4dfe12aa58a33b218252b"></a>

### [`00a39ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39ea0.md) → [`00a3a208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a208.md) FUN_00a3a208

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a34fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a34/00a34fc4.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00726494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00726/00726494.md) [`00a3a0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a0c0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a3532c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a35/00a3532c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`007264a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00726/007264a0.md) [`00a3a428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a428.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a39f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39ea0.md#insn-00a39f60) · [`00a39f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39ea0.md#insn-00a39f98) · [`00a39fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39ea0.md#insn-00a39fe4)
- 新版 [`00a3a2c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a208.md#insn-00a3a2c8) · [`00a3a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a208.md#insn-00a3a300) · [`00a3a34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a208.md#insn-00a3a34c)

~~~diff
- 00a39f60 ["INT_ADD", "register:40f0:8", ["const:a39f60:8", "const:4:8"]]
- 00a39f60 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a3a2c8 ["INT_ADD", "register:40f0:8", ["const:a3a2c8:8", "const:4:8"]]
+ 00a3a2c8 ["CALL", null, ["callee:00c591c0:8"]]
- 00a39f60 bytes f47b0894
+ 00a3a2c8 bytes be7b0894
- 00a39f98 ["INT_ADD", "register:40f0:8", ["const:a39f98:8", "const:4:8"]]
- 00a39f98 ["CALL", null, ["callee:00c593c0:8"]]
+ 00a3a300 ["INT_ADD", "register:40f0:8", ["const:a3a300:8", "const:4:8"]]
+ 00a3a300 ["CALL", null, ["callee:00c593c0:8"]]
- 00a39f98 bytes 667c0894
+ 00a3a300 bytes 307c0894
- 00a39fe4 ["INT_ADD", "register:40f0:8", ["const:a39fe4:8", "const:4:8"]]
- 00a39fe4 ["CALL", null, ["callee:00c593c0:8"]]
+ 00a3a34c ["INT_ADD", "register:40f0:8", ["const:a3a34c:8", "const:4:8"]]
+ 00a3a34c ["CALL", null, ["callee:00c593c0:8"]]
- 00a39fe4 bytes 537c0894
+ 00a3a34c bytes 1d7c0894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3e38d51d6934fc3962555405519c6919"></a>

### [`00a3a0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a0c0.md) → [`00a3a428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a428.md) FUN_00a3a428

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a39ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39ea0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a3a208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a208.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3a184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a0c0.md#insn-00a3a184) · [`00a3a194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a0c0.md#insn-00a3a194)
- 新版 [`00a3a4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a428.md#insn-00a3a4ec) · [`00a3a4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a428.md#insn-00a3a4fc)

~~~diff
- 00a3a184 ["INT_ADD", "register:40f0:8", ["const:a3a184:8", "const:4:8"]]
- 00a3a184 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3a4ec ["INT_ADD", "register:40f0:8", ["const:a3a4ec:8", "const:4:8"]]
+ 00a3a4ec ["CALL", null, ["callee:00c591e0:8"]]
- 00a3a184 bytes 737b0894
+ 00a3a4ec bytes 3d7b0894
- 00a3a194 ["INT_ADD", "register:40f0:8", ["const:a3a194:8", "const:4:8"]]
- 00a3a194 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3a4fc ["INT_ADD", "register:40f0:8", ["const:a3a4fc:8", "const:4:8"]]
+ 00a3a4fc ["CALL", null, ["callee:00c591e0:8"]]
- 00a3a194 bytes 6f7b0894
+ 00a3a4fc bytes 397b0894
~~~


<a id="compare-53763a60c3f2ae520d8d61dd9fb8b36c"></a>

### [`00a3a1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a1e8.md) → [`00a3a550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a550.md) FUN_00a3a550

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3a224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a1e8.md#insn-00a3a224) · [`00a3a234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a1e8.md#insn-00a3a234)
- 新版 [`00a3a58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a550.md#insn-00a3a58c) · [`00a3a59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a550.md#insn-00a3a59c)

~~~diff
- 00a3a224 ["INT_ADD", "register:40f0:8", ["const:a3a224:8", "const:4:8"]]
- 00a3a224 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3a58c ["INT_ADD", "register:40f0:8", ["const:a3a58c:8", "const:4:8"]]
+ 00a3a58c ["CALL", null, ["callee:00c591e0:8"]]
- 00a3a224 bytes 4b7b0894
+ 00a3a58c bytes 157b0894
- 00a3a234 ["INT_ADD", "register:40f0:8", ["const:a3a234:8", "const:4:8"]]
- 00a3a234 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3a59c ["INT_ADD", "register:40f0:8", ["const:a3a59c:8", "const:4:8"]]
+ 00a3a59c ["CALL", null, ["callee:00c591e0:8"]]
- 00a3a234 bytes 477b0894
+ 00a3a59c bytes 117b0894
~~~


<a id="compare-3b063c9696b056805f54122e202d4e4f"></a>

### [`00a3a264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a264.md) → [`00a3a5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a5cc.md) FUN_00a3a5cc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a37164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a37/00a37164.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00a3a448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a448.md) [`00a3a570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a570.md) [`00a3a718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a718.md) [`00a3a72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a72c.md)
- 新版 呼出元 1件 [`00a374cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a37/00a374cc.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00a3a7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a7b0.md) [`00a3a8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a8d8.md) [`00a3aa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa80.md) [`00a3aa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa94.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3a334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a264.md#insn-00a3a334) · [`00a3a388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a264.md#insn-00a3a388) · [`00a3a3a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a264.md#insn-00a3a3a4)
- 新版 [`00a3a69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a5cc.md#insn-00a3a69c) · [`00a3a6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a5cc.md#insn-00a3a6f0) · [`00a3a70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a5cc.md#insn-00a3a70c)

~~~diff
- 00a3a334 ["INT_ADD", "register:40f0:8", ["const:a3a334:8", "const:4:8"]]
- 00a3a334 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a3a69c ["INT_ADD", "register:40f0:8", ["const:a3a69c:8", "const:4:8"]]
+ 00a3a69c ["CALL", null, ["callee:00c591c0:8"]]
- 00a3a334 bytes ff7a0894
+ 00a3a69c bytes c97a0894
- 00a3a388 ["INT_ADD", "register:40f0:8", ["const:a3a388:8", "const:4:8"]]
- 00a3a388 ["CALL", null, ["callee:00a3a8d8:8"]]
+ 00a3a6f0 ["INT_ADD", "register:40f0:8", ["const:a3a6f0:8", "const:4:8"]]
+ 00a3a6f0 ["CALL", null, ["callee:00a3a8d8:8"]]
- 00a3a388 bytes 7a000094
+ 00a3a6f0 bytes 7a000094
- 00a3a3a4 ["INT_ADD", "register:40f0:8", ["const:a3a3a4:8", "const:4:8"]]
- 00a3a3a4 ["CALL", null, ["callee:00a3aa94:8"]]
+ 00a3a70c ["INT_ADD", "register:40f0:8", ["const:a3a70c:8", "const:4:8"]]
+ 00a3a70c ["CALL", null, ["callee:00a3aa94:8"]]
- 00a3a3a4 bytes e2000094
+ 00a3a70c bytes e2000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3f9d74e1ce105fbc99f18fd7bc803348"></a>

### [`00a3a448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a448.md) → [`00a3a7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a7b0.md) FUN_00a3a7b0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3a264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a264.md) · 呼出先 1件 [`0086dd68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086d/0086dd68.md)
- 新版 呼出元 1件 [`00a3a5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a5cc.md) · 呼出先 1件 [`0086e0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086e/0086e0d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3a4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a448.md#insn-00a3a4bc) · [`00a3a4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a448.md#insn-00a3a4ec)
- 新版 [`00a3a824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a7b0.md#insn-00a3a824) · [`00a3a854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a7b0.md#insn-00a3a854)

~~~diff
- 00a3a4bc ["INT_ADD", "register:40f0:8", ["const:a3a4bc:8", "const:4:8"]]
- 00a3a4bc ["CALL", null, ["callee:0086e0d0:8"]]
+ 00a3a824 ["INT_ADD", "register:40f0:8", ["const:a3a824:8", "const:4:8"]]
+ 00a3a824 ["CALL", null, ["callee:0086e0d0:8"]]
- 00a3a4bc bytes 2bcef897
+ 00a3a824 bytes 2bcef897
- 00a3a4ec ["INT_ADD", "register:40f0:8", ["const:a3a4ec:8", "const:4:8"]]
- 00a3a4ec ["CALL", null, ["callee:0086e0d0:8"]]
+ 00a3a854 ["INT_ADD", "register:40f0:8", ["const:a3a854:8", "const:4:8"]]
+ 00a3a854 ["CALL", null, ["callee:0086e0d0:8"]]
- 00a3a4ec bytes 1fcef897
+ 00a3a854 bytes 1fcef897
~~~


<a id="compare-1d072b0d8182ce9c28a4a2f25fc156dd"></a>

### [`00a3a570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a570.md) → [`00a3a8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a8d8.md) FUN_00a3a8d8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3a264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a264.md) · 呼出先 1件 [`0086dd68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086d/0086dd68.md)
- 新版 呼出元 1件 [`00a3a5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a5cc.md) · 呼出先 1件 [`0086e0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086e/0086e0d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3a5e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a570.md#insn-00a3a5e4) · [`00a3a614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a570.md#insn-00a3a614)
- 新版 [`00a3a94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a8d8.md#insn-00a3a94c) · [`00a3a97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a8d8.md#insn-00a3a97c)

~~~diff
- 00a3a5e4 ["INT_ADD", "register:40f0:8", ["const:a3a5e4:8", "const:4:8"]]
- 00a3a5e4 ["CALL", null, ["callee:0086e0d0:8"]]
+ 00a3a94c ["INT_ADD", "register:40f0:8", ["const:a3a94c:8", "const:4:8"]]
+ 00a3a94c ["CALL", null, ["callee:0086e0d0:8"]]
- 00a3a5e4 bytes e1cdf897
+ 00a3a94c bytes e1cdf897
- 00a3a614 ["INT_ADD", "register:40f0:8", ["const:a3a614:8", "const:4:8"]]
- 00a3a614 ["CALL", null, ["callee:0086e0d0:8"]]
+ 00a3a97c ["INT_ADD", "register:40f0:8", ["const:a3a97c:8", "const:4:8"]]
+ 00a3a97c ["CALL", null, ["callee:0086e0d0:8"]]
- 00a3a614 bytes d5cdf897
+ 00a3a97c bytes d5cdf897
~~~


<a id="compare-d4aa182c94a786b65078a9bf320e987e"></a>

### [`00a3a698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a698.md) → [`00a3aa00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa00.md) FUN_00a3aa00

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3a6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a698.md#insn-00a3a6c8) · [`00a3a6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a698.md#insn-00a3a6d4) · [`00a3a6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a698.md#insn-00a3a6e0)
- 新版 [`00a3aa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa00.md#insn-00a3aa30) · [`00a3aa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa00.md#insn-00a3aa3c) · [`00a3aa48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa00.md#insn-00a3aa48)

~~~diff
- 00a3a6c8 ["INT_ADD", "register:40f0:8", ["const:a3a6c8:8", "const:4:8"]]
- 00a3a6c8 ["CALL", null, ["callee:0046d800:8"]]
+ 00a3aa30 ["INT_ADD", "register:40f0:8", ["const:a3aa30:8", "const:4:8"]]
+ 00a3aa30 ["CALL", null, ["callee:0046d800:8"]]
- 00a3a6c8 bytes 4acce897
+ 00a3aa30 bytes 74cbe897
- 00a3a6d4 ["INT_ADD", "register:40f0:8", ["const:a3a6d4:8", "const:4:8"]]
- 00a3a6d4 ["CALL", null, ["callee:0046d800:8"]]
+ 00a3aa3c ["INT_ADD", "register:40f0:8", ["const:a3aa3c:8", "const:4:8"]]
+ 00a3aa3c ["CALL", null, ["callee:0046d800:8"]]
- 00a3a6d4 bytes 47cce897
+ 00a3aa3c bytes 71cbe897
- 00a3a6e0 ["INT_ADD", "register:40f0:8", ["const:a3a6e0:8", "const:4:8"]]
- 00a3a6e0 ["CALL", null, ["callee:0046d800:8"]]
+ 00a3aa48 ["INT_ADD", "register:40f0:8", ["const:a3aa48:8", "const:4:8"]]
+ 00a3aa48 ["CALL", null, ["callee:0046d800:8"]]
- 00a3a6e0 bytes 44cce897
+ 00a3aa48 bytes 6ecbe897
~~~


<a id="compare-c5c4e0be1a1aef2d4d8395a1453b6817"></a>

### [`00a3a72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a72c.md) → [`00a3aa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa94.md) FUN_00a3aa94

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3a264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a264.md) · 呼出先 1件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md)
- 新版 呼出元 1件 [`00a3a5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3a5cc.md) · 呼出先 1件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3a850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a72c.md#insn-00a3a850) · [`00a3a85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a72c.md#insn-00a3a85c) · [`00a3a868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a72c.md#insn-00a3a868)
- 新版 [`00a3abb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa94.md#insn-00a3abb8) · [`00a3abc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa94.md#insn-00a3abc4) · [`00a3abd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aa94.md#insn-00a3abd0)

~~~diff
- 00a3a850 ["INT_ADD", "register:40f0:8", ["const:a3a850:8", "const:4:8"]]
- 00a3a850 ["CALL", null, ["callee:0046d800:8"]]
+ 00a3abb8 ["INT_ADD", "register:40f0:8", ["const:a3abb8:8", "const:4:8"]]
+ 00a3abb8 ["CALL", null, ["callee:0046d800:8"]]
- 00a3a850 bytes e8cbe897
+ 00a3abb8 bytes 12cbe897
- 00a3a85c ["INT_ADD", "register:40f0:8", ["const:a3a85c:8", "const:4:8"]]
- 00a3a85c ["CALL", null, ["callee:0046d800:8"]]
+ 00a3abc4 ["INT_ADD", "register:40f0:8", ["const:a3abc4:8", "const:4:8"]]
+ 00a3abc4 ["CALL", null, ["callee:0046d800:8"]]
- 00a3a85c bytes e5cbe897
+ 00a3abc4 bytes 0fcbe897
- 00a3a868 ["INT_ADD", "register:40f0:8", ["const:a3a868:8", "const:4:8"]]
- 00a3a868 ["CALL", null, ["callee:0046d800:8"]]
+ 00a3abd0 ["INT_ADD", "register:40f0:8", ["const:a3abd0:8", "const:4:8"]]
+ 00a3abd0 ["CALL", null, ["callee:0046d800:8"]]
- 00a3a868 bytes e2cbe897
+ 00a3abd0 bytes 0ccbe897
~~~


<a id="compare-945edde7f730b59bf95aa4f1c21dd1cf"></a>

### [`00a3a888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a888.md) → [`00a3abf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3abf0.md) FUN_00a3abf0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a39150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39150.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00a3aa18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3aa18.md) [`00a3abc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3abc8.md) [`00a3ad64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ad64.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00a394b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a394b8.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00a3ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3ad80.md) [`00a3af30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3af30.md) [`00a3b0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b0cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3a918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a888.md#insn-00a3a918) · [`00a3a938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a888.md#insn-00a3a938) · [`00a3a96c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a888.md#insn-00a3a96c)
- 新版 [`00a3ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3abf0.md#insn-00a3ac80) · [`00a3aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3abf0.md#insn-00a3aca0) · [`00a3acd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3abf0.md#insn-00a3acd4)

~~~diff
- 00a3a918 ["INT_ADD", "register:40f0:8", ["const:a3a918:8", "const:4:8"]]
- 00a3a918 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a3ac80 ["INT_ADD", "register:40f0:8", ["const:a3ac80:8", "const:4:8"]]
+ 00a3ac80 ["CALL", null, ["callee:00c591c0:8"]]
- 00a3a918 bytes 86790894
+ 00a3ac80 bytes 50790894
- 00a3a938 ["INT_ADD", "register:40f0:8", ["const:a3a938:8", "const:4:8"]]
- 00a3a938 ["CALL", null, ["callee:00c593c0:8"]]
+ 00a3aca0 ["INT_ADD", "register:40f0:8", ["const:a3aca0:8", "const:4:8"]]
+ 00a3aca0 ["CALL", null, ["callee:00c593c0:8"]]
- 00a3a938 bytes fe790894
+ 00a3aca0 bytes c8790894
- 00a3a96c ["INT_ADD", "register:40f0:8", ["const:a3a96c:8", "const:4:8"]]
- 00a3a96c ["CALL", null, ["callee:00c593c0:8"]]
+ 00a3acd4 ["INT_ADD", "register:40f0:8", ["const:a3acd4:8", "const:4:8"]]
+ 00a3acd4 ["CALL", null, ["callee:00c593c0:8"]]
- 00a3a96c bytes f1790894
+ 00a3acd4 bytes bb790894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-75da9fc58471845fe62aa18a2e19c57b"></a>

### [`00a3aa18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3aa18.md) → [`00a3ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3ad80.md) FUN_00a3ad80

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3a888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a888.md) · 呼出先 2件 [`00a3abdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3abdc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00a3abf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3abf0.md) · 呼出先 2件 [`00a3af44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3af44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3ab00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3aa18.md#insn-00a3ab00) · [`00a3ab8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3aa18.md#insn-00a3ab8c)
- 新版 [`00a3ae68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3ad80.md#insn-00a3ae68) · [`00a3aef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3ad80.md#insn-00a3aef4)

~~~diff
- 00a3ab00 ["INT_ADD", "register:40f0:8", ["const:a3ab00:8", "const:4:8"]]
- 00a3ab00 ["CALL", null, ["callee:00a3af44:8"]]
+ 00a3ae68 ["INT_ADD", "register:40f0:8", ["const:a3ae68:8", "const:4:8"]]
+ 00a3ae68 ["CALL", null, ["callee:00a3af44:8"]]
- 00a3ab00 bytes 37000094
+ 00a3ae68 bytes 37000094
- 00a3ab8c ["INT_ADD", "register:40f0:8", ["const:a3ab8c:8", "const:4:8"]]
- 00a3ab8c ["CALL", null, ["callee:00c59210:8"]]
+ 00a3aef4 ["INT_ADD", "register:40f0:8", ["const:a3aef4:8", "const:4:8"]]
+ 00a3aef4 ["CALL", null, ["callee:00c59210:8"]]
- 00a3ab8c bytes fd780894
+ 00a3aef4 bytes c7780894
~~~


<a id="compare-e7345298d57ee83663ef66cb35c894b5"></a>

### [`00a3ab90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ab90.md) → [`00a3aef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aef8.md) FUN_00a3aef8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00a3ad64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ad64.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00a3b0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b0cc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3aba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ab90.md#insn-00a3aba4)
- 新版 [`00a3af0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aef8.md#insn-00a3af0c)

~~~diff
- 00a3aba4 ["INT_ADD", "register:40f0:8", ["const:a3aba4:8", "const:4:8"]]
- 00a3aba4 ["CALL", null, ["callee:00a3b0cc:8"]]
+ 00a3af0c ["INT_ADD", "register:40f0:8", ["const:a3af0c:8", "const:4:8"]]
+ 00a3af0c ["CALL", null, ["callee:00a3b0cc:8"]]
- 00a3aba4 bytes 70000094
+ 00a3af0c bytes 70000094
~~~


<a id="compare-cb9d3e0b68cc9dc905cb31604676d1f0"></a>

### [`00a3abdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3abdc.md) → [`00a3af44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3af44.md) FUN_00a3af44

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3aa18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3aa18.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a3ad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3ad80.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3ac08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3abdc.md#insn-00a3ac08) · [`00a3ac24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3abdc.md#insn-00a3ac24) · [`00a3ac5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3abdc.md#insn-00a3ac5c)
- 新版 [`00a3af70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3af44.md#insn-00a3af70) · [`00a3af8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3af44.md#insn-00a3af8c) · [`00a3afc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3af44.md#insn-00a3afc4)

~~~diff
- 00a3ac08 ["INT_ADD", "register:40f0:8", ["const:a3ac08:8", "const:4:8"]]
- 00a3ac08 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3af70 ["INT_ADD", "register:40f0:8", ["const:a3af70:8", "const:4:8"]]
+ 00a3af70 ["CALL", null, ["callee:00c591e0:8"]]
- 00a3ac08 bytes d2780894
+ 00a3af70 bytes 9c780894
- 00a3ac24 ["INT_ADD", "register:40f0:8", ["const:a3ac24:8", "const:4:8"]]
- 00a3ac24 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3af8c ["INT_ADD", "register:40f0:8", ["const:a3af8c:8", "const:4:8"]]
+ 00a3af8c ["CALL", null, ["callee:00c591e0:8"]]
- 00a3ac24 bytes cb780894
+ 00a3af8c bytes 95780894
- 00a3ac5c ["INT_ADD", "register:40f0:8", ["const:a3ac5c:8", "const:4:8"]]
- 00a3ac5c ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3afc4 ["INT_ADD", "register:40f0:8", ["const:a3afc4:8", "const:4:8"]]
+ 00a3afc4 ["CALL", null, ["callee:00c591e0:8"]]
- 00a3ac5c bytes bd780894
+ 00a3afc4 bytes 87780894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9287680106b837a0fa2135a9a2ff3fed"></a>

### [`00a3ac84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ac84.md) → [`00a3afec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3afec.md) FUN_00a3afec

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00a3acbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3acbc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00a3b024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b024.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3acac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ac84.md#insn-00a3acac)
- 新版 [`00a3b014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3afec.md#insn-00a3b014)

~~~diff
- 00a3acac ["INT_ADD", "register:40f0:8", ["const:a3acac:8", "const:4:8"]]
- 00a3acac ["CALL", null, ["callee:00a3b024:8"]]
+ 00a3b014 ["INT_ADD", "register:40f0:8", ["const:a3b014:8", "const:4:8"]]
+ 00a3b014 ["CALL", null, ["callee:00a3b024:8"]]
- 00a3acac bytes 04000094
+ 00a3b014 bytes 04000094
~~~


<a id="compare-e4a88e8e07d01227599b52d13b0f7989"></a>

### [`00a3acbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3acbc.md) → [`00a3b024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b024.md) FUN_00a3b024

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3ac84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ac84.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a3afec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3afec.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3ace8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3acbc.md#insn-00a3ace8) · [`00a3ad04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3acbc.md#insn-00a3ad04) · [`00a3ad3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3acbc.md#insn-00a3ad3c)
- 新版 [`00a3b050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b024.md#insn-00a3b050) · [`00a3b06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b024.md#insn-00a3b06c) · [`00a3b0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b024.md#insn-00a3b0a4)

~~~diff
- 00a3ace8 ["INT_ADD", "register:40f0:8", ["const:a3ace8:8", "const:4:8"]]
- 00a3ace8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3b050 ["INT_ADD", "register:40f0:8", ["const:a3b050:8", "const:4:8"]]
+ 00a3b050 ["CALL", null, ["callee:00c591e0:8"]]
- 00a3ace8 bytes 9a780894
+ 00a3b050 bytes 64780894
- 00a3ad04 ["INT_ADD", "register:40f0:8", ["const:a3ad04:8", "const:4:8"]]
- 00a3ad04 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3b06c ["INT_ADD", "register:40f0:8", ["const:a3b06c:8", "const:4:8"]]
+ 00a3b06c ["CALL", null, ["callee:00c591e0:8"]]
- 00a3ad04 bytes 93780894
+ 00a3b06c bytes 5d780894
- 00a3ad3c ["INT_ADD", "register:40f0:8", ["const:a3ad3c:8", "const:4:8"]]
- 00a3ad3c ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3b0a4 ["INT_ADD", "register:40f0:8", ["const:a3b0a4:8", "const:4:8"]]
+ 00a3b0a4 ["CALL", null, ["callee:00c591e0:8"]]
- 00a3ad3c bytes 85780894
+ 00a3b0a4 bytes 4f780894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-70f9106612736f78b848018f555d8799"></a>

### [`00a3ad64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ad64.md) → [`00a3b0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b0cc.md) FUN_00a3b0cc

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00a3a888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3a888.md) [`00a3ab90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ab90.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00a3abf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3abf0.md) [`00a3aef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3a/00a3aef8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3ad98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ad64.md#insn-00a3ad98) · [`00a3adbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ad64.md#insn-00a3adbc) · [`00a3adf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ad64.md#insn-00a3adf4)
- 新版 [`00a3b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b0cc.md#insn-00a3b100) · [`00a3b124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b0cc.md#insn-00a3b124) · [`00a3b15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b0cc.md#insn-00a3b15c)

~~~diff
- 00a3ad98 ["INT_ADD", "register:40f0:8", ["const:a3ad98:8", "const:4:8"]]
- 00a3ad98 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3b100 ["INT_ADD", "register:40f0:8", ["const:a3b100:8", "const:4:8"]]
+ 00a3b100 ["CALL", null, ["callee:00c591e0:8"]]
- 00a3ad98 bytes 6e780894
+ 00a3b100 bytes 38780894
- 00a3adbc ["INT_ADD", "register:40f0:8", ["const:a3adbc:8", "const:4:8"]]
- 00a3adbc ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3b124 ["INT_ADD", "register:40f0:8", ["const:a3b124:8", "const:4:8"]]
+ 00a3b124 ["CALL", null, ["callee:00c591e0:8"]]
- 00a3adbc bytes 65780894
+ 00a3b124 bytes 2f780894
- 00a3adf4 ["INT_ADD", "register:40f0:8", ["const:a3adf4:8", "const:4:8"]]
- 00a3adf4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3b15c ["INT_ADD", "register:40f0:8", ["const:a3b15c:8", "const:4:8"]]
+ 00a3b15c ["CALL", null, ["callee:00c591e0:8"]]
- 00a3adf4 bytes 57780894
+ 00a3b15c bytes 21780894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9b6266b06a0d75c39825ebce0b98d9d"></a>

### [`00a3ae20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ae20.md) → [`00a3b188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b188.md) FUN_00a3b188

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a39150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39150.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0086a22c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a22c.md) [`00a3b04c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b04c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a394b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a394b8.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0086a594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a594.md) [`00a3b3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b3b4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3aec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ae20.md#insn-00a3aec8) · [`00a3af08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ae20.md#insn-00a3af08) · [`00a3af54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3a/00a3ae20.md#insn-00a3af54)
- 新版 [`00a3b230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b188.md#insn-00a3b230) · [`00a3b270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b188.md#insn-00a3b270) · [`00a3b2bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b188.md#insn-00a3b2bc)

~~~diff
- 00a3aec8 ["INT_ADD", "register:40f0:8", ["const:a3aec8:8", "const:4:8"]]
- 00a3aec8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a3b230 ["INT_ADD", "register:40f0:8", ["const:a3b230:8", "const:4:8"]]
+ 00a3b230 ["CALL", null, ["callee:00c591c0:8"]]
- 00a3aec8 bytes 1a780894
+ 00a3b230 bytes e4770894
- 00a3af08 ["INT_ADD", "register:40f0:8", ["const:a3af08:8", "const:4:8"]]
- 00a3af08 ["CALL", null, ["callee:00c593c0:8"]]
+ 00a3b270 ["INT_ADD", "register:40f0:8", ["const:a3b270:8", "const:4:8"]]
+ 00a3b270 ["CALL", null, ["callee:00c593c0:8"]]
- 00a3af08 bytes 8a780894
+ 00a3b270 bytes 54780894
- 00a3af54 ["INT_ADD", "register:40f0:8", ["const:a3af54:8", "const:4:8"]]
- 00a3af54 ["CALL", null, ["callee:00c593c0:8"]]
+ 00a3b2bc ["INT_ADD", "register:40f0:8", ["const:a3b2bc:8", "const:4:8"]]
+ 00a3b2bc ["CALL", null, ["callee:00c593c0:8"]]
- 00a3af54 bytes 77780894
+ 00a3b2bc bytes 41780894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1fecb3b607449cc8bcbd706f3f3cf525"></a>

### [`00a3b060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b060.md) → [`00a3b3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b3c8.md) FUN_00a3b3c8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a39150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39150.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0086a18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a18c.md) [`00a3b2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b2b0.md) [`00a3b4a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b4a8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00a394b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a394b8.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0086a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a4f4.md) [`00a3b618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b618.md) [`00a3b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b810.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b060.md#insn-00a3b130) · [`00a3b200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b060.md#insn-00a3b200) · [`00a3b220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b060.md#insn-00a3b220)
- 新版 [`00a3b498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b3c8.md#insn-00a3b498) · [`00a3b568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b3c8.md#insn-00a3b568) · [`00a3b588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b3c8.md#insn-00a3b588)

~~~diff
- 00a3b130 ["INT_ADD", "register:40f0:8", ["const:a3b130:8", "const:4:8"]]
- 00a3b130 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a3b498 ["INT_ADD", "register:40f0:8", ["const:a3b498:8", "const:4:8"]]
+ 00a3b498 ["CALL", null, ["callee:00c591c0:8"]]
- 00a3b130 bytes 80770894
+ 00a3b498 bytes 4a770894
- 00a3b200 ["INT_ADD", "register:40f0:8", ["const:a3b200:8", "const:4:8"]]
- 00a3b200 ["CALL", null, ["callee:00a3b618:8"]]
+ 00a3b568 ["INT_ADD", "register:40f0:8", ["const:a3b568:8", "const:4:8"]]
+ 00a3b568 ["CALL", null, ["callee:00a3b618:8"]]
- 00a3b200 bytes 2c000094
+ 00a3b568 bytes 2c000094
- 00a3b220 ["INT_ADD", "register:40f0:8", ["const:a3b220:8", "const:4:8"]]
- 00a3b220 ["CALL", null, ["callee:0086a4f4:8"]]
+ 00a3b588 ["INT_ADD", "register:40f0:8", ["const:a3b588:8", "const:4:8"]]
+ 00a3b588 ["CALL", null, ["callee:0086a4f4:8"]]
- 00a3b220 bytes dbbbf897
+ 00a3b588 bytes dbbbf897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41d553b531d7d6e1beadddb7b12c4866"></a>

### [`00a3b2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b2b0.md) → [`00a3b618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b618.md) FUN_00a3b618

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3b060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b060.md) · 呼出先 1件 [`0086a18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a18c.md)
- 新版 呼出元 1件 [`00a3b3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b3c8.md) · 呼出先 1件 [`0086a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a4f4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3b3f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b2b0.md#insn-00a3b3f4)
- 新版 [`00a3b75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b618.md#insn-00a3b75c)

~~~diff
- 00a3b3f4 ["INT_ADD", "register:40f0:8", ["const:a3b3f4:8", "const:4:8"]]
- 00a3b3f4 ["CALL", null, ["callee:0086a4f4:8"]]
+ 00a3b75c ["INT_ADD", "register:40f0:8", ["const:a3b75c:8", "const:4:8"]]
+ 00a3b75c ["CALL", null, ["callee:0086a4f4:8"]]
- 00a3b3f4 bytes 66bbf897
+ 00a3b75c bytes 66bbf897
~~~


<a id="compare-e550fc814a39b396561395fd45a028b1"></a>

### [`00a3b450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b450.md) → [`00a3b7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b7b8.md) FUN_00a3b7b8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086a18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a18c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086a4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a4f4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3b478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b450.md#insn-00a3b478)
- 新版 [`00a3b7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3b7b8.md#insn-00a3b7e0)

~~~diff
- 00a3b478 ["INT_ADD", "register:40f0:8", ["const:a3b478:8", "const:4:8"]]
- 00a3b478 ["CALL", null, ["callee:0086a4f4:8"]]
+ 00a3b7e0 ["INT_ADD", "register:40f0:8", ["const:a3b7e0:8", "const:4:8"]]
+ 00a3b7e0 ["CALL", null, ["callee:0086a4f4:8"]]
- 00a3b478 bytes 45bbf897
+ 00a3b7e0 bytes 45bbf897
~~~


<a id="compare-06a0c97fe8090fb0165d1cd7d05d8f0e"></a>

### [`00a3b84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b84c.md) → [`00a3bbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bbb4.md) FUN_00a3bbb4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00a3b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b980.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00a3bce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bce8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3b8f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b84c.md#insn-00a3b8f4) · [`00a3b928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b84c.md#insn-00a3b928) · [`00a3b974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b84c.md#insn-00a3b974)
- 新版 [`00a3bc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bbb4.md#insn-00a3bc5c) · [`00a3bc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bbb4.md#insn-00a3bc90) · [`00a3bcdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bbb4.md#insn-00a3bcdc)

~~~diff
- 00a3b8f4 ["INT_ADD", "register:40f0:8", ["const:a3b8f4:8", "const:4:8"]]
- 00a3b8f4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00a3bc5c ["INT_ADD", "register:40f0:8", ["const:a3bc5c:8", "const:4:8"]]
+ 00a3bc5c ["CALL", null, ["callee:00c591c0:8"]]
- 00a3b8f4 bytes 8f750894
+ 00a3bc5c bytes 59750894
- 00a3b928 ["INT_ADD", "register:40f0:8", ["const:a3b928:8", "const:4:8"]]
- 00a3b928 ["CALL", null, ["callee:0043bf14:8"]]
+ 00a3bc90 ["INT_ADD", "register:40f0:8", ["const:a3bc90:8", "const:4:8"]]
+ 00a3bc90 ["CALL", null, ["callee:0043bf14:8"]]
- 00a3b928 bytes 7701e897
+ 00a3bc90 bytes a100e897
- 00a3b974 ["INT_ADD", "register:40f0:8", ["const:a3b974:8", "const:4:8"]]
- 00a3b974 ["CALL", null, ["callee:00a3bce8:8"]]
+ 00a3bcdc ["INT_ADD", "register:40f0:8", ["const:a3bcdc:8", "const:4:8"]]
+ 00a3bcdc ["CALL", null, ["callee:00a3bce8:8"]]
- 00a3b974 bytes 03000094
+ 00a3bcdc bytes 03000094
~~~


<a id="compare-44b99b44e60595ec05727abc0230c999"></a>

### [`00a3b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b980.md) → [`00a3bce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bce8.md) FUN_00a3bce8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3b84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b84c.md) · 呼出先 3件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00a3bbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bbb4.md) · 呼出先 3件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3ba30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b980.md#insn-00a3ba30) · [`00a3ba38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b980.md#insn-00a3ba38) · [`00a3baec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3b980.md#insn-00a3baec)
- 新版 [`00a3bd98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bce8.md#insn-00a3bd98) · [`00a3bda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bce8.md#insn-00a3bda0) · [`00a3be54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3bce8.md#insn-00a3be54)

~~~diff
- 00a3ba30 ["INT_ADD", "register:40f0:8", ["const:a3ba30:8", "const:4:8"]]
- 00a3ba30 ["CALL", null, ["callee:00494980:8"]]
+ 00a3bd98 ["INT_ADD", "register:40f0:8", ["const:a3bd98:8", "const:4:8"]]
+ 00a3bd98 ["CALL", null, ["callee:00494980:8"]]
- 00a3ba30 bytes d063e997
+ 00a3bd98 bytes fa62e997
- 00a3ba38 ["INT_ADD", "register:40f0:8", ["const:a3ba38:8", "const:4:8"]]
- 00a3ba38 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3bda0 ["INT_ADD", "register:40f0:8", ["const:a3bda0:8", "const:4:8"]]
+ 00a3bda0 ["CALL", null, ["callee:00c591e0:8"]]
- 00a3ba38 bytes 46750894
+ 00a3bda0 bytes 10750894
- 00a3baec ["INT_ADD", "register:40f0:8", ["const:a3baec:8", "const:4:8"]]
- 00a3baec ["CALL", null, ["callee:00494980:8"]]
+ 00a3be54 ["INT_ADD", "register:40f0:8", ["const:a3be54:8", "const:4:8"]]
+ 00a3be54 ["CALL", null, ["callee:00494980:8"]]
- 00a3baec bytes a163e997
+ 00a3be54 bytes cb62e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1d532088dcd7027af471d3fe06f6c3e1"></a>

### [`00a3bb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3bb10.md) → [`00a3be78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3be78.md) FUN_00a3be78

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a3eea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3e/00a3eea0.md) · 呼出先 18件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0046cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046cd24.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`005c20cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20cc.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 1件 [`00a3f208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3f/00a3f208.md) · 呼出先 18件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046cd34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046cd34.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005c20dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20dc.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00a3bba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3bb10.md#insn-00a3bba8) · [`00a3bbb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3bb10.md#insn-00a3bbb4) · [`00a3bbf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a3b/00a3bb10.md#insn-00a3bbf4)
- 新版 [`00a3bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3be78.md#insn-00a3bf10) · [`00a3bf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3be78.md#insn-00a3bf1c) · [`00a3bf5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a3b/00a3be78.md#insn-00a3bf5c)

~~~diff
- 00a3bba8 ["INT_ADD", "register:40f0:8", ["const:a3bba8:8", "const:4:8"]]
- 00a3bba8 ["CALL", null, ["callee:00a3c46c:8"]]
+ 00a3bf10 ["INT_ADD", "register:40f0:8", ["const:a3bf10:8", "const:4:8"]]
+ 00a3bf10 ["CALL", null, ["callee:00a3c46c:8"]]
- 00a3bba8 bytes 57010094
+ 00a3bf10 bytes 57010094
- 00a3bbb4 ["INT_ADD", "register:40f0:8", ["const:a3bbb4:8", "const:4:8"]]
- 00a3bbb4 ["CALL", null, ["callee:0086b514:8"]]
+ 00a3bf1c ["INT_ADD", "register:40f0:8", ["const:a3bf1c:8", "const:4:8"]]
+ 00a3bf1c ["CALL", null, ["callee:0086b514:8"]]
- 00a3bbb4 bytes 7ebdf897
+ 00a3bf1c bytes 7ebdf897
- 00a3bbf4 ["INT_ADD", "register:40f0:8", ["const:a3bbf4:8", "const:4:8"]]
- 00a3bbf4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00a3bf5c ["INT_ADD", "register:40f0:8", ["const:a3bf5c:8", "const:4:8"]]
+ 00a3bf5c ["CALL", null, ["callee:00c591e0:8"]]
- 00a3bbf4 bytes d7740894
+ 00a3bf5c bytes a1740894
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

