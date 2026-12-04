# v16.0.3 → v16.0.4 · 要調査の変更候補 (17)

[一覧の目次](README.md)

<a id="compare-c1dbdd1452dc6dfe182d34531084fd00"></a>

### [`005b98f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b98f0.md) → [`005b9900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9900.md) FUN_005b9900

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005b32d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b3/005b32d8.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005b32e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b3/005b32e8.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b995c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b98f0.md#insn-005b995c) · [`005b996c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b98f0.md#insn-005b996c) · [`005b998c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b98f0.md#insn-005b998c)
- 新版 [`005b996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9900.md#insn-005b996c) · [`005b997c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9900.md#insn-005b997c) · [`005b999c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9900.md#insn-005b999c)

~~~diff
- 005b995c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b995c ["INT_ADD", "register:40f0:8", ["const:5b995c:8", "const:4:8"]]
- 005b995c ["CALLIND", null, ["register:0:8"]]
+ 005b996c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b996c ["INT_ADD", "register:40f0:8", ["const:5b996c:8", "const:4:8"]]
+ 005b996c ["CALLIND", null, ["register:0:8"]]
- 005b995c bytes 00013fd6
+ 005b996c bytes 00013fd6
- 005b996c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b996c ["INT_ADD", "register:40f0:8", ["const:5b996c:8", "const:4:8"]]
- 005b996c ["CALLIND", null, ["register:0:8"]]
+ 005b997c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b997c ["INT_ADD", "register:40f0:8", ["const:5b997c:8", "const:4:8"]]
+ 005b997c ["CALLIND", null, ["register:0:8"]]
- 005b996c bytes 00013fd6
+ 005b997c bytes 00013fd6
- 005b998c ["COPY", "register:0:8", ["register:4040:8"]]
- 005b998c ["INT_ADD", "register:40f0:8", ["const:5b998c:8", "const:4:8"]]
- 005b998c ["CALLIND", null, ["register:0:8"]]
+ 005b999c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005b999c ["INT_ADD", "register:40f0:8", ["const:5b999c:8", "const:4:8"]]
+ 005b999c ["CALLIND", null, ["register:0:8"]]
- 005b998c bytes 00013fd6
+ 005b999c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4568cc41f9165e4dad324186582681f9"></a>

### [`005b9dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9dfc.md) → [`005b9e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e0c.md) FUN_005b9e0c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 3件 [`004810a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004810a8.md) [`00481188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/00481188.md) [`004813f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004813f8.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 3件 [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`00481198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481198.md) [`00481408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/00481408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b9e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9dfc.md#insn-005b9e1c) · [`005b9e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9dfc.md#insn-005b9e28)
- 新版 [`005b9e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e0c.md#insn-005b9e2c) · [`005b9e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e0c.md#insn-005b9e38)

~~~diff
- 005b9e1c ["INT_ADD", "register:40f0:8", ["const:5b9e1c:8", "const:4:8"]]
- 005b9e1c ["CALL", null, ["callee:004810b8:8"]]
+ 005b9e2c ["INT_ADD", "register:40f0:8", ["const:5b9e2c:8", "const:4:8"]]
+ 005b9e2c ["CALL", null, ["callee:004810b8:8"]]
- 005b9e1c bytes a31cfb97
+ 005b9e2c bytes a31cfb97
- 005b9e28 ["INT_ADD", "register:40f0:8", ["const:5b9e28:8", "const:4:8"]]
- 005b9e28 ["CALL", null, ["callee:00481198:8"]]
+ 005b9e38 ["INT_ADD", "register:40f0:8", ["const:5b9e38:8", "const:4:8"]]
+ 005b9e38 ["CALL", null, ["callee:00481198:8"]]
- 005b9e28 bytes d81cfb97
+ 005b9e38 bytes d81cfb97
~~~


<a id="compare-ebf363871c3605b6e2a971788851abcb"></a>

### [`005b9e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9e40.md) → [`005b9e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md) FUN_005b9e50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 3件 [`00480658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480658.md) [`00480750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480750.md) [`00480aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480aa4.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 3件 [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`00480760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480760.md) [`00480ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ab4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005b9e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9e40.md#insn-005b9e58) · [`005b9e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9e40.md#insn-005b9e68) · [`005b9e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9e40.md#insn-005b9e74)
- 新版 [`005b9e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md#insn-005b9e68) · [`005b9e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md#insn-005b9e78) · [`005b9e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e50.md#insn-005b9e84)

~~~diff
- 005b9e58 ["INT_ADD", "register:40f0:8", ["const:5b9e58:8", "const:4:8"]]
- 005b9e58 ["CALL", null, ["callee:00480668:8"]]
+ 005b9e68 ["INT_ADD", "register:40f0:8", ["const:5b9e68:8", "const:4:8"]]
+ 005b9e68 ["CALL", null, ["callee:00480668:8"]]
- 005b9e58 bytes 001afb97
+ 005b9e68 bytes 001afb97
- 005b9e68 ["INT_ADD", "register:40f0:8", ["const:5b9e68:8", "const:4:8"]]
- 005b9e68 ["CALL", null, ["callee:00480760:8"]]
+ 005b9e78 ["INT_ADD", "register:40f0:8", ["const:5b9e78:8", "const:4:8"]]
+ 005b9e78 ["CALL", null, ["callee:00480760:8"]]
- 005b9e68 bytes 3a1afb97
+ 005b9e78 bytes 3a1afb97
- 005b9e74 ["INT_ADD", "register:40f0:8", ["const:5b9e74:8", "const:4:8"]]
- 005b9e74 ["CALL", null, ["callee:00480ab4:8"]]
+ 005b9e84 ["INT_ADD", "register:40f0:8", ["const:5b9e84:8", "const:4:8"]]
+ 005b9e84 ["CALL", null, ["callee:00480ab4:8"]]
- 005b9e74 bytes 0c1bfb97
+ 005b9e84 bytes 0c1bfb97
~~~


<a id="compare-d9478e0a7c504d040b2fac22f548a39c"></a>

### [`005ba2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005ba2d4.md) → [`005ba2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md) FUN_005ba2e4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 16件 [`005b9f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9f44.md) [`005ba2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005ba2d4.md) [`005c66f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c6/005c66f0.md) [`0081b818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b818.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) · 呼出先 2件 [`005ba2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005ba2d4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 16件 [`005b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md) [`005ba2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md) [`005c6700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6700.md) [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 2件 [`005ba2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ba2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005ba2d4.md#insn-005ba2f0) · [`005ba2fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005ba2d4.md#insn-005ba2fc) · [`005ba30c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005ba2d4.md#insn-005ba30c)
- 新版 [`005ba300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md#insn-005ba300) · [`005ba30c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md#insn-005ba30c) · [`005ba31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005ba2e4.md#insn-005ba31c)

~~~diff
- 005ba2f0 ["INT_ADD", "register:40f0:8", ["const:5ba2f0:8", "const:4:8"]]
- 005ba2f0 ["CALL", null, ["local:b0:8"]]
+ 005ba300 ["INT_ADD", "register:40f0:8", ["const:5ba300:8", "const:4:8"]]
+ 005ba300 ["CALL", null, ["local:b0:8"]]
- 005ba2f0 bytes f9ffff97
+ 005ba300 bytes f9ffff97
- 005ba2fc ["INT_ADD", "register:40f0:8", ["const:5ba2fc:8", "const:4:8"]]
- 005ba2fc ["CALL", null, ["local:b0:8"]]
+ 005ba30c ["INT_ADD", "register:40f0:8", ["const:5ba30c:8", "const:4:8"]]
+ 005ba30c ["CALL", null, ["local:b0:8"]]
- 005ba2fc bytes f6ffff97
+ 005ba30c bytes f6ffff97
- 005ba30c ["INT_ADD", "register:40f0:8", ["const:5ba30c:8", "const:4:8"]]
- 005ba30c ["CALL", null, ["callee:00c591e0:8"]]
+ 005ba31c ["INT_ADD", "register:40f0:8", ["const:5ba31c:8", "const:4:8"]]
+ 005ba31c ["CALL", null, ["callee:00c591e0:8"]]
- 005ba30c bytes 117b1a94
+ 005ba31c bytes b17b1a94
~~~


<a id="compare-9722ea5e621a2ea653bf26b2cac0bd17"></a>

### [`005baaf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005baaf8.md) → [`005bab08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab08.md) FUN_005bab08

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bab18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005baaf8.md#insn-005bab18) · [`005bab30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005baaf8.md#insn-005bab30) · [`005bab50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005baaf8.md#insn-005bab50)
- 新版 [`005bab28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab08.md#insn-005bab28) · [`005bab40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab08.md#insn-005bab40) · [`005bab60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab08.md#insn-005bab60)

~~~diff
- 005bab18 ["INT_ADD", "register:40f0:8", ["const:5bab18:8", "const:4:8"]]
- 005bab18 ["CALL", null, ["callee:00c55020:8"]]
+ 005bab28 ["INT_ADD", "register:40f0:8", ["const:5bab28:8", "const:4:8"]]
+ 005bab28 ["CALL", null, ["callee:00c55020:8"]]
- 005bab18 bytes 9e681a94
+ 005bab28 bytes 3e691a94
- 005bab30 ["INT_ADD", "register:40f0:8", ["const:5bab30:8", "const:4:8"]]
- 005bab30 ["CALL", null, ["callee:00c55020:8"]]
+ 005bab40 ["INT_ADD", "register:40f0:8", ["const:5bab40:8", "const:4:8"]]
+ 005bab40 ["CALL", null, ["callee:00c55020:8"]]
- 005bab30 bytes 98681a94
+ 005bab40 bytes 38691a94
- 005bab50 ["COPY", "register:0:8", ["register:4040:8"]]
- 005bab50 ["INT_ADD", "register:40f0:8", ["const:5bab50:8", "const:4:8"]]
- 005bab50 ["CALLIND", null, ["register:0:8"]]
+ 005bab60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bab60 ["INT_ADD", "register:40f0:8", ["const:5bab60:8", "const:4:8"]]
+ 005bab60 ["CALLIND", null, ["register:0:8"]]
- 005bab50 bytes 00013fd6
+ 005bab60 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-298a325202ce4f91e7b54d42b9de373c"></a>

### [`005bb0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb0c0.md) → [`005bb0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb0d0.md) FUN_005bb0d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00b371f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b37/00b371f4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00b37478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b37/00b37478.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bb0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb0c0.md#insn-005bb0ec) · [`005bb124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb0c0.md#insn-005bb124) · [`005bb154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb0c0.md#insn-005bb154)
- 新版 [`005bb0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb0d0.md#insn-005bb0fc) · [`005bb134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb0d0.md#insn-005bb134) · [`005bb164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb0d0.md#insn-005bb164)

~~~diff
- 005bb0ec ["INT_ADD", "register:40f0:8", ["const:5bb0ec:8", "const:4:8"]]
- 005bb0ec ["CALL", null, ["callee:00b37478:8"]]
+ 005bb0fc ["INT_ADD", "register:40f0:8", ["const:5bb0fc:8", "const:4:8"]]
+ 005bb0fc ["CALL", null, ["callee:00b37478:8"]]
- 005bb0ec bytes 42f01594
+ 005bb0fc bytes dff01594
- 005bb124 ["INT_ADD", "register:40f0:8", ["const:5bb124:8", "const:4:8"]]
- 005bb124 ["CALL", null, ["callee:00c591e0:8"]]
+ 005bb134 ["INT_ADD", "register:40f0:8", ["const:5bb134:8", "const:4:8"]]
+ 005bb134 ["CALL", null, ["callee:00c591e0:8"]]
- 005bb124 bytes 8b771a94
+ 005bb134 bytes 2b781a94
- 005bb154 ["INT_ADD", "register:40f0:8", ["const:5bb154:8", "const:4:8"]]
- 005bb154 ["CALL", null, ["callee:00c59210:8"]]
+ 005bb164 ["INT_ADD", "register:40f0:8", ["const:5bb164:8", "const:4:8"]]
+ 005bb164 ["CALL", null, ["callee:00c59210:8"]]
- 005bb154 bytes 8b771a94
+ 005bb164 bytes 2b781a94
~~~


<a id="compare-caa29e20396d4fc703c2e7b65c67b773"></a>

### [`005bb1bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb1bc.md) → [`005bb1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb1cc.md) FUN_005bb1cc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005bad48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005bad48.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595d0.md) [`00c595e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595e0.md)
- 新版 呼出元 1件 [`005bad58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bad58.md) · 呼出先 2件 [`00c59860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59860.md) [`00c59870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59870.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bb1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb1bc.md#insn-005bb1cc)
- 新版 [`005bb1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb1cc.md#insn-005bb1dc)

~~~diff
- 005bb1cc ["INT_ADD", "register:40f0:8", ["const:5bb1cc:8", "const:4:8"]]
- 005bb1cc ["CALL", null, ["callee:00c59860:8"]]
+ 005bb1dc ["INT_ADD", "register:40f0:8", ["const:5bb1dc:8", "const:4:8"]]
+ 005bb1dc ["CALL", null, ["callee:00c59860:8"]]
- 005bb1cc bytes 01791a94
+ 005bb1dc bytes a1791a94
~~~


<a id="compare-ae9181084c94764456a6c84c3ee1894c"></a>

### [`005bb1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb1e4.md) → [`005bb1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb1f4.md) FUN_005bb1f4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005bab88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005bab88.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c595f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005bab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bab98.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59880.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bb208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb1e4.md#insn-005bb208) · [`005bb210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb1e4.md#insn-005bb210) · [`005bb284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb1e4.md#insn-005bb284)
- 新版 [`005bb218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb1f4.md#insn-005bb218) · [`005bb220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb1f4.md#insn-005bb220) · [`005bb294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb1f4.md#insn-005bb294)

~~~diff
- 005bb208 ["INT_ADD", "register:40f0:8", ["const:5bb208:8", "const:4:8"]]
- 005bb208 ["CALL", null, ["callee:005bab98:8"]]
+ 005bb218 ["INT_ADD", "register:40f0:8", ["const:5bb218:8", "const:4:8"]]
+ 005bb218 ["CALL", null, ["callee:005bab98:8"]]
- 005bb208 bytes 60feff97
+ 005bb218 bytes 60feff97
- 005bb210 ["INT_ADD", "register:40f0:8", ["const:5bb210:8", "const:4:8"]]
- 005bb210 ["CALL", null, ["callee:00c59880:8"]]
+ 005bb220 ["INT_ADD", "register:40f0:8", ["const:5bb220:8", "const:4:8"]]
+ 005bb220 ["CALL", null, ["callee:00c59880:8"]]
- 005bb210 bytes f8781a94
+ 005bb220 bytes 98791a94
- 005bb284 ["INT_ADD", "register:40f0:8", ["const:5bb284:8", "const:4:8"]]
- 005bb284 ["CALL", null, ["callee:00c59210:8"]]
+ 005bb294 ["INT_ADD", "register:40f0:8", ["const:5bb294:8", "const:4:8"]]
+ 005bb294 ["CALL", null, ["callee:00c59210:8"]]
- 005bb284 bytes 3f771a94
+ 005bb294 bytes df771a94
~~~


<a id="compare-645da8a4d1f628ecc0dbc89d1f1e34e1"></a>

### [`005bb28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb28c.md) → [`005bb29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb29c.md) FUN_005bb29c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005bad48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ba/005bad48.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c591d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 1件 [`005bad58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ba/005bad58.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bb2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb28c.md#insn-005bb2b4) · [`005bb2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb28c.md#insn-005bb2c4) · [`005bb2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb28c.md#insn-005bb2e0)
- 新版 [`005bb2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb29c.md#insn-005bb2c4) · [`005bb2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb29c.md#insn-005bb2d4) · [`005bb2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb29c.md#insn-005bb2f0)

~~~diff
- 005bb2b4 ["INT_ADD", "register:40f0:8", ["const:5bb2b4:8", "const:4:8"]]
- 005bb2b4 ["CALL", null, ["callee:00c59460:8"]]
+ 005bb2c4 ["INT_ADD", "register:40f0:8", ["const:5bb2c4:8", "const:4:8"]]
+ 005bb2c4 ["CALL", null, ["callee:00c59460:8"]]
- 005bb2b4 bytes c7771a94
+ 005bb2c4 bytes 67781a94
- 005bb2c4 ["INT_ADD", "register:40f0:8", ["const:5bb2c4:8", "const:4:8"]]
- 005bb2c4 ["CALL", null, ["callee:00c59470:8"]]
+ 005bb2d4 ["INT_ADD", "register:40f0:8", ["const:5bb2d4:8", "const:4:8"]]
+ 005bb2d4 ["CALL", null, ["callee:00c59470:8"]]
- 005bb2c4 bytes c7771a94
+ 005bb2d4 bytes 67781a94
- 005bb2e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005bb2e0 ["INT_ADD", "register:40f0:8", ["const:5bb2e0:8", "const:4:8"]]
- 005bb2e0 ["CALLIND", null, ["register:0:8"]]
+ 005bb2f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005bb2f0 ["INT_ADD", "register:40f0:8", ["const:5bb2f0:8", "const:4:8"]]
+ 005bb2f0 ["CALLIND", null, ["register:0:8"]]
- 005bb2e0 bytes 00013fd6
+ 005bb2f0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcf2f6c591b464e97bfcc313a8e3d5f5"></a>

### [`005bb358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb358.md) → [`005bb368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb368.md) FUN_005bb368

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bb380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb358.md#insn-005bb380) · [`005bb388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb358.md#insn-005bb388)
- 新版 [`005bb390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb368.md#insn-005bb390) · [`005bb398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb368.md#insn-005bb398)

~~~diff
- 005bb380 ["INT_ADD", "register:40f0:8", ["const:5bb380:8", "const:4:8"]]
- 005bb380 ["CALL", null, ["callee:00c59480:8"]]
+ 005bb390 ["INT_ADD", "register:40f0:8", ["const:5bb390:8", "const:4:8"]]
+ 005bb390 ["CALL", null, ["callee:00c59480:8"]]
- 005bb380 bytes 9c771a94
+ 005bb390 bytes 3c781a94
- 005bb388 ["INT_ADD", "register:40f0:8", ["const:5bb388:8", "const:4:8"]]
- 005bb388 ["CALL", null, ["callee:00c591e0:8"]]
+ 005bb398 ["INT_ADD", "register:40f0:8", ["const:5bb398:8", "const:4:8"]]
+ 005bb398 ["CALL", null, ["callee:00c591e0:8"]]
- 005bb388 bytes f2761a94
+ 005bb398 bytes 92771a94
~~~


<a id="compare-0da1b7efc43d4fc31a404c250f90cb7d"></a>

### [`005bb738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb738.md) → [`005bb748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb748.md) FUN_005bb748

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b29fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29fe4.md) · 呼出先 5件 [`005bb774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb774.md) [`005bbae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bbae8.md) [`005bc304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bc304.md) [`005bc628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bc628.md) [`005bc908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bc908.md)
- 新版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 5件 [`005bb784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb784.md) [`005bbaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bbaf8.md) [`005bc314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc314.md) [`005bc638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc638.md) [`005bc918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc918.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005bb748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb738.md#insn-005bb748) · [`005bb750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb738.md#insn-005bb750) · [`005bb758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb738.md#insn-005bb758)
- 新版 [`005bb758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb748.md#insn-005bb758) · [`005bb760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb748.md#insn-005bb760) · [`005bb768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb748.md#insn-005bb768)

~~~diff
- 005bb748 ["INT_ADD", "register:40f0:8", ["const:5bb748:8", "const:4:8"]]
- 005bb748 ["CALL", null, ["callee:005bb784:8"]]
+ 005bb758 ["INT_ADD", "register:40f0:8", ["const:5bb758:8", "const:4:8"]]
+ 005bb758 ["CALL", null, ["callee:005bb784:8"]]
- 005bb748 bytes 0b000094
+ 005bb758 bytes 0b000094
- 005bb750 ["INT_ADD", "register:40f0:8", ["const:5bb750:8", "const:4:8"]]
- 005bb750 ["CALL", null, ["callee:005bbaf8:8"]]
+ 005bb760 ["INT_ADD", "register:40f0:8", ["const:5bb760:8", "const:4:8"]]
+ 005bb760 ["CALL", null, ["callee:005bbaf8:8"]]
- 005bb750 bytes e6000094
+ 005bb760 bytes e6000094
- 005bb758 ["INT_ADD", "register:40f0:8", ["const:5bb758:8", "const:4:8"]]
- 005bb758 ["CALL", null, ["callee:005bc314:8"]]
+ 005bb768 ["INT_ADD", "register:40f0:8", ["const:5bb768:8", "const:4:8"]]
+ 005bb768 ["CALL", null, ["callee:005bc314:8"]]
- 005bb758 bytes eb020094
+ 005bb768 bytes eb020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-46a75cf15b15c19dca0c36890fb6ee3b"></a>

### [`005c08e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c08e0.md) → [`005c08f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c08f0.md) FUN_005c08f0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 10件 [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`008c6da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c6/008c6da4.md) [`008c8b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c8/008c8b40.md) [`00ad7aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ad7/00ad7aec.md) [`00ad7fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ad7/00ad7fb0.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 10件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`008c710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c7/008c710c.md) [`008c8ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c8/008c8ea8.md) [`00ad7d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad7/00ad7d70.md) [`00ad8234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad8/00ad8234.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c098c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c08e0.md#insn-005c098c) · [`005c09c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c08e0.md#insn-005c09c8) · [`005c0a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c08e0.md#insn-005c0a34)
- 新版 [`005c099c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c08f0.md#insn-005c099c) · [`005c09d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c08f0.md#insn-005c09d8) · [`005c0a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c08f0.md#insn-005c0a44)

~~~diff
- 005c098c ["INT_ADD", "register:40f0:8", ["const:5c098c:8", "const:4:8"]]
- 005c098c ["CALL", null, ["callee:00c591c0:8"]]
+ 005c099c ["INT_ADD", "register:40f0:8", ["const:5c099c:8", "const:4:8"]]
+ 005c099c ["CALL", null, ["callee:00c591c0:8"]]
- 005c098c bytes 69611a94
+ 005c099c bytes 09621a94
- 005c09c8 ["INT_ADD", "register:40f0:8", ["const:5c09c8:8", "const:4:8"]]
- 005c09c8 ["CALL", null, ["callee:0043bf14:8"]]
+ 005c09d8 ["INT_ADD", "register:40f0:8", ["const:5c09d8:8", "const:4:8"]]
+ 005c09d8 ["CALL", null, ["callee:0043bf14:8"]]
- 005c09c8 bytes 4fedf997
+ 005c09d8 bytes 4fedf997
- 005c0a34 ["INT_ADD", "register:40f0:8", ["const:5c0a34:8", "const:4:8"]]
- 005c0a34 ["CALL", null, ["callee:00c591c0:8"]]
+ 005c0a44 ["INT_ADD", "register:40f0:8", ["const:5c0a44:8", "const:4:8"]]
+ 005c0a44 ["CALL", null, ["callee:00c591c0:8"]]
- 005c0a34 bytes 3f611a94
+ 005c0a44 bytes df611a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce89c9a1fc9bcbfe92f200593f5620a2"></a>

### [`005c0f54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c0f54.md) → [`005c0f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f64.md) FUN_005c0f64

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 1件 [`005c426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 1件 [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c0f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c0f54.md#insn-005c0f6c)
- 新版 [`005c0f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f64.md#insn-005c0f7c)

~~~diff
- 005c0f6c ["INT_ADD", "register:40f0:8", ["const:5c0f6c:8", "const:4:8"]]
- 005c0f6c ["CALL", null, ["callee:005c427c:8"]]
+ 005c0f7c ["INT_ADD", "register:40f0:8", ["const:5c0f7c:8", "const:4:8"]]
+ 005c0f7c ["CALL", null, ["callee:005c427c:8"]]
- 005c0f6c bytes c00c0094
+ 005c0f7c bytes c00c0094
~~~


<a id="compare-dfd87606a848eac645fc78852ec20444"></a>

### [`005c0f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c0f88.md) → [`005c0f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md) FUN_005c0f98

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 9件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00480478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480478.md) [`004804d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/004804d8.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 9件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c0fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c0f88.md#insn-005c0fbc) · [`005c0fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c0f88.md#insn-005c0fd0) · [`005c1008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c0f88.md#insn-005c1008)
- 新版 [`005c0fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md#insn-005c0fcc) · [`005c0fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md#insn-005c0fe0) · [`005c1018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md#insn-005c1018)

~~~diff
- 005c0fbc ["INT_ADD", "register:40f0:8", ["const:5c0fbc:8", "const:4:8"]]
- 005c0fbc ["CALL", null, ["callee:005c427c:8"]]
+ 005c0fcc ["INT_ADD", "register:40f0:8", ["const:5c0fcc:8", "const:4:8"]]
+ 005c0fcc ["CALL", null, ["callee:005c427c:8"]]
- 005c0fbc bytes ac0c0094
+ 005c0fcc bytes ac0c0094
- 005c0fd0 ["INT_ADD", "register:40f0:8", ["const:5c0fd0:8", "const:4:8"]]
- 005c0fd0 ["CALL", null, ["callee:00480488:8"]]
+ 005c0fe0 ["INT_ADD", "register:40f0:8", ["const:5c0fe0:8", "const:4:8"]]
+ 005c0fe0 ["CALL", null, ["callee:00480488:8"]]
- 005c0fd0 bytes 2afdfa97
+ 005c0fe0 bytes 2afdfa97
- 005c1008 ["INT_ADD", "register:40f0:8", ["const:5c1008:8", "const:4:8"]]
- 005c1008 ["CALL", null, ["callee:00480488:8"]]
+ 005c1018 ["INT_ADD", "register:40f0:8", ["const:5c1018:8", "const:4:8"]]
+ 005c1018 ["CALL", null, ["callee:00480488:8"]]
- 005c1008 bytes 1cfdfa97
+ 005c1018 bytes 1cfdfa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73f42c7b9185e785c0d8096737e02f6c"></a>

### [`005c11b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c11b4.md) → [`005c11c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md) FUN_005c11c4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 2件 [`00480e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480e98.md) [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c11dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c11b4.md#insn-005c11dc) · [`005c1214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c11b4.md#insn-005c1214) · [`005c1228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c11b4.md#insn-005c1228)
- 新版 [`005c11ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md#insn-005c11ec) · [`005c1224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md#insn-005c1224) · [`005c1238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c11c4.md#insn-005c1238)

~~~diff
- 005c11dc ["INT_ADD", "register:40f0:8", ["const:5c11dc:8", "const:4:8"]]
- 005c11dc ["CALL", null, ["callee:00480ea8:8"]]
+ 005c11ec ["INT_ADD", "register:40f0:8", ["const:5c11ec:8", "const:4:8"]]
+ 005c11ec ["CALL", null, ["callee:00480ea8:8"]]
- 005c11dc bytes 2ffffa97
+ 005c11ec bytes 2ffffa97
- 005c1214 ["INT_ADD", "register:40f0:8", ["const:5c1214:8", "const:4:8"]]
- 005c1214 ["CALL", null, ["callee:00480ea8:8"]]
+ 005c1224 ["INT_ADD", "register:40f0:8", ["const:5c1224:8", "const:4:8"]]
+ 005c1224 ["CALL", null, ["callee:00480ea8:8"]]
- 005c1214 bytes 21fffa97
+ 005c1224 bytes 21fffa97
- 005c1228 ["INT_ADD", "register:40f0:8", ["const:5c1228:8", "const:4:8"]]
- 005c1228 ["CALL", null, ["callee:00480ea8:8"]]
+ 005c1238 ["INT_ADD", "register:40f0:8", ["const:5c1238:8", "const:4:8"]]
+ 005c1238 ["CALL", null, ["callee:00480ea8:8"]]
- 005c1228 bytes 1cfffa97
+ 005c1238 bytes 1cfffa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-201e125e14a379fa374b0663f9a4b241"></a>

### [`005c127c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c127c.md) → [`005c128c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c128c.md) FUN_005c128c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ad19bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ad1/00ad19bc.md) · 呼出先 13件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`005c1740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1740.md) [`00744198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00744/00744198.md)
- 新版 呼出元 1件 [`00ad1c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad1/00ad1c40.md) · 呼出先 13件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`005c1750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1750.md) [`007441a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/007441a4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c1330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c127c.md#insn-005c1330) · [`005c13e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c127c.md#insn-005c13e0) · [`005c1408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c127c.md#insn-005c1408)
- 新版 [`005c1340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c128c.md#insn-005c1340) · [`005c13f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c128c.md#insn-005c13f0) · [`005c1418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c128c.md#insn-005c1418)

~~~diff
- 005c1330 ["INT_ADD", "register:40f0:8", ["const:5c1330:8", "const:4:8"]]
- 005c1330 ["CALL", null, ["callee:00852654:8"]]
+ 005c1340 ["INT_ADD", "register:40f0:8", ["const:5c1340:8", "const:4:8"]]
+ 005c1340 ["CALL", null, ["callee:00852654:8"]]
- 005c1330 bytes 73440a94
+ 005c1340 bytes c5440a94
- 005c13e0 ["INT_ADD", "register:40f0:8", ["const:5c13e0:8", "const:4:8"]]
- 005c13e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005c13f0 ["INT_ADD", "register:40f0:8", ["const:5c13f0:8", "const:4:8"]]
+ 005c13f0 ["CALL", null, ["callee:00c591c0:8"]]
- 005c13e0 bytes d45e1a94
+ 005c13f0 bytes 745f1a94
- 005c1408 ["INT_ADD", "register:40f0:8", ["const:5c1408:8", "const:4:8"]]
- 005c1408 ["CALL", null, ["callee:00c59330:8"]]
+ 005c1418 ["INT_ADD", "register:40f0:8", ["const:5c1418:8", "const:4:8"]]
+ 005c1418 ["CALL", null, ["callee:00c59330:8"]]
- 005c1408 bytes 265f1a94
+ 005c1418 bytes c65f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8aeea7f384f73e99215198b2ff7bdb0"></a>

### [`005c1740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1740.md) → [`005c1750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1750.md) FUN_005c1750

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005c127c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c127c.md) [`00ad7fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ad7/00ad7fb0.md) [`00aed9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aed/00aed9f0.md) · 呼出先 8件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`005c128c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c128c.md) [`00ad8234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad8/00ad8234.md) [`00aedc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aed/00aedc74.md) · 呼出先 8件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c17c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1740.md#insn-005c17c4) · [`005c1800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1740.md#insn-005c1800) · [`005c185c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1740.md#insn-005c185c)
- 新版 [`005c17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1750.md#insn-005c17d4) · [`005c1810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1750.md#insn-005c1810) · [`005c186c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1750.md#insn-005c186c)

~~~diff
- 005c17c4 ["INT_ADD", "register:40f0:8", ["const:5c17c4:8", "const:4:8"]]
- 005c17c4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005c17d4 ["INT_ADD", "register:40f0:8", ["const:5c17d4:8", "const:4:8"]]
+ 005c17d4 ["CALL", null, ["callee:00c591c0:8"]]
- 005c17c4 bytes db5d1a94
+ 005c17d4 bytes 7b5e1a94
- 005c1800 ["INT_ADD", "register:40f0:8", ["const:5c1800:8", "const:4:8"]]
- 005c1800 ["CALL", null, ["callee:0043bf14:8"]]
+ 005c1810 ["INT_ADD", "register:40f0:8", ["const:5c1810:8", "const:4:8"]]
+ 005c1810 ["CALL", null, ["callee:0043bf14:8"]]
- 005c1800 bytes c1e9f997
+ 005c1810 bytes c1e9f997
- 005c185c ["INT_ADD", "register:40f0:8", ["const:5c185c:8", "const:4:8"]]
- 005c185c ["CALL", null, ["callee:00c591c0:8"]]
+ 005c186c ["INT_ADD", "register:40f0:8", ["const:5c186c:8", "const:4:8"]]
+ 005c186c ["CALL", null, ["callee:00c591c0:8"]]
- 005c185c bytes b55d1a94
+ 005c186c bytes 555e1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-791f9c1c50f16afd611ae248c1e87078"></a>

### [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) → [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) FUN_005c1b9c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 155件 [`005bbae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bbae8.md) [`005bc908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bc908.md) [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`005c1bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1bd0.md) · 呼出先 2件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 155件 [`005bbaf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bbaf8.md) [`005bc918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bc918.md) [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c1bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md#insn-005c1bac) · [`005c1bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md#insn-005c1bb8)
- 新版 [`005c1bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md#insn-005c1bbc) · [`005c1bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md#insn-005c1bc8)

~~~diff
- 005c1bac ["INT_ADD", "register:40f0:8", ["const:5c1bac:8", "const:4:8"]]
- 005c1bac ["CALL", null, ["local:b0:8"]]
+ 005c1bbc ["INT_ADD", "register:40f0:8", ["const:5c1bbc:8", "const:4:8"]]
+ 005c1bbc ["CALL", null, ["local:b0:8"]]
- 005c1bac bytes f8ffff97
+ 005c1bbc bytes f8ffff97
- 005c1bb8 ["INT_ADD", "register:40f0:8", ["const:5c1bb8:8", "const:4:8"]]
- 005c1bb8 ["CALL", null, ["local:b0:8"]]
+ 005c1bc8 ["INT_ADD", "register:40f0:8", ["const:5c1bc8:8", "const:4:8"]]
+ 005c1bc8 ["CALL", null, ["local:b0:8"]]
- 005c1bb8 bytes f5ffff97
+ 005c1bc8 bytes f5ffff97
~~~


<a id="compare-051601fb31a1c29790e305666ab3b7d7"></a>

### [`005c1bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1bd0.md) → [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) FUN_005c1be0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 15件 [`005bb774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bb/005bb774.md) [`005c1bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1bd0.md) [`007bea00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007bea00.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`00840888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00840/00840888.md) · 呼出先 3件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`005c1bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1bd0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 15件 [`005bb784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bb/005bb784.md) [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`008409e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008409e0.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c1bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1bd0.md#insn-005c1bf0) · [`005c1bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1bd0.md#insn-005c1bfc) · [`005c1c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1bd0.md#insn-005c1c08)
- 新版 [`005c1c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md#insn-005c1c00) · [`005c1c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md#insn-005c1c0c) · [`005c1c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md#insn-005c1c18)

~~~diff
- 005c1bf0 ["INT_ADD", "register:40f0:8", ["const:5c1bf0:8", "const:4:8"]]
- 005c1bf0 ["CALL", null, ["local:b0:8"]]
+ 005c1c00 ["INT_ADD", "register:40f0:8", ["const:5c1c00:8", "const:4:8"]]
+ 005c1c00 ["CALL", null, ["local:b0:8"]]
- 005c1bf0 bytes f8ffff97
+ 005c1c00 bytes f8ffff97
- 005c1bfc ["INT_ADD", "register:40f0:8", ["const:5c1bfc:8", "const:4:8"]]
- 005c1bfc ["CALL", null, ["local:b0:8"]]
+ 005c1c0c ["INT_ADD", "register:40f0:8", ["const:5c1c0c:8", "const:4:8"]]
+ 005c1c0c ["CALL", null, ["local:b0:8"]]
- 005c1bfc bytes f5ffff97
+ 005c1c0c bytes f5ffff97
- 005c1c08 ["INT_ADD", "register:40f0:8", ["const:5c1c08:8", "const:4:8"]]
- 005c1c08 ["CALL", null, ["callee:005c1b9c:8"]]
+ 005c1c18 ["INT_ADD", "register:40f0:8", ["const:5c1c18:8", "const:4:8"]]
+ 005c1c18 ["CALL", null, ["callee:005c1b9c:8"]]
- 005c1c08 bytes e1ffff97
+ 005c1c18 bytes e1ffff97
~~~


<a id="compare-e191e9ec613d959c365487a99a9a5015"></a>

### [`005c1c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1c34.md) → [`005c1c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1c44.md) FUN_005c1c44

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`00684bec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00684/00684bec.md) [`007439f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00743/007439f8.md) [`00744880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00744/00744880.md) [`007bea00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007bea00.md) · 呼出先 2件 [`005c1dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1dec.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 9件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`00684bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00684/00684bfc.md) [`00743a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00743/00743a04.md) [`0074488c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/0074488c.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 2件 [`005c1dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1dfc.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c1d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1c34.md#insn-005c1d7c) · [`005c1db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1c34.md#insn-005c1db0) · [`005c1de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1c34.md#insn-005c1de8)
- 新版 [`005c1d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1c44.md#insn-005c1d8c) · [`005c1dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1c44.md#insn-005c1dc0) · [`005c1df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1c44.md#insn-005c1df8)

~~~diff
- 005c1d7c ["INT_ADD", "register:40f0:8", ["const:5c1d7c:8", "const:4:8"]]
- 005c1d7c ["CALL", null, ["callee:005c1dfc:8"]]
+ 005c1d8c ["INT_ADD", "register:40f0:8", ["const:5c1d8c:8", "const:4:8"]]
+ 005c1d8c ["CALL", null, ["callee:005c1dfc:8"]]
- 005c1d7c bytes 1c000094
+ 005c1d8c bytes 1c000094
- 005c1db0 ["INT_ADD", "register:40f0:8", ["const:5c1db0:8", "const:4:8"]]
- 005c1db0 ["CALL", null, ["callee:005c1dfc:8"]]
+ 005c1dc0 ["INT_ADD", "register:40f0:8", ["const:5c1dc0:8", "const:4:8"]]
+ 005c1dc0 ["CALL", null, ["callee:005c1dfc:8"]]
- 005c1db0 bytes 0f000094
+ 005c1dc0 bytes 0f000094
- 005c1de8 ["INT_ADD", "register:40f0:8", ["const:5c1de8:8", "const:4:8"]]
- 005c1de8 ["CALL", null, ["callee:00c59210:8"]]
+ 005c1df8 ["INT_ADD", "register:40f0:8", ["const:5c1df8:8", "const:4:8"]]
+ 005c1df8 ["CALL", null, ["callee:00c59210:8"]]
- 005c1de8 bytes 665c1a94
+ 005c1df8 bytes 065d1a94
~~~


<a id="compare-0f3e02760fae26c2d48694fa6e01b561"></a>

### [`005c1fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md) → [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) FUN_005c1ff0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 19件 [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`005c1fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md) [`00675f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00675/00675f38.md) [`00675f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00675/00675f84.md) [`007346a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00734/007346a8.md) · 呼出先 2件 [`005c1fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 19件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`00675f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00675/00675f48.md) [`00675f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00675/00675f94.md) [`007346b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00734/007346b4.md) · 呼出先 2件 [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md#insn-005c2000) · [`005c200c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md#insn-005c200c)
- 新版 [`005c2010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md#insn-005c2010) · [`005c201c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md#insn-005c201c)

~~~diff
- 005c2000 ["INT_ADD", "register:40f0:8", ["const:5c2000:8", "const:4:8"]]
- 005c2000 ["CALL", null, ["local:b0:8"]]
+ 005c2010 ["INT_ADD", "register:40f0:8", ["const:5c2010:8", "const:4:8"]]
+ 005c2010 ["CALL", null, ["local:b0:8"]]
- 005c2000 bytes f8ffff97
+ 005c2010 bytes f8ffff97
- 005c200c ["INT_ADD", "register:40f0:8", ["const:5c200c:8", "const:4:8"]]
- 005c200c ["CALL", null, ["local:b0:8"]]
+ 005c201c ["INT_ADD", "register:40f0:8", ["const:5c201c:8", "const:4:8"]]
+ 005c201c ["CALL", null, ["local:b0:8"]]
- 005c200c bytes f5ffff97
+ 005c201c bytes f5ffff97
~~~


<a id="compare-8f496296b6dd86813b20a4c54fd92f50"></a>

### [`005c2024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2024.md) → [`005c2034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2034.md) FUN_005c2034

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`005c2024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2024.md) · 呼出先 2件 [`005c2024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2024.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c2034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2034.md) · 呼出先 2件 [`005c2034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2034.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2024.md#insn-005c2040) · [`005c204c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2024.md#insn-005c204c) · [`005c205c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2024.md#insn-005c205c)
- 新版 [`005c2050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2034.md#insn-005c2050) · [`005c205c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2034.md#insn-005c205c) · [`005c206c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2034.md#insn-005c206c)

~~~diff
- 005c2040 ["INT_ADD", "register:40f0:8", ["const:5c2040:8", "const:4:8"]]
- 005c2040 ["CALL", null, ["local:b0:8"]]
+ 005c2050 ["INT_ADD", "register:40f0:8", ["const:5c2050:8", "const:4:8"]]
+ 005c2050 ["CALL", null, ["local:b0:8"]]
- 005c2040 bytes f9ffff97
+ 005c2050 bytes f9ffff97
- 005c204c ["INT_ADD", "register:40f0:8", ["const:5c204c:8", "const:4:8"]]
- 005c204c ["CALL", null, ["local:b0:8"]]
+ 005c205c ["INT_ADD", "register:40f0:8", ["const:5c205c:8", "const:4:8"]]
+ 005c205c ["CALL", null, ["local:b0:8"]]
- 005c204c bytes f6ffff97
+ 005c205c bytes f6ffff97
- 005c205c ["INT_ADD", "register:40f0:8", ["const:5c205c:8", "const:4:8"]]
- 005c205c ["CALL", null, ["callee:00c591e0:8"]]
+ 005c206c ["INT_ADD", "register:40f0:8", ["const:5c206c:8", "const:4:8"]]
+ 005c206c ["CALL", null, ["callee:00c591e0:8"]]
- 005c205c bytes bd5b1a94
+ 005c206c bytes 5d5c1a94
~~~


<a id="compare-c7d21334da76c778a14efb2379f0bea6"></a>

### [`005c2074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2074.md) → [`005c2084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2084.md) FUN_005c2084

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`005c2074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2074.md) · 呼出先 2件 [`005c2074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2074.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c2084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2084.md) · 呼出先 2件 [`005c2084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2084.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2074.md#insn-005c2094) · [`005c20a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2074.md#insn-005c20a0)
- 新版 [`005c20a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2084.md#insn-005c20a4) · [`005c20b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2084.md#insn-005c20b0)

~~~diff
- 005c2094 ["INT_ADD", "register:40f0:8", ["const:5c2094:8", "const:4:8"]]
- 005c2094 ["CALL", null, ["local:b0:8"]]
+ 005c20a4 ["INT_ADD", "register:40f0:8", ["const:5c20a4:8", "const:4:8"]]
+ 005c20a4 ["CALL", null, ["local:b0:8"]]
- 005c2094 bytes f8ffff97
+ 005c20a4 bytes f8ffff97
- 005c20a0 ["INT_ADD", "register:40f0:8", ["const:5c20a0:8", "const:4:8"]]
- 005c20a0 ["CALL", null, ["local:b0:8"]]
+ 005c20b0 ["INT_ADD", "register:40f0:8", ["const:5c20b0:8", "const:4:8"]]
+ 005c20b0 ["CALL", null, ["local:b0:8"]]
- 005c20a0 bytes f5ffff97
+ 005c20b0 bytes f5ffff97
~~~


<a id="compare-52d5dfe5a9533fa0ce4a62ea0d33391d"></a>

### [`005c20e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20e0.md) → [`005c20f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20f0.md) FUN_005c20f0

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`005c20e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20e0.md) · 呼出先 5件 [`005c20e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20e0.md) [`005c2980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2980.md) [`005c2aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2aa4.md) [`005c2cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2cfc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c20f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20f0.md) · 呼出先 5件 [`005c20f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20f0.md) [`005c2990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2990.md) [`005c2ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2ab4.md) [`005c2d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2d0c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c21a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20e0.md#insn-005c21a8) · [`005c21cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20e0.md#insn-005c21cc) · [`005c21dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20e0.md#insn-005c21dc)
- 新版 [`005c21b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20f0.md#insn-005c21b8) · [`005c21dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20f0.md#insn-005c21dc) · [`005c21ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20f0.md#insn-005c21ec)

~~~diff
- 005c21a8 ["INT_ADD", "register:40f0:8", ["const:5c21a8:8", "const:4:8"]]
- 005c21a8 ["CALL", null, ["callee:005c2990:8"]]
+ 005c21b8 ["INT_ADD", "register:40f0:8", ["const:5c21b8:8", "const:4:8"]]
+ 005c21b8 ["CALL", null, ["callee:005c2990:8"]]
- 005c21a8 bytes f6010094
+ 005c21b8 bytes f6010094
- 005c21cc ["INT_ADD", "register:40f0:8", ["const:5c21cc:8", "const:4:8"]]
- 005c21cc ["CALL", null, ["callee:005c2990:8"]]
+ 005c21dc ["INT_ADD", "register:40f0:8", ["const:5c21dc:8", "const:4:8"]]
+ 005c21dc ["CALL", null, ["callee:005c2990:8"]]
- 005c21cc bytes ed010094
+ 005c21dc bytes ed010094
- 005c21dc ["INT_ADD", "register:40f0:8", ["const:5c21dc:8", "const:4:8"]]
- 005c21dc ["CALL", null, ["callee:005c2990:8"]]
+ 005c21ec ["INT_ADD", "register:40f0:8", ["const:5c21ec:8", "const:4:8"]]
+ 005c21ec ["CALL", null, ["callee:005c2990:8"]]
- 005c21dc bytes e9010094
+ 005c21ec bytes e9010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a77ecec123f4d9f9eac388e589dd12d8"></a>

### [`005c2aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2aa4.md) → [`005c2ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2ab4.md) FUN_005c2ab4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005c20e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20e0.md) · 呼出先 2件 [`005c2980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2980.md) [`005c2cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2cfc.md)
- 新版 呼出元 1件 [`005c20f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20f0.md) · 呼出先 2件 [`005c2990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2990.md) [`005c2d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2d0c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2aa4.md#insn-005c2b4c) · [`005c2c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2aa4.md#insn-005c2c0c) · [`005c2c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2aa4.md#insn-005c2c28)
- 新版 [`005c2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2ab4.md#insn-005c2b5c) · [`005c2c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2ab4.md#insn-005c2c1c) · [`005c2c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2ab4.md#insn-005c2c38)

~~~diff
- 005c2b4c ["INT_ADD", "register:40f0:8", ["const:5c2b4c:8", "const:4:8"]]
- 005c2b4c ["CALL", null, ["callee:005c2d0c:8"]]
+ 005c2b5c ["INT_ADD", "register:40f0:8", ["const:5c2b5c:8", "const:4:8"]]
+ 005c2b5c ["CALL", null, ["callee:005c2d0c:8"]]
- 005c2b4c bytes 6c000094
+ 005c2b5c bytes 6c000094
- 005c2c0c ["INT_ADD", "register:40f0:8", ["const:5c2c0c:8", "const:4:8"]]
- 005c2c0c ["CALL", null, ["callee:005c2990:8"]]
+ 005c2c1c ["INT_ADD", "register:40f0:8", ["const:5c2c1c:8", "const:4:8"]]
+ 005c2c1c ["CALL", null, ["callee:005c2990:8"]]
- 005c2c0c bytes 5dffff97
+ 005c2c1c bytes 5dffff97
- 005c2c28 ["INT_ADD", "register:40f0:8", ["const:5c2c28:8", "const:4:8"]]
- 005c2c28 ["CALL", null, ["callee:005c2990:8"]]
+ 005c2c38 ["INT_ADD", "register:40f0:8", ["const:5c2c38:8", "const:4:8"]]
+ 005c2c38 ["CALL", null, ["callee:005c2990:8"]]
- 005c2c28 bytes 56ffff97
+ 005c2c38 bytes 56ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac603812794c91d1fa6ad5acb5ed3fdb"></a>

### [`005c2cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2cfc.md) → [`005c2d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2d0c.md) FUN_005c2d0c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005c20e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c20e0.md) [`005c2aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2aa4.md) · 呼出先 1件 [`005c2980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2980.md)
- 新版 呼出元 2件 [`005c20f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c20f0.md) [`005c2ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2ab4.md) · 呼出先 1件 [`005c2990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2cfc.md#insn-005c2d1c)
- 新版 [`005c2d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2d0c.md#insn-005c2d2c)

~~~diff
- 005c2d1c ["INT_ADD", "register:40f0:8", ["const:5c2d1c:8", "const:4:8"]]
- 005c2d1c ["CALL", null, ["callee:005c2990:8"]]
+ 005c2d2c ["INT_ADD", "register:40f0:8", ["const:5c2d2c:8", "const:4:8"]]
+ 005c2d2c ["CALL", null, ["callee:005c2990:8"]]
- 005c2d1c bytes 19ffff97
+ 005c2d2c bytes 19ffff97
~~~


<a id="compare-88f7a21b5c1ce414478ceecd1245344b"></a>

### [`005c2df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2df0.md) → [`005c2e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e00.md) FUN_005c2e00

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`005c2df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2df0.md) · 呼出先 2件 [`005c2df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2df0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c2e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e00.md) · 呼出先 2件 [`005c2e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e00.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2df0.md#insn-005c2e0c) · [`005c2e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2df0.md#insn-005c2e18) · [`005c2e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2df0.md#insn-005c2e28)
- 新版 [`005c2e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e00.md#insn-005c2e1c) · [`005c2e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e00.md#insn-005c2e28) · [`005c2e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e00.md#insn-005c2e38)

~~~diff
- 005c2e0c ["INT_ADD", "register:40f0:8", ["const:5c2e0c:8", "const:4:8"]]
- 005c2e0c ["CALL", null, ["local:b0:8"]]
+ 005c2e1c ["INT_ADD", "register:40f0:8", ["const:5c2e1c:8", "const:4:8"]]
+ 005c2e1c ["CALL", null, ["local:b0:8"]]
- 005c2e0c bytes f9ffff97
+ 005c2e1c bytes f9ffff97
- 005c2e18 ["INT_ADD", "register:40f0:8", ["const:5c2e18:8", "const:4:8"]]
- 005c2e18 ["CALL", null, ["local:b0:8"]]
+ 005c2e28 ["INT_ADD", "register:40f0:8", ["const:5c2e28:8", "const:4:8"]]
+ 005c2e28 ["CALL", null, ["local:b0:8"]]
- 005c2e18 bytes f6ffff97
+ 005c2e28 bytes f6ffff97
- 005c2e28 ["INT_ADD", "register:40f0:8", ["const:5c2e28:8", "const:4:8"]]
- 005c2e28 ["CALL", null, ["callee:00c591e0:8"]]
+ 005c2e38 ["INT_ADD", "register:40f0:8", ["const:5c2e38:8", "const:4:8"]]
+ 005c2e38 ["CALL", null, ["callee:00c591e0:8"]]
- 005c2e28 bytes 4a581a94
+ 005c2e38 bytes ea581a94
~~~


<a id="compare-f0016c90526c4b4830ae5a53e03664f2"></a>

### [`005c2e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e40.md) → [`005c2e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md) FUN_005c2e50

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`005c2e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e40.md) · 呼出先 2件 [`005c2e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e40.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c2e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md) · 呼出先 2件 [`005c2e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e40.md#insn-005c2e60) · [`005c2e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e40.md#insn-005c2e6c)
- 新版 [`005c2e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md#insn-005c2e70) · [`005c2e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e50.md#insn-005c2e7c)

~~~diff
- 005c2e60 ["INT_ADD", "register:40f0:8", ["const:5c2e60:8", "const:4:8"]]
- 005c2e60 ["CALL", null, ["local:b0:8"]]
+ 005c2e70 ["INT_ADD", "register:40f0:8", ["const:5c2e70:8", "const:4:8"]]
+ 005c2e70 ["CALL", null, ["local:b0:8"]]
- 005c2e60 bytes f8ffff97
+ 005c2e70 bytes f8ffff97
- 005c2e6c ["INT_ADD", "register:40f0:8", ["const:5c2e6c:8", "const:4:8"]]
- 005c2e6c ["CALL", null, ["local:b0:8"]]
+ 005c2e7c ["INT_ADD", "register:40f0:8", ["const:5c2e7c:8", "const:4:8"]]
+ 005c2e7c ["CALL", null, ["local:b0:8"]]
- 005c2e6c bytes f5ffff97
+ 005c2e7c bytes f5ffff97
~~~


<a id="compare-c93733b88e9732e5d7050612b271b1e5"></a>

### [`005c2e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md) → [`005c2e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md) FUN_005c2e94

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005bcbbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005bc/005bcbbc.md) [`005c2e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md) · 呼出先 7件 [`005c2e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md) [`005c3b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3b28.md) [`005c3ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3ce8.md) [`005c3eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3eb4.md) [`005c410c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c410c.md)
- 新版 呼出元 2件 [`005bcbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005bc/005bcbcc.md) [`005c2e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md) · 呼出先 7件 [`005c2e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md) [`005c3b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3b38.md) [`005c3cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3cf8.md) [`005c3ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3ec4.md) [`005c411c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c411c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c2f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md#insn-005c2f38) · [`005c2f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md#insn-005c2f5c) · [`005c2f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md#insn-005c2f74)
- 新版 [`005c2f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md#insn-005c2f48) · [`005c2f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md#insn-005c2f6c) · [`005c2f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md#insn-005c2f84)

~~~diff
- 005c2f38 ["INT_ADD", "register:40f0:8", ["const:5c2f38:8", "const:4:8"]]
- 005c2f38 ["CALL", null, ["callee:005c3cf8:8"]]
+ 005c2f48 ["INT_ADD", "register:40f0:8", ["const:5c2f48:8", "const:4:8"]]
+ 005c2f48 ["CALL", null, ["callee:005c3cf8:8"]]
- 005c2f38 bytes 6c030094
+ 005c2f48 bytes 6c030094
- 005c2f5c ["INT_ADD", "register:40f0:8", ["const:5c2f5c:8", "const:4:8"]]
- 005c2f5c ["CALL", null, ["callee:005c3cf8:8"]]
+ 005c2f6c ["INT_ADD", "register:40f0:8", ["const:5c2f6c:8", "const:4:8"]]
+ 005c2f6c ["CALL", null, ["callee:005c3cf8:8"]]
- 005c2f5c bytes 63030094
+ 005c2f6c bytes 63030094
- 005c2f74 ["INT_ADD", "register:40f0:8", ["const:5c2f74:8", "const:4:8"]]
- 005c2f74 ["CALL", null, ["callee:005c3cf8:8"]]
+ 005c2f84 ["INT_ADD", "register:40f0:8", ["const:5c2f84:8", "const:4:8"]]
+ 005c2f84 ["CALL", null, ["callee:005c3cf8:8"]]
- 005c2f74 bytes 5d030094
+ 005c2f84 bytes 5d030094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab1e2da9e53ac8497738bc31470e4103"></a>

### [`005c3b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3b28.md) → [`005c3b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3b38.md) FUN_005c3b38

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005c2e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md) [`005c3eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3eb4.md) · 呼出先 3件 [`005c410c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c410c.md) [`00665200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00665/00665200.md) [`00b010e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b01/00b010e4.md)
- 新版 呼出元 2件 [`005c2e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md) [`005c3ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3ec4.md) · 呼出先 3件 [`005c411c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c411c.md) [`00665210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/00665210.md) [`00b01368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b01/00b01368.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c3b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3b28.md#insn-005c3b5c) · [`005c3b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3b28.md#insn-005c3b6c) · [`005c3b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3b28.md#insn-005c3b80)
- 新版 [`005c3b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3b38.md#insn-005c3b6c) · [`005c3b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3b38.md#insn-005c3b7c) · [`005c3b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3b38.md#insn-005c3b90)

~~~diff
- 005c3b5c ["INT_ADD", "register:40f0:8", ["const:5c3b5c:8", "const:4:8"]]
- 005c3b5c ["CALL", null, ["callee:005c411c:8"]]
+ 005c3b6c ["INT_ADD", "register:40f0:8", ["const:5c3b6c:8", "const:4:8"]]
+ 005c3b6c ["CALL", null, ["callee:005c411c:8"]]
- 005c3b5c bytes 6c010094
+ 005c3b6c bytes 6c010094
- 005c3b6c ["INT_ADD", "register:40f0:8", ["const:5c3b6c:8", "const:4:8"]]
- 005c3b6c ["CALL", null, ["callee:00665210:8"]]
+ 005c3b7c ["INT_ADD", "register:40f0:8", ["const:5c3b7c:8", "const:4:8"]]
+ 005c3b7c ["CALL", null, ["callee:00665210:8"]]
- 005c3b6c bytes a5850294
+ 005c3b7c bytes a5850294
- 005c3b80 ["INT_ADD", "register:40f0:8", ["const:5c3b80:8", "const:4:8"]]
- 005c3b80 ["CALL", null, ["callee:00b01368:8"]]
+ 005c3b90 ["INT_ADD", "register:40f0:8", ["const:5c3b90:8", "const:4:8"]]
+ 005c3b90 ["CALL", null, ["callee:00b01368:8"]]
- 005c3b80 bytes 59f51494
+ 005c3b90 bytes f6f51494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b7996b11a29427ca6153e3a030b0f45"></a>

### [`005c3ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3ce8.md) → [`005c3cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3cf8.md) FUN_005c3cf8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005c2e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md) [`005c3eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3eb4.md) [`005c410c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c410c.md) · 呼出先 2件 [`00665200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00665/00665200.md) [`00b010e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b01/00b010e4.md)
- 新版 呼出元 3件 [`005c2e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md) [`005c3ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3ec4.md) [`005c411c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c411c.md) · 呼出先 2件 [`00665210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/00665210.md) [`00b01368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b01/00b01368.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c3d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3ce8.md#insn-005c3d1c) · [`005c3d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3ce8.md#insn-005c3d30) · [`005c3d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3ce8.md#insn-005c3d3c)
- 新版 [`005c3d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3cf8.md#insn-005c3d2c) · [`005c3d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3cf8.md#insn-005c3d40) · [`005c3d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3cf8.md#insn-005c3d4c)

~~~diff
- 005c3d1c ["INT_ADD", "register:40f0:8", ["const:5c3d1c:8", "const:4:8"]]
- 005c3d1c ["CALL", null, ["callee:00665210:8"]]
+ 005c3d2c ["INT_ADD", "register:40f0:8", ["const:5c3d2c:8", "const:4:8"]]
+ 005c3d2c ["CALL", null, ["callee:00665210:8"]]
- 005c3d1c bytes 39850294
+ 005c3d2c bytes 39850294
- 005c3d30 ["INT_ADD", "register:40f0:8", ["const:5c3d30:8", "const:4:8"]]
- 005c3d30 ["CALL", null, ["callee:00b01368:8"]]
+ 005c3d40 ["INT_ADD", "register:40f0:8", ["const:5c3d40:8", "const:4:8"]]
+ 005c3d40 ["CALL", null, ["callee:00b01368:8"]]
- 005c3d30 bytes edf41494
+ 005c3d40 bytes 8af51494
- 005c3d3c ["INT_ADD", "register:40f0:8", ["const:5c3d3c:8", "const:4:8"]]
- 005c3d3c ["CALL", null, ["callee:00665210:8"]]
+ 005c3d4c ["INT_ADD", "register:40f0:8", ["const:5c3d4c:8", "const:4:8"]]
+ 005c3d4c ["CALL", null, ["callee:00665210:8"]]
- 005c3d3c bytes 31850294
+ 005c3d4c bytes 31850294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-80fd4e3dae9274c8587dc55913aab5bc"></a>

### [`005c3eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3eb4.md) → [`005c3ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3ec4.md) FUN_005c3ec4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005c2e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md) · 呼出先 5件 [`005c3b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3b28.md) [`005c3ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3ce8.md) [`005c410c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c410c.md) [`00665200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00665/00665200.md) [`00b010e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b01/00b010e4.md)
- 新版 呼出元 1件 [`005c2e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md) · 呼出先 5件 [`005c3b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3b38.md) [`005c3cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3cf8.md) [`005c411c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c411c.md) [`00665210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/00665210.md) [`00b01368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b01/00b01368.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c3f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3eb4.md#insn-005c3f04) · [`005c3f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3eb4.md#insn-005c3f18) · [`005c3f24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3eb4.md#insn-005c3f24)
- 新版 [`005c3f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3ec4.md#insn-005c3f14) · [`005c3f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3ec4.md#insn-005c3f28) · [`005c3f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3ec4.md#insn-005c3f34)

~~~diff
- 005c3f04 ["INT_ADD", "register:40f0:8", ["const:5c3f04:8", "const:4:8"]]
- 005c3f04 ["CALL", null, ["callee:00665210:8"]]
+ 005c3f14 ["INT_ADD", "register:40f0:8", ["const:5c3f14:8", "const:4:8"]]
+ 005c3f14 ["CALL", null, ["callee:00665210:8"]]
- 005c3f04 bytes bf840294
+ 005c3f14 bytes bf840294
- 005c3f18 ["INT_ADD", "register:40f0:8", ["const:5c3f18:8", "const:4:8"]]
- 005c3f18 ["CALL", null, ["callee:00b01368:8"]]
+ 005c3f28 ["INT_ADD", "register:40f0:8", ["const:5c3f28:8", "const:4:8"]]
+ 005c3f28 ["CALL", null, ["callee:00b01368:8"]]
- 005c3f18 bytes 73f41494
+ 005c3f28 bytes 10f51494
- 005c3f24 ["INT_ADD", "register:40f0:8", ["const:5c3f24:8", "const:4:8"]]
- 005c3f24 ["CALL", null, ["callee:00665210:8"]]
+ 005c3f34 ["INT_ADD", "register:40f0:8", ["const:5c3f34:8", "const:4:8"]]
+ 005c3f34 ["CALL", null, ["callee:00665210:8"]]
- 005c3f24 bytes b7840294
+ 005c3f34 bytes b7840294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cd52067d8cd42dbb337a5d018911439c"></a>

### [`005c410c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c410c.md) → [`005c411c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c411c.md) FUN_005c411c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005c2e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c2/005c2e84.md) [`005c3b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3b28.md) [`005c3eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3eb4.md) · 呼出先 3件 [`005c3ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c3/005c3ce8.md) [`00665200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00665/00665200.md) [`00b010e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b01/00b010e4.md)
- 新版 呼出元 3件 [`005c2e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c2/005c2e94.md) [`005c3b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3b38.md) [`005c3ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3ec4.md) · 呼出先 3件 [`005c3cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c3/005c3cf8.md) [`00665210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/00665210.md) [`00b01368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b01/00b01368.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c413c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c410c.md#insn-005c413c) · [`005c414c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c410c.md#insn-005c414c) · [`005c4160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c410c.md#insn-005c4160)
- 新版 [`005c414c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c411c.md#insn-005c414c) · [`005c415c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c411c.md#insn-005c415c) · [`005c4170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c411c.md#insn-005c4170)

~~~diff
- 005c413c ["INT_ADD", "register:40f0:8", ["const:5c413c:8", "const:4:8"]]
- 005c413c ["CALL", null, ["callee:005c3cf8:8"]]
+ 005c414c ["INT_ADD", "register:40f0:8", ["const:5c414c:8", "const:4:8"]]
+ 005c414c ["CALL", null, ["callee:005c3cf8:8"]]
- 005c413c bytes ebfeff97
+ 005c414c bytes ebfeff97
- 005c414c ["INT_ADD", "register:40f0:8", ["const:5c414c:8", "const:4:8"]]
- 005c414c ["CALL", null, ["callee:00665210:8"]]
+ 005c415c ["INT_ADD", "register:40f0:8", ["const:5c415c:8", "const:4:8"]]
+ 005c415c ["CALL", null, ["callee:00665210:8"]]
- 005c414c bytes 2d840294
+ 005c415c bytes 2d840294
- 005c4160 ["INT_ADD", "register:40f0:8", ["const:5c4160:8", "const:4:8"]]
- 005c4160 ["CALL", null, ["callee:00b01368:8"]]
+ 005c4170 ["INT_ADD", "register:40f0:8", ["const:5c4170:8", "const:4:8"]]
+ 005c4170 ["CALL", null, ["callee:00b01368:8"]]
- 005c4160 bytes e1f31494
+ 005c4170 bytes 7ef41494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d01558da3c21864784fc01623c981aeb"></a>

### [`005c426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md) → [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md) FUN_005c427c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 54件 [`005c0f54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c0f54.md) [`005c0f88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c0/005c0f88.md) [`005c426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md) [`005c66f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c6/005c66f0.md) [`0063e100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063e/0063e100.md) · 呼出先 2件 [`005c426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 54件 [`005c0f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f64.md) [`005c0f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c0/005c0f98.md) [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md) [`005c6700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6700.md) [`0063e110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063e/0063e110.md) · 呼出先 2件 [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c4288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md#insn-005c4288) · [`005c4294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md#insn-005c4294) · [`005c42a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md#insn-005c42a4)
- 新版 [`005c4298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md#insn-005c4298) · [`005c42a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md#insn-005c42a4) · [`005c42b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md#insn-005c42b4)

~~~diff
- 005c4288 ["INT_ADD", "register:40f0:8", ["const:5c4288:8", "const:4:8"]]
- 005c4288 ["CALL", null, ["local:b0:8"]]
+ 005c4298 ["INT_ADD", "register:40f0:8", ["const:5c4298:8", "const:4:8"]]
+ 005c4298 ["CALL", null, ["local:b0:8"]]
- 005c4288 bytes f9ffff97
+ 005c4298 bytes f9ffff97
- 005c4294 ["INT_ADD", "register:40f0:8", ["const:5c4294:8", "const:4:8"]]
- 005c4294 ["CALL", null, ["local:b0:8"]]
+ 005c42a4 ["INT_ADD", "register:40f0:8", ["const:5c42a4:8", "const:4:8"]]
+ 005c42a4 ["CALL", null, ["local:b0:8"]]
- 005c4294 bytes f6ffff97
+ 005c42a4 bytes f6ffff97
- 005c42a4 ["INT_ADD", "register:40f0:8", ["const:5c42a4:8", "const:4:8"]]
- 005c42a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005c42b4 ["INT_ADD", "register:40f0:8", ["const:5c42b4:8", "const:4:8"]]
+ 005c42b4 ["CALL", null, ["callee:00c591e0:8"]]
- 005c42a4 bytes 2b531a94
+ 005c42b4 bytes cb531a94
~~~


<a id="compare-db8e0a2facc3ad8e2908c35fe5c97756"></a>

### [`005c661c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c6/005c661c.md) → [`005c662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c662c.md) FUN_005c662c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005c6d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c6/005c6d68.md) [`00700f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00700/00700f00.md) [`00ae027c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ae0/00ae027c.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`005c6d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6d78.md) [`00700f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00700/00700f0c.md) [`00ae0500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ae0/00ae0500.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c6684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c6/005c661c.md#insn-005c6684) · [`005c66c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c6/005c661c.md#insn-005c66c8)
- 新版 [`005c6694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c662c.md#insn-005c6694) · [`005c66d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c662c.md#insn-005c66d8)

~~~diff
- 005c6684 ["INT_ADD", "register:40f0:8", ["const:5c6684:8", "const:4:8"]]
- 005c6684 ["CALL", null, ["callee:00c591c0:8"]]
+ 005c6694 ["INT_ADD", "register:40f0:8", ["const:5c6694:8", "const:4:8"]]
+ 005c6694 ["CALL", null, ["callee:00c591c0:8"]]
- 005c6684 bytes 2b4a1a94
+ 005c6694 bytes cb4a1a94
- 005c66c8 ["INT_ADD", "register:40f0:8", ["const:5c66c8:8", "const:4:8"]]
- 005c66c8 ["CALL", null, ["callee:0043bf14:8"]]
+ 005c66d8 ["INT_ADD", "register:40f0:8", ["const:5c66d8:8", "const:4:8"]]
+ 005c66d8 ["CALL", null, ["callee:0043bf14:8"]]
- 005c66c8 bytes 0fd6f997
+ 005c66d8 bytes 0fd6f997
~~~


<a id="compare-228aeed5cbfc951b2edf9fdb7d8c624b"></a>

### [`005c79e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c7/005c79e8.md) → [`005c79f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c7/005c79f8.md) FUN_005c79f8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`005c6d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c6/005c6d68.md) [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) [`00b3e6a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b3e/00b3e6a8.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 4件 [`005c6d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c6/005c6d78.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) [`00b3e92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3e/00b3e92c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c7a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c7/005c79e8.md#insn-005c7a50) · [`005c7a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c7/005c79e8.md#insn-005c7a84)
- 新版 [`005c7a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c7/005c79f8.md#insn-005c7a60) · [`005c7a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c7/005c79f8.md#insn-005c7a94)

~~~diff
- 005c7a50 ["INT_ADD", "register:40f0:8", ["const:5c7a50:8", "const:4:8"]]
- 005c7a50 ["CALL", null, ["callee:00c591c0:8"]]
+ 005c7a60 ["INT_ADD", "register:40f0:8", ["const:5c7a60:8", "const:4:8"]]
+ 005c7a60 ["CALL", null, ["callee:00c591c0:8"]]
- 005c7a50 bytes 38451a94
+ 005c7a60 bytes d8451a94
- 005c7a84 ["INT_ADD", "register:40f0:8", ["const:5c7a84:8", "const:4:8"]]
- 005c7a84 ["CALL", null, ["callee:0043bf14:8"]]
+ 005c7a94 ["INT_ADD", "register:40f0:8", ["const:5c7a94:8", "const:4:8"]]
+ 005c7a94 ["CALL", null, ["callee:0043bf14:8"]]
- 005c7a84 bytes 20d1f997
+ 005c7a94 bytes 20d1f997
~~~


<a id="compare-29073c5a95f9b373ba2f4f97a904740d"></a>

### [`005c88e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c8/005c88e4.md) → [`005c88f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c8/005c88f4.md) FUN_005c88f4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005c8900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c8/005c88e4.md#insn-005c8900) · [`005c8914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c8/005c88e4.md#insn-005c8914) · [`005c8928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c8/005c88e4.md#insn-005c8928)
- 新版 [`005c8910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c8/005c88f4.md#insn-005c8910) · [`005c8924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c8/005c88f4.md#insn-005c8924) · [`005c8938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c8/005c88f4.md#insn-005c8938)

~~~diff
- 005c8900 ["INT_ADD", "register:40f0:8", ["const:5c8900:8", "const:4:8"]]
- 005c8900 ["CALL", null, ["callee:00c591e0:8"]]
+ 005c8910 ["INT_ADD", "register:40f0:8", ["const:5c8910:8", "const:4:8"]]
+ 005c8910 ["CALL", null, ["callee:00c591e0:8"]]
- 005c8900 bytes 94411a94
+ 005c8910 bytes 34421a94
- 005c8914 ["INT_ADD", "register:40f0:8", ["const:5c8914:8", "const:4:8"]]
- 005c8914 ["CALL", null, ["callee:00c55020:8"]]
+ 005c8924 ["INT_ADD", "register:40f0:8", ["const:5c8924:8", "const:4:8"]]
+ 005c8924 ["CALL", null, ["callee:00c55020:8"]]
- 005c8914 bytes 1f311a94
+ 005c8924 bytes bf311a94
- 005c8928 ["COPY", "register:0:8", ["register:4040:8"]]
- 005c8928 ["INT_ADD", "register:40f0:8", ["const:5c8928:8", "const:4:8"]]
- 005c8928 ["CALLIND", null, ["register:0:8"]]
+ 005c8938 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005c8938 ["INT_ADD", "register:40f0:8", ["const:5c8938:8", "const:4:8"]]
+ 005c8938 ["CALLIND", null, ["register:0:8"]]
- 005c8928 bytes 00013fd6
+ 005c8938 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0a7e586a9be7549b15d87aa3b10b3831"></a>

### [`005cc990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005cc990.md) → [`005cc9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005cc9a0.md) FUN_005cc9a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005db528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005db/005db528.md) [`005dc5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005dc/005dc5d0.md) · 呼出先 5件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`008b7f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b7/008b7f14.md) [`008b89cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008b8/008b89cc.md) [`008c3930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c3/008c3930.md) [`008c42dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c4/008c42dc.md)
- 新版 呼出元 2件 [`005db538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005db/005db538.md) [`005dc5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005dc/005dc5e0.md) · 呼出先 5件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`008b827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b827c.md) [`008b8d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008b8/008b8d34.md) [`008c3c98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c3/008c3c98.md) [`008c4644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c4/008c4644.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cc9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005cc990.md#insn-005cc9a0) · [`005cc9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005cc990.md#insn-005cc9b4) · [`005cc9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005cc990.md#insn-005cc9bc)
- 新版 [`005cc9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005cc9a0.md#insn-005cc9b0) · [`005cc9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005cc9a0.md#insn-005cc9c4) · [`005cc9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005cc9a0.md#insn-005cc9cc)

~~~diff
- 005cc9a0 ["INT_ADD", "register:40f0:8", ["const:5cc9a0:8", "const:4:8"]]
- 005cc9a0 ["CALL", null, ["callee:00852654:8"]]
+ 005cc9b0 ["INT_ADD", "register:40f0:8", ["const:5cc9b0:8", "const:4:8"]]
+ 005cc9b0 ["CALL", null, ["callee:00852654:8"]]
- 005cc9a0 bytes d7160a94
+ 005cc9b0 bytes 29170a94
- 005cc9b4 ["INT_ADD", "register:40f0:8", ["const:5cc9b4:8", "const:4:8"]]
- 005cc9b4 ["CALL", null, ["callee:008b8d34:8"]]
+ 005cc9c4 ["INT_ADD", "register:40f0:8", ["const:5cc9c4:8", "const:4:8"]]
+ 005cc9c4 ["CALL", null, ["callee:008b8d34:8"]]
- 005cc9b4 bytes 06b00b94
+ 005cc9c4 bytes dcb00b94
- 005cc9bc ["INT_ADD", "register:40f0:8", ["const:5cc9bc:8", "const:4:8"]]
- 005cc9bc ["CALL", null, ["callee:008b827c:8"]]
+ 005cc9cc ["INT_ADD", "register:40f0:8", ["const:5cc9cc:8", "const:4:8"]]
+ 005cc9cc ["CALL", null, ["callee:008b827c:8"]]
- 005cc9bc bytes 56ad0b94
+ 005cc9cc bytes 2cae0b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6df3c21cc828f03d403cef1a1caf5637"></a>

### [`005ccd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccd90.md) → [`005ccda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccda0.md) FUN_005ccda0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`006a7414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a7/006a7414.md) [`00923dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00923/00923dc8.md) [`009627a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00962/009627a0.md) [`00963f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00963/00963f1c.md) [`0098ec08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0098e/0098ec08.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`005ccad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccad4.md) [`005ccef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccef8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 6件 [`006a7424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a7/006a7424.md) [`00924130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00924/00924130.md) [`00962b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00962/00962b08.md) [`00964284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00964/00964284.md) [`0098ef70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0098e/0098ef70.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`005ccae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccae4.md) [`005ccf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccf08.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ccdc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccd90.md#insn-005ccdc4) · [`005cce34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccd90.md#insn-005cce34) · [`005cce60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccd90.md#insn-005cce60)
- 新版 [`005ccdd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccda0.md#insn-005ccdd4) · [`005cce44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccda0.md#insn-005cce44) · [`005cce70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccda0.md#insn-005cce70)

~~~diff
- 005ccdc4 ["INT_ADD", "register:40f0:8", ["const:5ccdc4:8", "const:4:8"]]
- 005ccdc4 ["CALL", null, ["callee:005ccae4:8"]]
+ 005ccdd4 ["INT_ADD", "register:40f0:8", ["const:5ccdd4:8", "const:4:8"]]
+ 005ccdd4 ["CALL", null, ["callee:005ccae4:8"]]
- 005ccdc4 bytes 44ffff97
+ 005ccdd4 bytes 44ffff97
- 005cce34 ["INT_ADD", "register:40f0:8", ["const:5cce34:8", "const:4:8"]]
- 005cce34 ["CALL", null, ["callee:00c591c0:8"]]
+ 005cce44 ["INT_ADD", "register:40f0:8", ["const:5cce44:8", "const:4:8"]]
+ 005cce44 ["CALL", null, ["callee:00c591c0:8"]]
- 005cce34 bytes 3f301a94
+ 005cce44 bytes df301a94
- 005cce60 ["INT_ADD", "register:40f0:8", ["const:5cce60:8", "const:4:8"]]
- 005cce60 ["CALL", null, ["callee:00c59330:8"]]
+ 005cce70 ["INT_ADD", "register:40f0:8", ["const:5cce70:8", "const:4:8"]]
+ 005cce70 ["CALL", null, ["callee:00c59330:8"]]
- 005cce60 bytes 90301a94
+ 005cce70 bytes 30311a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-678a1675b8fb32004e1ad114abcde39a"></a>

### [`005ccef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccef8.md) → [`005ccf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccf08.md) FUN_005ccf08

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ccd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccd90.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005dc6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005dc/005dc6f0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`005ccda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccda0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005dc700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005dc/005dc700.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ccf9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccef8.md#insn-005ccf9c) · [`005cd010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccef8.md#insn-005cd010) · [`005cd038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cc/005ccef8.md#insn-005cd038)
- 新版 [`005ccfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccf08.md#insn-005ccfac) · [`005cd020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccf08.md#insn-005cd020) · [`005cd048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cc/005ccf08.md#insn-005cd048)

~~~diff
- 005ccf9c ["INT_ADD", "register:40f0:8", ["const:5ccf9c:8", "const:4:8"]]
- 005ccf9c ["CALL", null, ["callee:00c591c0:8"]]
+ 005ccfac ["INT_ADD", "register:40f0:8", ["const:5ccfac:8", "const:4:8"]]
+ 005ccfac ["CALL", null, ["callee:00c591c0:8"]]
- 005ccf9c bytes e52f1a94
+ 005ccfac bytes 85301a94
- 005cd010 ["INT_ADD", "register:40f0:8", ["const:5cd010:8", "const:4:8"]]
- 005cd010 ["CALL", null, ["callee:00c59270:8"]]
+ 005cd020 ["INT_ADD", "register:40f0:8", ["const:5cd020:8", "const:4:8"]]
+ 005cd020 ["CALL", null, ["callee:00c59270:8"]]
- 005cd010 bytes f42f1a94
+ 005cd020 bytes 94301a94
- 005cd038 ["INT_ADD", "register:40f0:8", ["const:5cd038:8", "const:4:8"]]
- 005cd038 ["CALL", null, ["callee:00c591c0:8"]]
+ 005cd048 ["INT_ADD", "register:40f0:8", ["const:5cd048:8", "const:4:8"]]
+ 005cd048 ["CALL", null, ["callee:00c591c0:8"]]
- 005cd038 bytes be2f1a94
+ 005cd048 bytes 5e301a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33fe9d1465a12b7df79012dc3f451fb5"></a>

### [`005cd908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cd908.md) → [`005cd918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd918.md) FUN_005cd918

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cd0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cd0f4.md) [`005db878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005db/005db878.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 2件 [`005cd104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd104.md) [`005db888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005db/005db888.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cd92c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cd908.md#insn-005cd92c) · [`005cd974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cd908.md#insn-005cd974) · [`005cd994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cd908.md#insn-005cd994)
- 新版 [`005cd93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd918.md#insn-005cd93c) · [`005cd984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd918.md#insn-005cd984) · [`005cd9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd918.md#insn-005cd9a4)

~~~diff
- 005cd92c ["INT_ADD", "register:40f0:8", ["const:5cd92c:8", "const:4:8"]]
- 005cd92c ["CALL", null, ["callee:00c59310:8"]]
+ 005cd93c ["INT_ADD", "register:40f0:8", ["const:5cd93c:8", "const:4:8"]]
+ 005cd93c ["CALL", null, ["callee:00c59310:8"]]
- 005cd92c bytes d52d1a94
+ 005cd93c bytes 752e1a94
- 005cd974 ["INT_ADD", "register:40f0:8", ["const:5cd974:8", "const:4:8"]]
- 005cd974 ["CALL", null, ["callee:00c591c0:8"]]
+ 005cd984 ["INT_ADD", "register:40f0:8", ["const:5cd984:8", "const:4:8"]]
+ 005cd984 ["CALL", null, ["callee:00c591c0:8"]]
- 005cd974 bytes 6f2d1a94
+ 005cd984 bytes 0f2e1a94
- 005cd994 ["INT_ADD", "register:40f0:8", ["const:5cd994:8", "const:4:8"]]
- 005cd994 ["CALL", null, ["callee:00c59270:8"]]
+ 005cd9a4 ["INT_ADD", "register:40f0:8", ["const:5cd9a4:8", "const:4:8"]]
+ 005cd9a4 ["CALL", null, ["callee:00c59270:8"]]
- 005cd994 bytes 932d1a94
+ 005cd9a4 bytes 332e1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-042cb6392ce7ecb4368905c9171fae8a"></a>

### [`005cdb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdb08.md) → [`005cdb18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb18.md) FUN_005cdb18

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005ce9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce9f0.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md)
- 新版 呼出元 1件 [`005cea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005cea00.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cdb28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdb08.md#insn-005cdb28) · [`005cdb3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdb08.md#insn-005cdb3c) · [`005cdb44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdb08.md#insn-005cdb44)
- 新版 [`005cdb38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb18.md#insn-005cdb38) · [`005cdb4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb18.md#insn-005cdb4c) · [`005cdb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb18.md#insn-005cdb54)

~~~diff
- 005cdb28 ["INT_ADD", "register:40f0:8", ["const:5cdb28:8", "const:4:8"]]
- 005cdb28 ["CALL", null, ["callee:00c55020:8"]]
+ 005cdb38 ["INT_ADD", "register:40f0:8", ["const:5cdb38:8", "const:4:8"]]
+ 005cdb38 ["CALL", null, ["callee:00c55020:8"]]
- 005cdb28 bytes 9a1c1a94
+ 005cdb38 bytes 3a1d1a94
- 005cdb3c ["COPY", "register:0:8", ["register:4040:8"]]
- 005cdb3c ["INT_ADD", "register:40f0:8", ["const:5cdb3c:8", "const:4:8"]]
- 005cdb3c ["CALLIND", null, ["register:0:8"]]
+ 005cdb4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005cdb4c ["INT_ADD", "register:40f0:8", ["const:5cdb4c:8", "const:4:8"]]
+ 005cdb4c ["CALLIND", null, ["register:0:8"]]
- 005cdb3c bytes 00013fd6
+ 005cdb4c bytes 00013fd6
- 005cdb44 ["INT_ADD", "register:40f0:8", ["const:5cdb44:8", "const:4:8"]]
- 005cdb44 ["CALL", null, ["callee:00c591b0:8"]]
+ 005cdb54 ["INT_ADD", "register:40f0:8", ["const:5cdb54:8", "const:4:8"]]
+ 005cdb54 ["CALL", null, ["callee:00c591b0:8"]]
- 005cdb44 bytes f72c1a94
+ 005cdb54 bytes 972d1a94
~~~


<a id="compare-0279b052e7b5480d54d4db84c28e088e"></a>

### [`005cdb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdb58.md) → [`005cdb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb68.md) FUN_005cdb68

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005cda50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cda50.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`005cda60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cda60.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cdb74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdb58.md#insn-005cdb74) · [`005cdb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdb58.md#insn-005cdb94)
- 新版 [`005cdb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb68.md#insn-005cdb84) · [`005cdba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdb68.md#insn-005cdba4)

~~~diff
- 005cdb74 ["INT_ADD", "register:40f0:8", ["const:5cdb74:8", "const:4:8"]]
- 005cdb74 ["CALL", null, ["callee:00c55020:8"]]
+ 005cdb84 ["INT_ADD", "register:40f0:8", ["const:5cdb84:8", "const:4:8"]]
+ 005cdb84 ["CALL", null, ["callee:00c55020:8"]]
- 005cdb74 bytes 871c1a94
+ 005cdb84 bytes 271d1a94
- 005cdb94 ["COPY", "register:0:8", ["register:4040:8"]]
- 005cdb94 ["INT_ADD", "register:40f0:8", ["const:5cdb94:8", "const:4:8"]]
- 005cdb94 ["CALLIND", null, ["register:0:8"]]
+ 005cdba4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005cdba4 ["INT_ADD", "register:40f0:8", ["const:5cdba4:8", "const:4:8"]]
+ 005cdba4 ["CALLIND", null, ["register:0:8"]]
- 005cdb94 bytes 00013fd6
+ 005cdba4 bytes 00013fd6
~~~


<a id="compare-b9cb7e0d14eac918922904d498052d1d"></a>

### [`005ce7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce7bc.md) → [`005ce7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce7cc.md) FUN_005ce7cc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f40.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ce7cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce7bc.md#insn-005ce7cc)
- 新版 [`005ce7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce7cc.md#insn-005ce7dc)

~~~diff
- 005ce7cc ["INT_ADD", "register:40f0:8", ["const:5ce7cc:8", "const:4:8"]]
- 005ce7cc ["CALL", null, ["callee:00c591d0:8"]]
+ 005ce7dc ["INT_ADD", "register:40f0:8", ["const:5ce7dc:8", "const:4:8"]]
+ 005ce7dc ["CALL", null, ["callee:00c591d0:8"]]
- 005ce7cc bytes dd291a94
+ 005ce7dc bytes 7d2a1a94
~~~


<a id="compare-4a07315b571a836b371b26bd5685eeb5"></a>

### [`005ce8bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce8bc.md) → [`005ce8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce8cc.md) FUN_005ce8cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005cdba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdba8.md) · 呼出先 3件 [`005ce9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce9f0.md) [`005ced54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ced54.md) [`005cf00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf00c.md)
- 新版 呼出元 1件 [`005cdbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdbb8.md) · 呼出先 3件 [`005cea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005cea00.md) [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) [`005cf01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ce8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce8bc.md#insn-005ce8f8) · [`005ce914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce8bc.md#insn-005ce914) · [`005ce938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce8bc.md#insn-005ce938)
- 新版 [`005ce908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce8cc.md#insn-005ce908) · [`005ce924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce8cc.md#insn-005ce924) · [`005ce948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce8cc.md#insn-005ce948)

~~~diff
- 005ce8f8 ["INT_ADD", "register:40f0:8", ["const:5ce8f8:8", "const:4:8"]]
- 005ce8f8 ["CALL", null, ["callee:005cf01c:8"]]
+ 005ce908 ["INT_ADD", "register:40f0:8", ["const:5ce908:8", "const:4:8"]]
+ 005ce908 ["CALL", null, ["callee:005cf01c:8"]]
- 005ce8f8 bytes c5010094
+ 005ce908 bytes c5010094
- 005ce914 ["INT_ADD", "register:40f0:8", ["const:5ce914:8", "const:4:8"]]
- 005ce914 ["CALL", null, ["callee:005cea00:8"]]
+ 005ce924 ["INT_ADD", "register:40f0:8", ["const:5ce924:8", "const:4:8"]]
+ 005ce924 ["CALL", null, ["callee:005cea00:8"]]
- 005ce914 bytes 37000094
+ 005ce924 bytes 37000094
- 005ce938 ["INT_ADD", "register:40f0:8", ["const:5ce938:8", "const:4:8"]]
- 005ce938 ["CALL", null, ["callee:005ced64:8"]]
+ 005ce948 ["INT_ADD", "register:40f0:8", ["const:5ce948:8", "const:4:8"]]
+ 005ce948 ["CALL", null, ["callee:005ced64:8"]]
- 005ce938 bytes 07010094
+ 005ce948 bytes 07010094
~~~


<a id="compare-f3f40b3942f0064ef884f521785b4636"></a>

### [`005ce95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce95c.md) → [`005ce96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce96c.md) FUN_005ce96c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005cdf38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cdf38.md) · 呼出先 3件 [`005ce9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce9f0.md) [`005ced54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ced54.md) [`005cf00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf00c.md)
- 新版 呼出元 1件 [`005cdf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cdf48.md) · 呼出先 3件 [`005cea00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005cea00.md) [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) [`005cf01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005ce97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce95c.md#insn-005ce97c) · [`005ce9b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce95c.md#insn-005ce9b0)
- 新版 [`005ce98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce96c.md#insn-005ce98c) · [`005ce9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce96c.md#insn-005ce9c0)

~~~diff
- 005ce97c ["INT_ADD", "register:40f0:8", ["const:5ce97c:8", "const:4:8"]]
- 005ce97c ["CALL", null, ["callee:005cea00:8"]]
+ 005ce98c ["INT_ADD", "register:40f0:8", ["const:5ce98c:8", "const:4:8"]]
+ 005ce98c ["CALL", null, ["callee:005cea00:8"]]
- 005ce97c bytes 1d000094
+ 005ce98c bytes 1d000094
- 005ce9b0 ["INT_ADD", "register:40f0:8", ["const:5ce9b0:8", "const:4:8"]]
- 005ce9b0 ["CALL", null, ["callee:005ced64:8"]]
+ 005ce9c0 ["INT_ADD", "register:40f0:8", ["const:5ce9c0:8", "const:4:8"]]
+ 005ce9c0 ["CALL", null, ["callee:005ced64:8"]]
- 005ce9b0 bytes e9000094
+ 005ce9c0 bytes e9000094
~~~


<a id="compare-cfea0f9aa016c40d65d20675e87f9c39"></a>

### [`005cf00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf00c.md) → [`005cf01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md) FUN_005cf01c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005ce8bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce8bc.md) [`005ce95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce95c.md) [`005d5c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5c5c.md) · 呼出先 3件 [`005d4f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4f38.md) [`005d5078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5078.md) [`005d50c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d50c4.md)
- 新版 呼出元 3件 [`005ce8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce8cc.md) [`005ce96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce96c.md) [`005d5c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c6c.md) · 呼出先 3件 [`005d4f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4f48.md) [`005d5088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5088.md) [`005d50d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d50d4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cf350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf00c.md#insn-005cf350) · [`005cf364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf00c.md#insn-005cf364) · [`005cf368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf00c.md#insn-005cf368)
- 新版 [`005cf360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md#insn-005cf360) · [`005cf374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md#insn-005cf374) · [`005cf378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf01c.md#insn-005cf378)

~~~diff
- 005cf350 ["INT_ADD", "register:40f0:8", ["const:5cf350:8", "const:4:8"]]
- 005cf350 ["CALL", null, ["callee:005d4f48:8"]]
+ 005cf360 ["INT_ADD", "register:40f0:8", ["const:5cf360:8", "const:4:8"]]
+ 005cf360 ["CALL", null, ["callee:005d4f48:8"]]
- 005cf350 bytes fa160094
+ 005cf360 bytes fa160094
- 005cf364 ["INT_ADD", "register:40f0:8", ["const:5cf364:8", "const:4:8"]]
- 005cf364 ["CALL", null, ["callee:005d5088:8"]]
+ 005cf374 ["INT_ADD", "register:40f0:8", ["const:5cf374:8", "const:4:8"]]
+ 005cf374 ["CALL", null, ["callee:005d5088:8"]]
- 005cf364 bytes 45170094
+ 005cf374 bytes 45170094
- 005cf368 ["INT_ADD", "register:40f0:8", ["const:5cf368:8", "const:4:8"]]
- 005cf368 ["CALL", null, ["callee:005d50d4:8"]]
+ 005cf378 ["INT_ADD", "register:40f0:8", ["const:5cf378:8", "const:4:8"]]
+ 005cf378 ["CALL", null, ["callee:005d50d4:8"]]
- 005cf368 bytes 57170094
+ 005cf378 bytes 57170094
~~~


<a id="compare-e018e8592ce6bc5446dc8910bebb9e11"></a>

### [`005cf8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf8f8.md) → [`005cf908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md) FUN_005cf908

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`005cfab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md) [`005cff24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cff24.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005cff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cff34.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cf960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf8f8.md#insn-005cf960) · [`005cf9b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf8f8.md#insn-005cf9b0) · [`005cfa54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf8f8.md#insn-005cfa54)
- 新版 [`005cf970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md#insn-005cf970) · [`005cf9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md#insn-005cf9c0) · [`005cfa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md#insn-005cfa64)

~~~diff
- 005cf960 ["INT_ADD", "register:40f0:8", ["const:5cf960:8", "const:4:8"]]
- 005cf960 ["CALL", null, ["callee:005cff34:8"]]
+ 005cf970 ["INT_ADD", "register:40f0:8", ["const:5cf970:8", "const:4:8"]]
+ 005cf970 ["CALL", null, ["callee:005cff34:8"]]
- 005cf960 bytes 71010094
+ 005cf970 bytes 71010094
- 005cf9b0 ["INT_ADD", "register:40f0:8", ["const:5cf9b0:8", "const:4:8"]]
- 005cf9b0 ["CALL", null, ["callee:005cfac0:8"]]
+ 005cf9c0 ["INT_ADD", "register:40f0:8", ["const:5cf9c0:8", "const:4:8"]]
+ 005cf9c0 ["CALL", null, ["callee:005cfac0:8"]]
- 005cf9b0 bytes 40000094
+ 005cf9c0 bytes 40000094
- 005cfa54 ["INT_ADD", "register:40f0:8", ["const:5cfa54:8", "const:4:8"]]
- 005cfa54 ["CALL", null, ["callee:00c591e0:8"]]
+ 005cfa64 ["INT_ADD", "register:40f0:8", ["const:5cfa64:8", "const:4:8"]]
+ 005cfa64 ["CALL", null, ["callee:00c591e0:8"]]
- 005cfa54 bytes 3f251a94
+ 005cfa64 bytes df251a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7a7601cae9facf00c3cbafb38a24e81f"></a>

### [`005cfab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md) → [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) FUN_005cfac0

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005cf8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf8f8.md) [`005d6050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6050.md) · 呼出先 10件 [`005d0144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0144.md) [`005d0190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0190.md) [`005d0308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0308.md) [`005d0354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0354.md) [`005d03dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d03dc.md)
- 新版 呼出元 2件 [`005cf908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md) [`005d6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md) · 呼出先 10件 [`005d0154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0154.md) [`005d01a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md) [`005d0318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0318.md) [`005d0364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0364.md) [`005d03ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cfb34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md#insn-005cfb34) · [`005cfb4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md#insn-005cfb4c) · [`005cfb5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md#insn-005cfb5c)
- 新版 [`005cfb44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md#insn-005cfb44) · [`005cfb5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md#insn-005cfb5c) · [`005cfb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md#insn-005cfb6c)

~~~diff
- 005cfb34 ["INT_ADD", "register:40f0:8", ["const:5cfb34:8", "const:4:8"]]
- 005cfb34 ["CALL", null, ["callee:005d03ec:8"]]
+ 005cfb44 ["INT_ADD", "register:40f0:8", ["const:5cfb44:8", "const:4:8"]]
+ 005cfb44 ["CALL", null, ["callee:005d03ec:8"]]
- 005cfb34 bytes 2a020094
+ 005cfb44 bytes 2a020094
- 005cfb4c ["INT_ADD", "register:40f0:8", ["const:5cfb4c:8", "const:4:8"]]
- 005cfb4c ["CALL", null, ["callee:00c591e0:8"]]
+ 005cfb5c ["INT_ADD", "register:40f0:8", ["const:5cfb5c:8", "const:4:8"]]
+ 005cfb5c ["CALL", null, ["callee:00c591e0:8"]]
- 005cfb4c bytes 01251a94
+ 005cfb5c bytes a1251a94
- 005cfb5c ["INT_ADD", "register:40f0:8", ["const:5cfb5c:8", "const:4:8"]]
- 005cfb5c ["CALL", null, ["callee:00c591e0:8"]]
+ 005cfb6c ["INT_ADD", "register:40f0:8", ["const:5cfb6c:8", "const:4:8"]]
+ 005cfb6c ["CALL", null, ["callee:00c591e0:8"]]
- 005cfb5c bytes fd241a94
+ 005cfb6c bytes 9d251a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-220abd729796a8f195e9228f1a5894ab"></a>

### [`005cff24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cff24.md) → [`005cff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cff34.md) FUN_005cff34

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cf8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cf8f8.md) [`005d6050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6050.md) · 呼出先 3件 [`005d00ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d00ec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005cf908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cf908.md) [`005d6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md) · 呼出先 3件 [`005d00fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d00fc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005cff70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cff24.md#insn-005cff70) · [`005cffd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cff24.md#insn-005cffd0) · [`005d00e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cff24.md#insn-005d00e8)
- 新版 [`005cff80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cff34.md#insn-005cff80) · [`005cffe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cff34.md#insn-005cffe0) · [`005d00f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cff34.md#insn-005d00f8)

~~~diff
- 005cff70 ["INT_ADD", "register:40f0:8", ["const:5cff70:8", "const:4:8"]]
- 005cff70 ["CALL", null, ["callee:00c591e0:8"]]
+ 005cff80 ["INT_ADD", "register:40f0:8", ["const:5cff80:8", "const:4:8"]]
+ 005cff80 ["CALL", null, ["callee:00c591e0:8"]]
- 005cff70 bytes f8231a94
+ 005cff80 bytes 98241a94
- 005cffd0 ["INT_ADD", "register:40f0:8", ["const:5cffd0:8", "const:4:8"]]
- 005cffd0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005cffe0 ["INT_ADD", "register:40f0:8", ["const:5cffe0:8", "const:4:8"]]
+ 005cffe0 ["CALL", null, ["callee:00c591c0:8"]]
- 005cffd0 bytes d8231a94
+ 005cffe0 bytes 78241a94
- 005d00e8 ["INT_ADD", "register:40f0:8", ["const:5d00e8:8", "const:4:8"]]
- 005d00e8 ["CALL", null, ["callee:005d00fc:8"]]
+ 005d00f8 ["INT_ADD", "register:40f0:8", ["const:5d00f8:8", "const:4:8"]]
+ 005d00f8 ["CALL", null, ["callee:005d00fc:8"]]
- 005d00e8 bytes 01000094
+ 005d00f8 bytes 01000094
~~~


<a id="compare-d498e428d5b2cffa820a66b7cf5b5e7b"></a>

### [`005d0100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0100.md) → [`005d0110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0110.md) FUN_005d0110

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d6de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d011c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0100.md#insn-005d011c)
- 新版 [`005d012c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0110.md#insn-005d012c)

~~~diff
- 005d011c ["INT_ADD", "register:40f0:8", ["const:5d011c:8", "const:4:8"]]
- 005d011c ["CALL", null, ["callee:00c591e0:8"]]
+ 005d012c ["INT_ADD", "register:40f0:8", ["const:5d012c:8", "const:4:8"]]
+ 005d012c ["CALL", null, ["callee:00c591e0:8"]]
- 005d011c bytes 8d231a94
+ 005d012c bytes 2d241a94
~~~


<a id="compare-66b79b9ee702fed62414046e70d14751"></a>

### [`005d0190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0190.md) → [`005d01a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md) FUN_005d01a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005cfab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md) [`005d6500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md) [`005d6de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md) · 呼出先 6件 [`005d00ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d00ec.md) [`005d0a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0a2c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 6件 [`005d00fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d00fc.md) [`005d0a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a3c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d01f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0190.md#insn-005d01f8) · [`005d0234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0190.md#insn-005d0234) · [`005d0260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0190.md#insn-005d0260)
- 新版 [`005d0208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md#insn-005d0208) · [`005d0244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md#insn-005d0244) · [`005d0270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md#insn-005d0270)

~~~diff
- 005d01f8 ["INT_ADD", "register:40f0:8", ["const:5d01f8:8", "const:4:8"]]
- 005d01f8 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d0208 ["INT_ADD", "register:40f0:8", ["const:5d0208:8", "const:4:8"]]
+ 005d0208 ["CALL", null, ["callee:00c591c0:8"]]
- 005d01f8 bytes 4e231a94
+ 005d0208 bytes ee231a94
- 005d0234 ["INT_ADD", "register:40f0:8", ["const:5d0234:8", "const:4:8"]]
- 005d0234 ["CALL", null, ["callee:00c59330:8"]]
+ 005d0244 ["INT_ADD", "register:40f0:8", ["const:5d0244:8", "const:4:8"]]
+ 005d0244 ["CALL", null, ["callee:00c59330:8"]]
- 005d0234 bytes 9b231a94
+ 005d0244 bytes 3b241a94
- 005d0260 ["INT_ADD", "register:40f0:8", ["const:5d0260:8", "const:4:8"]]
- 005d0260 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d0270 ["INT_ADD", "register:40f0:8", ["const:5d0270:8", "const:4:8"]]
+ 005d0270 ["CALL", null, ["callee:00c591c0:8"]]
- 005d0260 bytes 34231a94
+ 005d0270 bytes d4231a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6e45c0b25a1c59ffbb5d6ad88d6d141"></a>

### [`005d0354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0354.md) → [`005d0364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0364.md) FUN_005d0364

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cfab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md) [`005d6de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d039c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0354.md#insn-005d039c) · [`005d03ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0354.md#insn-005d03ac)
- 新版 [`005d03ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0364.md#insn-005d03ac) · [`005d03bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0364.md#insn-005d03bc)

~~~diff
- 005d039c ["INT_ADD", "register:40f0:8", ["const:5d039c:8", "const:4:8"]]
- 005d039c ["CALL", null, ["callee:00c591e0:8"]]
+ 005d03ac ["INT_ADD", "register:40f0:8", ["const:5d03ac:8", "const:4:8"]]
+ 005d03ac ["CALL", null, ["callee:00c591e0:8"]]
- 005d039c bytes ed221a94
+ 005d03ac bytes 8d231a94
- 005d03ac ["INT_ADD", "register:40f0:8", ["const:5d03ac:8", "const:4:8"]]
- 005d03ac ["CALL", null, ["callee:00c591e0:8"]]
+ 005d03bc ["INT_ADD", "register:40f0:8", ["const:5d03bc:8", "const:4:8"]]
+ 005d03bc ["CALL", null, ["callee:00c591e0:8"]]
- 005d03ac bytes e9221a94
+ 005d03bc bytes 89231a94
~~~


<a id="compare-c4c2eb072110654942535ea61bc75aba"></a>

### [`005d03dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d03dc.md) → [`005d03ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md) FUN_005d03ec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cfab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md) [`005d6de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005d05c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d05c0.md) [`005d0760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0760.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d05d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d05d0.md) [`005d0770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0770.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d047c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d03dc.md#insn-005d047c) · [`005d04ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d03dc.md#insn-005d04ec) · [`005d051c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d03dc.md#insn-005d051c)
- 新版 [`005d048c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md#insn-005d048c) · [`005d04fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md#insn-005d04fc) · [`005d052c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md#insn-005d052c)

~~~diff
- 005d047c ["INT_ADD", "register:40f0:8", ["const:5d047c:8", "const:4:8"]]
- 005d047c ["CALL", null, ["callee:00c591c0:8"]]
+ 005d048c ["INT_ADD", "register:40f0:8", ["const:5d048c:8", "const:4:8"]]
+ 005d048c ["CALL", null, ["callee:00c591c0:8"]]
- 005d047c bytes ad221a94
+ 005d048c bytes 4d231a94
- 005d04ec ["INT_ADD", "register:40f0:8", ["const:5d04ec:8", "const:4:8"]]
- 005d04ec ["CALL", null, ["callee:005d05d0:8"]]
+ 005d04fc ["INT_ADD", "register:40f0:8", ["const:5d04fc:8", "const:4:8"]]
+ 005d04fc ["CALL", null, ["callee:005d05d0:8"]]
- 005d04ec bytes 35000094
+ 005d04fc bytes 35000094
- 005d051c ["INT_ADD", "register:40f0:8", ["const:5d051c:8", "const:4:8"]]
- 005d051c ["CALL", null, ["callee:00c591e0:8"]]
+ 005d052c ["INT_ADD", "register:40f0:8", ["const:5d052c:8", "const:4:8"]]
+ 005d052c ["CALL", null, ["callee:00c591e0:8"]]
- 005d051c bytes 8d221a94
+ 005d052c bytes 2d231a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88b9b31a2eb6d477e0e7c963816c35f7"></a>

### [`005d05c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d05c0.md) → [`005d05d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d05d0.md) FUN_005d05d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d03dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d03dc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005d03ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d03ec.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d05c0.md#insn-005d0680) · [`005d0690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d05c0.md#insn-005d0690)
- 新版 [`005d0690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d05d0.md#insn-005d0690) · [`005d06a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d05d0.md#insn-005d06a0)

~~~diff
- 005d0680 ["INT_ADD", "register:40f0:8", ["const:5d0680:8", "const:4:8"]]
- 005d0680 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d0690 ["INT_ADD", "register:40f0:8", ["const:5d0690:8", "const:4:8"]]
+ 005d0690 ["CALL", null, ["callee:00c591e0:8"]]
- 005d0680 bytes 34221a94
+ 005d0690 bytes d4221a94
- 005d0690 ["INT_ADD", "register:40f0:8", ["const:5d0690:8", "const:4:8"]]
- 005d0690 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d06a0 ["INT_ADD", "register:40f0:8", ["const:5d06a0:8", "const:4:8"]]
+ 005d06a0 ["CALL", null, ["callee:00c591e0:8"]]
- 005d0690 bytes 30221a94
+ 005d06a0 bytes d0221a94
~~~


<a id="compare-b72e2a1c7947aa44782ac75e5c835b95"></a>

### [`005d06e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d06e4.md) → [`005d06f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d06f4.md) FUN_005d06f4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d06e4.md#insn-005d0720) · [`005d0730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d06e4.md#insn-005d0730)
- 新版 [`005d0730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d06f4.md#insn-005d0730) · [`005d0740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d06f4.md#insn-005d0740)

~~~diff
- 005d0720 ["INT_ADD", "register:40f0:8", ["const:5d0720:8", "const:4:8"]]
- 005d0720 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d0730 ["INT_ADD", "register:40f0:8", ["const:5d0730:8", "const:4:8"]]
+ 005d0730 ["CALL", null, ["callee:00c591e0:8"]]
- 005d0720 bytes 0c221a94
+ 005d0730 bytes ac221a94
- 005d0730 ["INT_ADD", "register:40f0:8", ["const:5d0730:8", "const:4:8"]]
- 005d0730 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d0740 ["INT_ADD", "register:40f0:8", ["const:5d0740:8", "const:4:8"]]
+ 005d0740 ["CALL", null, ["callee:00c591e0:8"]]
- 005d0730 bytes 08221a94
+ 005d0740 bytes a8221a94
~~~


<a id="compare-c45c0358037b581825ba3efa598fc009"></a>

### [`005d0774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0774.md) → [`005d0784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0784.md) FUN_005d0784

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cfab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md) [`005d6de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005d00ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d00ec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d00fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d00fc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d081c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0774.md#insn-005d081c) · [`005d08b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0774.md#insn-005d08b8) · [`005d08f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0774.md#insn-005d08f8)
- 新版 [`005d082c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0784.md#insn-005d082c) · [`005d08c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0784.md#insn-005d08c8) · [`005d0908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0784.md#insn-005d0908)

~~~diff
- 005d081c ["INT_ADD", "register:40f0:8", ["const:5d081c:8", "const:4:8"]]
- 005d081c ["CALL", null, ["callee:00c591c0:8"]]
+ 005d082c ["INT_ADD", "register:40f0:8", ["const:5d082c:8", "const:4:8"]]
+ 005d082c ["CALL", null, ["callee:00c591c0:8"]]
- 005d081c bytes c5211a94
+ 005d082c bytes 65221a94
- 005d08b8 ["INT_ADD", "register:40f0:8", ["const:5d08b8:8", "const:4:8"]]
- 005d08b8 ["CALL", null, ["callee:00c59330:8"]]
+ 005d08c8 ["INT_ADD", "register:40f0:8", ["const:5d08c8:8", "const:4:8"]]
+ 005d08c8 ["CALL", null, ["callee:00c59330:8"]]
- 005d08b8 bytes fa211a94
+ 005d08c8 bytes 9a221a94
- 005d08f8 ["INT_ADD", "register:40f0:8", ["const:5d08f8:8", "const:4:8"]]
- 005d08f8 ["CALL", null, ["callee:005d00fc:8"]]
+ 005d0908 ["INT_ADD", "register:40f0:8", ["const:5d0908:8", "const:4:8"]]
+ 005d0908 ["CALL", null, ["callee:005d00fc:8"]]
- 005d08f8 bytes fdfdff97
+ 005d0908 bytes fdfdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5557c8016a87cb7fdf73cdc0cc888659"></a>

### [`005d0900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0900.md) → [`005d0910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0910.md) FUN_005d0910

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005cfab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md) [`005d6500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md) [`005d6de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005d0a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0a2c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 3件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d0a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a3c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0900.md#insn-005d0978) · [`005d099c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0900.md#insn-005d099c) · [`005d09c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0900.md#insn-005d09c8)
- 新版 [`005d0988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0910.md#insn-005d0988) · [`005d09ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0910.md#insn-005d09ac) · [`005d09d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0910.md#insn-005d09d8)

~~~diff
- 005d0978 ["INT_ADD", "register:40f0:8", ["const:5d0978:8", "const:4:8"]]
- 005d0978 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d0988 ["INT_ADD", "register:40f0:8", ["const:5d0988:8", "const:4:8"]]
+ 005d0988 ["CALL", null, ["callee:00c591c0:8"]]
- 005d0978 bytes 6e211a94
+ 005d0988 bytes 0e221a94
- 005d099c ["INT_ADD", "register:40f0:8", ["const:5d099c:8", "const:4:8"]]
- 005d099c ["CALL", null, ["callee:00c593c0:8"]]
+ 005d09ac ["INT_ADD", "register:40f0:8", ["const:5d09ac:8", "const:4:8"]]
+ 005d09ac ["CALL", null, ["callee:00c593c0:8"]]
- 005d099c bytes e5211a94
+ 005d09ac bytes 85221a94
- 005d09c8 ["INT_ADD", "register:40f0:8", ["const:5d09c8:8", "const:4:8"]]
- 005d09c8 ["CALL", null, ["callee:00c593c0:8"]]
+ 005d09d8 ["INT_ADD", "register:40f0:8", ["const:5d09d8:8", "const:4:8"]]
+ 005d09d8 ["CALL", null, ["callee:00c593c0:8"]]
- 005d09c8 bytes da211a94
+ 005d09d8 bytes 7a221a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3930335d061c3072a54326590062e66"></a>

### [`005d0a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0a40.md) → [`005d0a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md) FUN_005d0a50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`005ced54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ced54.md) [`005d5a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5a38.md) [`005d5e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5e58.md) · 呼出先 7件 [`005d1b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1b94.md) [`005d1cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1cf0.md) [`005d2fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2fa8.md) [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 3件 [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) [`005d5a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5a48.md) [`005d5e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5e68.md) · 呼出先 7件 [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d1d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1d00.md) [`005d2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2fb8.md) [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0a94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0a40.md#insn-005d0a94) · [`005d0ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0a40.md#insn-005d0ab8) · [`005d0af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0a40.md#insn-005d0af4)
- 新版 [`005d0aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md#insn-005d0aa4) · [`005d0ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md#insn-005d0ac8) · [`005d0b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md#insn-005d0b04)

~~~diff
- 005d0a94 ["INT_ADD", "register:40f0:8", ["const:5d0a94:8", "const:4:8"]]
- 005d0a94 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d0aa4 ["INT_ADD", "register:40f0:8", ["const:5d0aa4:8", "const:4:8"]]
+ 005d0aa4 ["CALL", null, ["callee:00c591c0:8"]]
- 005d0a94 bytes 27211a94
+ 005d0aa4 bytes c7211a94
- 005d0ab8 ["INT_ADD", "register:40f0:8", ["const:5d0ab8:8", "const:4:8"]]
- 005d0ab8 ["CALL", null, ["callee:005d1d00:8"]]
+ 005d0ac8 ["INT_ADD", "register:40f0:8", ["const:5d0ac8:8", "const:4:8"]]
+ 005d0ac8 ["CALL", null, ["callee:005d1d00:8"]]
- 005d0ab8 bytes 8e040094
+ 005d0ac8 bytes 8e040094
- 005d0af4 ["INT_ADD", "register:40f0:8", ["const:5d0af4:8", "const:4:8"]]
- 005d0af4 ["CALL", null, ["callee:005d1ba4:8"]]
+ 005d0b04 ["INT_ADD", "register:40f0:8", ["const:5d0b04:8", "const:4:8"]]
+ 005d0b04 ["CALL", null, ["callee:005d1ba4:8"]]
- 005d0af4 bytes 28040094
+ 005d0b04 bytes 28040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3219800fd9d7bab172e97aec1d4ec73"></a>

### [`005d0be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0be0.md) → [`005d0bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0bf0.md) FUN_005d0bf0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ced54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ced54.md) · 呼出先 1件 [`005d12a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d12a8.md)
- 新版 呼出元 1件 [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) · 呼出先 1件 [`005d12b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d12b8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0be0.md#insn-005d0c30)
- 新版 [`005d0c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0bf0.md#insn-005d0c40)

~~~diff
- 005d0c30 ["INT_ADD", "register:40f0:8", ["const:5d0c30:8", "const:4:8"]]
- 005d0c30 ["CALL", null, ["callee:005d12b8:8"]]
+ 005d0c40 ["INT_ADD", "register:40f0:8", ["const:5d0c40:8", "const:4:8"]]
+ 005d0c40 ["CALL", null, ["callee:005d12b8:8"]]
- 005d0c30 bytes 9e010094
+ 005d0c40 bytes 9e010094
~~~


<a id="compare-2b73ff4364438e12bee38d4c0aa91806"></a>

### [`005d0cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0cdc.md) → [`005d0cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0cec.md) FUN_005d0cec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ced54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ced54.md) · 呼出先 3件 [`005d12a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d12a8.md) [`005d13e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d13e8.md) [`005d1434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1434.md)
- 新版 呼出元 1件 [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) · 呼出先 3件 [`005d12b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d12b8.md) [`005d13f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d13f8.md) [`005d1444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1444.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0cdc.md#insn-005d0d00) · [`005d0d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0cdc.md#insn-005d0d8c) · [`005d0da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0cdc.md#insn-005d0da0)
- 新版 [`005d0d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0cec.md#insn-005d0d10) · [`005d0d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0cec.md#insn-005d0d9c) · [`005d0db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0cec.md#insn-005d0db0)

~~~diff
- 005d0d00 ["INT_ADD", "register:40f0:8", ["const:5d0d00:8", "const:4:8"]]
- 005d0d00 ["CALL", null, ["callee:005d12b8:8"]]
+ 005d0d10 ["INT_ADD", "register:40f0:8", ["const:5d0d10:8", "const:4:8"]]
+ 005d0d10 ["CALL", null, ["callee:005d12b8:8"]]
- 005d0d00 bytes 6a010094
+ 005d0d10 bytes 6a010094
- 005d0d8c ["INT_ADD", "register:40f0:8", ["const:5d0d8c:8", "const:4:8"]]
- 005d0d8c ["CALL", null, ["callee:005d1444:8"]]
+ 005d0d9c ["INT_ADD", "register:40f0:8", ["const:5d0d9c:8", "const:4:8"]]
+ 005d0d9c ["CALL", null, ["callee:005d1444:8"]]
- 005d0d8c bytes aa010094
+ 005d0d9c bytes aa010094
- 005d0da0 ["INT_ADD", "register:40f0:8", ["const:5d0da0:8", "const:4:8"]]
- 005d0da0 ["CALL", null, ["callee:005d13f8:8"]]
+ 005d0db0 ["INT_ADD", "register:40f0:8", ["const:5d0db0:8", "const:4:8"]]
+ 005d0db0 ["CALL", null, ["callee:005d13f8:8"]]
- 005d0da0 bytes 92010094
+ 005d0db0 bytes 92010094
~~~


<a id="compare-861b2178f7683a29ac3ebedf4554ac71"></a>

### [`005d0da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0da4.md) → [`005d0db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0db4.md) FUN_005d0db4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005ced54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ced54.md) · 呼出先 3件 [`005d1b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1b94.md) [`005d1cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1cf0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) · 呼出先 3件 [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d1d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1d00.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d0dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0da4.md#insn-005d0dec) · [`005d0e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0da4.md#insn-005d0e10) · [`005d0e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0da4.md#insn-005d0e34)
- 新版 [`005d0dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0db4.md#insn-005d0dfc) · [`005d0e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0db4.md#insn-005d0e20) · [`005d0e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0db4.md#insn-005d0e44)

~~~diff
- 005d0dec ["INT_ADD", "register:40f0:8", ["const:5d0dec:8", "const:4:8"]]
- 005d0dec ["CALL", null, ["callee:00c591c0:8"]]
+ 005d0dfc ["INT_ADD", "register:40f0:8", ["const:5d0dfc:8", "const:4:8"]]
+ 005d0dfc ["CALL", null, ["callee:00c591c0:8"]]
- 005d0dec bytes 51201a94
+ 005d0dfc bytes f1201a94
- 005d0e10 ["INT_ADD", "register:40f0:8", ["const:5d0e10:8", "const:4:8"]]
- 005d0e10 ["CALL", null, ["callee:005d1d00:8"]]
+ 005d0e20 ["INT_ADD", "register:40f0:8", ["const:5d0e20:8", "const:4:8"]]
+ 005d0e20 ["CALL", null, ["callee:005d1d00:8"]]
- 005d0e10 bytes b8030094
+ 005d0e20 bytes b8030094
- 005d0e34 ["INT_ADD", "register:40f0:8", ["const:5d0e34:8", "const:4:8"]]
- 005d0e34 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d0e44 ["INT_ADD", "register:40f0:8", ["const:5d0e44:8", "const:4:8"]]
+ 005d0e44 ["CALL", null, ["callee:00c591c0:8"]]
- 005d0e34 bytes 3f201a94
+ 005d0e44 bytes df201a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fdbb937436ccadbaea3761c00286ed6c"></a>

### [`005d0fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0fa8.md) → [`005d0fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0fb8.md) FUN_005d0fb8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005ced54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ced54.md) [`005d386c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d386c.md) · 呼出先 3件 [`005d0c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0c90.md) [`005d12a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d12a8.md) [`00c5b880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b880.md)
- 新版 呼出元 2件 [`005ced64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ced64.md) [`005d387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md) · 呼出先 3件 [`005d0ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0ca0.md) [`005d12b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d12b8.md) [`00c5bb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d103c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0fa8.md#insn-005d103c) · [`005d1064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0fa8.md#insn-005d1064) · [`005d1088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0fa8.md#insn-005d1088)
- 新版 [`005d104c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0fb8.md#insn-005d104c) · [`005d1074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0fb8.md#insn-005d1074) · [`005d1098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0fb8.md#insn-005d1098)

~~~diff
- 005d103c ["INT_ADD", "register:40f0:8", ["const:5d103c:8", "const:4:8"]]
- 005d103c ["CALL", null, ["callee:00c5bb10:8"]]
+ 005d104c ["INT_ADD", "register:40f0:8", ["const:5d104c:8", "const:4:8"]]
+ 005d104c ["CALL", null, ["callee:00c5bb10:8"]]
- 005d103c bytes 112a1a94
+ 005d104c bytes b12a1a94
- 005d1064 ["INT_ADD", "register:40f0:8", ["const:5d1064:8", "const:4:8"]]
- 005d1064 ["CALL", null, ["callee:00c5bb10:8"]]
+ 005d1074 ["INT_ADD", "register:40f0:8", ["const:5d1074:8", "const:4:8"]]
+ 005d1074 ["CALL", null, ["callee:00c5bb10:8"]]
- 005d1064 bytes 072a1a94
+ 005d1074 bytes a72a1a94
- 005d1088 ["INT_ADD", "register:40f0:8", ["const:5d1088:8", "const:4:8"]]
- 005d1088 ["CALL", null, ["callee:00c5bb10:8"]]
+ 005d1098 ["INT_ADD", "register:40f0:8", ["const:5d1098:8", "const:4:8"]]
+ 005d1098 ["CALL", null, ["callee:00c5bb10:8"]]
- 005d1088 bytes fe291a94
+ 005d1098 bytes 9e2a1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3dd7900ae9b4f4ec5fdee4a34088662a"></a>

### [`005d15b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d15b0.md) → [`005d15c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d15c0.md) FUN_005d15c0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d15e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d15b0.md#insn-005d15e0)
- 新版 [`005d15f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d15c0.md#insn-005d15f0)

~~~diff
- 005d15e0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d15e0 ["INT_ADD", "register:40f0:8", ["const:5d15e0:8", "const:4:8"]]
- 005d15e0 ["CALLIND", null, ["register:0:8"]]
+ 005d15f0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d15f0 ["INT_ADD", "register:40f0:8", ["const:5d15f0:8", "const:4:8"]]
+ 005d15f0 ["CALLIND", null, ["register:0:8"]]
- 005d15e0 bytes 20013fd6
+ 005d15f0 bytes 20013fd6
~~~


<a id="compare-cc1a8f35e6f09f7e73f2fea4dd5dfe3c"></a>

### [`005d1868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1868.md) → [`005d1878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1878.md) FUN_005d1878

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d18e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1868.md#insn-005d18e8) · [`005d1908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1868.md#insn-005d1908)
- 新版 [`005d18f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1878.md#insn-005d18f8) · [`005d1918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1878.md#insn-005d1918)

~~~diff
- 005d18e8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d18e8 ["INT_ADD", "register:40f0:8", ["const:5d18e8:8", "const:4:8"]]
- 005d18e8 ["CALLIND", null, ["register:0:8"]]
+ 005d18f8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d18f8 ["INT_ADD", "register:40f0:8", ["const:5d18f8:8", "const:4:8"]]
+ 005d18f8 ["CALLIND", null, ["register:0:8"]]
- 005d18e8 bytes 20013fd6
+ 005d18f8 bytes 20013fd6
- 005d1908 ["COPY", "register:0:8", ["register:4050:8"]]
- 005d1908 ["INT_ADD", "register:40f0:8", ["const:5d1908:8", "const:4:8"]]
- 005d1908 ["CALLIND", null, ["register:0:8"]]
+ 005d1918 ["COPY", "register:0:8", ["register:4050:8"]]
+ 005d1918 ["INT_ADD", "register:40f0:8", ["const:5d1918:8", "const:4:8"]]
+ 005d1918 ["CALLIND", null, ["register:0:8"]]
- 005d1908 bytes 40013fd6
+ 005d1918 bytes 40013fd6
~~~


<a id="compare-28a62860bc6f97f4f2d570d79d485185"></a>

### [`005d1ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1ad4.md) → [`005d1ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ae4.md) FUN_005d1ae4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005d13e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d13e8.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005d13f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d13f8.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d1b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1ad4.md#insn-005d1b48) · [`005d1b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1ad4.md#insn-005d1b90)
- 新版 [`005d1b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ae4.md#insn-005d1b58) · [`005d1ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ae4.md#insn-005d1ba0)

~~~diff
- 005d1b48 ["INT_ADD", "register:40f0:8", ["const:5d1b48:8", "const:4:8"]]
- 005d1b48 ["CALL", null, ["callee:00c59380:8"]]
+ 005d1b58 ["INT_ADD", "register:40f0:8", ["const:5d1b58:8", "const:4:8"]]
+ 005d1b58 ["CALL", null, ["callee:00c59380:8"]]
- 005d1b48 bytes 6a1d1a94
+ 005d1b58 bytes 0a1e1a94
- 005d1b90 ["INT_ADD", "register:40f0:8", ["const:5d1b90:8", "const:4:8"]]
- 005d1b90 ["CALL", null, ["callee:005d13f8:8"]]
+ 005d1ba0 ["INT_ADD", "register:40f0:8", ["const:5d1ba0:8", "const:4:8"]]
+ 005d1ba0 ["CALL", null, ["callee:005d13f8:8"]]
- 005d1b90 bytes 16feff97
+ 005d1ba0 bytes 16feff97
~~~


<a id="compare-cda77377fb341ec335eed59d1743a97e"></a>

### [`005d1b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1b94.md) → [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) FUN_005d1ba4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`005d0a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0a40.md) [`005d0da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0da4.md) [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) [`005d34c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d34c4.md) [`005d386c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d386c.md) · 呼出先 4件 [`00449d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449d18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 5件 [`005d0a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md) [`005d0db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0db4.md) [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) [`005d387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md) · 呼出先 4件 [`00449d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449d28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d1bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1b94.md#insn-005d1bc0) · [`005d1c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1b94.md#insn-005d1c2c) · [`005d1c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1b94.md#insn-005d1c78)
- 新版 [`005d1bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md#insn-005d1bd0) · [`005d1c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md#insn-005d1c3c) · [`005d1c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md#insn-005d1c88)

~~~diff
- 005d1bc0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d1bc0 ["INT_ADD", "register:40f0:8", ["const:5d1bc0:8", "const:4:8"]]
- 005d1bc0 ["CALLIND", null, ["register:0:8"]]
+ 005d1bd0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d1bd0 ["INT_ADD", "register:40f0:8", ["const:5d1bd0:8", "const:4:8"]]
+ 005d1bd0 ["CALLIND", null, ["register:0:8"]]
- 005d1bc0 bytes 00013fd6
+ 005d1bd0 bytes 00013fd6
- 005d1c2c ["INT_ADD", "register:40f0:8", ["const:5d1c2c:8", "const:4:8"]]
- 005d1c2c ["CALL", null, ["callee:00c591c0:8"]]
+ 005d1c3c ["INT_ADD", "register:40f0:8", ["const:5d1c3c:8", "const:4:8"]]
+ 005d1c3c ["CALL", null, ["callee:00c591c0:8"]]
- 005d1c2c bytes c11c1a94
+ 005d1c3c bytes 611d1a94
- 005d1c78 ["INT_ADD", "register:40f0:8", ["const:5d1c78:8", "const:4:8"]]
- 005d1c78 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d1c88 ["INT_ADD", "register:40f0:8", ["const:5d1c88:8", "const:4:8"]]
+ 005d1c88 ["CALL", null, ["callee:00c591c0:8"]]
- 005d1c78 bytes ae1c1a94
+ 005d1c88 bytes 4e1d1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2b38aa61c85a2d0994101ad4e7f34445"></a>

### [`005d1eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1eac.md) → [`005d1ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ebc.md) FUN_005d1ebc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d1ef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1eac.md#insn-005d1ef4) · [`005d1f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1eac.md#insn-005d1f08)
- 新版 [`005d1f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ebc.md#insn-005d1f04) · [`005d1f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ebc.md#insn-005d1f18)

~~~diff
- 005d1ef4 ["INT_ADD", "register:40f0:8", ["const:5d1ef4:8", "const:4:8"]]
- 005d1ef4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d1f04 ["INT_ADD", "register:40f0:8", ["const:5d1f04:8", "const:4:8"]]
+ 005d1f04 ["CALL", null, ["callee:00c591e0:8"]]
- 005d1ef4 bytes 171c1a94
+ 005d1f04 bytes b71c1a94
- 005d1f08 ["INT_ADD", "register:40f0:8", ["const:5d1f08:8", "const:4:8"]]
- 005d1f08 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d1f18 ["INT_ADD", "register:40f0:8", ["const:5d1f18:8", "const:4:8"]]
+ 005d1f18 ["CALL", null, ["callee:00c591e0:8"]]
- 005d1f08 bytes 121c1a94
+ 005d1f18 bytes b21c1a94
~~~


<a id="compare-4c7b0ed0322e7172c7783c8230f800df"></a>

### [`005d207c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d207c.md) → [`005d208c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d208c.md) FUN_005d208c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005d1f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1f38.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005d1f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1f48.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d208c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d207c.md#insn-005d208c)
- 新版 [`005d209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d208c.md#insn-005d209c)

~~~diff
- 005d208c ["INT_ADD", "register:40f0:8", ["const:5d208c:8", "const:4:8"]]
- 005d208c ["CALL", null, ["callee:005d1f48:8"]]
+ 005d209c ["INT_ADD", "register:40f0:8", ["const:5d209c:8", "const:4:8"]]
+ 005d209c ["CALL", null, ["callee:005d1f48:8"]]
- 005d208c bytes abffff97
+ 005d209c bytes abffff97
~~~


<a id="compare-c54c892e513b0a8b983ed3046101bce3"></a>

### [`005d20a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d20a0.md) → [`005d20b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md) FUN_005d20b0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`005d2a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2a00.md) [`005d2b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2b70.md) [`005d2dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2dd4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 7件 [`005d2a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2a10.md) [`005d2b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2b80.md) [`005d2de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2de4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d2118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d20a0.md#insn-005d2118) · [`005d2134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d20a0.md#insn-005d2134) · [`005d2154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d20a0.md#insn-005d2154)
- 新版 [`005d2128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md#insn-005d2128) · [`005d2144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md#insn-005d2144) · [`005d2164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md#insn-005d2164)

~~~diff
- 005d2118 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d2118 ["INT_ADD", "register:40f0:8", ["const:5d2118:8", "const:4:8"]]
- 005d2118 ["CALLIND", null, ["register:0:8"]]
+ 005d2128 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d2128 ["INT_ADD", "register:40f0:8", ["const:5d2128:8", "const:4:8"]]
+ 005d2128 ["CALLIND", null, ["register:0:8"]]
- 005d2118 bytes 00013fd6
+ 005d2128 bytes 00013fd6
- 005d2134 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d2134 ["INT_ADD", "register:40f0:8", ["const:5d2134:8", "const:4:8"]]
- 005d2134 ["CALLIND", null, ["register:0:8"]]
+ 005d2144 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d2144 ["INT_ADD", "register:40f0:8", ["const:5d2144:8", "const:4:8"]]
+ 005d2144 ["CALLIND", null, ["register:0:8"]]
- 005d2134 bytes 20013fd6
+ 005d2144 bytes 20013fd6
- 005d2154 ["INT_ADD", "register:40f0:8", ["const:5d2154:8", "const:4:8"]]
- 005d2154 ["CALL", null, ["callee:005d2b80:8"]]
+ 005d2164 ["INT_ADD", "register:40f0:8", ["const:5d2164:8", "const:4:8"]]
+ 005d2164 ["CALL", null, ["callee:005d2b80:8"]]
- 005d2154 bytes 87020094
+ 005d2164 bytes 87020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b609a3bbda5e6f90ece1aa951a34b4d9"></a>

### [`005d2a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2a00.md) → [`005d2a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2a10.md) FUN_005d2a10

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d20a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d20a0.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`005d20b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d2a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2a00.md#insn-005d2a84) · [`005d2aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2a00.md#insn-005d2aac) · [`005d2ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2a00.md#insn-005d2ae8)
- 新版 [`005d2a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2a10.md#insn-005d2a94) · [`005d2abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2a10.md#insn-005d2abc) · [`005d2af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2a10.md#insn-005d2af8)

~~~diff
- 005d2a84 ["INT_ADD", "register:40f0:8", ["const:5d2a84:8", "const:4:8"]]
- 005d2a84 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d2a94 ["INT_ADD", "register:40f0:8", ["const:5d2a94:8", "const:4:8"]]
+ 005d2a94 ["CALL", null, ["callee:00c591c0:8"]]
- 005d2a84 bytes 2b191a94
+ 005d2a94 bytes cb191a94
- 005d2aac ["INT_ADD", "register:40f0:8", ["const:5d2aac:8", "const:4:8"]]
- 005d2aac ["CALL", null, ["callee:00c59330:8"]]
+ 005d2abc ["INT_ADD", "register:40f0:8", ["const:5d2abc:8", "const:4:8"]]
+ 005d2abc ["CALL", null, ["callee:00c59330:8"]]
- 005d2aac bytes 7d191a94
+ 005d2abc bytes 1d1a1a94
- 005d2ae8 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d2ae8 ["INT_ADD", "register:40f0:8", ["const:5d2ae8:8", "const:4:8"]]
- 005d2ae8 ["CALLIND", null, ["register:0:8"]]
+ 005d2af8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d2af8 ["INT_ADD", "register:40f0:8", ["const:5d2af8:8", "const:4:8"]]
+ 005d2af8 ["CALLIND", null, ["register:0:8"]]
- 005d2ae8 bytes 20013fd6
+ 005d2af8 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9fce1199bf928cf1850fe15c93575bc"></a>

### [`005d2b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2b70.md) → [`005d2b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2b80.md) FUN_005d2b80

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d20a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d20a0.md) · 呼出先 7件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`005d20b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d2bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2b70.md#insn-005d2bf4) · [`005d2c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2b70.md#insn-005d2c1c) · [`005d2c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2b70.md#insn-005d2c5c)
- 新版 [`005d2c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2b80.md#insn-005d2c04) · [`005d2c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2b80.md#insn-005d2c2c) · [`005d2c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2b80.md#insn-005d2c6c)

~~~diff
- 005d2bf4 ["INT_ADD", "register:40f0:8", ["const:5d2bf4:8", "const:4:8"]]
- 005d2bf4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d2c04 ["INT_ADD", "register:40f0:8", ["const:5d2c04:8", "const:4:8"]]
+ 005d2c04 ["CALL", null, ["callee:00c591c0:8"]]
- 005d2bf4 bytes cf181a94
+ 005d2c04 bytes 6f191a94
- 005d2c1c ["INT_ADD", "register:40f0:8", ["const:5d2c1c:8", "const:4:8"]]
- 005d2c1c ["CALL", null, ["callee:00c59330:8"]]
+ 005d2c2c ["INT_ADD", "register:40f0:8", ["const:5d2c2c:8", "const:4:8"]]
+ 005d2c2c ["CALL", null, ["callee:00c59330:8"]]
- 005d2c1c bytes 21191a94
+ 005d2c2c bytes c1191a94
- 005d2c5c ["INT_ADD", "register:40f0:8", ["const:5d2c5c:8", "const:4:8"]]
- 005d2c5c ["CALL", null, ["callee:00c5bb30:8"]]
+ 005d2c6c ["INT_ADD", "register:40f0:8", ["const:5d2c6c:8", "const:4:8"]]
+ 005d2c6c ["CALL", null, ["callee:00c5bb30:8"]]
- 005d2c5c bytes 11231a94
+ 005d2c6c bytes b1231a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bf0a83c1ffb323e343b9cc26d0cb9903"></a>

### [`005d2dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2dd4.md) → [`005d2de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2de4.md) FUN_005d2de4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d20a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d20a0.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`005d20b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d20b0.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d2e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2dd4.md#insn-005d2e58) · [`005d2e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2dd4.md#insn-005d2e80) · [`005d2ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2dd4.md#insn-005d2ebc)
- 新版 [`005d2e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2de4.md#insn-005d2e68) · [`005d2e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2de4.md#insn-005d2e90) · [`005d2ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2de4.md#insn-005d2ecc)

~~~diff
- 005d2e58 ["INT_ADD", "register:40f0:8", ["const:5d2e58:8", "const:4:8"]]
- 005d2e58 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d2e68 ["INT_ADD", "register:40f0:8", ["const:5d2e68:8", "const:4:8"]]
+ 005d2e68 ["CALL", null, ["callee:00c591c0:8"]]
- 005d2e58 bytes 36181a94
+ 005d2e68 bytes d6181a94
- 005d2e80 ["INT_ADD", "register:40f0:8", ["const:5d2e80:8", "const:4:8"]]
- 005d2e80 ["CALL", null, ["callee:00c59330:8"]]
+ 005d2e90 ["INT_ADD", "register:40f0:8", ["const:5d2e90:8", "const:4:8"]]
+ 005d2e90 ["CALL", null, ["callee:00c59330:8"]]
- 005d2e80 bytes 88181a94
+ 005d2e90 bytes 28191a94
- 005d2ebc ["COPY", "register:0:8", ["register:4048:8"]]
- 005d2ebc ["INT_ADD", "register:40f0:8", ["const:5d2ebc:8", "const:4:8"]]
- 005d2ebc ["CALLIND", null, ["register:0:8"]]
+ 005d2ecc ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d2ecc ["INT_ADD", "register:40f0:8", ["const:5d2ecc:8", "const:4:8"]]
+ 005d2ecc ["CALLIND", null, ["register:0:8"]]
- 005d2ebc bytes 20013fd6
+ 005d2ecc bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b86e5a4f5862d8dd0b39bae483ccb705"></a>

### [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) → [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) FUN_005d3004

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d0a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0a40.md) · 呼出先 14件 [`005d1b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1b94.md) [`005d2fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2fa8.md) [`005d34c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d34c4.md) [`005d3750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3750.md) [`005d386c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d386c.md)
- 新版 呼出元 1件 [`005d0a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0a50.md) · 呼出先 14件 [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2fb8.md) [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) [`005d3760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md) [`005d387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d3090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md#insn-005d3090) · [`005d30fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md#insn-005d30fc) · [`005d315c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md#insn-005d315c)
- 新版 [`005d30a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md#insn-005d30a0) · [`005d310c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md#insn-005d310c) · [`005d316c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md#insn-005d316c)

~~~diff
- 005d3090 ["INT_ADD", "register:40f0:8", ["const:5d3090:8", "const:4:8"]]
- 005d3090 ["CALL", null, ["callee:005d34d4:8"]]
+ 005d30a0 ["INT_ADD", "register:40f0:8", ["const:5d30a0:8", "const:4:8"]]
+ 005d30a0 ["CALL", null, ["callee:005d34d4:8"]]
- 005d3090 bytes 0d010094
+ 005d30a0 bytes 0d010094
- 005d30fc ["INT_ADD", "register:40f0:8", ["const:5d30fc:8", "const:4:8"]]
- 005d30fc ["CALL", null, ["callee:005d3760:8"]]
+ 005d310c ["INT_ADD", "register:40f0:8", ["const:5d310c:8", "const:4:8"]]
+ 005d310c ["CALL", null, ["callee:005d3760:8"]]
- 005d30fc bytes 95010094
+ 005d310c bytes 95010094
- 005d315c ["INT_ADD", "register:40f0:8", ["const:5d315c:8", "const:4:8"]]
- 005d315c ["CALL", null, ["callee:005d39a0:8"]]
+ 005d316c ["INT_ADD", "register:40f0:8", ["const:5d316c:8", "const:4:8"]]
+ 005d316c ["CALL", null, ["callee:005d39a0:8"]]
- 005d315c bytes 0d020094
+ 005d316c bytes 0d020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1031aa68a06ab4b9694609c9e31320f"></a>

### [`005d34c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d34c4.md) → [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) FUN_005d34d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) · 呼出先 11件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`005d1b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1b94.md) [`005d2fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2fa8.md) [`005d4048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4048.md)
- 新版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 11件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2fb8.md) [`005d4058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d3554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d34c4.md#insn-005d3554) · [`005d358c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d34c4.md#insn-005d358c) · [`005d3608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d34c4.md#insn-005d3608)
- 新版 [`005d3564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md#insn-005d3564) · [`005d359c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md#insn-005d359c) · [`005d3618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md#insn-005d3618)

~~~diff
- 005d3554 ["INT_ADD", "register:40f0:8", ["const:5d3554:8", "const:4:8"]]
- 005d3554 ["CALL", null, ["callee:005d42b0:8"]]
+ 005d3564 ["INT_ADD", "register:40f0:8", ["const:5d3564:8", "const:4:8"]]
+ 005d3564 ["CALL", null, ["callee:005d42b0:8"]]
- 005d3554 bytes 53030094
+ 005d3564 bytes 53030094
- 005d358c ["INT_ADD", "register:40f0:8", ["const:5d358c:8", "const:4:8"]]
- 005d358c ["CALL", null, ["callee:005d4514:8"]]
+ 005d359c ["INT_ADD", "register:40f0:8", ["const:5d359c:8", "const:4:8"]]
+ 005d359c ["CALL", null, ["callee:005d4514:8"]]
- 005d358c bytes de030094
+ 005d359c bytes de030094
- 005d3608 ["INT_ADD", "register:40f0:8", ["const:5d3608:8", "const:4:8"]]
- 005d3608 ["CALL", null, ["callee:005d1ba4:8"]]
+ 005d3618 ["INT_ADD", "register:40f0:8", ["const:5d3618:8", "const:4:8"]]
+ 005d3618 ["CALL", null, ["callee:005d1ba4:8"]]
- 005d3608 bytes 63f9ff97
+ 005d3618 bytes 63f9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43ae2ea7c9ee4cc29556c2488bab784b"></a>

### [`005d3750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3750.md) → [`005d3760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md) FUN_005d3760

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) · 呼出先 5件 [`005d2fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2fa8.md) [`005d4254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4254.md) [`005d42a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d42a0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 5件 [`005d2fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d2/005d2fb8.md) [`005d4264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4264.md) [`005d42b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d37d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3750.md#insn-005d37d0) · [`005d37e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3750.md#insn-005d37e0) · [`005d3850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3750.md#insn-005d3850)
- 新版 [`005d37e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md#insn-005d37e0) · [`005d37f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md#insn-005d37f0) · [`005d3860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md#insn-005d3860)

~~~diff
- 005d37d0 ["INT_ADD", "register:40f0:8", ["const:5d37d0:8", "const:4:8"]]
- 005d37d0 ["CALL", null, ["callee:005d42b0:8"]]
+ 005d37e0 ["INT_ADD", "register:40f0:8", ["const:5d37e0:8", "const:4:8"]]
+ 005d37e0 ["CALL", null, ["callee:005d42b0:8"]]
- 005d37d0 bytes b4020094
+ 005d37e0 bytes b4020094
- 005d37e0 ["INT_ADD", "register:40f0:8", ["const:5d37e0:8", "const:4:8"]]
- 005d37e0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d37f0 ["INT_ADD", "register:40f0:8", ["const:5d37f0:8", "const:4:8"]]
+ 005d37f0 ["CALL", null, ["callee:00c591e0:8"]]
- 005d37e0 bytes dc151a94
+ 005d37f0 bytes 7c161a94
- 005d3850 ["INT_ADD", "register:40f0:8", ["const:5d3850:8", "const:4:8"]]
- 005d3850 ["CALL", null, ["callee:005d2fb8:8"]]
+ 005d3860 ["INT_ADD", "register:40f0:8", ["const:5d3860:8", "const:4:8"]]
+ 005d3860 ["CALL", null, ["callee:005d2fb8:8"]]
- 005d3850 bytes d6fdff97
+ 005d3860 bytes d6fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ac638f7a8e63f1e25e8d5ed9a968e6d1"></a>

### [`005d386c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d386c.md) → [`005d387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md) FUN_005d387c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) · 呼出先 5件 [`005d0c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0c90.md) [`005d0fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0fa8.md) [`005d1b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1b94.md) [`005d490c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d490c.md) [`00c5b880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b880.md)
- 新版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 5件 [`005d0ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0ca0.md) [`005d0fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0fb8.md) [`005d1ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1ba4.md) [`005d491c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md) [`00c5bb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d38fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d386c.md#insn-005d38fc) · [`005d3928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d386c.md#insn-005d3928) · [`005d3938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d386c.md#insn-005d3938)
- 新版 [`005d390c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md#insn-005d390c) · [`005d3938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md#insn-005d3938) · [`005d3948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md#insn-005d3948)

~~~diff
- 005d38fc ["INT_ADD", "register:40f0:8", ["const:5d38fc:8", "const:4:8"]]
- 005d38fc ["CALL", null, ["callee:005d491c:8"]]
+ 005d390c ["INT_ADD", "register:40f0:8", ["const:5d390c:8", "const:4:8"]]
+ 005d390c ["CALL", null, ["callee:005d491c:8"]]
- 005d38fc bytes 04040094
+ 005d390c bytes 04040094
- 005d3928 ["INT_ADD", "register:40f0:8", ["const:5d3928:8", "const:4:8"]]
- 005d3928 ["CALL", null, ["callee:005d1ba4:8"]]
+ 005d3938 ["INT_ADD", "register:40f0:8", ["const:5d3938:8", "const:4:8"]]
+ 005d3938 ["CALL", null, ["callee:005d1ba4:8"]]
- 005d3928 bytes 9bf8ff97
+ 005d3938 bytes 9bf8ff97
- 005d3938 ["INT_ADD", "register:40f0:8", ["const:5d3938:8", "const:4:8"]]
- 005d3938 ["CALL", null, ["callee:00c5bb10:8"]]
+ 005d3948 ["INT_ADD", "register:40f0:8", ["const:5d3948:8", "const:4:8"]]
+ 005d3948 ["CALL", null, ["callee:00c5bb10:8"]]
- 005d3938 bytes d21f1a94
+ 005d3948 bytes 72201a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69773ff1789fb57151ff776e47321c3e"></a>

### [`005d3990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3990.md) → [`005d39a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md) FUN_005d39a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) [`005d5f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5f80.md) · 呼出先 3件 [`005d0c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0c90.md) [`005d12a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d12a8.md) [`00c5b880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b880.md)
- 新版 呼出元 2件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) [`005d5f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md) · 呼出先 3件 [`005d0ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0ca0.md) [`005d12b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d12b8.md) [`00c5bb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d3a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3990.md#insn-005d3a8c) · [`005d3b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3990.md#insn-005d3b38) · [`005d3b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3990.md#insn-005d3b50)
- 新版 [`005d3a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md#insn-005d3a9c) · [`005d3b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md#insn-005d3b48) · [`005d3b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md#insn-005d3b60)

~~~diff
- 005d3a8c ["INT_ADD", "register:40f0:8", ["const:5d3a8c:8", "const:4:8"]]
- 005d3a8c ["CALL", null, ["callee:00c5bb10:8"]]
+ 005d3a9c ["INT_ADD", "register:40f0:8", ["const:5d3a9c:8", "const:4:8"]]
+ 005d3a9c ["CALL", null, ["callee:00c5bb10:8"]]
- 005d3a8c bytes 7d1f1a94
+ 005d3a9c bytes 1d201a94
- 005d3b38 ["INT_ADD", "register:40f0:8", ["const:5d3b38:8", "const:4:8"]]
- 005d3b38 ["CALL", null, ["callee:005d12b8:8"]]
+ 005d3b48 ["INT_ADD", "register:40f0:8", ["const:5d3b48:8", "const:4:8"]]
+ 005d3b48 ["CALL", null, ["callee:005d12b8:8"]]
- 005d3b38 bytes dcf5ff97
+ 005d3b48 bytes dcf5ff97
- 005d3b50 ["INT_ADD", "register:40f0:8", ["const:5d3b50:8", "const:4:8"]]
- 005d3b50 ["CALL", null, ["callee:00c5bb10:8"]]
+ 005d3b60 ["INT_ADD", "register:40f0:8", ["const:5d3b60:8", "const:4:8"]]
+ 005d3b60 ["CALL", null, ["callee:00c5bb10:8"]]
- 005d3b50 bytes 4c1f1a94
+ 005d3b60 bytes ec1f1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7f6db88ebd69d199ed76cdcd71c02b42"></a>

### [`005d3b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3b78.md) → [`005d3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md) FUN_005d3b88

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) · 呼出先 7件 [`004ec5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ec/004ec5b8.md) [`005d4a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4a68.md) [`005d4c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4c2c.md) [`005d4c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4c78.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 7件 [`004ec5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ec/004ec5c8.md) [`005d4a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md) [`005d4c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c3c.md) [`005d4c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d3bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3b78.md#insn-005d3bf8) · [`005d3c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3b78.md#insn-005d3c74) · [`005d3d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3b78.md#insn-005d3d10)
- 新版 [`005d3c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md#insn-005d3c08) · [`005d3c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md#insn-005d3c84) · [`005d3d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md#insn-005d3d20)

~~~diff
- 005d3bf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d3bf8 ["INT_ADD", "register:40f0:8", ["const:5d3bf8:8", "const:4:8"]]
- 005d3bf8 ["CALLIND", null, ["register:0:8"]]
+ 005d3c08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d3c08 ["INT_ADD", "register:40f0:8", ["const:5d3c08:8", "const:4:8"]]
+ 005d3c08 ["CALLIND", null, ["register:0:8"]]
- 005d3bf8 bytes 00013fd6
+ 005d3c08 bytes 00013fd6
- 005d3c74 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d3c74 ["INT_ADD", "register:40f0:8", ["const:5d3c74:8", "const:4:8"]]
- 005d3c74 ["CALLIND", null, ["register:0:8"]]
+ 005d3c84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d3c84 ["INT_ADD", "register:40f0:8", ["const:5d3c84:8", "const:4:8"]]
+ 005d3c84 ["CALLIND", null, ["register:0:8"]]
- 005d3c74 bytes 00013fd6
+ 005d3c84 bytes 00013fd6
- 005d3d10 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d3d10 ["INT_ADD", "register:40f0:8", ["const:5d3d10:8", "const:4:8"]]
- 005d3d10 ["CALLIND", null, ["register:0:8"]]
+ 005d3d20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d3d20 ["INT_ADD", "register:40f0:8", ["const:5d3d20:8", "const:4:8"]]
+ 005d3d20 ["CALLIND", null, ["register:0:8"]]
- 005d3d10 bytes 00013fd6
+ 005d3d20 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02a411c96b228da4064c5defb2e48cb2"></a>

### [`005d4048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4048.md) → [`005d4058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md) FUN_005d4058

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) [`005d34c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d34c4.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005d4e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4e2c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d4e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4e3c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d407c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4048.md#insn-005d407c) · [`005d4098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4048.md#insn-005d4098) · [`005d4150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4048.md#insn-005d4150)
- 新版 [`005d408c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md#insn-005d408c) · [`005d40a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md#insn-005d40a8) · [`005d4160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4058.md#insn-005d4160)

~~~diff
- 005d407c ["COPY", "register:0:8", ["register:4040:8"]]
- 005d407c ["INT_ADD", "register:40f0:8", ["const:5d407c:8", "const:4:8"]]
- 005d407c ["CALLIND", null, ["register:0:8"]]
+ 005d408c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d408c ["INT_ADD", "register:40f0:8", ["const:5d408c:8", "const:4:8"]]
+ 005d408c ["CALLIND", null, ["register:0:8"]]
- 005d407c bytes 00013fd6
+ 005d408c bytes 00013fd6
- 005d4098 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d4098 ["INT_ADD", "register:40f0:8", ["const:5d4098:8", "const:4:8"]]
- 005d4098 ["CALLIND", null, ["register:0:8"]]
+ 005d40a8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d40a8 ["INT_ADD", "register:40f0:8", ["const:5d40a8:8", "const:4:8"]]
+ 005d40a8 ["CALLIND", null, ["register:0:8"]]
- 005d4098 bytes 20013fd6
+ 005d40a8 bytes 20013fd6
- 005d4150 ["INT_ADD", "register:40f0:8", ["const:5d4150:8", "const:4:8"]]
- 005d4150 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d4160 ["INT_ADD", "register:40f0:8", ["const:5d4160:8", "const:4:8"]]
+ 005d4160 ["CALL", null, ["callee:00c591c0:8"]]
- 005d4150 bytes 78131a94
+ 005d4160 bytes 18141a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2f0b13fdd822eeb444b9b377095c9088"></a>

### [`005d42a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d42a0.md) → [`005d42b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md) FUN_005d42b0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005d34c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d34c4.md) [`005d3750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3750.md) · 呼出先 7件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 2件 [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) [`005d3760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3760.md) · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d4324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d42a0.md#insn-005d4324) · [`005d434c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d42a0.md#insn-005d434c) · [`005d438c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d42a0.md#insn-005d438c)
- 新版 [`005d4334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md#insn-005d4334) · [`005d435c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md#insn-005d435c) · [`005d439c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d42b0.md#insn-005d439c)

~~~diff
- 005d4324 ["INT_ADD", "register:40f0:8", ["const:5d4324:8", "const:4:8"]]
- 005d4324 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d4334 ["INT_ADD", "register:40f0:8", ["const:5d4334:8", "const:4:8"]]
+ 005d4334 ["CALL", null, ["callee:00c591c0:8"]]
- 005d4324 bytes 03131a94
+ 005d4334 bytes a3131a94
- 005d434c ["INT_ADD", "register:40f0:8", ["const:5d434c:8", "const:4:8"]]
- 005d434c ["CALL", null, ["callee:00c59330:8"]]
+ 005d435c ["INT_ADD", "register:40f0:8", ["const:5d435c:8", "const:4:8"]]
+ 005d435c ["CALL", null, ["callee:00c59330:8"]]
- 005d434c bytes 55131a94
+ 005d435c bytes f5131a94
- 005d438c ["INT_ADD", "register:40f0:8", ["const:5d438c:8", "const:4:8"]]
- 005d438c ["CALL", null, ["callee:00c5bb30:8"]]
+ 005d439c ["INT_ADD", "register:40f0:8", ["const:5d439c:8", "const:4:8"]]
+ 005d439c ["CALL", null, ["callee:00c5bb30:8"]]
- 005d438c bytes 451d1a94
+ 005d439c bytes e51d1a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74496583775649c981c519c24056fc01"></a>

### [`005d4504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4504.md) → [`005d4514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4514.md) FUN_005d4514

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d34c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d34c4.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005d34d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d34d4.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d45d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4504.md#insn-005d45d4) · [`005d4640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4504.md#insn-005d4640) · [`005d469c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4504.md#insn-005d469c)
- 新版 [`005d45e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4514.md#insn-005d45e4) · [`005d4650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4514.md#insn-005d4650) · [`005d46ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4514.md#insn-005d46ac)

~~~diff
- 005d45d4 ["INT_ADD", "register:40f0:8", ["const:5d45d4:8", "const:4:8"]]
- 005d45d4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d45e4 ["INT_ADD", "register:40f0:8", ["const:5d45e4:8", "const:4:8"]]
+ 005d45e4 ["CALL", null, ["callee:00c591c0:8"]]
- 005d45d4 bytes 57121a94
+ 005d45e4 bytes f7121a94
- 005d4640 ["COPY", "register:0:8", ["register:4048:8"]]
- 005d4640 ["INT_ADD", "register:40f0:8", ["const:5d4640:8", "const:4:8"]]
- 005d4640 ["CALLIND", null, ["register:0:8"]]
+ 005d4650 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005d4650 ["INT_ADD", "register:40f0:8", ["const:5d4650:8", "const:4:8"]]
+ 005d4650 ["CALLIND", null, ["register:0:8"]]
- 005d4640 bytes 20013fd6
+ 005d4650 bytes 20013fd6
- 005d469c ["INT_ADD", "register:40f0:8", ["const:5d469c:8", "const:4:8"]]
- 005d469c ["CALL", null, ["callee:00c591e0:8"]]
+ 005d46ac ["INT_ADD", "register:40f0:8", ["const:5d46ac:8", "const:4:8"]]
+ 005d46ac ["CALL", null, ["callee:00c591e0:8"]]
- 005d469c bytes 2d121a94
+ 005d46ac bytes cd121a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c972f87a585f6386bc03df6fade37d7f"></a>

### [`005d4778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4778.md) → [`005d4788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4788.md) FUN_005d4788

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d2/005d2ff4.md) · 呼出先 6件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`005d3004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3004.md) · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d47fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4778.md#insn-005d47fc) · [`005d4824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4778.md#insn-005d4824) · [`005d485c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4778.md#insn-005d485c)
- 新版 [`005d480c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4788.md#insn-005d480c) · [`005d4834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4788.md#insn-005d4834) · [`005d486c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4788.md#insn-005d486c)

~~~diff
- 005d47fc ["INT_ADD", "register:40f0:8", ["const:5d47fc:8", "const:4:8"]]
- 005d47fc ["CALL", null, ["callee:00c591c0:8"]]
+ 005d480c ["INT_ADD", "register:40f0:8", ["const:5d480c:8", "const:4:8"]]
+ 005d480c ["CALL", null, ["callee:00c591c0:8"]]
- 005d47fc bytes cd111a94
+ 005d480c bytes 6d121a94
- 005d4824 ["INT_ADD", "register:40f0:8", ["const:5d4824:8", "const:4:8"]]
- 005d4824 ["CALL", null, ["callee:00c59330:8"]]
+ 005d4834 ["INT_ADD", "register:40f0:8", ["const:5d4834:8", "const:4:8"]]
+ 005d4834 ["CALL", null, ["callee:00c59330:8"]]
- 005d4824 bytes 1f121a94
+ 005d4834 bytes bf121a94
- 005d485c ["COPY", "register:0:8", ["register:4040:8"]]
- 005d485c ["INT_ADD", "register:40f0:8", ["const:5d485c:8", "const:4:8"]]
- 005d485c ["CALLIND", null, ["register:0:8"]]
+ 005d486c ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d486c ["INT_ADD", "register:40f0:8", ["const:5d486c:8", "const:4:8"]]
+ 005d486c ["CALLIND", null, ["register:0:8"]]
- 005d485c bytes 00013fd6
+ 005d486c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9ed71c602ba532ec780de5f9f31783d8"></a>

### [`005d490c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d490c.md) → [`005d491c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md) FUN_005d491c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d386c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d386c.md) · 呼出先 4件 [`00449d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00449/00449d18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`005d387c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d387c.md) · 呼出先 4件 [`00449d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00449/00449d28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d4938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d490c.md#insn-005d4938) · [`005d49a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d490c.md#insn-005d49a4) · [`005d49f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d490c.md#insn-005d49f0)
- 新版 [`005d4948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md#insn-005d4948) · [`005d49b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md#insn-005d49b4) · [`005d4a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d491c.md#insn-005d4a00)

~~~diff
- 005d4938 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d4938 ["INT_ADD", "register:40f0:8", ["const:5d4938:8", "const:4:8"]]
- 005d4938 ["CALLIND", null, ["register:0:8"]]
+ 005d4948 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d4948 ["INT_ADD", "register:40f0:8", ["const:5d4948:8", "const:4:8"]]
+ 005d4948 ["CALLIND", null, ["register:0:8"]]
- 005d4938 bytes 00013fd6
+ 005d4948 bytes 00013fd6
- 005d49a4 ["INT_ADD", "register:40f0:8", ["const:5d49a4:8", "const:4:8"]]
- 005d49a4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d49b4 ["INT_ADD", "register:40f0:8", ["const:5d49b4:8", "const:4:8"]]
+ 005d49b4 ["CALL", null, ["callee:00c591c0:8"]]
- 005d49a4 bytes 63111a94
+ 005d49b4 bytes 03121a94
- 005d49f0 ["INT_ADD", "register:40f0:8", ["const:5d49f0:8", "const:4:8"]]
- 005d49f0 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d4a00 ["INT_ADD", "register:40f0:8", ["const:5d4a00:8", "const:4:8"]]
+ 005d4a00 ["CALL", null, ["callee:00c591c0:8"]]
- 005d49f0 bytes 50111a94
+ 005d4a00 bytes f0111a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-888e0176b926033fef1d9ebf2a4b590c"></a>

### [`005d4a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4a68.md) → [`005d4a78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md) FUN_005d4a78

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d3b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3b78.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005d3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d4b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4a68.md#insn-005d4b38) · [`005d4ba4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4a68.md#insn-005d4ba4) · [`005d4bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4a68.md#insn-005d4bb4)
- 新版 [`005d4b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md#insn-005d4b48) · [`005d4bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md#insn-005d4bb4) · [`005d4bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4a78.md#insn-005d4bc4)

~~~diff
- 005d4b38 ["INT_ADD", "register:40f0:8", ["const:5d4b38:8", "const:4:8"]]
- 005d4b38 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d4b48 ["INT_ADD", "register:40f0:8", ["const:5d4b48:8", "const:4:8"]]
+ 005d4b48 ["CALL", null, ["callee:00c591c0:8"]]
- 005d4b38 bytes fe101a94
+ 005d4b48 bytes 9e111a94
- 005d4ba4 ["COPY", "register:0:8", ["register:4050:8"]]
- 005d4ba4 ["INT_ADD", "register:40f0:8", ["const:5d4ba4:8", "const:4:8"]]
- 005d4ba4 ["CALLIND", null, ["register:0:8"]]
+ 005d4bb4 ["COPY", "register:0:8", ["register:4050:8"]]
+ 005d4bb4 ["INT_ADD", "register:40f0:8", ["const:5d4bb4:8", "const:4:8"]]
+ 005d4bb4 ["CALLIND", null, ["register:0:8"]]
- 005d4ba4 bytes 40013fd6
+ 005d4bb4 bytes 40013fd6
- 005d4bb4 ["INT_ADD", "register:40f0:8", ["const:5d4bb4:8", "const:4:8"]]
- 005d4bb4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d4bc4 ["INT_ADD", "register:40f0:8", ["const:5d4bc4:8", "const:4:8"]]
+ 005d4bc4 ["CALL", null, ["callee:00c591e0:8"]]
- 005d4bb4 bytes e7101a94
+ 005d4bc4 bytes 87111a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-40440fef844d683eed68c22181b5180a"></a>

### [`005d4c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4c78.md) → [`005d4c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md) FUN_005d4c88

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d3b78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3b78.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005d4e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4e18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005d3b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d3b88.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d4e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4e28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d4d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4c78.md#insn-005d4d00) · [`005d4dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4c78.md#insn-005d4dc4) · [`005d4dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4c78.md#insn-005d4dd4)
- 新版 [`005d4d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md#insn-005d4d10) · [`005d4dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md#insn-005d4dd4) · [`005d4de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4c88.md#insn-005d4de4)

~~~diff
- 005d4d00 ["INT_ADD", "register:40f0:8", ["const:5d4d00:8", "const:4:8"]]
- 005d4d00 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d4d10 ["INT_ADD", "register:40f0:8", ["const:5d4d10:8", "const:4:8"]]
+ 005d4d10 ["CALL", null, ["callee:00c591c0:8"]]
- 005d4d00 bytes 8c101a94
+ 005d4d10 bytes 2c111a94
- 005d4dc4 ["INT_ADD", "register:40f0:8", ["const:5d4dc4:8", "const:4:8"]]
- 005d4dc4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d4dd4 ["INT_ADD", "register:40f0:8", ["const:5d4dd4:8", "const:4:8"]]
+ 005d4dd4 ["CALL", null, ["callee:00c591e0:8"]]
- 005d4dc4 bytes 63101a94
+ 005d4dd4 bytes 03111a94
- 005d4dd4 ["INT_ADD", "register:40f0:8", ["const:5d4dd4:8", "const:4:8"]]
- 005d4dd4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d4de4 ["INT_ADD", "register:40f0:8", ["const:5d4de4:8", "const:4:8"]]
+ 005d4de4 ["CALL", null, ["callee:00c591e0:8"]]
- 005d4dd4 bytes 5f101a94
+ 005d4de4 bytes ff101a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8f3beef97639f92bac03583ead1215e5"></a>

### [`005d57f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d57f8.md) → [`005d5808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5808.md) FUN_005d5808

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005ce0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005ce/005ce0f0.md) [`005d55ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d55ec.md) · 呼出先 3件 [`005d4f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d4/005d4f38.md) [`005d5078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5078.md) [`005d50c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d50c4.md)
- 新版 呼出元 2件 [`005ce100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005ce/005ce100.md) [`005d55fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d55fc.md) · 呼出先 3件 [`005d4f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d4/005d4f48.md) [`005d5088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5088.md) [`005d50d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d50d4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d5830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d57f8.md#insn-005d5830) · [`005d5a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d57f8.md#insn-005d5a14) · [`005d5a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d57f8.md#insn-005d5a2c)
- 新版 [`005d5840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5808.md#insn-005d5840) · [`005d5a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5808.md#insn-005d5a24) · [`005d5a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5808.md#insn-005d5a3c)

~~~diff
- 005d5830 ["INT_ADD", "register:40f0:8", ["const:5d5830:8", "const:4:8"]]
- 005d5830 ["CALL", null, ["callee:005d4f48:8"]]
+ 005d5840 ["INT_ADD", "register:40f0:8", ["const:5d5840:8", "const:4:8"]]
+ 005d5840 ["CALL", null, ["callee:005d4f48:8"]]
- 005d5830 bytes c2fdff97
+ 005d5840 bytes c2fdff97
- 005d5a14 ["INT_ADD", "register:40f0:8", ["const:5d5a14:8", "const:4:8"]]
- 005d5a14 ["CALL", null, ["callee:005d50d4:8"]]
+ 005d5a24 ["INT_ADD", "register:40f0:8", ["const:5d5a24:8", "const:4:8"]]
+ 005d5a24 ["CALL", null, ["callee:005d50d4:8"]]
- 005d5a14 bytes acfdff97
+ 005d5a24 bytes acfdff97
- 005d5a2c ["INT_ADD", "register:40f0:8", ["const:5d5a2c:8", "const:4:8"]]
- 005d5a2c ["CALL", null, ["callee:005d4f48:8"]]
+ 005d5a3c ["INT_ADD", "register:40f0:8", ["const:5d5a3c:8", "const:4:8"]]
+ 005d5a3c ["CALL", null, ["callee:005d4f48:8"]]
- 005d5a2c bytes 43fdff97
+ 005d5a3c bytes 43fdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd14d5b85b2469f3fab06fc1832c3c79"></a>

### [`005d5bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5bfc.md) → [`005d5c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c0c.md) FUN_005d5c0c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d5f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5f80.md) · 呼出先 2件 [`005d13e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d13e8.md) [`005d1434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d1434.md)
- 新版 呼出元 1件 [`005d5f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md) · 呼出先 2件 [`005d13f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d13f8.md) [`005d1444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d1444.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d5c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5bfc.md#insn-005d5c3c) · [`005d5c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5bfc.md#insn-005d5c58)
- 新版 [`005d5c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c0c.md#insn-005d5c4c) · [`005d5c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c0c.md#insn-005d5c68)

~~~diff
- 005d5c3c ["INT_ADD", "register:40f0:8", ["const:5d5c3c:8", "const:4:8"]]
- 005d5c3c ["CALL", null, ["callee:005d1444:8"]]
+ 005d5c4c ["INT_ADD", "register:40f0:8", ["const:5d5c4c:8", "const:4:8"]]
+ 005d5c4c ["CALL", null, ["callee:005d1444:8"]]
- 005d5c3c bytes feedff97
+ 005d5c4c bytes feedff97
- 005d5c58 ["INT_ADD", "register:40f0:8", ["const:5d5c58:8", "const:4:8"]]
- 005d5c58 ["CALL", null, ["callee:005d13f8:8"]]
+ 005d5c68 ["INT_ADD", "register:40f0:8", ["const:5d5c68:8", "const:4:8"]]
+ 005d5c68 ["CALL", null, ["callee:005d13f8:8"]]
- 005d5c58 bytes e4edff97
+ 005d5c68 bytes e4edff97
~~~


<a id="compare-3b02fe4d3a56a8e362da9f26cf3279da"></a>

### [`005d5f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5f80.md) → [`005d5f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md) FUN_005d5f90

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d5e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5e58.md) · 呼出先 3件 [`005d12a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d1/005d12a8.md) [`005d3990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d3/005d3990.md) [`005d5bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5bfc.md)
- 新版 呼出元 1件 [`005d5e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5e68.md) · 呼出先 3件 [`005d12b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d1/005d12b8.md) [`005d39a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d3/005d39a0.md) [`005d5c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5c0c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d5fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5f80.md#insn-005d5fec) · [`005d6034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d5/005d5f80.md#insn-005d6034)
- 新版 [`005d5ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md#insn-005d5ffc) · [`005d6044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d5/005d5f90.md#insn-005d6044)

~~~diff
- 005d5fec ["INT_ADD", "register:40f0:8", ["const:5d5fec:8", "const:4:8"]]
- 005d5fec ["CALL", null, ["callee:005d12b8:8"]]
+ 005d5ffc ["INT_ADD", "register:40f0:8", ["const:5d5ffc:8", "const:4:8"]]
+ 005d5ffc ["CALL", null, ["callee:005d12b8:8"]]
- 005d5fec bytes afecff97
+ 005d5ffc bytes afecff97
- 005d6034 ["INT_ADD", "register:40f0:8", ["const:5d6034:8", "const:4:8"]]
- 005d6034 ["CALL", null, ["callee:005d5c0c:8"]]
+ 005d6044 ["INT_ADD", "register:40f0:8", ["const:5d6044:8", "const:4:8"]]
+ 005d6044 ["CALL", null, ["callee:005d5c0c:8"]]
- 005d6034 bytes f2feff97
+ 005d6044 bytes f2feff97
~~~


<a id="compare-a1f7eeffe46379219ea01d050f493aa0"></a>

### [`005d6050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6050.md) → [`005d6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md) FUN_005d6060

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005cd4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cd4e0.md) [`0088d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d874.md) · 呼出先 4件 [`005cfab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cfab0.md) [`005cff24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cf/005cff24.md) [`005d6500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md) [`005d6de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md)
- 新版 呼出元 2件 [`005cd4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd4f0.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 4件 [`005cfac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cfac0.md) [`005cff34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cf/005cff34.md) [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d60a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6050.md#insn-005d60a8) · [`005d6104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6050.md#insn-005d6104) · [`005d612c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6050.md#insn-005d612c)
- 新版 [`005d60b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md#insn-005d60b8) · [`005d6114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md#insn-005d6114) · [`005d613c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md#insn-005d613c)

~~~diff
- 005d60a8 ["INT_ADD", "register:40f0:8", ["const:5d60a8:8", "const:4:8"]]
- 005d60a8 ["CALL", null, ["callee:005cff34:8"]]
+ 005d60b8 ["INT_ADD", "register:40f0:8", ["const:5d60b8:8", "const:4:8"]]
+ 005d60b8 ["CALL", null, ["callee:005cff34:8"]]
- 005d60a8 bytes 9fe7ff97
+ 005d60b8 bytes 9fe7ff97
- 005d6104 ["INT_ADD", "register:40f0:8", ["const:5d6104:8", "const:4:8"]]
- 005d6104 ["CALL", null, ["callee:005d6df0:8"]]
+ 005d6114 ["INT_ADD", "register:40f0:8", ["const:5d6114:8", "const:4:8"]]
+ 005d6114 ["CALL", null, ["callee:005d6df0:8"]]
- 005d6104 bytes 37030094
+ 005d6114 bytes 37030094
- 005d612c ["INT_ADD", "register:40f0:8", ["const:5d612c:8", "const:4:8"]]
- 005d612c ["CALL", null, ["callee:005cfac0:8"]]
+ 005d613c ["INT_ADD", "register:40f0:8", ["const:5d613c:8", "const:4:8"]]
+ 005d613c ["CALL", null, ["callee:005cfac0:8"]]
- 005d612c bytes 61e6ff97
+ 005d613c bytes 61e6ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e54fa68675f265df2ca8b1256eb36c8c"></a>

### [`005d6344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6344.md) → [`005d6354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6354.md) FUN_005d6354

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005cd4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cd4e0.md) · 呼出先 1件 [`005d894c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d8/005d894c.md)
- 新版 呼出元 1件 [`005cd4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd4f0.md) · 呼出先 1件 [`005d895c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d8/005d895c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d63a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6344.md#insn-005d63a8)
- 新版 [`005d63b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6354.md#insn-005d63b8)

~~~diff
- 005d63a8 ["INT_ADD", "register:40f0:8", ["const:5d63a8:8", "const:4:8"]]
- 005d63a8 ["CALL", null, ["callee:005d895c:8"]]
+ 005d63b8 ["INT_ADD", "register:40f0:8", ["const:5d63b8:8", "const:4:8"]]
+ 005d63b8 ["CALL", null, ["callee:005d895c:8"]]
- 005d63a8 bytes 69090094
+ 005d63b8 bytes 69090094
~~~


<a id="compare-d5877a7481817d6e3126144a143bbcbd"></a>

### [`005d6500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md) → [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) FUN_005d6510

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d6050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6050.md) · 呼出先 10件 [`005d0144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0144.md) [`005d0190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0190.md) [`005d0308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0308.md) [`005d0900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0900.md) [`005d7530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7530.md)
- 新版 呼出元 1件 [`005d6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md) · 呼出先 10件 [`005d0154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0154.md) [`005d01a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md) [`005d0318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0318.md) [`005d0910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0910.md) [`005d7540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7540.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d6578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md#insn-005d6578) · [`005d6678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md#insn-005d6678) · [`005d6788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md#insn-005d6788)
- 新版 [`005d6588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md#insn-005d6588) · [`005d6688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md#insn-005d6688) · [`005d6798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md#insn-005d6798)

~~~diff
- 005d6578 ["INT_ADD", "register:40f0:8", ["const:5d6578:8", "const:4:8"]]
- 005d6578 ["CALL", null, ["callee:005d75bc:8"]]
+ 005d6588 ["INT_ADD", "register:40f0:8", ["const:5d6588:8", "const:4:8"]]
+ 005d6588 ["CALL", null, ["callee:005d75bc:8"]]
- 005d6578 bytes 0d040094
+ 005d6588 bytes 0d040094
- 005d6678 ["INT_ADD", "register:40f0:8", ["const:5d6678:8", "const:4:8"]]
- 005d6678 ["CALL", null, ["callee:005d0910:8"]]
+ 005d6688 ["INT_ADD", "register:40f0:8", ["const:5d6688:8", "const:4:8"]]
+ 005d6688 ["CALL", null, ["callee:005d0910:8"]]
- 005d6678 bytes a2e8ff97
+ 005d6688 bytes a2e8ff97
- 005d6788 ["COPY", "register:0:8", ["register:4040:8"]]
- 005d6788 ["INT_ADD", "register:40f0:8", ["const:5d6788:8", "const:4:8"]]
- 005d6788 ["CALLIND", null, ["register:0:8"]]
+ 005d6798 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005d6798 ["INT_ADD", "register:40f0:8", ["const:5d6798:8", "const:4:8"]]
+ 005d6798 ["CALLIND", null, ["register:0:8"]]
- 005d6788 bytes 00013fd6
+ 005d6798 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbad5bfe053c86dc2fed9ed1c1f8db23"></a>

### [`005d6de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md) → [`005d6df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md) FUN_005d6df0

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005d6050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6050.md) · 呼出先 13件 [`005d0100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0100.md) [`005d0144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0144.md) [`005d0190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0190.md) [`005d0308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0308.md) [`005d0354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d0/005d0354.md)
- 新版 呼出元 1件 [`005d6060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6060.md) · 呼出先 13件 [`005d0110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0110.md) [`005d0154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0154.md) [`005d01a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d01a0.md) [`005d0318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0318.md) [`005d0364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d0/005d0364.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d6e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md#insn-005d6e80) · [`005d6e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md#insn-005d6e98) · [`005d6ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6de0.md#insn-005d6ea8)
- 新版 [`005d6e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md#insn-005d6e90) · [`005d6ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md#insn-005d6ea8) · [`005d6eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6df0.md#insn-005d6eb8)

~~~diff
- 005d6e80 ["INT_ADD", "register:40f0:8", ["const:5d6e80:8", "const:4:8"]]
- 005d6e80 ["CALL", null, ["callee:005d03ec:8"]]
+ 005d6e90 ["INT_ADD", "register:40f0:8", ["const:5d6e90:8", "const:4:8"]]
+ 005d6e90 ["CALL", null, ["callee:005d03ec:8"]]
- 005d6e80 bytes 57e5ff97
+ 005d6e90 bytes 57e5ff97
- 005d6e98 ["INT_ADD", "register:40f0:8", ["const:5d6e98:8", "const:4:8"]]
- 005d6e98 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d6ea8 ["INT_ADD", "register:40f0:8", ["const:5d6ea8:8", "const:4:8"]]
+ 005d6ea8 ["CALL", null, ["callee:00c591e0:8"]]
- 005d6e98 bytes 2e081a94
+ 005d6ea8 bytes ce081a94
- 005d6ea8 ["INT_ADD", "register:40f0:8", ["const:5d6ea8:8", "const:4:8"]]
- 005d6ea8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d6eb8 ["INT_ADD", "register:40f0:8", ["const:5d6eb8:8", "const:4:8"]]
+ 005d6eb8 ["CALL", null, ["callee:00c591e0:8"]]
- 005d6ea8 bytes 2a081a94
+ 005d6eb8 bytes ca081a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8d5b093e8b6a5416fd44b0dcee5f484"></a>

### [`005d73e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d73e0.md) → [`005d73f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md) FUN_005d73f0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d7530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7530.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005d7540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7540.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d73e0.md#insn-005d7488) · [`005d7498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d73e0.md#insn-005d7498) · [`005d74dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d73e0.md#insn-005d74dc)
- 新版 [`005d7498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md#insn-005d7498) · [`005d74a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md#insn-005d74a8) · [`005d74ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md#insn-005d74ec)

~~~diff
- 005d7488 ["INT_ADD", "register:40f0:8", ["const:5d7488:8", "const:4:8"]]
- 005d7488 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d7498 ["INT_ADD", "register:40f0:8", ["const:5d7498:8", "const:4:8"]]
+ 005d7498 ["CALL", null, ["callee:00c591e0:8"]]
- 005d7488 bytes b2061a94
+ 005d7498 bytes 52071a94
- 005d7498 ["INT_ADD", "register:40f0:8", ["const:5d7498:8", "const:4:8"]]
- 005d7498 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d74a8 ["INT_ADD", "register:40f0:8", ["const:5d74a8:8", "const:4:8"]]
+ 005d74a8 ["CALL", null, ["callee:00c591e0:8"]]
- 005d7498 bytes ae061a94
+ 005d74a8 bytes 4e071a94
- 005d74dc ["INT_ADD", "register:40f0:8", ["const:5d74dc:8", "const:4:8"]]
- 005d74dc ["CALL", null, ["callee:00c591e0:8"]]
+ 005d74ec ["INT_ADD", "register:40f0:8", ["const:5d74ec:8", "const:4:8"]]
+ 005d74ec ["CALL", null, ["callee:00c591e0:8"]]
- 005d74dc bytes 9d061a94
+ 005d74ec bytes 3d071a94
~~~


<a id="compare-93a504b556cea7e53c195dfb0426d66c"></a>

### [`005d7530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7530.md) → [`005d7540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7540.md) FUN_005d7540

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d6500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md) · 呼出先 2件 [`005d73e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d73e0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) · 呼出先 2件 [`005d73f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d73f0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7530.md#insn-005d7544) · [`005d7558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7530.md#insn-005d7558)
- 新版 [`005d7554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7540.md#insn-005d7554) · [`005d7568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7540.md#insn-005d7568)

~~~diff
- 005d7544 ["INT_ADD", "register:40f0:8", ["const:5d7544:8", "const:4:8"]]
- 005d7544 ["CALL", null, ["callee:005d73f0:8"]]
+ 005d7554 ["INT_ADD", "register:40f0:8", ["const:5d7554:8", "const:4:8"]]
+ 005d7554 ["CALL", null, ["callee:005d73f0:8"]]
- 005d7544 bytes a7ffff97
+ 005d7554 bytes a7ffff97
- 005d7558 ["INT_ADD", "register:40f0:8", ["const:5d7558:8", "const:4:8"]]
- 005d7558 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d7568 ["INT_ADD", "register:40f0:8", ["const:5d7568:8", "const:4:8"]]
+ 005d7568 ["CALL", null, ["callee:00c591e0:8"]]
- 005d7558 bytes 7e061a94
+ 005d7568 bytes 1e071a94
~~~


<a id="compare-85d9e298d347dfd8a0ac66b9bacda605"></a>

### [`005d75ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d75ac.md) → [`005d75bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md) FUN_005d75bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d6500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005d7a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7a6c.md) [`005d7bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7bf4.md) [`005d7d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7d80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d7a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md) [`005d7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md) [`005d7d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d75ac.md#insn-005d7644) · [`005d7688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d75ac.md#insn-005d7688) · [`005d7698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d75ac.md#insn-005d7698)
- 新版 [`005d7654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md#insn-005d7654) · [`005d7698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md#insn-005d7698) · [`005d76a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md#insn-005d76a8)

~~~diff
- 005d7644 ["INT_ADD", "register:40f0:8", ["const:5d7644:8", "const:4:8"]]
- 005d7644 ["CALL", null, ["callee:00c59270:8"]]
+ 005d7654 ["INT_ADD", "register:40f0:8", ["const:5d7654:8", "const:4:8"]]
+ 005d7654 ["CALL", null, ["callee:00c59270:8"]]
- 005d7644 bytes 67061a94
+ 005d7654 bytes 07071a94
- 005d7688 ["INT_ADD", "register:40f0:8", ["const:5d7688:8", "const:4:8"]]
- 005d7688 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d7698 ["INT_ADD", "register:40f0:8", ["const:5d7698:8", "const:4:8"]]
+ 005d7698 ["CALL", null, ["callee:00c591c0:8"]]
- 005d7688 bytes 2a061a94
+ 005d7698 bytes ca061a94
- 005d7698 ["INT_ADD", "register:40f0:8", ["const:5d7698:8", "const:4:8"]]
- 005d7698 ["CALL", null, ["callee:005d7a7c:8"]]
+ 005d76a8 ["INT_ADD", "register:40f0:8", ["const:5d76a8:8", "const:4:8"]]
+ 005d76a8 ["CALL", null, ["callee:005d7a7c:8"]]
- 005d7698 bytes f5000094
+ 005d76a8 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5d595655541c0ae2b26028bb836d66b"></a>

### [`005d7a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7a6c.md) → [`005d7a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md) FUN_005d7a7c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005d75ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d75ac.md) [`005d7f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7f0c.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`005d75bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md) [`005d7f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7f1c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7a6c.md#insn-005d7ad4) · [`005d7b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7a6c.md#insn-005d7b0c) · [`005d7bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7a6c.md#insn-005d7bbc)
- 新版 [`005d7ae4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md#insn-005d7ae4) · [`005d7b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md#insn-005d7b1c) · [`005d7bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md#insn-005d7bcc)

~~~diff
- 005d7ad4 ["INT_ADD", "register:40f0:8", ["const:5d7ad4:8", "const:4:8"]]
- 005d7ad4 ["CALL", null, ["callee:00c59270:8"]]
+ 005d7ae4 ["INT_ADD", "register:40f0:8", ["const:5d7ae4:8", "const:4:8"]]
+ 005d7ae4 ["CALL", null, ["callee:00c59270:8"]]
- 005d7ad4 bytes 43051a94
+ 005d7ae4 bytes e3051a94
- 005d7b0c ["INT_ADD", "register:40f0:8", ["const:5d7b0c:8", "const:4:8"]]
- 005d7b0c ["CALL", null, ["callee:00c591c0:8"]]
+ 005d7b1c ["INT_ADD", "register:40f0:8", ["const:5d7b1c:8", "const:4:8"]]
+ 005d7b1c ["CALL", null, ["callee:00c591c0:8"]]
- 005d7b0c bytes 09051a94
+ 005d7b1c bytes a9051a94
- 005d7bbc ["INT_ADD", "register:40f0:8", ["const:5d7bbc:8", "const:4:8"]]
- 005d7bbc ["CALL", null, ["callee:00c591e0:8"]]
+ 005d7bcc ["INT_ADD", "register:40f0:8", ["const:5d7bcc:8", "const:4:8"]]
+ 005d7bcc ["CALL", null, ["callee:00c591e0:8"]]
- 005d7bbc bytes e5041a94
+ 005d7bcc bytes 85051a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d66b1a4288e35a7aa6fbd29c35f2a09"></a>

### [`005d7bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7bf4.md) → [`005d7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md) FUN_005d7c04

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005d75ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d75ac.md) [`005d7f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7f0c.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 2件 [`005d75bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md) [`005d7f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7f1c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7bf4.md#insn-005d7c64) · [`005d7c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7bf4.md#insn-005d7c9c) · [`005d7d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7bf4.md#insn-005d7d4c)
- 新版 [`005d7c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md#insn-005d7c74) · [`005d7cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md#insn-005d7cac) · [`005d7d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md#insn-005d7d5c)

~~~diff
- 005d7c64 ["INT_ADD", "register:40f0:8", ["const:5d7c64:8", "const:4:8"]]
- 005d7c64 ["CALL", null, ["callee:00c59270:8"]]
+ 005d7c74 ["INT_ADD", "register:40f0:8", ["const:5d7c74:8", "const:4:8"]]
+ 005d7c74 ["CALL", null, ["callee:00c59270:8"]]
- 005d7c64 bytes df041a94
+ 005d7c74 bytes 7f051a94
- 005d7c9c ["INT_ADD", "register:40f0:8", ["const:5d7c9c:8", "const:4:8"]]
- 005d7c9c ["CALL", null, ["callee:00c591c0:8"]]
+ 005d7cac ["INT_ADD", "register:40f0:8", ["const:5d7cac:8", "const:4:8"]]
+ 005d7cac ["CALL", null, ["callee:00c591c0:8"]]
- 005d7c9c bytes a5041a94
+ 005d7cac bytes 45051a94
- 005d7d4c ["INT_ADD", "register:40f0:8", ["const:5d7d4c:8", "const:4:8"]]
- 005d7d4c ["CALL", null, ["callee:00c591e0:8"]]
+ 005d7d5c ["INT_ADD", "register:40f0:8", ["const:5d7d5c:8", "const:4:8"]]
+ 005d7d5c ["CALL", null, ["callee:00c591e0:8"]]
- 005d7d4c bytes 81041a94
+ 005d7d5c bytes 21051a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-583949c7ff4d7318be15360e51548fbd"></a>

### [`005d7d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7d80.md) → [`005d7d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md) FUN_005d7d90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d75ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d75ac.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`005d75bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d75bc.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7d80.md#insn-005d7df0) · [`005d7e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7d80.md#insn-005d7e28) · [`005d7ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7d80.md#insn-005d7ed8)
- 新版 [`005d7e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md#insn-005d7e00) · [`005d7e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md#insn-005d7e38) · [`005d7ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7d90.md#insn-005d7ee8)

~~~diff
- 005d7df0 ["INT_ADD", "register:40f0:8", ["const:5d7df0:8", "const:4:8"]]
- 005d7df0 ["CALL", null, ["callee:00c59270:8"]]
+ 005d7e00 ["INT_ADD", "register:40f0:8", ["const:5d7e00:8", "const:4:8"]]
+ 005d7e00 ["CALL", null, ["callee:00c59270:8"]]
- 005d7df0 bytes 7c041a94
+ 005d7e00 bytes 1c051a94
- 005d7e28 ["INT_ADD", "register:40f0:8", ["const:5d7e28:8", "const:4:8"]]
- 005d7e28 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d7e38 ["INT_ADD", "register:40f0:8", ["const:5d7e38:8", "const:4:8"]]
+ 005d7e38 ["CALL", null, ["callee:00c591c0:8"]]
- 005d7e28 bytes 42041a94
+ 005d7e38 bytes e2041a94
- 005d7ed8 ["INT_ADD", "register:40f0:8", ["const:5d7ed8:8", "const:4:8"]]
- 005d7ed8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005d7ee8 ["INT_ADD", "register:40f0:8", ["const:5d7ee8:8", "const:4:8"]]
+ 005d7ee8 ["CALL", null, ["callee:00c591e0:8"]]
- 005d7ed8 bytes 1e041a94
+ 005d7ee8 bytes be041a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e669db0ac5ee80c69f5146f386992247"></a>

### [`005d7f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7f0c.md) → [`005d7f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7f1c.md) FUN_005d7f1c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005d6500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d6/005d6500.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005d7a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7a6c.md) [`005d7bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7bf4.md) [`005d82f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d8/005d82f0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`005d6510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d6/005d6510.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`005d7a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7a7c.md) [`005d7c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7c04.md) [`005d8300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d8/005d8300.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005d7f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7f0c.md#insn-005d7f8c) · [`005d7fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7f0c.md#insn-005d7fb4) · [`005d7fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005d7/005d7f0c.md#insn-005d7fc4)
- 新版 [`005d7f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7f1c.md#insn-005d7f9c) · [`005d7fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7f1c.md#insn-005d7fc4) · [`005d7fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005d7/005d7f1c.md#insn-005d7fd4)

~~~diff
- 005d7f8c ["INT_ADD", "register:40f0:8", ["const:5d7f8c:8", "const:4:8"]]
- 005d7f8c ["CALL", null, ["callee:005d8300:8"]]
+ 005d7f9c ["INT_ADD", "register:40f0:8", ["const:5d7f9c:8", "const:4:8"]]
+ 005d7f9c ["CALL", null, ["callee:005d8300:8"]]
- 005d7f8c bytes d9000094
+ 005d7f9c bytes d9000094
- 005d7fb4 ["INT_ADD", "register:40f0:8", ["const:5d7fb4:8", "const:4:8"]]
- 005d7fb4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005d7fc4 ["INT_ADD", "register:40f0:8", ["const:5d7fc4:8", "const:4:8"]]
+ 005d7fc4 ["CALL", null, ["callee:00c591c0:8"]]
- 005d7fb4 bytes df031a94
+ 005d7fc4 bytes 7f041a94
- 005d7fc4 ["INT_ADD", "register:40f0:8", ["const:5d7fc4:8", "const:4:8"]]
- 005d7fc4 ["CALL", null, ["callee:005d7c04:8"]]
+ 005d7fd4 ["INT_ADD", "register:40f0:8", ["const:5d7fd4:8", "const:4:8"]]
+ 005d7fd4 ["CALL", null, ["callee:005d7c04:8"]]
- 005d7fc4 bytes 0cffff97
+ 005d7fd4 bytes 0cffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

