# v16.0.3 → v16.0.4 · 要調査の変更候補 (6)

[一覧の目次](README.md)

<a id="compare-dd423091599d08fcf023f85dcf2c5937"></a>

### [`0049dfb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dfb8.md) → [`0049dfc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dfc8.md) FUN_0049dfc8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049e004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dfb8.md#insn-0049e004)
- 新版 [`0049e014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dfc8.md#insn-0049e014)

~~~diff
- 0049e004 ["INT_ADD", "register:40f0:8", ["const:49e004:8", "const:4:8"]]
- 0049e004 ["CALL", null, ["callee:00c591e0:8"]]
+ 0049e014 ["INT_ADD", "register:40f0:8", ["const:49e014:8", "const:4:8"]]
+ 0049e014 ["CALL", null, ["callee:00c591e0:8"]]
- 0049e004 bytes d3eb1e94
+ 0049e014 bytes 73ec1e94
~~~


<a id="compare-bae94f9349b65a1ef85b5b8944cada25"></a>

### [`0049e2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e2a0.md) → [`0049e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md) FUN_0049e2b0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049d180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d180.md) · 呼出先 2件 [`0049f764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f764.md) [`0049f778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f778.md)
- 新版 呼出元 1件 [`0049d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d190.md) · 呼出先 2件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049e5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e2a0.md#insn-0049e5c8) · [`0049e7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e2a0.md#insn-0049e7f4) · [`0049e7fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e2a0.md#insn-0049e7fc)
- 新版 [`0049e5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md#insn-0049e5d8) · [`0049e804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md#insn-0049e804) · [`0049e80c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e2b0.md#insn-0049e80c)

~~~diff
- 0049e5c8 ["INT_ADD", "register:40f0:8", ["const:49e5c8:8", "const:4:8"]]
- 0049e5c8 ["CALL", null, ["callee:0049f788:8"]]
+ 0049e5d8 ["INT_ADD", "register:40f0:8", ["const:49e5d8:8", "const:4:8"]]
+ 0049e5d8 ["CALL", null, ["callee:0049f788:8"]]
- 0049e5c8 bytes 6c040094
+ 0049e5d8 bytes 6c040094
- 0049e7f4 ["INT_ADD", "register:40f0:8", ["const:49e7f4:8", "const:4:8"]]
- 0049e7f4 ["CALL", null, ["callee:0049f788:8"]]
+ 0049e804 ["INT_ADD", "register:40f0:8", ["const:49e804:8", "const:4:8"]]
+ 0049e804 ["CALL", null, ["callee:0049f788:8"]]
- 0049e7f4 bytes e1030094
+ 0049e804 bytes e1030094
- 0049e7fc ["INT_ADD", "register:40f0:8", ["const:49e7fc:8", "const:4:8"]]
- 0049e7fc ["CALL", null, ["callee:0049f774:8"]]
+ 0049e80c ["INT_ADD", "register:40f0:8", ["const:49e80c:8", "const:4:8"]]
+ 0049e80c ["CALL", null, ["callee:0049f774:8"]]
- 0049e7fc bytes da030094
+ 0049e80c bytes da030094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-399a86bcaa7eaf9439696aa98e039c29"></a>

### [`0049e824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e824.md) → [`0049e834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md) FUN_0049e834

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0049d5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d5d4.md) [`0073cd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0073c/0073cd40.md) [`008c6da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c6/008c6da4.md) [`008c8b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/008c8/008c8b40.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 4件 [`0049d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md) [`0073cd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073c/0073cd4c.md) [`008c710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c7/008c710c.md) [`008c8ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/008c8/008c8ea8.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049e8c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e824.md#insn-0049e8c8) · [`0049e93c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e824.md#insn-0049e93c) · [`0049e978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049e824.md#insn-0049e978)
- 新版 [`0049e8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md#insn-0049e8d8) · [`0049e94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md#insn-0049e94c) · [`0049e988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049e834.md#insn-0049e988)

~~~diff
- 0049e8c8 ["INT_ADD", "register:40f0:8", ["const:49e8c8:8", "const:4:8"]]
- 0049e8c8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049e8d8 ["INT_ADD", "register:40f0:8", ["const:49e8d8:8", "const:4:8"]]
+ 0049e8d8 ["CALL", null, ["callee:00c591c0:8"]]
- 0049e8c8 bytes 9ae91e94
+ 0049e8d8 bytes 3aea1e94
- 0049e93c ["INT_ADD", "register:40f0:8", ["const:49e93c:8", "const:4:8"]]
- 0049e93c ["CALL", null, ["callee:00c59270:8"]]
+ 0049e94c ["INT_ADD", "register:40f0:8", ["const:49e94c:8", "const:4:8"]]
+ 0049e94c ["CALL", null, ["callee:00c59270:8"]]
- 0049e93c bytes a9e91e94
+ 0049e94c bytes 49ea1e94
- 0049e978 ["INT_ADD", "register:40f0:8", ["const:49e978:8", "const:4:8"]]
- 0049e978 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049e988 ["INT_ADD", "register:40f0:8", ["const:49e988:8", "const:4:8"]]
+ 0049e988 ["CALL", null, ["callee:00c591c0:8"]]
- 0049e978 bytes 6ee91e94
+ 0049e988 bytes 0eea1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13cd085f1a68a2d417d9706746f413a1"></a>

### [`0049ea34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ea34.md) → [`0049ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md) FUN_0049ea44

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0049d5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d5d4.md) [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`0049fc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc54.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0049d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md) [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0049fc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049eaec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ea34.md#insn-0049eaec) · [`0049eb2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ea34.md#insn-0049eb2c) · [`0049eb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ea34.md#insn-0049eb40)
- 新版 [`0049eafc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md#insn-0049eafc) · [`0049eb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md#insn-0049eb3c) · [`0049eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md#insn-0049eb50)

~~~diff
- 0049eaec ["INT_ADD", "register:40f0:8", ["const:49eaec:8", "const:4:8"]]
- 0049eaec ["CALL", null, ["callee:00c591c0:8"]]
+ 0049eafc ["INT_ADD", "register:40f0:8", ["const:49eafc:8", "const:4:8"]]
+ 0049eafc ["CALL", null, ["callee:00c591c0:8"]]
- 0049eaec bytes 11e91e94
+ 0049eafc bytes b1e91e94
- 0049eb2c ["INT_ADD", "register:40f0:8", ["const:49eb2c:8", "const:4:8"]]
- 0049eb2c ["CALL", null, ["callee:0049fc64:8"]]
+ 0049eb3c ["INT_ADD", "register:40f0:8", ["const:49eb3c:8", "const:4:8"]]
+ 0049eb3c ["CALL", null, ["callee:0049fc64:8"]]
- 0049eb2c bytes 4a040094
+ 0049eb3c bytes 4a040094
- 0049eb40 ["INT_ADD", "register:40f0:8", ["const:49eb40:8", "const:4:8"]]
- 0049eb40 ["CALL", null, ["callee:00c59330:8"]]
+ 0049eb50 ["INT_ADD", "register:40f0:8", ["const:49eb50:8", "const:4:8"]]
+ 0049eb50 ["CALL", null, ["callee:00c59330:8"]]
- 0049eb40 bytes 58e91e94
+ 0049eb50 bytes f8e91e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abc9f7a55ca1d3938dc2c9bc7eed1d90"></a>

### [`0049ef00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ef00.md) → [`0049ef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ef10.md) FUN_0049ef10

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0049bfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md) [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 2件 [`0047da18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047da18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 2件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 2件 [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049ef3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ef00.md#insn-0049ef3c) · [`0049f000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ef00.md#insn-0049f000)
- 新版 [`0049ef4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ef10.md#insn-0049ef4c) · [`0049f010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ef10.md#insn-0049f010)

~~~diff
- 0049ef3c ["INT_ADD", "register:40f0:8", ["const:49ef3c:8", "const:4:8"]]
- 0049ef3c ["CALL", null, ["callee:00c591c0:8"]]
+ 0049ef4c ["INT_ADD", "register:40f0:8", ["const:49ef4c:8", "const:4:8"]]
+ 0049ef4c ["CALL", null, ["callee:00c591c0:8"]]
- 0049ef3c bytes fde71e94
+ 0049ef4c bytes 9de81e94
- 0049f000 ["INT_ADD", "register:40f0:8", ["const:49f000:8", "const:4:8"]]
- 0049f000 ["CALL", null, ["callee:0047da28:8"]]
+ 0049f010 ["INT_ADD", "register:40f0:8", ["const:49f010:8", "const:4:8"]]
+ 0049f010 ["CALL", null, ["callee:0047da28:8"]]
- 0049f000 bytes 867aff97
+ 0049f010 bytes 867aff97
~~~


<a id="compare-c72d569a0aa675f88200b081c5d24e9f"></a>

### [`0049f004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f004.md) → [`0049f014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md) FUN_0049f014

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049b9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md) · 呼出先 7件 [`0047d914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047d914.md) [`0047da18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047d/0047da18.md) [`0049f4dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f4dc.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) · 呼出先 7件 [`0047d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047d924.md) [`0047da28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047d/0047da28.md) [`0049f4ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f4ec.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049f16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f004.md#insn-0049f16c) · [`0049f1c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f004.md#insn-0049f1c4) · [`0049f1dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f004.md#insn-0049f1dc)
- 新版 [`0049f17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md#insn-0049f17c) · [`0049f1d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md#insn-0049f1d4) · [`0049f1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f014.md#insn-0049f1ec)

~~~diff
- 0049f16c ["INT_ADD", "register:40f0:8", ["const:49f16c:8", "const:4:8"]]
- 0049f16c ["CALL", null, ["callee:00c59270:8"]]
+ 0049f17c ["INT_ADD", "register:40f0:8", ["const:49f17c:8", "const:4:8"]]
+ 0049f17c ["CALL", null, ["callee:00c59270:8"]]
- 0049f16c bytes 9de71e94
+ 0049f17c bytes 3de81e94
- 0049f1c4 ["INT_ADD", "register:40f0:8", ["const:49f1c4:8", "const:4:8"]]
- 0049f1c4 ["CALL", null, ["callee:0049f4ec:8"]]
+ 0049f1d4 ["INT_ADD", "register:40f0:8", ["const:49f1d4:8", "const:4:8"]]
+ 0049f1d4 ["CALL", null, ["callee:0049f4ec:8"]]
- 0049f1c4 bytes c6000094
+ 0049f1d4 bytes c6000094
- 0049f1dc ["INT_ADD", "register:40f0:8", ["const:49f1dc:8", "const:4:8"]]
- 0049f1dc ["CALL", null, ["callee:0047d924:8"]]
+ 0049f1ec ["INT_ADD", "register:40f0:8", ["const:49f1ec:8", "const:4:8"]]
+ 0049f1ec ["CALL", null, ["callee:0047d924:8"]]
- 0049f1dc bytes ce79ff97
+ 0049f1ec bytes ce79ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-95e23bf9b505b7f5104c5e7866b02900"></a>

### [`0049f6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f6d0.md) → [`0049f6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f6e0.md) FUN_0049f6e0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049bfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049f72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f6d0.md#insn-0049f72c)
- 新版 [`0049f73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f6e0.md#insn-0049f73c)

~~~diff
- 0049f72c ["INT_ADD", "register:40f0:8", ["const:49f72c:8", "const:4:8"]]
- 0049f72c ["CALL", null, ["callee:00c591e0:8"]]
+ 0049f73c ["INT_ADD", "register:40f0:8", ["const:49f73c:8", "const:4:8"]]
+ 0049f73c ["CALL", null, ["callee:00c591e0:8"]]
- 0049f72c bytes 09e61e94
+ 0049f73c bytes a9e61e94
~~~


<a id="compare-934f84bc0300cc5930b21505550d2127"></a>

### [`0049f7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f7a0.md) → [`0049f7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md) FUN_0049f7b0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md) · 呼出先 5件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049f820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f7a0.md#insn-0049f820) · [`0049f854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f7a0.md#insn-0049f854) · [`0049f964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f7a0.md#insn-0049f964)
- 新版 [`0049f830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md#insn-0049f830) · [`0049f864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md#insn-0049f864) · [`0049f974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f7b0.md#insn-0049f974)

~~~diff
- 0049f820 ["INT_ADD", "register:40f0:8", ["const:49f820:8", "const:4:8"]]
- 0049f820 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049f830 ["INT_ADD", "register:40f0:8", ["const:49f830:8", "const:4:8"]]
+ 0049f830 ["CALL", null, ["callee:00c591c0:8"]]
- 0049f820 bytes c4e51e94
+ 0049f830 bytes 64e61e94
- 0049f854 ["INT_ADD", "register:40f0:8", ["const:49f854:8", "const:4:8"]]
- 0049f854 ["CALL", null, ["callee:00c59270:8"]]
+ 0049f864 ["INT_ADD", "register:40f0:8", ["const:49f864:8", "const:4:8"]]
+ 0049f864 ["CALL", null, ["callee:00c59270:8"]]
- 0049f854 bytes e3e51e94
+ 0049f864 bytes 83e61e94
- 0049f964 ["INT_ADD", "register:40f0:8", ["const:49f964:8", "const:4:8"]]
- 0049f964 ["CALL", null, ["callee:00c59270:8"]]
+ 0049f974 ["INT_ADD", "register:40f0:8", ["const:49f974:8", "const:4:8"]]
+ 0049f974 ["CALL", null, ["callee:00c59270:8"]]
- 0049f964 bytes 9fe51e94
+ 0049f974 bytes 3fe61e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-67ae6855f61aba07d1dd956c5c89bc1e"></a>

### [`0049fa8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fa8c.md) → [`0049fa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md) FUN_0049fa9c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0049fc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0049fc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc28.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049fb18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fa8c.md#insn-0049fb18) · [`0049fbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fa8c.md#insn-0049fbd0) · [`0049fbec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fa8c.md#insn-0049fbec)
- 新版 [`0049fb28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md#insn-0049fb28) · [`0049fbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md#insn-0049fbe0) · [`0049fbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fa9c.md#insn-0049fbfc)

~~~diff
- 0049fb18 ["INT_ADD", "register:40f0:8", ["const:49fb18:8", "const:4:8"]]
- 0049fb18 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049fb28 ["INT_ADD", "register:40f0:8", ["const:49fb28:8", "const:4:8"]]
+ 0049fb28 ["CALL", null, ["callee:00c591c0:8"]]
- 0049fb18 bytes 06e51e94
+ 0049fb28 bytes a6e51e94
- 0049fbd0 ["INT_ADD", "register:40f0:8", ["const:49fbd0:8", "const:4:8"]]
- 0049fbd0 ["CALL", null, ["callee:00c591e0:8"]]
+ 0049fbe0 ["INT_ADD", "register:40f0:8", ["const:49fbe0:8", "const:4:8"]]
+ 0049fbe0 ["CALL", null, ["callee:00c591e0:8"]]
- 0049fbd0 bytes e0e41e94
+ 0049fbe0 bytes 80e51e94
- 0049fbec ["INT_ADD", "register:40f0:8", ["const:49fbec:8", "const:4:8"]]
- 0049fbec ["CALL", null, ["callee:00c591e0:8"]]
+ 0049fbfc ["INT_ADD", "register:40f0:8", ["const:49fbfc:8", "const:4:8"]]
+ 0049fbfc ["CALL", null, ["callee:00c591e0:8"]]
- 0049fbec bytes d9e41e94
+ 0049fbfc bytes 79e51e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b4ffe10489ff8f45032b293bc0d9c09"></a>

### [`0049fc54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc54.md) → [`0049fc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md) FUN_0049fc64

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049ea34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ea34.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`0049ea44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ea44.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049fcbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc54.md#insn-0049fcbc) · [`0049fcf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc54.md#insn-0049fcf4) · [`0049fda4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc54.md#insn-0049fda4)
- 新版 [`0049fccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md#insn-0049fccc) · [`0049fd04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md#insn-0049fd04) · [`0049fdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc64.md#insn-0049fdb4)

~~~diff
- 0049fcbc ["INT_ADD", "register:40f0:8", ["const:49fcbc:8", "const:4:8"]]
- 0049fcbc ["CALL", null, ["callee:00c59270:8"]]
+ 0049fccc ["INT_ADD", "register:40f0:8", ["const:49fccc:8", "const:4:8"]]
+ 0049fccc ["CALL", null, ["callee:00c59270:8"]]
- 0049fcbc bytes c9e41e94
+ 0049fccc bytes 69e51e94
- 0049fcf4 ["INT_ADD", "register:40f0:8", ["const:49fcf4:8", "const:4:8"]]
- 0049fcf4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049fd04 ["INT_ADD", "register:40f0:8", ["const:49fd04:8", "const:4:8"]]
+ 0049fd04 ["CALL", null, ["callee:00c591c0:8"]]
- 0049fcf4 bytes 8fe41e94
+ 0049fd04 bytes 2fe51e94
- 0049fda4 ["INT_ADD", "register:40f0:8", ["const:49fda4:8", "const:4:8"]]
- 0049fda4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0049fdb4 ["INT_ADD", "register:40f0:8", ["const:49fdb4:8", "const:4:8"]]
+ 0049fdb4 ["CALL", null, ["callee:00c591e0:8"]]
- 0049fda4 bytes 6be41e94
+ 0049fdb4 bytes 0be51e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9cec27f1ca2eb6e8c8b9372c43f71791"></a>

### [`004a06c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a06c8.md) → [`004a06d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a06d8.md) FUN_004a06d8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004a02b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a02b0.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004a0848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a0848.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004a02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a02c0.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004a0858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a0858.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a0750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a06c8.md#insn-004a0750) · [`004a0804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a06c8.md#insn-004a0804) · [`004a0820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a06c8.md#insn-004a0820)
- 新版 [`004a0760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a06d8.md#insn-004a0760) · [`004a0814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a06d8.md#insn-004a0814) · [`004a0830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a06d8.md#insn-004a0830)

~~~diff
- 004a0750 ["INT_ADD", "register:40f0:8", ["const:4a0750:8", "const:4:8"]]
- 004a0750 ["CALL", null, ["callee:00c591c0:8"]]
+ 004a0760 ["INT_ADD", "register:40f0:8", ["const:4a0760:8", "const:4:8"]]
+ 004a0760 ["CALL", null, ["callee:00c591c0:8"]]
- 004a0750 bytes f8e11e94
+ 004a0760 bytes 98e21e94
- 004a0804 ["INT_ADD", "register:40f0:8", ["const:4a0804:8", "const:4:8"]]
- 004a0804 ["CALL", null, ["callee:00c591e0:8"]]
+ 004a0814 ["INT_ADD", "register:40f0:8", ["const:4a0814:8", "const:4:8"]]
+ 004a0814 ["CALL", null, ["callee:00c591e0:8"]]
- 004a0804 bytes d3e11e94
+ 004a0814 bytes 73e21e94
- 004a0820 ["INT_ADD", "register:40f0:8", ["const:4a0820:8", "const:4:8"]]
- 004a0820 ["CALL", null, ["callee:00c591e0:8"]]
+ 004a0830 ["INT_ADD", "register:40f0:8", ["const:4a0830:8", "const:4:8"]]
+ 004a0830 ["CALL", null, ["callee:00c591e0:8"]]
- 004a0820 bytes cce11e94
+ 004a0830 bytes 6ce21e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-850626a092b3054af548c55c2d5408d3"></a>

### [`004a1e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1e14.md) → [`004a1e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1e24.md) _ZN5Botan7AES_1285clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00540de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540de8.md) [`00540ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540ed8.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00540df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540df8.md) [`00540ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540ee8.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a1e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1e14.md#insn-004a1e38) · [`004a1e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1e14.md#insn-004a1e48) · [`004a1e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a1/004a1e14.md#insn-004a1e60)
- 新版 [`004a1e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1e24.md#insn-004a1e48) · [`004a1e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1e24.md#insn-004a1e58) · [`004a1e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a1/004a1e24.md#insn-004a1e70)

~~~diff
- 004a1e38 ["INT_ADD", "register:40f0:8", ["const:4a1e38:8", "const:4:8"]]
- 004a1e38 ["CALL", null, ["callee:00c593c0:8"]]
+ 004a1e48 ["INT_ADD", "register:40f0:8", ["const:4a1e48:8", "const:4:8"]]
+ 004a1e48 ["CALL", null, ["callee:00c593c0:8"]]
- 004a1e38 bytes bedc1e94
+ 004a1e48 bytes 5edd1e94
- 004a1e48 ["INT_ADD", "register:40f0:8", ["const:4a1e48:8", "const:4:8"]]
- 004a1e48 ["CALL", null, ["callee:00540df8:8"]]
+ 004a1e58 ["INT_ADD", "register:40f0:8", ["const:4a1e58:8", "const:4:8"]]
+ 004a1e58 ["CALL", null, ["callee:00540df8:8"]]
- 004a1e48 bytes e87b0294
+ 004a1e58 bytes e87b0294
- 004a1e60 ["INT_ADD", "register:40f0:8", ["const:4a1e60:8", "const:4:8"]]
- 004a1e60 ["CALL", null, ["callee:00c593c0:8"]]
+ 004a1e70 ["INT_ADD", "register:40f0:8", ["const:4a1e70:8", "const:4:8"]]
+ 004a1e70 ["CALL", null, ["callee:00c593c0:8"]]
- 004a1e60 bytes b4dc1e94
+ 004a1e70 bytes 54dd1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f2afb34905f6bf7f7238d9bc57f92e56"></a>

### [`004a2130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2130.md) → [`004a2140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2140.md) _ZN5Botan7AES_1925clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00540de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540de8.md) [`00540ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540ed8.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00540df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540df8.md) [`00540ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540ee8.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a2154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2130.md#insn-004a2154) · [`004a2164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2130.md#insn-004a2164) · [`004a217c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a2130.md#insn-004a217c)
- 新版 [`004a2164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2140.md#insn-004a2164) · [`004a2174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2140.md#insn-004a2174) · [`004a218c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a2140.md#insn-004a218c)

~~~diff
- 004a2154 ["INT_ADD", "register:40f0:8", ["const:4a2154:8", "const:4:8"]]
- 004a2154 ["CALL", null, ["callee:00c593c0:8"]]
+ 004a2164 ["INT_ADD", "register:40f0:8", ["const:4a2164:8", "const:4:8"]]
+ 004a2164 ["CALL", null, ["callee:00c593c0:8"]]
- 004a2154 bytes f7db1e94
+ 004a2164 bytes 97dc1e94
- 004a2164 ["INT_ADD", "register:40f0:8", ["const:4a2164:8", "const:4:8"]]
- 004a2164 ["CALL", null, ["callee:00540df8:8"]]
+ 004a2174 ["INT_ADD", "register:40f0:8", ["const:4a2174:8", "const:4:8"]]
+ 004a2174 ["CALL", null, ["callee:00540df8:8"]]
- 004a2164 bytes 217b0294
+ 004a2174 bytes 217b0294
- 004a217c ["INT_ADD", "register:40f0:8", ["const:4a217c:8", "const:4:8"]]
- 004a217c ["CALL", null, ["callee:00c593c0:8"]]
+ 004a218c ["INT_ADD", "register:40f0:8", ["const:4a218c:8", "const:4:8"]]
+ 004a218c ["CALL", null, ["callee:00c593c0:8"]]
- 004a217c bytes eddb1e94
+ 004a218c bytes 8ddc1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d23c62df327072b423304fd964c474d"></a>

### [`004a244c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a244c.md) → [`004a245c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a245c.md) _ZN5Botan7AES_2565clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00540de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540de8.md) [`00540ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540ed8.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00540df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540df8.md) [`00540ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540ee8.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a2470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a244c.md#insn-004a2470) · [`004a2480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a244c.md#insn-004a2480) · [`004a2498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a2/004a244c.md#insn-004a2498)
- 新版 [`004a2480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a245c.md#insn-004a2480) · [`004a2490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a245c.md#insn-004a2490) · [`004a24a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a2/004a245c.md#insn-004a24a8)

~~~diff
- 004a2470 ["INT_ADD", "register:40f0:8", ["const:4a2470:8", "const:4:8"]]
- 004a2470 ["CALL", null, ["callee:00c593c0:8"]]
+ 004a2480 ["INT_ADD", "register:40f0:8", ["const:4a2480:8", "const:4:8"]]
+ 004a2480 ["CALL", null, ["callee:00c593c0:8"]]
- 004a2470 bytes 30db1e94
+ 004a2480 bytes d0db1e94
- 004a2480 ["INT_ADD", "register:40f0:8", ["const:4a2480:8", "const:4:8"]]
- 004a2480 ["CALL", null, ["callee:00540df8:8"]]
+ 004a2490 ["INT_ADD", "register:40f0:8", ["const:4a2490:8", "const:4:8"]]
+ 004a2490 ["CALL", null, ["callee:00540df8:8"]]
- 004a2480 bytes 5a7a0294
+ 004a2490 bytes 5a7a0294
- 004a2498 ["INT_ADD", "register:40f0:8", ["const:4a2498:8", "const:4:8"]]
- 004a2498 ["CALL", null, ["callee:00c593c0:8"]]
+ 004a24a8 ["INT_ADD", "register:40f0:8", ["const:4a24a8:8", "const:4:8"]]
+ 004a24a8 ["CALL", null, ["callee:00c593c0:8"]]
- 004a2498 bytes 26db1e94
+ 004a24a8 bytes c6db1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e7593be13d329fbc44e9705e79de536a"></a>

### [`004a54f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a54f8.md) → [`004a5508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5508.md) _ZN5BotaneqERKNS_19AlgorithmIdentifierES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59740.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a55c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a54f8.md#insn-004a55c8)
- 新版 [`004a55d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5508.md#insn-004a55d8)

~~~diff
- 004a55c8 ["INT_ADD", "register:40f0:8", ["const:4a55c8:8", "const:4:8"]]
- 004a55c8 ["CALL", null, ["callee:00c59380:8"]]
+ 004a55d8 ["INT_ADD", "register:40f0:8", ["const:4a55d8:8", "const:4:8"]]
+ 004a55d8 ["CALL", null, ["callee:00c59380:8"]]
- 004a55c8 bytes cace1e94
+ 004a55d8 bytes 6acf1e94
~~~


<a id="compare-53b2833ddb18c23e98c4800410ad98b2"></a>

### [`004a564c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a564c.md) → [`004a565c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a565c.md) _ZN5BotanneERKNS_19AlgorithmIdentifierES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59740.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c599d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a5654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a564c.md#insn-004a5654)
- 新版 [`004a5664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a565c.md#insn-004a5664)

~~~diff
- 004a5654 ["INT_ADD", "register:40f0:8", ["const:4a5654:8", "const:4:8"]]
- 004a5654 ["CALL", null, ["callee:00c599d0:8"]]
+ 004a5664 ["INT_ADD", "register:40f0:8", ["const:4a5664:8", "const:4:8"]]
+ 004a5664 ["CALL", null, ["callee:00c599d0:8"]]
- 004a5654 bytes 3bd01e94
+ 004a5664 bytes dbd01e94
~~~


<a id="compare-400623ccbe5e126f498a8d4177b3e953"></a>

### [`004a5668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5668.md) → [`004a5678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5678.md) _ZNK5Botan19AlgorithmIdentifier11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59750.md) [`00c59760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59760.md) [`00c59770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59770.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c599f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599f0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a5690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5668.md#insn-004a5690) · [`004a56a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5668.md#insn-004a56a4) · [`004a56c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5668.md#insn-004a56c0)
- 新版 [`004a56a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5678.md#insn-004a56a0) · [`004a56b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5678.md#insn-004a56b4) · [`004a56d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5678.md#insn-004a56d0)

~~~diff
- 004a5690 ["INT_ADD", "register:40f0:8", ["const:4a5690:8", "const:4:8"]]
- 004a5690 ["CALL", null, ["callee:00c599e0:8"]]
+ 004a56a0 ["INT_ADD", "register:40f0:8", ["const:4a56a0:8", "const:4:8"]]
+ 004a56a0 ["CALL", null, ["callee:00c599e0:8"]]
- 004a5690 bytes 30d01e94
+ 004a56a0 bytes d0d01e94
- 004a56a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a56a4 ["INT_ADD", "register:40f0:8", ["const:4a56a4:8", "const:4:8"]]
- 004a56a4 ["CALLIND", null, ["register:0:8"]]
+ 004a56b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a56b4 ["INT_ADD", "register:40f0:8", ["const:4a56b4:8", "const:4:8"]]
+ 004a56b4 ["CALLIND", null, ["register:0:8"]]
- 004a56a4 bytes 00013fd6
+ 004a56b4 bytes 00013fd6
- 004a56c0 ["INT_ADD", "register:40f0:8", ["const:4a56c0:8", "const:4:8"]]
- 004a56c0 ["CALL", null, ["callee:00c599f0:8"]]
+ 004a56d0 ["INT_ADD", "register:40f0:8", ["const:4a56d0:8", "const:4:8"]]
+ 004a56d0 ["CALL", null, ["callee:00c599f0:8"]]
- 004a56c0 bytes 28d01e94
+ 004a56d0 bytes c8d01e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-911d969ffa38467402cb4257d061caf0"></a>

### [`004a58c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a58c8.md) → [`004a58d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a58d8.md) _ZN5Botan11DER_Encoder6encodeERKNS_11ASN1_ObjectE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a58e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a58c8.md#insn-004a58e8)
- 新版 [`004a58f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a58d8.md#insn-004a58f8)

~~~diff
- 004a58e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a58e8 ["INT_ADD", "register:40f0:8", ["const:4a58e8:8", "const:4:8"]]
- 004a58e8 ["CALLIND", null, ["register:0:8"]]
+ 004a58f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a58f8 ["INT_ADD", "register:40f0:8", ["const:4a58f8:8", "const:4:8"]]
+ 004a58f8 ["CALLIND", null, ["register:0:8"]]
- 004a58e8 bytes 00013fd6
+ 004a58f8 bytes 00013fd6
~~~


<a id="compare-f113cb942b503a6f50f50d23a932a441"></a>

### [`004a5cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5cac.md) → [`004a5cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cbc.md) _ZN5Botan11BER_Decoder6decodeERNS_11ASN1_ObjectENS_8ASN1_TagES3_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a5ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5cac.md#insn-004a5ccc)
- 新版 [`004a5cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cbc.md#insn-004a5cdc)

~~~diff
- 004a5ccc ["COPY", "register:0:8", ["register:4040:8"]]
- 004a5ccc ["INT_ADD", "register:40f0:8", ["const:4a5ccc:8", "const:4:8"]]
- 004a5ccc ["CALLIND", null, ["register:0:8"]]
+ 004a5cdc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a5cdc ["INT_ADD", "register:40f0:8", ["const:4a5cdc:8", "const:4:8"]]
+ 004a5cdc ["CALLIND", null, ["register:0:8"]]
- 004a5ccc bytes 00013fd6
+ 004a5cdc bytes 00013fd6
~~~


<a id="compare-57040a1fcc390b7e7f5d17f8d50c5d85"></a>

### [`004a5ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5ce0.md) → [`004a5cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md) FUN_004a5cf0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`004a5adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5adc.md) [`004a6300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6300.md) [`005072f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00507/005072f0.md) [`00509f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509f74.md) [`0051f554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051f/0051f554.md) · 呼出先 5件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 5件 [`004a5aec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5aec.md) [`004a6310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6310.md) [`00507300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00507/00507300.md) [`00509f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509f84.md) [`0051f564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051f/0051f564.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a5d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5ce0.md#insn-004a5d30) · [`004a5d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5ce0.md#insn-004a5d64) · [`004a5da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a5/004a5ce0.md#insn-004a5da8)
- 新版 [`004a5d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md#insn-004a5d40) · [`004a5d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md#insn-004a5d74) · [`004a5db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a5/004a5cf0.md#insn-004a5db8)

~~~diff
- 004a5d30 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a5d30 ["INT_ADD", "register:40f0:8", ["const:4a5d30:8", "const:4:8"]]
- 004a5d30 ["CALLIND", null, ["register:0:8"]]
+ 004a5d40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a5d40 ["INT_ADD", "register:40f0:8", ["const:4a5d40:8", "const:4:8"]]
+ 004a5d40 ["CALLIND", null, ["register:0:8"]]
- 004a5d30 bytes 00013fd6
+ 004a5d40 bytes 00013fd6
- 004a5d64 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a5d64 ["INT_ADD", "register:40f0:8", ["const:4a5d64:8", "const:4:8"]]
- 004a5d64 ["CALLIND", null, ["register:0:8"]]
+ 004a5d74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a5d74 ["INT_ADD", "register:40f0:8", ["const:4a5d74:8", "const:4:8"]]
+ 004a5d74 ["CALLIND", null, ["register:0:8"]]
- 004a5d64 bytes 00013fd6
+ 004a5d74 bytes 00013fd6
- 004a5da8 ["INT_ADD", "register:40f0:8", ["const:4a5da8:8", "const:4:8"]]
- 004a5da8 ["CALL", null, ["callee:00c591c0:8"]]
+ 004a5db8 ["INT_ADD", "register:40f0:8", ["const:4a5db8:8", "const:4:8"]]
+ 004a5db8 ["CALL", null, ["callee:00c591c0:8"]]
- 004a5da8 bytes 62cc1e94
+ 004a5db8 bytes 02cd1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e44a820b1e807d5be7a0d49eb45ca7fa"></a>

### [`004a621c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a621c.md) → [`004a622c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a622c.md) _ZNK5Botan9Attribute11encode_intoERNS_11DER_EncoderE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59750.md) [`00c59760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59760.md) [`00c59770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59770.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c599e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599e0.md) [`00c599f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599f0.md) [`00c59a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59a00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a6244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a621c.md#insn-004a6244) · [`004a6258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a621c.md#insn-004a6258) · [`004a6268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a621c.md#insn-004a6268)
- 新版 [`004a6254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a622c.md#insn-004a6254) · [`004a6268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a622c.md#insn-004a6268) · [`004a6278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a622c.md#insn-004a6278)

~~~diff
- 004a6244 ["INT_ADD", "register:40f0:8", ["const:4a6244:8", "const:4:8"]]
- 004a6244 ["CALL", null, ["callee:00c599e0:8"]]
+ 004a6254 ["INT_ADD", "register:40f0:8", ["const:4a6254:8", "const:4:8"]]
+ 004a6254 ["CALL", null, ["callee:00c599e0:8"]]
- 004a6244 bytes 43cd1e94
+ 004a6254 bytes e3cd1e94
- 004a6258 ["COPY", "register:0:8", ["register:4040:8"]]
- 004a6258 ["INT_ADD", "register:40f0:8", ["const:4a6258:8", "const:4:8"]]
- 004a6258 ["CALLIND", null, ["register:0:8"]]
+ 004a6268 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004a6268 ["INT_ADD", "register:40f0:8", ["const:4a6268:8", "const:4:8"]]
+ 004a6268 ["CALLIND", null, ["register:0:8"]]
- 004a6258 bytes 00013fd6
+ 004a6268 bytes 00013fd6
- 004a6268 ["INT_ADD", "register:40f0:8", ["const:4a6268:8", "const:4:8"]]
- 004a6268 ["CALL", null, ["callee:00c599e0:8"]]
+ 004a6278 ["INT_ADD", "register:40f0:8", ["const:4a6278:8", "const:4:8"]]
+ 004a6278 ["CALL", null, ["callee:00c599e0:8"]]
- 004a6268 bytes 3acd1e94
+ 004a6278 bytes dacd1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f87b708d8e37c9fb27e3c473c76a59f1"></a>

### [`004a6bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6bac.md) → [`004a6bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md) FUN_004a6bbc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 12件 [`004af7e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af7e4.md) [`004bc718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc718.md) [`004bf28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf28c.md) [`004d823c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d8/004d823c.md) [`004e9160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e9/004e9160.md) · 呼出先 1件 [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md)
- 新版 呼出元 12件 [`004af7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7f4.md) [`004bc728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc728.md) [`004bf29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf29c.md) [`004d824c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d8/004d824c.md) [`004e9170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e9/004e9170.md) · 呼出先 1件 [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a6bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a6/004a6bac.md#insn-004a6bd4)
- 新版 [`004a6be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a6/004a6bbc.md#insn-004a6be4)

~~~diff
- 004a6bd4 ["INT_ADD", "register:40f0:8", ["const:4a6bd4:8", "const:4:8"]]
- 004a6bd4 ["CALL", null, ["callee:00c592b0:8"]]
+ 004a6be4 ["INT_ADD", "register:40f0:8", ["const:4a6be4:8", "const:4:8"]]
+ 004a6be4 ["CALL", null, ["callee:00c592b0:8"]]
- 004a6bd4 bytes 13c91e94
+ 004a6be4 bytes b3c91e94
~~~


<a id="compare-011315d099e691d572d809b731f80db5"></a>

### [`004a7f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7f68.md) → [`004a7f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7f78.md) _ZN5Botan3OIDpLEj

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c598b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c598b0.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00535ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535ecc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c59b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b40.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00535edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535edc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004a7fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7f68.md#insn-004a7fe4) · [`004a8010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7f68.md#insn-004a8010) · [`004a8024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a7/004a7f68.md#insn-004a8024)
- 新版 [`004a7ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7f78.md#insn-004a7ff4) · [`004a8020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7f78.md#insn-004a8020) · [`004a8034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a7/004a7f78.md#insn-004a8034)

~~~diff
- 004a7fe4 ["INT_ADD", "register:40f0:8", ["const:4a7fe4:8", "const:4:8"]]
- 004a7fe4 ["CALL", null, ["callee:00c591c0:8"]]
+ 004a7ff4 ["INT_ADD", "register:40f0:8", ["const:4a7ff4:8", "const:4:8"]]
+ 004a7ff4 ["CALL", null, ["callee:00c591c0:8"]]
- 004a7fe4 bytes d3c31e94
+ 004a7ff4 bytes 73c41e94
- 004a8010 ["INT_ADD", "register:40f0:8", ["const:4a8010:8", "const:4:8"]]
- 004a8010 ["CALL", null, ["callee:00c59330:8"]]
+ 004a8020 ["INT_ADD", "register:40f0:8", ["const:4a8020:8", "const:4:8"]]
+ 004a8020 ["CALL", null, ["callee:00c59330:8"]]
- 004a8010 bytes 24c41e94
+ 004a8020 bytes c4c41e94
- 004a8024 ["INT_ADD", "register:40f0:8", ["const:4a8024:8", "const:4:8"]]
- 004a8024 ["CALL", null, ["callee:00c591e0:8"]]
+ 004a8034 ["INT_ADD", "register:40f0:8", ["const:4a8034:8", "const:4:8"]]
+ 004a8034 ["CALL", null, ["callee:00c591e0:8"]]
- 004a8024 bytes cbc31e94
+ 004a8034 bytes 6bc41e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f3aced80d3d2d12bfff92e1b543ded58"></a>

### [`004ac388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004ac388.md) → [`004ac398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac398.md) _ZN5Botan6BigInt6encodeERKS0_NS0_4BaseE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59970.md) · 呼出先 5件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c599e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599e0.md) [`00c599f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599f0.md)
- 新版 呼出元 1件 [`00c59c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c00.md) · 呼出先 5件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c59c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c70.md) [`00c59c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ac3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004ac388.md#insn-004ac3a8) · [`004ac3c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004ac388.md#insn-004ac3c4) · [`004ac3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004ac388.md#insn-004ac3e0)
- 新版 [`004ac3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac398.md#insn-004ac3b8) · [`004ac3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac398.md#insn-004ac3d4) · [`004ac3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac398.md#insn-004ac3f0)

~~~diff
- 004ac3a8 ["INT_ADD", "register:40f0:8", ["const:4ac3a8:8", "const:4:8"]]
- 004ac3a8 ["CALL", null, ["callee:00c59c70:8"]]
+ 004ac3b8 ["INT_ADD", "register:40f0:8", ["const:4ac3b8:8", "const:4:8"]]
+ 004ac3b8 ["CALL", null, ["callee:00c59c70:8"]]
- 004ac3a8 bytes 8eb51e94
+ 004ac3b8 bytes 2eb61e94
- 004ac3c4 ["INT_ADD", "register:40f0:8", ["const:4ac3c4:8", "const:4:8"]]
- 004ac3c4 ["CALL", null, ["callee:00c591c0:8"]]
+ 004ac3d4 ["INT_ADD", "register:40f0:8", ["const:4ac3d4:8", "const:4:8"]]
+ 004ac3d4 ["CALL", null, ["callee:00c591c0:8"]]
- 004ac3c4 bytes dbb21e94
+ 004ac3d4 bytes 7bb31e94
- 004ac3e0 ["INT_ADD", "register:40f0:8", ["const:4ac3e0:8", "const:4:8"]]
- 004ac3e0 ["CALL", null, ["callee:00c593c0:8"]]
+ 004ac3f0 ["INT_ADD", "register:40f0:8", ["const:4ac3f0:8", "const:4:8"]]
+ 004ac3f0 ["CALL", null, ["callee:00c593c0:8"]]
- 004ac3e0 bytes 54b31e94
+ 004ac3f0 bytes f4b31e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ceeade1d074913c36c12669fb79321c3"></a>

### [`004ac500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004ac500.md) → [`004ac510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac510.md) FUN_004ac510

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ac51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004ac500.md#insn-004ac51c)
- 新版 [`004ac52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004ac510.md#insn-004ac52c)

~~~diff
- 004ac51c ["INT_ADD", "register:40f0:8", ["const:4ac51c:8", "const:4:8"]]
- 004ac51c ["CALL", null, ["callee:00c591e0:8"]]
+ 004ac52c ["INT_ADD", "register:40f0:8", ["const:4ac52c:8", "const:4:8"]]
+ 004ac52c ["CALL", null, ["callee:00c591e0:8"]]
- 004ac51c bytes 8db21e94
+ 004ac52c bytes 2db31e94
~~~


<a id="compare-bae953ecdc1db80b932d8a0930cf977b"></a>

### [`004acf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004acf84.md) → [`004acf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004acf94.md) FUN_004acf94

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005203b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00520/005203b0.md) [`006e6178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006e6/006e6178.md) · 呼出先 3件 [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`005203c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00520/005203c0.md) [`006e6184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006e6/006e6184.md) · 呼出先 3件 [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004acf9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004acf84.md#insn-004acf9c) · [`004acfd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004acf84.md#insn-004acfd8) · [`004acffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ac/004acf84.md#insn-004acffc)
- 新版 [`004acfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004acf94.md#insn-004acfac) · [`004acfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004acf94.md#insn-004acfe8) · [`004ad00c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ac/004acf94.md#insn-004ad00c)

~~~diff
- 004acf9c ["INT_ADD", "register:40f0:8", ["const:4acf9c:8", "const:4:8"]]
- 004acf9c ["CALL", null, ["callee:00c59310:8"]]
+ 004acfac ["INT_ADD", "register:40f0:8", ["const:4acfac:8", "const:4:8"]]
+ 004acfac ["CALL", null, ["callee:00c59310:8"]]
- 004acf9c bytes 39b01e94
+ 004acfac bytes d9b01e94
- 004acfd8 ["INT_ADD", "register:40f0:8", ["const:4acfd8:8", "const:4:8"]]
- 004acfd8 ["CALL", null, ["callee:00c59380:8"]]
+ 004acfe8 ["INT_ADD", "register:40f0:8", ["const:4acfe8:8", "const:4:8"]]
+ 004acfe8 ["CALL", null, ["callee:00c59380:8"]]
- 004acfd8 bytes 46b01e94
+ 004acfe8 bytes e6b01e94
- 004acffc ["INT_ADD", "register:40f0:8", ["const:4acffc:8", "const:4:8"]]
- 004acffc ["CALL", null, ["callee:00442c8c:8"]]
+ 004ad00c ["INT_ADD", "register:40f0:8", ["const:4ad00c:8", "const:4:8"]]
+ 004ad00c ["CALL", null, ["callee:00442c8c:8"]]
- 004acffc bytes 2057fe97
+ 004ad00c bytes 2057fe97
~~~


<a id="compare-c686175e38f7e671b3a0f2c6a2c9813b"></a>

### [`004ad004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ad/004ad004.md) → [`004ad014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004ad014.md) _ZNK5Botan19ASN1_Pretty_Printer10format_binENS_8ASN1_TagES1_RKNSt6__ndk16vectorIhNS2_9allocatorIhEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ad0e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ad/004ad004.md#insn-004ad0e4) · [`004ad104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ad/004ad004.md#insn-004ad104) · [`004ad16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ad/004ad004.md#insn-004ad16c)
- 新版 [`004ad0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004ad014.md#insn-004ad0f4) · [`004ad114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004ad014.md#insn-004ad114) · [`004ad17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004ad014.md#insn-004ad17c)

~~~diff
- 004ad0e4 ["INT_ADD", "register:40f0:8", ["const:4ad0e4:8", "const:4:8"]]
- 004ad0e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 004ad0f4 ["INT_ADD", "register:40f0:8", ["const:4ad0f4:8", "const:4:8"]]
+ 004ad0f4 ["CALL", null, ["callee:00c591c0:8"]]
- 004ad0e4 bytes 93af1e94
+ 004ad0f4 bytes 33b01e94
- 004ad104 ["INT_ADD", "register:40f0:8", ["const:4ad104:8", "const:4:8"]]
- 004ad104 ["CALL", null, ["callee:00c593c0:8"]]
+ 004ad114 ["INT_ADD", "register:40f0:8", ["const:4ad114:8", "const:4:8"]]
+ 004ad114 ["CALL", null, ["callee:00c593c0:8"]]
- 004ad104 bytes 0bb01e94
+ 004ad114 bytes abb01e94
- 004ad16c ["INT_ADD", "register:40f0:8", ["const:4ad16c:8", "const:4:8"]]
- 004ad16c ["CALL", null, ["callee:00c591c0:8"]]
+ 004ad17c ["INT_ADD", "register:40f0:8", ["const:4ad17c:8", "const:4:8"]]
+ 004ad17c ["CALL", null, ["callee:00c591c0:8"]]
- 004ad16c bytes 71af1e94
+ 004ad17c bytes 11b01e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa63ecf0e1e3da5e23a08bb6f29a76a3"></a>

### [`004ae024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004ae024.md) → [`004ae034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004ae034.md) _ZN5Botan14calendar_valueERKNSt6__ndk16chrono10time_pointINS1_12system_clockENS1_8durationIxNS0_5ratioILl1ELl1000000EEEEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a40.md) [`00c59a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59cd0.md) [`00c59ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ae044`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004ae024.md#insn-004ae044) · [`004ae054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004ae024.md#insn-004ae054) · [`004ae0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ae/004ae024.md#insn-004ae0a0)
- 新版 [`004ae054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004ae034.md#insn-004ae054) · [`004ae064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004ae034.md#insn-004ae064) · [`004ae0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ae/004ae034.md#insn-004ae0b0)

~~~diff
- 004ae044 ["INT_ADD", "register:40f0:8", ["const:4ae044:8", "const:4:8"]]
- 004ae044 ["CALL", null, ["callee:00c59cd0:8"]]
+ 004ae054 ["INT_ADD", "register:40f0:8", ["const:4ae054:8", "const:4:8"]]
+ 004ae054 ["CALL", null, ["callee:00c59cd0:8"]]
- 004ae044 bytes 7fae1e94
+ 004ae054 bytes 1faf1e94
- 004ae054 ["INT_ADD", "register:40f0:8", ["const:4ae054:8", "const:4:8"]]
- 004ae054 ["CALL", null, ["callee:00c59ce0:8"]]
+ 004ae064 ["INT_ADD", "register:40f0:8", ["const:4ae064:8", "const:4:8"]]
+ 004ae064 ["CALL", null, ["callee:00c59ce0:8"]]
- 004ae054 bytes 7fae1e94
+ 004ae064 bytes 1faf1e94
- 004ae0a0 ["INT_ADD", "register:40f0:8", ["const:4ae0a0:8", "const:4:8"]]
- 004ae0a0 ["CALL", null, ["callee:00c59210:8"]]
+ 004ae0b0 ["INT_ADD", "register:40f0:8", ["const:4ae0b0:8", "const:4:8"]]
+ 004ae0b0 ["CALL", null, ["callee:00c59210:8"]]
- 004ae0a0 bytes b8ab1e94
+ 004ae0b0 bytes 58ac1e94
~~~


<a id="compare-1afbc1c1e26f4fadc1f9d9ed4c861797"></a>

### [`004af4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af4c0.md) → [`004af4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af4d0.md) _ZNK5Botan9X509_Time16to_std_timepointEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59aa0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af4c0.md#insn-004af4f0) · [`004af514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af4c0.md#insn-004af514)
- 新版 [`004af500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af4d0.md#insn-004af500) · [`004af524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af4d0.md#insn-004af524)

~~~diff
- 004af4f0 ["INT_ADD", "register:40f0:8", ["const:4af4f0:8", "const:4:8"]]
- 004af4f0 ["CALL", null, ["callee:00c59d30:8"]]
+ 004af500 ["INT_ADD", "register:40f0:8", ["const:4af500:8", "const:4:8"]]
+ 004af500 ["CALL", null, ["callee:00c59d30:8"]]
- 004af4f0 bytes 6ca91e94
+ 004af500 bytes 0caa1e94
- 004af514 ["INT_ADD", "register:40f0:8", ["const:4af514:8", "const:4:8"]]
- 004af514 ["CALL", null, ["callee:00c59210:8"]]
+ 004af524 ["INT_ADD", "register:40f0:8", ["const:4af524:8", "const:4:8"]]
+ 004af524 ["CALL", null, ["callee:00c59210:8"]]
- 004af514 bytes 9ba61e94
+ 004af524 bytes 3ba71e94
~~~


<a id="compare-644b00a85d1e362b1dbfd8e9f0315164"></a>

### [`004af740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af740.md) → [`004af750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af750.md) _ZN5BotaneqERKNS_9X509_TimeES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af740.md#insn-004af748)
- 新版 [`004af758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af750.md#insn-004af758)

~~~diff
- 004af748 ["INT_ADD", "register:40f0:8", ["const:4af748:8", "const:4:8"]]
- 004af748 ["CALL", null, ["callee:00c59d10:8"]]
+ 004af758 ["INT_ADD", "register:40f0:8", ["const:4af758:8", "const:4:8"]]
+ 004af758 ["CALL", null, ["callee:00c59d10:8"]]
- 004af748 bytes cea81e94
+ 004af758 bytes 6ea91e94
~~~


<a id="compare-91bad6562dfd400760c105a95f5a6397"></a>

### [`004af75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af75c.md) → [`004af76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af76c.md) _ZN5BotanneERKNS_9X509_TimeES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af75c.md#insn-004af764)
- 新版 [`004af774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af76c.md#insn-004af774)

~~~diff
- 004af764 ["INT_ADD", "register:40f0:8", ["const:4af764:8", "const:4:8"]]
- 004af764 ["CALL", null, ["callee:00c59d10:8"]]
+ 004af774 ["INT_ADD", "register:40f0:8", ["const:4af774:8", "const:4:8"]]
+ 004af774 ["CALL", null, ["callee:00c59d10:8"]]
- 004af764 bytes c7a81e94
+ 004af774 bytes 67a91e94
~~~


<a id="compare-21da62d6e4f88e0bc05d074f6819773b"></a>

### [`004af778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af778.md) → [`004af788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af788.md) _ZN5BotanleERKNS_9X509_TimeES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af778.md#insn-004af780)
- 新版 [`004af790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af788.md#insn-004af790)

~~~diff
- 004af780 ["INT_ADD", "register:40f0:8", ["const:4af780:8", "const:4:8"]]
- 004af780 ["CALL", null, ["callee:00c59d10:8"]]
+ 004af790 ["INT_ADD", "register:40f0:8", ["const:4af790:8", "const:4:8"]]
+ 004af790 ["CALL", null, ["callee:00c59d10:8"]]
- 004af780 bytes c0a81e94
+ 004af790 bytes 60a91e94
~~~


<a id="compare-0cafb71863aac9647de27303217d757c"></a>

### [`004af794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af794.md) → [`004af7a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7a4.md) _ZN5BotangeERKNS_9X509_TimeES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af79c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af794.md#insn-004af79c)
- 新版 [`004af7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7a4.md#insn-004af7ac)

~~~diff
- 004af79c ["INT_ADD", "register:40f0:8", ["const:4af79c:8", "const:4:8"]]
- 004af79c ["CALL", null, ["callee:00c59d10:8"]]
+ 004af7ac ["INT_ADD", "register:40f0:8", ["const:4af7ac:8", "const:4:8"]]
+ 004af7ac ["CALL", null, ["callee:00c59d10:8"]]
- 004af79c bytes b9a81e94
+ 004af7ac bytes 59a91e94
~~~


<a id="compare-7c580c7de52778e65d19f9a6d53f9050"></a>

### [`004af7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af7b0.md) → [`004af7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7c0.md) _ZN5BotanltERKNS_9X509_TimeES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af7b0.md#insn-004af7b8)
- 新版 [`004af7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7c0.md#insn-004af7c8)

~~~diff
- 004af7b8 ["INT_ADD", "register:40f0:8", ["const:4af7b8:8", "const:4:8"]]
- 004af7b8 ["CALL", null, ["callee:00c59d10:8"]]
+ 004af7c8 ["INT_ADD", "register:40f0:8", ["const:4af7c8:8", "const:4:8"]]
+ 004af7c8 ["CALL", null, ["callee:00c59d10:8"]]
- 004af7b8 bytes b2a81e94
+ 004af7c8 bytes 52a91e94
~~~


<a id="compare-9cfa776478f7a98cd3801a55eeb74495"></a>

### [`004af7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af7c8.md) → [`004af7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7d8.md) _ZN5BotangtERKNS_9X509_TimeES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59a80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59d10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004af7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004af7c8.md#insn-004af7d0)
- 新版 [`004af7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004af7d8.md#insn-004af7e0)

~~~diff
- 004af7d0 ["INT_ADD", "register:40f0:8", ["const:4af7d0:8", "const:4:8"]]
- 004af7d0 ["CALL", null, ["callee:00c59d10:8"]]
+ 004af7e0 ["INT_ADD", "register:40f0:8", ["const:4af7e0:8", "const:4:8"]]
+ 004af7e0 ["CALL", null, ["callee:00c59d10:8"]]
- 004af7d0 bytes aca81e94
+ 004af7e0 bytes 4ca91e94
~~~


<a id="compare-f9a97ef4702e7d6354322ccbc23d01cf"></a>

### [`004afbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004afbb0.md) → [`004afbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afbc0.md) _ZNK5Botan11BER_Decoder10more_itemsEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004afbcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004afbb0.md#insn-004afbcc)
- 新版 [`004afbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afbc0.md#insn-004afbdc)

~~~diff
- 004afbcc ["COPY", "register:0:8", ["register:4040:8"]]
- 004afbcc ["INT_ADD", "register:40f0:8", ["const:4afbcc:8", "const:4:8"]]
- 004afbcc ["CALLIND", null, ["register:0:8"]]
+ 004afbdc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004afbdc ["INT_ADD", "register:40f0:8", ["const:4afbdc:8", "const:4:8"]]
+ 004afbdc ["CALLIND", null, ["register:0:8"]]
- 004afbcc bytes 00013fd6
+ 004afbdc bytes 00013fd6
~~~


<a id="compare-f87ad1dfe569fbe293e929b998982dd6"></a>

### [`004afd14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004afd14.md) → [`004afd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afd24.md) _ZN5Botan11BER_Decoder17discard_remainingEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004afd48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004afd14.md#insn-004afd48) · [`004afd74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004af/004afd14.md#insn-004afd74)
- 新版 [`004afd58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afd24.md#insn-004afd58) · [`004afd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004af/004afd24.md#insn-004afd84)

~~~diff
- 004afd48 ["COPY", "register:0:8", ["register:4040:8"]]
- 004afd48 ["INT_ADD", "register:40f0:8", ["const:4afd48:8", "const:4:8"]]
- 004afd48 ["CALLIND", null, ["register:0:8"]]
+ 004afd58 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004afd58 ["INT_ADD", "register:40f0:8", ["const:4afd58:8", "const:4:8"]]
+ 004afd58 ["CALLIND", null, ["register:0:8"]]
- 004afd48 bytes 00013fd6
+ 004afd58 bytes 00013fd6
- 004afd74 ["INT_ADD", "register:40f0:8", ["const:4afd74:8", "const:4:8"]]
- 004afd74 ["CALL", null, ["callee:00c59210:8"]]
+ 004afd84 ["INT_ADD", "register:40f0:8", ["const:4afd84:8", "const:4:8"]]
+ 004afd84 ["CALL", null, ["callee:00c59210:8"]]
- 004afd74 bytes 83a41e94
+ 004afd84 bytes 23a51e94
~~~


<a id="compare-67b8dba84801d95e1cd0fa79ddfaa8b8"></a>

### [`004b17a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b1/004b17a8.md) → [`004b17b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b1/004b17b8.md) _ZN5Botan11BER_Decoder21get_next_octet_stringEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59940.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59bd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b17d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b1/004b17a8.md#insn-004b17d0)
- 新版 [`004b17e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b1/004b17b8.md#insn-004b17e0)

~~~diff
- 004b17d0 ["INT_ADD", "register:40f0:8", ["const:4b17d0:8", "const:4:8"]]
- 004b17d0 ["CALL", null, ["callee:00c59bd0:8"]]
+ 004b17e0 ["INT_ADD", "register:40f0:8", ["const:4b17e0:8", "const:4:8"]]
+ 004b17e0 ["CALL", null, ["callee:00c59bd0:8"]]
- 004b17d0 bytes 5ca01e94
+ 004b17e0 bytes fca01e94
~~~


<a id="compare-d2304badf568d92ff93330a30d8511e1"></a>

### [`004b2920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2920.md) → [`004b2930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2930.md) FUN_004b2930

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004ad810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ad/004ad810.md) [`004b224c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b224c.md) · 呼出先 2件 [`00541504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/00541504.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`004ad820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ad/004ad820.md) [`004b225c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b225c.md) · 呼出先 2件 [`00541514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/00541514.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b2968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2920.md#insn-004b2968) · [`004b2a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2920.md#insn-004b2a14) · [`004b2a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2920.md#insn-004b2a5c)
- 新版 [`004b2978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2930.md#insn-004b2978) · [`004b2a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2930.md#insn-004b2a24) · [`004b2a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2930.md#insn-004b2a6c)

~~~diff
- 004b2968 ["INT_ADD", "register:40f0:8", ["const:4b2968:8", "const:4:8"]]
- 004b2968 ["CALL", null, ["callee:00541514:8"]]
+ 004b2978 ["INT_ADD", "register:40f0:8", ["const:4b2978:8", "const:4:8"]]
+ 004b2978 ["CALL", null, ["callee:00541514:8"]]
- 004b2968 bytes e73a0294
+ 004b2978 bytes e73a0294
- 004b2a14 ["INT_ADD", "register:40f0:8", ["const:4b2a14:8", "const:4:8"]]
- 004b2a14 ["CALL", null, ["callee:00541514:8"]]
+ 004b2a24 ["INT_ADD", "register:40f0:8", ["const:4b2a24:8", "const:4:8"]]
+ 004b2a24 ["CALL", null, ["callee:00541514:8"]]
- 004b2a14 bytes bc3a0294
+ 004b2a24 bytes bc3a0294
- 004b2a5c ["INT_ADD", "register:40f0:8", ["const:4b2a5c:8", "const:4:8"]]
- 004b2a5c ["CALL", null, ["callee:00541514:8"]]
+ 004b2a6c ["INT_ADD", "register:40f0:8", ["const:4b2a6c:8", "const:4:8"]]
+ 004b2a6c ["CALL", null, ["callee:00541514:8"]]
- 004b2a5c bytes aa3a0294
+ 004b2a6c bytes aa3a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-52432d6f49da1d9bb1967590e46100e6"></a>

### [`004b2f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2f40.md) → [`004b2f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2f50.md) _ZN5Botan11DER_Encoder9raw_bytesEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59760.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c599f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b2f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2f40.md#insn-004b2f64) · [`004b2f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2f40.md#insn-004b2f90) · [`004b2fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2f40.md#insn-004b2fb8)
- 新版 [`004b2f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2f50.md#insn-004b2f74) · [`004b2fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2f50.md#insn-004b2fa0) · [`004b2fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2f50.md#insn-004b2fc8)

~~~diff
- 004b2f64 ["INT_ADD", "register:40f0:8", ["const:4b2f64:8", "const:4:8"]]
- 004b2f64 ["CALL", null, ["callee:00c599f0:8"]]
+ 004b2f74 ["INT_ADD", "register:40f0:8", ["const:4b2f74:8", "const:4:8"]]
+ 004b2f74 ["CALL", null, ["callee:00c599f0:8"]]
- 004b2f64 bytes ff991e94
+ 004b2f74 bytes 9f9a1e94
- 004b2f90 ["INT_ADD", "register:40f0:8", ["const:4b2f90:8", "const:4:8"]]
- 004b2f90 ["CALL", null, ["callee:0054085c:8"]]
+ 004b2fa0 ["INT_ADD", "register:40f0:8", ["const:4b2fa0:8", "const:4:8"]]
+ 004b2fa0 ["CALL", null, ["callee:0054085c:8"]]
- 004b2f90 bytes 2f360294
+ 004b2fa0 bytes 2f360294
- 004b2fb8 ["INT_ADD", "register:40f0:8", ["const:4b2fb8:8", "const:4:8"]]
- 004b2fb8 ["CALL", null, ["callee:00c59270:8"]]
+ 004b2fc8 ["INT_ADD", "register:40f0:8", ["const:4b2fc8:8", "const:4:8"]]
+ 004b2fc8 ["CALL", null, ["callee:00c59270:8"]]
- 004b2fb8 bytes 0a981e94
+ 004b2fc8 bytes aa981e94
~~~


<a id="compare-53351639a46690ddfa356e29f00c3a73"></a>

### [`004b2fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2fe4.md) → [`004b2ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2ff4.md) _ZN5Botan11DER_Encoder6encodeEb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c598c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c598c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b3018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2fe4.md#insn-004b3018) · [`004b303c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b2/004b2fe4.md#insn-004b303c)
- 新版 [`004b3028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2ff4.md#insn-004b3028) · [`004b304c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b2/004b2ff4.md#insn-004b304c)

~~~diff
- 004b3018 ["INT_ADD", "register:40f0:8", ["const:4b3018:8", "const:4:8"]]
- 004b3018 ["CALL", null, ["callee:00c59b50:8"]]
+ 004b3028 ["INT_ADD", "register:40f0:8", ["const:4b3028:8", "const:4:8"]]
+ 004b3028 ["CALL", null, ["callee:00c59b50:8"]]
- 004b3018 bytes 2a9a1e94
+ 004b3028 bytes ca9a1e94
- 004b303c ["INT_ADD", "register:40f0:8", ["const:4b303c:8", "const:4:8"]]
- 004b303c ["CALL", null, ["callee:00c59210:8"]]
+ 004b304c ["INT_ADD", "register:40f0:8", ["const:4b304c:8", "const:4:8"]]
+ 004b304c ["CALL", null, ["callee:00c59210:8"]]
- 004b303c bytes d1971e94
+ 004b304c bytes 71981e94
~~~


<a id="compare-9192c73ae1dd03ce8270473a9c62e8c3"></a>

### [`004b3040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3040.md) → [`004b3050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3050.md) _ZN5Botan11DER_Encoder6encodeEbNS_8ASN1_TagES1_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c598c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c598c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b3078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3040.md#insn-004b3078) · [`004b309c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3040.md#insn-004b309c)
- 新版 [`004b3088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3050.md#insn-004b3088) · [`004b30ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3050.md#insn-004b30ac)

~~~diff
- 004b3078 ["INT_ADD", "register:40f0:8", ["const:4b3078:8", "const:4:8"]]
- 004b3078 ["CALL", null, ["callee:00c59b50:8"]]
+ 004b3088 ["INT_ADD", "register:40f0:8", ["const:4b3088:8", "const:4:8"]]
+ 004b3088 ["CALL", null, ["callee:00c59b50:8"]]
- 004b3078 bytes 129a1e94
+ 004b3088 bytes b29a1e94
- 004b309c ["INT_ADD", "register:40f0:8", ["const:4b309c:8", "const:4:8"]]
- 004b309c ["CALL", null, ["callee:00c59210:8"]]
+ 004b30ac ["INT_ADD", "register:40f0:8", ["const:4b30ac:8", "const:4:8"]]
+ 004b30ac ["CALL", null, ["callee:00c59210:8"]]
- 004b309c bytes b9971e94
+ 004b30ac bytes 59981e94
~~~


<a id="compare-2626f7f1356db18fb2c1c05f685a4a77"></a>

### [`004b3784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3784.md) → [`004b3794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3794.md) _ZN5Botan11DER_Encoder10add_objectENS_8ASN1_TagES1_h

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c598c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c598c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b37ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3784.md#insn-004b37ac) · [`004b37d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3784.md#insn-004b37d0)
- 新版 [`004b37bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3794.md#insn-004b37bc) · [`004b37e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3794.md#insn-004b37e0)

~~~diff
- 004b37ac ["INT_ADD", "register:40f0:8", ["const:4b37ac:8", "const:4:8"]]
- 004b37ac ["CALL", null, ["callee:00c59b50:8"]]
+ 004b37bc ["INT_ADD", "register:40f0:8", ["const:4b37bc:8", "const:4:8"]]
+ 004b37bc ["CALL", null, ["callee:00c59b50:8"]]
- 004b37ac bytes 45981e94
+ 004b37bc bytes e5981e94
- 004b37d0 ["INT_ADD", "register:40f0:8", ["const:4b37d0:8", "const:4:8"]]
- 004b37d0 ["CALL", null, ["callee:00c59210:8"]]
+ 004b37e0 ["INT_ADD", "register:40f0:8", ["const:4b37e0:8", "const:4:8"]]
+ 004b37e0 ["CALL", null, ["callee:00c59210:8"]]
- 004b37d0 bytes ec951e94
+ 004b37e0 bytes 8c961e94
~~~


<a id="compare-7015c7482f5d9d11b5a2925e31eb7a9a"></a>

### [`004b40dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b4/004b40dc.md) → [`004b40ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b40ec.md) _ZN5Botan11DER_Encoder9encode_ifEbRKNS_11ASN1_ObjectE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b4100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b4/004b40dc.md#insn-004b4100)
- 新版 [`004b4110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b40ec.md#insn-004b4110)

~~~diff
- 004b4100 ["COPY", "register:0:8", ["register:4040:8"]]
- 004b4100 ["INT_ADD", "register:40f0:8", ["const:4b4100:8", "const:4:8"]]
- 004b4100 ["CALLIND", null, ["register:0:8"]]
+ 004b4110 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004b4110 ["INT_ADD", "register:40f0:8", ["const:4b4110:8", "const:4:8"]]
+ 004b4110 ["CALLIND", null, ["register:0:8"]]
- 004b4100 bytes 00013fd6
+ 004b4110 bytes 00013fd6
~~~


<a id="compare-0e265d823f6d0d52dde227f68c7854d5"></a>

### [`004b4114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b4/004b4114.md) → [`004b4124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4124.md) _ZN5Botan9SCAN_NameC1EPKc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 7件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b4144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b4/004b4114.md#insn-004b4144) · [`004b4190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b4/004b4114.md#insn-004b4190) · [`004b41b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b4/004b4114.md#insn-004b41b0)
- 新版 [`004b4154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4124.md#insn-004b4154) · [`004b41a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4124.md#insn-004b41a0) · [`004b41c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4124.md#insn-004b41c0)

~~~diff
- 004b4144 ["INT_ADD", "register:40f0:8", ["const:4b4144:8", "const:4:8"]]
- 004b4144 ["CALL", null, ["callee:00c59310:8"]]
+ 004b4154 ["INT_ADD", "register:40f0:8", ["const:4b4154:8", "const:4:8"]]
+ 004b4154 ["CALL", null, ["callee:00c59310:8"]]
- 004b4144 bytes cf931e94
+ 004b4154 bytes 6f941e94
- 004b4190 ["INT_ADD", "register:40f0:8", ["const:4b4190:8", "const:4:8"]]
- 004b4190 ["CALL", null, ["callee:00c591c0:8"]]
+ 004b41a0 ["INT_ADD", "register:40f0:8", ["const:4b41a0:8", "const:4:8"]]
+ 004b41a0 ["CALL", null, ["callee:00c591c0:8"]]
- 004b4190 bytes 68931e94
+ 004b41a0 bytes 08941e94
- 004b41b0 ["INT_ADD", "register:40f0:8", ["const:4b41b0:8", "const:4:8"]]
- 004b41b0 ["CALL", null, ["callee:00c59330:8"]]
+ 004b41c0 ["INT_ADD", "register:40f0:8", ["const:4b41c0:8", "const:4:8"]]
+ 004b41c0 ["CALL", null, ["callee:00c59330:8"]]
- 004b41b0 bytes bc931e94
+ 004b41c0 bytes 5c941e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f61092f17236f931eea02ec1381d84b"></a>

### [`004b4da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b4/004b4da0.md) → [`004b4db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4db0.md) FUN_004b4db0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b4de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b4/004b4da0.md#insn-004b4de8)
- 新版 [`004b4df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b4/004b4db0.md#insn-004b4df8)

~~~diff
- 004b4de8 ["INT_ADD", "register:40f0:8", ["const:4b4de8:8", "const:4:8"]]
- 004b4de8 ["CALL", null, ["callee:00c591e0:8"]]
+ 004b4df8 ["INT_ADD", "register:40f0:8", ["const:4b4df8:8", "const:4:8"]]
+ 004b4df8 ["CALL", null, ["callee:00c591e0:8"]]
- 004b4de8 bytes 5a901e94
+ 004b4df8 bytes fa901e94
~~~


<a id="compare-246ab28782b8c84e802ba536378869d4"></a>

### [`004b5128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5128.md) → [`004b5138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5138.md) _ZNK5Botan9SCAN_Name14arg_as_integerEmm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59890.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59b20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59b20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b515c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5128.md#insn-004b515c)
- 新版 [`004b516c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5138.md#insn-004b516c)

~~~diff
- 004b515c ["INT_ADD", "register:40f0:8", ["const:4b515c:8", "const:4:8"]]
- 004b515c ["CALL", null, ["callee:00c59b20:8"]]
+ 004b516c ["INT_ADD", "register:40f0:8", ["const:4b516c:8", "const:4:8"]]
+ 004b516c ["CALL", null, ["callee:00c59b20:8"]]
- 004b515c bytes cd911e94
+ 004b516c bytes 6d921e94
~~~


<a id="compare-b7d565782dbc9880587f1ca457af700d"></a>

### [`004b5268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5268.md) → [`004b5278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5278.md) _ZN5Botan11OctetStringC1ERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c59b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59b80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b52a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5268.md#insn-004b52a0) · [`004b52c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5268.md#insn-004b52c4) · [`004b52dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5268.md#insn-004b52dc)
- 新版 [`004b52b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5278.md#insn-004b52b0) · [`004b52d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5278.md#insn-004b52d4) · [`004b52ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5278.md#insn-004b52ec)

~~~diff
- 004b52a0 ["INT_ADD", "register:40f0:8", ["const:4b52a0:8", "const:4:8"]]
- 004b52a0 ["CALL", null, ["callee:0054085c:8"]]
+ 004b52b0 ["INT_ADD", "register:40f0:8", ["const:4b52b0:8", "const:4:8"]]
+ 004b52b0 ["CALL", null, ["callee:0054085c:8"]]
- 004b52a0 bytes 6b2d0294
+ 004b52b0 bytes 6b2d0294
- 004b52c4 ["INT_ADD", "register:40f0:8", ["const:4b52c4:8", "const:4:8"]]
- 004b52c4 ["CALL", null, ["callee:00c59e10:8"]]
+ 004b52d4 ["INT_ADD", "register:40f0:8", ["const:4b52d4:8", "const:4:8"]]
+ 004b52d4 ["CALL", null, ["callee:00c59e10:8"]]
- 004b52c4 bytes 2f921e94
+ 004b52d4 bytes cf921e94
- 004b52dc ["INT_ADD", "register:40f0:8", ["const:4b52dc:8", "const:4:8"]]
- 004b52dc ["CALL", null, ["callee:0054085c:8"]]
+ 004b52ec ["INT_ADD", "register:40f0:8", ["const:4b52ec:8", "const:4:8"]]
+ 004b52ec ["CALL", null, ["callee:0054085c:8"]]
- 004b52dc bytes 5c2d0294
+ 004b52ec bytes 5c2d0294
~~~


<a id="compare-326be2a95b701ae04d65ed48865e27a7"></a>

### [`004b5330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5330.md) → [`004b5340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5340.md) _ZN5Botan11OctetStringC1EPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00543720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543720.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00543730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543730.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b5350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5330.md#insn-004b5350)
- 新版 [`004b5360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5340.md#insn-004b5360)

~~~diff
- 004b5350 ["INT_ADD", "register:40f0:8", ["const:4b5350:8", "const:4:8"]]
- 004b5350 ["CALL", null, ["callee:00543730:8"]]
+ 004b5360 ["INT_ADD", "register:40f0:8", ["const:4b5360:8", "const:4:8"]]
+ 004b5360 ["CALL", null, ["callee:00543730:8"]]
- 004b5350 bytes f4380294
+ 004b5360 bytes f4380294
~~~


<a id="compare-b6cef7f0d79a37bec43677b97c4d78bc"></a>

### [`004b53b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b53b0.md) → [`004b53c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b53c0.md) _ZNK5Botan11OctetString9as_stringEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b5418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b53b0.md#insn-004b5418) · [`004b5438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b53b0.md#insn-004b5438) · [`004b54a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b53b0.md#insn-004b54a4)
- 新版 [`004b5428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b53c0.md#insn-004b5428) · [`004b5448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b53c0.md#insn-004b5448) · [`004b54b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b53c0.md#insn-004b54b4)

~~~diff
- 004b5418 ["INT_ADD", "register:40f0:8", ["const:4b5418:8", "const:4:8"]]
- 004b5418 ["CALL", null, ["callee:00c591c0:8"]]
+ 004b5428 ["INT_ADD", "register:40f0:8", ["const:4b5428:8", "const:4:8"]]
+ 004b5428 ["CALL", null, ["callee:00c591c0:8"]]
- 004b5418 bytes c68e1e94
+ 004b5428 bytes 668f1e94
- 004b5438 ["INT_ADD", "register:40f0:8", ["const:4b5438:8", "const:4:8"]]
- 004b5438 ["CALL", null, ["callee:00c593c0:8"]]
+ 004b5448 ["INT_ADD", "register:40f0:8", ["const:4b5448:8", "const:4:8"]]
+ 004b5448 ["CALL", null, ["callee:00c593c0:8"]]
- 004b5438 bytes 3e8f1e94
+ 004b5448 bytes de8f1e94
- 004b54a4 ["INT_ADD", "register:40f0:8", ["const:4b54a4:8", "const:4:8"]]
- 004b54a4 ["CALL", null, ["callee:0043bad4:8"]]
+ 004b54b4 ["INT_ADD", "register:40f0:8", ["const:4b54b4:8", "const:4:8"]]
+ 004b54b4 ["CALL", null, ["callee:0043bad4:8"]]
- 004b54a4 bytes 8819fe97
+ 004b54b4 bytes 8819fe97
~~~


<a id="compare-643cf73bbe6bd52ce1a25c6a22071cdb"></a>

### [`004b54a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b54a8.md) → [`004b54b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b54b8.md) _ZN5Botan10hex_encodeEPKhmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c40.md) · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c59ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ed0.md) · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b551c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b54a8.md#insn-004b551c) · [`004b553c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b54a8.md#insn-004b553c) · [`004b55b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b54a8.md#insn-004b55b4)
- 新版 [`004b552c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b54b8.md#insn-004b552c) · [`004b554c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b54b8.md#insn-004b554c) · [`004b55c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b54b8.md#insn-004b55c4)

~~~diff
- 004b551c ["INT_ADD", "register:40f0:8", ["const:4b551c:8", "const:4:8"]]
- 004b551c ["CALL", null, ["callee:00c591c0:8"]]
+ 004b552c ["INT_ADD", "register:40f0:8", ["const:4b552c:8", "const:4:8"]]
+ 004b552c ["CALL", null, ["callee:00c591c0:8"]]
- 004b551c bytes 858e1e94
+ 004b552c bytes 258f1e94
- 004b553c ["INT_ADD", "register:40f0:8", ["const:4b553c:8", "const:4:8"]]
- 004b553c ["CALL", null, ["callee:00c593c0:8"]]
+ 004b554c ["INT_ADD", "register:40f0:8", ["const:4b554c:8", "const:4:8"]]
+ 004b554c ["CALL", null, ["callee:00c593c0:8"]]
- 004b553c bytes fd8e1e94
+ 004b554c bytes 9d8f1e94
- 004b55b4 ["INT_ADD", "register:40f0:8", ["const:4b55b4:8", "const:4:8"]]
- 004b55b4 ["CALL", null, ["callee:0043bad4:8"]]
+ 004b55c4 ["INT_ADD", "register:40f0:8", ["const:4b55c4:8", "const:4:8"]]
+ 004b55c4 ["CALL", null, ["callee:0043bad4:8"]]
- 004b55b4 bytes 4419fe97
+ 004b55c4 bytes 4419fe97
~~~


<a id="compare-3e0e2f20dcb2214312650b82e7c3c044"></a>

### [`004b55b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b55b8.md) → [`004b55c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b55c8.md) _ZN5Botan11OctetStringeOERKS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b566c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b55b8.md#insn-004b566c)
- 新版 [`004b567c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b55c8.md#insn-004b567c)

~~~diff
- 004b566c ["INT_ADD", "register:40f0:8", ["const:4b566c:8", "const:4:8"]]
- 004b566c ["CALL", null, ["callee:00c593c0:8"]]
+ 004b567c ["INT_ADD", "register:40f0:8", ["const:4b567c:8", "const:4:8"]]
+ 004b567c ["CALL", null, ["callee:00c593c0:8"]]
- 004b566c bytes b18e1e94
+ 004b567c bytes 518f1e94
~~~


<a id="compare-3e6bc5e8850dd84028a762c058f59f7b"></a>

### [`004b5804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5804.md) → [`004b5814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5814.md) _ZN5BotanneERKNS_11OctetStringES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ee0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b580c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5804.md#insn-004b580c)
- 新版 [`004b581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5814.md#insn-004b581c)

~~~diff
- 004b580c ["INT_ADD", "register:40f0:8", ["const:4b580c:8", "const:4:8"]]
- 004b580c ["CALL", null, ["callee:00c59ee0:8"]]
+ 004b581c ["INT_ADD", "register:40f0:8", ["const:4b581c:8", "const:4:8"]]
+ 004b581c ["CALL", null, ["callee:00c59ee0:8"]]
- 004b580c bytes 11911e94
+ 004b581c bytes b1911e94
~~~


<a id="compare-6fec175aba6d449c27940b1770272243"></a>

### [`004b5be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5be4.md) → [`004b5bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5bf4.md) _ZN5Botan13base64_encodeEPcPKhmRmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c60.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c59ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ef0.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b5cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5be4.md#insn-004b5cd0) · [`004b5ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5be4.md#insn-004b5ce0) · [`004b5d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b5/004b5be4.md#insn-004b5d80)
- 新版 [`004b5ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5bf4.md#insn-004b5ce0) · [`004b5cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5bf4.md#insn-004b5cf0) · [`004b5d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b5/004b5bf4.md#insn-004b5d90)

~~~diff
- 004b5cd0 ["INT_ADD", "register:40f0:8", ["const:4b5cd0:8", "const:4:8"]]
- 004b5cd0 ["CALL", null, ["callee:00c593c0:8"]]
+ 004b5ce0 ["INT_ADD", "register:40f0:8", ["const:4b5ce0:8", "const:4:8"]]
+ 004b5ce0 ["CALL", null, ["callee:00c593c0:8"]]
- 004b5cd0 bytes 188d1e94
+ 004b5ce0 bytes b88d1e94
- 004b5ce0 ["INT_ADD", "register:40f0:8", ["const:4b5ce0:8", "const:4:8"]]
- 004b5ce0 ["CALL", null, ["callee:00c59330:8"]]
+ 004b5cf0 ["INT_ADD", "register:40f0:8", ["const:4b5cf0:8", "const:4:8"]]
+ 004b5cf0 ["CALL", null, ["callee:00c59330:8"]]
- 004b5ce0 bytes f08c1e94
+ 004b5cf0 bytes 908d1e94
- 004b5d80 ["INT_ADD", "register:40f0:8", ["const:4b5d80:8", "const:4:8"]]
- 004b5d80 ["CALL", null, ["callee:00c593c0:8"]]
+ 004b5d90 ["INT_ADD", "register:40f0:8", ["const:4b5d90:8", "const:4:8"]]
+ 004b5d90 ["CALL", null, ["callee:00c593c0:8"]]
- 004b5d80 bytes ec8c1e94
+ 004b5d90 bytes 8c8d1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7db3ebd76b13d0d30276c28c25f1a792"></a>

### [`004b64c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b6/004b64c0.md) → [`004b64d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b64d0.md) _ZN5Botan13base64_decodeEPKcmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c59c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c90.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b6504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b6/004b64c0.md#insn-004b6504) · [`004b6518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b6/004b64c0.md#insn-004b6518) · [`004b6530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b6/004b64c0.md#insn-004b6530)
- 新版 [`004b6514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b64d0.md#insn-004b6514) · [`004b6528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b64d0.md#insn-004b6528) · [`004b6540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b64d0.md#insn-004b6540)

~~~diff
- 004b6504 ["INT_ADD", "register:40f0:8", ["const:4b6504:8", "const:4:8"]]
- 004b6504 ["CALL", null, ["callee:004b3878:8"]]
+ 004b6514 ["INT_ADD", "register:40f0:8", ["const:4b6514:8", "const:4:8"]]
+ 004b6514 ["CALL", null, ["callee:004b3878:8"]]
- 004b6504 bytes d9f4ff97
+ 004b6514 bytes d9f4ff97
- 004b6518 ["INT_ADD", "register:40f0:8", ["const:4b6518:8", "const:4:8"]]
- 004b6518 ["CALL", null, ["callee:00c59f20:8"]]
+ 004b6528 ["INT_ADD", "register:40f0:8", ["const:4b6528:8", "const:4:8"]]
+ 004b6528 ["CALL", null, ["callee:00c59f20:8"]]
- 004b6518 bytes de8d1e94
+ 004b6528 bytes 7e8e1e94
- 004b6530 ["INT_ADD", "register:40f0:8", ["const:4b6530:8", "const:4:8"]]
- 004b6530 ["CALL", null, ["callee:0054085c:8"]]
+ 004b6540 ["INT_ADD", "register:40f0:8", ["const:4b6540:8", "const:4:8"]]
+ 004b6540 ["CALL", null, ["callee:0054085c:8"]]
- 004b6530 bytes c7280294
+ 004b6540 bytes c7280294
~~~


<a id="compare-f54439b0934fc892ec03bfd5f447e2d7"></a>

### [`004b658c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b6/004b658c.md) → [`004b659c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b659c.md) _ZN5Botan13base64_decodeERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEEb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ca0.md) · 呼出先 3件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c59c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c90.md)
- 新版 呼出元 1件 [`00c59f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f30.md) · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b65e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b6/004b658c.md#insn-004b65e0) · [`004b65f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b6/004b658c.md#insn-004b65f4) · [`004b660c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b6/004b658c.md#insn-004b660c)
- 新版 [`004b65f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b659c.md#insn-004b65f0) · [`004b6604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b659c.md#insn-004b6604) · [`004b661c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b6/004b659c.md#insn-004b661c)

~~~diff
- 004b65e0 ["INT_ADD", "register:40f0:8", ["const:4b65e0:8", "const:4:8"]]
- 004b65e0 ["CALL", null, ["callee:004b3878:8"]]
+ 004b65f0 ["INT_ADD", "register:40f0:8", ["const:4b65f0:8", "const:4:8"]]
+ 004b65f0 ["CALL", null, ["callee:004b3878:8"]]
- 004b65e0 bytes a2f4ff97
+ 004b65f0 bytes a2f4ff97
- 004b65f4 ["INT_ADD", "register:40f0:8", ["const:4b65f4:8", "const:4:8"]]
- 004b65f4 ["CALL", null, ["callee:00c59f20:8"]]
+ 004b6604 ["INT_ADD", "register:40f0:8", ["const:4b6604:8", "const:4:8"]]
+ 004b6604 ["CALL", null, ["callee:00c59f20:8"]]
- 004b65f4 bytes a78d1e94
+ 004b6604 bytes 478e1e94
- 004b660c ["INT_ADD", "register:40f0:8", ["const:4b660c:8", "const:4:8"]]
- 004b660c ["CALL", null, ["callee:0054085c:8"]]
+ 004b661c ["INT_ADD", "register:40f0:8", ["const:4b661c:8", "const:4:8"]]
+ 004b661c ["CALL", null, ["callee:0054085c:8"]]
- 004b660c bytes 90280294
+ 004b661c bytes 90280294
~~~


<a id="compare-ab901cb04a7cbe8146f2035408e31f7b"></a>

### [`004b777c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b777c.md) → [`004b778c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b778c.md) _ZN5Botan6BigInt13encode_lockedERKS0_NS0_4BaseE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00c599e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599e0.md) [`00c599f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c59c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c70.md) [`00c59c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b7798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b777c.md#insn-004b7798) · [`004b77a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b777c.md#insn-004b77a4) · [`004b77b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b777c.md#insn-004b77b4)
- 新版 [`004b77a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b778c.md#insn-004b77a8) · [`004b77b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b778c.md#insn-004b77b4) · [`004b77c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b778c.md#insn-004b77c4)

~~~diff
- 004b7798 ["INT_ADD", "register:40f0:8", ["const:4b7798:8", "const:4:8"]]
- 004b7798 ["CALL", null, ["callee:00c59c70:8"]]
+ 004b77a8 ["INT_ADD", "register:40f0:8", ["const:4b77a8:8", "const:4:8"]]
+ 004b77a8 ["CALL", null, ["callee:00c59c70:8"]]
- 004b7798 bytes 92881e94
+ 004b77a8 bytes 32891e94
- 004b77a4 ["INT_ADD", "register:40f0:8", ["const:4b77a4:8", "const:4:8"]]
- 004b77a4 ["CALL", null, ["callee:004b3878:8"]]
+ 004b77b4 ["INT_ADD", "register:40f0:8", ["const:4b77b4:8", "const:4:8"]]
+ 004b77b4 ["CALL", null, ["callee:004b3878:8"]]
- 004b77a4 bytes 31f0ff97
+ 004b77b4 bytes 31f0ff97
- 004b77b4 ["INT_ADD", "register:40f0:8", ["const:4b77b4:8", "const:4:8"]]
- 004b77b4 ["CALL", null, ["callee:00c59c80:8"]]
+ 004b77c4 ["INT_ADD", "register:40f0:8", ["const:4b77c4:8", "const:4:8"]]
+ 004b77c4 ["CALL", null, ["callee:00c59c80:8"]]
- 004b77b4 bytes 8f881e94
+ 004b77c4 bytes 2f891e94
~~~


<a id="compare-6838ed13798c016cfb5abeb89fac6d2e"></a>

### [`004b7820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7820.md) → [`004b7830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7830.md) _ZN5Botan6BigInt11encode_1363ERKS0_m

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00c59d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d00.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c59f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b7838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7820.md#insn-004b7838) · [`004b7848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7820.md#insn-004b7848)
- 新版 [`004b7848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7830.md#insn-004b7848) · [`004b7858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7830.md#insn-004b7858)

~~~diff
- 004b7838 ["INT_ADD", "register:40f0:8", ["const:4b7838:8", "const:4:8"]]
- 004b7838 ["CALL", null, ["callee:004b3878:8"]]
+ 004b7848 ["INT_ADD", "register:40f0:8", ["const:4b7848:8", "const:4:8"]]
+ 004b7848 ["CALL", null, ["callee:004b3878:8"]]
- 004b7838 bytes 0cf0ff97
+ 004b7848 bytes 0cf0ff97
- 004b7848 ["INT_ADD", "register:40f0:8", ["const:4b7848:8", "const:4:8"]]
- 004b7848 ["CALL", null, ["callee:00c59f90:8"]]
+ 004b7858 ["INT_ADD", "register:40f0:8", ["const:4b7858:8", "const:4:8"]]
+ 004b7858 ["CALL", null, ["callee:00c59f90:8"]]
- 004b7848 bytes 2e891e94
+ 004b7858 bytes ce891e94
~~~


<a id="compare-90622f99882ac7dd835a2f71c1241919"></a>

### [`004b7a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7a04.md) → [`004b7a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a14.md) _ZN5Botan6BigInt28encode_fixed_length_int_pairERKS0_S2_m

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`00c59d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d00.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`00c59f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b7a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7a04.md#insn-004b7a2c) · [`004b7a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7a04.md#insn-004b7a3c) · [`004b7a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7a04.md#insn-004b7a50)
- 新版 [`004b7a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a14.md#insn-004b7a3c) · [`004b7a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a14.md#insn-004b7a4c) · [`004b7a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a14.md#insn-004b7a60)

~~~diff
- 004b7a2c ["INT_ADD", "register:40f0:8", ["const:4b7a2c:8", "const:4:8"]]
- 004b7a2c ["CALL", null, ["callee:004b3878:8"]]
+ 004b7a3c ["INT_ADD", "register:40f0:8", ["const:4b7a3c:8", "const:4:8"]]
+ 004b7a3c ["CALL", null, ["callee:004b3878:8"]]
- 004b7a2c bytes 8fefff97
+ 004b7a3c bytes 8fefff97
- 004b7a3c ["INT_ADD", "register:40f0:8", ["const:4b7a3c:8", "const:4:8"]]
- 004b7a3c ["CALL", null, ["callee:00c59f90:8"]]
+ 004b7a4c ["INT_ADD", "register:40f0:8", ["const:4b7a4c:8", "const:4:8"]]
+ 004b7a4c ["CALL", null, ["callee:00c59f90:8"]]
- 004b7a3c bytes b1881e94
+ 004b7a4c bytes 51891e94
- 004b7a50 ["INT_ADD", "register:40f0:8", ["const:4b7a50:8", "const:4:8"]]
- 004b7a50 ["CALL", null, ["callee:00c59f90:8"]]
+ 004b7a60 ["INT_ADD", "register:40f0:8", ["const:4b7a60:8", "const:4:8"]]
+ 004b7a60 ["CALL", null, ["callee:00c59f90:8"]]
- 004b7a50 bytes ac881e94
+ 004b7a60 bytes 4c891e94
~~~


<a id="compare-31e2eebd440b003a130057a1ad9bcf2f"></a>

### [`004b7a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7a78.md) → [`004b7a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a88.md) _ZN5Botan6BigInt13binary_decodeEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59b30.md) · 呼出先 2件 [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c59dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59dc0.md) · 呼出先 2件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7a78.md#insn-004b7aa8) · [`004b7aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7a78.md#insn-004b7aec)
- 新版 [`004b7ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a88.md#insn-004b7ab8) · [`004b7afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7a88.md#insn-004b7afc)

~~~diff
- 004b7aa8 ["INT_ADD", "register:40f0:8", ["const:4b7aa8:8", "const:4:8"]]
- 004b7aa8 ["CALL", null, ["callee:00c593c0:8"]]
+ 004b7ab8 ["INT_ADD", "register:40f0:8", ["const:4b7ab8:8", "const:4:8"]]
+ 004b7ab8 ["CALL", null, ["callee:00c593c0:8"]]
- 004b7aa8 bytes a2851e94
+ 004b7ab8 bytes 42861e94
- 004b7aec ["INT_ADD", "register:40f0:8", ["const:4b7aec:8", "const:4:8"]]
- 004b7aec ["CALL", null, ["callee:00540c90:8"]]
+ 004b7afc ["INT_ADD", "register:40f0:8", ["const:4b7afc:8", "const:4:8"]]
+ 004b7afc ["CALL", null, ["callee:00540c90:8"]]
- 004b7aec bytes 65240294
+ 004b7afc bytes 65240294
~~~


<a id="compare-378593f90ea9d8c70d2cf9a1669526c0"></a>

### [`004b7da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7da4.md) → [`004b7db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7db4.md) _ZN5Botan17hex_decode_lockedEPKcmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md) [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c59b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59b80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md) [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59e10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b7dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7da4.md#insn-004b7dd0) · [`004b7de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7da4.md#insn-004b7de4) · [`004b7dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b7/004b7da4.md#insn-004b7dfc)
- 新版 [`004b7de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7db4.md#insn-004b7de0) · [`004b7df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7db4.md#insn-004b7df4) · [`004b7e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b7/004b7db4.md#insn-004b7e0c)

~~~diff
- 004b7dd0 ["INT_ADD", "register:40f0:8", ["const:4b7dd0:8", "const:4:8"]]
- 004b7dd0 ["CALL", null, ["callee:004b3878:8"]]
+ 004b7de0 ["INT_ADD", "register:40f0:8", ["const:4b7de0:8", "const:4:8"]]
+ 004b7de0 ["CALL", null, ["callee:004b3878:8"]]
- 004b7dd0 bytes a6eeff97
+ 004b7de0 bytes a6eeff97
- 004b7de4 ["INT_ADD", "register:40f0:8", ["const:4b7de4:8", "const:4:8"]]
- 004b7de4 ["CALL", null, ["callee:00c59e10:8"]]
+ 004b7df4 ["INT_ADD", "register:40f0:8", ["const:4b7df4:8", "const:4:8"]]
+ 004b7df4 ["CALL", null, ["callee:00c59e10:8"]]
- 004b7de4 bytes 67871e94
+ 004b7df4 bytes 07881e94
- 004b7dfc ["INT_ADD", "register:40f0:8", ["const:4b7dfc:8", "const:4:8"]]
- 004b7dfc ["CALL", null, ["callee:0054085c:8"]]
+ 004b7e0c ["INT_ADD", "register:40f0:8", ["const:4b7e0c:8", "const:4:8"]]
+ 004b7e0c ["CALL", null, ["callee:0054085c:8"]]
- 004b7dfc bytes 94220294
+ 004b7e0c bytes 94220294
~~~


<a id="compare-d8672cf3c422b940f1df3858f26bdd9d"></a>

### [`004b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md) → [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) FUN_004b8b24

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`004b8328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8328.md) [`004b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md) [`004b9074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9074.md) [`004ba118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba118.md) [`004ba2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba2a0.md) · 呼出先 1件 [`004b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md)
- 新版 呼出元 9件 [`004b8338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8338.md) [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b9084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9084.md) [`004ba128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md) [`004ba2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md) · 呼出先 1件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b8b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md#insn-004b8b3c)
- 新版 [`004b8b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md#insn-004b8b4c)

~~~diff
- 004b8b3c ["INT_ADD", "register:40f0:8", ["const:4b8b3c:8", "const:4:8"]]
- 004b8b3c ["CALL", null, ["local:b0:8"]]
+ 004b8b4c ["INT_ADD", "register:40f0:8", ["const:4b8b4c:8", "const:4:8"]]
+ 004b8b4c ["CALL", null, ["local:b0:8"]]
- 004b8b3c bytes f6ffff97
+ 004b8b4c bytes f6ffff97
~~~


<a id="compare-d713111ea1edf22c839ffce7258bf8c7"></a>

### [`004b979c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b979c.md) → [`004b97ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b97ac.md) _ZN5Botan6BigIntrSEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59cd0.md) · 呼出先 1件 [`004b9f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9f98.md)
- 新版 呼出元 1件 [`00c59f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f60.md) · 呼出先 1件 [`004b9fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b97e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b979c.md#insn-004b97e4)
- 新版 [`004b97f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b97ac.md#insn-004b97f4)

~~~diff
- 004b97e4 ["INT_ADD", "register:40f0:8", ["const:4b97e4:8", "const:4:8"]]
- 004b97e4 ["CALL", null, ["callee:004b9fa8:8"]]
+ 004b97f4 ["INT_ADD", "register:40f0:8", ["const:4b97f4:8", "const:4:8"]]
+ 004b97f4 ["CALL", null, ["callee:004b9fa8:8"]]
- 004b97e4 bytes ed010094
+ 004b97f4 bytes ed010094
~~~


<a id="compare-606ed7b57a7661363a767fdbdb050ed9"></a>

### [`004b9e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9e68.md) → [`004b9e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9e78.md) _ZN5Botan6BigIntlSEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59cb0.md) · 呼出先 3件 [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00c59f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f40.md) · 呼出先 3件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004b9ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9e68.md#insn-004b9ef8) · [`004b9f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9e68.md#insn-004b9f34) · [`004b9f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9e68.md#insn-004b9f44)
- 新版 [`004b9f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9e78.md#insn-004b9f08) · [`004b9f44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9e78.md#insn-004b9f44) · [`004b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9e78.md#insn-004b9f54)

~~~diff
- 004b9ef8 ["INT_ADD", "register:40f0:8", ["const:4b9ef8:8", "const:4:8"]]
- 004b9ef8 ["CALL", null, ["callee:00540c90:8"]]
+ 004b9f08 ["INT_ADD", "register:40f0:8", ["const:4b9f08:8", "const:4:8"]]
+ 004b9f08 ["CALL", null, ["callee:00540c90:8"]]
- 004b9ef8 bytes 621b0294
+ 004b9f08 bytes 621b0294
- 004b9f34 ["INT_ADD", "register:40f0:8", ["const:4b9f34:8", "const:4:8"]]
- 004b9f34 ["CALL", null, ["callee:00c59270:8"]]
+ 004b9f44 ["INT_ADD", "register:40f0:8", ["const:4b9f44:8", "const:4:8"]]
+ 004b9f44 ["CALL", null, ["callee:00c59270:8"]]
- 004b9f34 bytes 2b7c1e94
+ 004b9f44 bytes cb7c1e94
- 004b9f44 ["INT_ADD", "register:40f0:8", ["const:4b9f44:8", "const:4:8"]]
- 004b9f44 ["CALL", null, ["callee:00c593c0:8"]]
+ 004b9f54 ["INT_ADD", "register:40f0:8", ["const:4b9f54:8", "const:4:8"]]
+ 004b9f54 ["CALL", null, ["callee:00c593c0:8"]]
- 004b9f44 bytes 7b7c1e94
+ 004b9f54 bytes 1b7d1e94
~~~


<a id="compare-87dd492bafd40ce7a53bbfe4ac962b8e"></a>

### [`004b9f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9f98.md) → [`004b9fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md) FUN_004b9fa8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`004b979c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b979c.md) [`004d9878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d9/004d9878.md) [`004daa08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004da/004daa08.md) [`004dd668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004dd/004dd668.md) [`004e015c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004e0/004e015c.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 5件 [`004b97ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b97ac.md) [`004d9888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d9/004d9888.md) [`004daa18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004da/004daa18.md) [`004dd678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004dd/004dd678.md) [`004e016c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004e0/004e016c.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ba000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9f98.md#insn-004ba000) · [`004ba040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b9/004b9f98.md#insn-004ba040)
- 新版 [`004ba010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md#insn-004ba010) · [`004ba050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b9/004b9fa8.md#insn-004ba050)

~~~diff
- 004ba000 ["INT_ADD", "register:40f0:8", ["const:4ba000:8", "const:4:8"]]
- 004ba000 ["CALL", null, ["callee:00c59270:8"]]
+ 004ba010 ["INT_ADD", "register:40f0:8", ["const:4ba010:8", "const:4:8"]]
+ 004ba010 ["CALL", null, ["callee:00c59270:8"]]
- 004ba000 bytes f87b1e94
+ 004ba010 bytes 987c1e94
- 004ba040 ["INT_ADD", "register:40f0:8", ["const:4ba040:8", "const:4:8"]]
- 004ba040 ["CALL", null, ["callee:00c593c0:8"]]
+ 004ba050 ["INT_ADD", "register:40f0:8", ["const:4ba050:8", "const:4:8"]]
+ 004ba050 ["CALL", null, ["callee:00c593c0:8"]]
- 004ba040 bytes 3c7c1e94
+ 004ba050 bytes dc7c1e94
~~~


<a id="compare-b0826b28feca0d16a4085e8db87081af"></a>

### [`004ba118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba118.md) → [`004ba128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md) _ZN5BotanplERKNS_6BigIntES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d50.md) · 呼出先 4件 [`004b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md) [`004b8cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8cac.md) [`004d7074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7074.md) [`00c59cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59cc0.md)
- 新版 呼出元 1件 [`00c59fe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59fe0.md) · 呼出先 4件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) [`004d7084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7084.md) [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ba194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba118.md#insn-004ba194) · [`004ba1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba118.md#insn-004ba1c0) · [`004ba1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba118.md#insn-004ba1f0)
- 新版 [`004ba1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md#insn-004ba1a4) · [`004ba1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md#insn-004ba1d0) · [`004ba200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba128.md#insn-004ba200)

~~~diff
- 004ba194 ["INT_ADD", "register:40f0:8", ["const:4ba194:8", "const:4:8"]]
- 004ba194 ["CALL", null, ["callee:00c59f50:8"]]
+ 004ba1a4 ["INT_ADD", "register:40f0:8", ["const:4ba1a4:8", "const:4:8"]]
+ 004ba1a4 ["CALL", null, ["callee:00c59f50:8"]]
- 004ba194 bytes cb7e1e94
+ 004ba1a4 bytes 6b7f1e94
- 004ba1c0 ["INT_ADD", "register:40f0:8", ["const:4ba1c0:8", "const:4:8"]]
- 004ba1c0 ["CALL", null, ["callee:004d7084:8"]]
+ 004ba1d0 ["INT_ADD", "register:40f0:8", ["const:4ba1d0:8", "const:4:8"]]
+ 004ba1d0 ["CALL", null, ["callee:004d7084:8"]]
- 004ba1c0 bytes ad730094
+ 004ba1d0 bytes ad730094
- 004ba1f0 ["INT_ADD", "register:40f0:8", ["const:4ba1f0:8", "const:4:8"]]
- 004ba1f0 ["CALL", null, ["callee:004b8b24:8"]]
+ 004ba200 ["INT_ADD", "register:40f0:8", ["const:4ba200:8", "const:4:8"]]
+ 004ba200 ["CALL", null, ["callee:004b8b24:8"]]
- 004ba1f0 bytes 49faff97
+ 004ba200 bytes 49faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00f0ad2464330ea6961c70650fbf6763"></a>

### [`004ba2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba2a0.md) → [`004ba2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md) _ZN5BotanmiERKNS_6BigIntES2_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d60.md) · 呼出先 4件 [`004b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md) [`004b8cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8cac.md) [`004d7074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004d7/004d7074.md) [`00c59cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59cc0.md)
- 新版 呼出元 1件 [`00c59ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ff0.md) · 呼出先 4件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md) [`004b8cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8cbc.md) [`004d7084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004d7/004d7084.md) [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ba318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba2a0.md#insn-004ba318) · [`004ba334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba2a0.md#insn-004ba334) · [`004ba368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba2a0.md#insn-004ba368)
- 新版 [`004ba328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md#insn-004ba328) · [`004ba344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md#insn-004ba344) · [`004ba378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba2b0.md#insn-004ba378)

~~~diff
- 004ba318 ["INT_ADD", "register:40f0:8", ["const:4ba318:8", "const:4:8"]]
- 004ba318 ["CALL", null, ["callee:004b8b24:8"]]
+ 004ba328 ["INT_ADD", "register:40f0:8", ["const:4ba328:8", "const:4:8"]]
+ 004ba328 ["CALL", null, ["callee:004b8b24:8"]]
- 004ba318 bytes fff9ff97
+ 004ba328 bytes fff9ff97
- 004ba334 ["INT_ADD", "register:40f0:8", ["const:4ba334:8", "const:4:8"]]
- 004ba334 ["CALL", null, ["callee:00c59f50:8"]]
+ 004ba344 ["INT_ADD", "register:40f0:8", ["const:4ba344:8", "const:4:8"]]
+ 004ba344 ["CALL", null, ["callee:00c59f50:8"]]
- 004ba334 bytes 637e1e94
+ 004ba344 bytes 037f1e94
- 004ba368 ["INT_ADD", "register:40f0:8", ["const:4ba368:8", "const:4:8"]]
- 004ba368 ["CALL", null, ["callee:004b8cbc:8"]]
+ 004ba378 ["INT_ADD", "register:40f0:8", ["const:4ba378:8", "const:4:8"]]
+ 004ba378 ["CALL", null, ["callee:004b8cbc:8"]]
- 004ba368 bytes 51faff97
+ 004ba378 bytes 51faff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69eb481c52441262b3734e32628f4413"></a>

### [`004ba95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba95c.md) → [`004ba96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba96c.md) _ZN5BotanlsERKNS_6BigIntEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59be0.md) [`00c59cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59cc0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md) [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004ba9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004ba95c.md#insn-004ba9bc)
- 新版 [`004ba9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004ba96c.md#insn-004ba9cc)

~~~diff
- 004ba9bc ["INT_ADD", "register:40f0:8", ["const:4ba9bc:8", "const:4:8"]]
- 004ba9bc ["CALL", null, ["callee:00c59f50:8"]]
+ 004ba9cc ["INT_ADD", "register:40f0:8", ["const:4ba9cc:8", "const:4:8"]]
+ 004ba9cc ["CALL", null, ["callee:00c59f50:8"]]
- 004ba9bc bytes c17c1e94
+ 004ba9cc bytes 617d1e94
~~~


<a id="compare-354704203a27cce5d096170c7ea07147"></a>

### [`004baaac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004baaac.md) → [`004baabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004baabc.md) _ZN5BotanrsERKNS_6BigIntEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d80.md) · 呼出先 3件 [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) [`00c59be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59be0.md) [`00c59cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59cc0.md)
- 新版 呼出元 1件 [`00c5a010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a010.md) · 呼出先 3件 [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md) [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bab88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004baaac.md#insn-004bab88)
- 新版 [`004bab98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004baabc.md#insn-004bab98)

~~~diff
- 004bab88 ["INT_ADD", "register:40f0:8", ["const:4bab88:8", "const:4:8"]]
- 004bab88 ["CALL", null, ["callee:00c59f50:8"]]
+ 004bab98 ["INT_ADD", "register:40f0:8", ["const:4bab98:8", "const:4:8"]]
+ 004bab98 ["CALL", null, ["callee:00c59f50:8"]]
- 004bab88 bytes 4e7c1e94
+ 004bab98 bytes ee7c1e94
~~~


<a id="compare-38f81b32ac966bbb26d0cf07fb937e87"></a>

### [`004bae2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004bae2c.md) → [`004bae3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bae3c.md) _ZN5Botan6BigInt14random_integerERNS_21RandomNumberGeneratorERKS0_S4_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59da0.md) · 呼出先 2件 [`00c59bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59bc0.md) [`00c59d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d90.md)
- 新版 呼出元 1件 [`00c5a030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a030.md) · 呼出先 2件 [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md) [`00c5a020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004baee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004bae2c.md#insn-004baee8) · [`004baef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004bae2c.md#insn-004baef8) · [`004baf0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004bae2c.md#insn-004baf0c)
- 新版 [`004baef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bae3c.md#insn-004baef8) · [`004baf08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bae3c.md#insn-004baf08) · [`004baf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bae3c.md#insn-004baf1c)

~~~diff
- 004baee8 ["INT_ADD", "register:40f0:8", ["const:4baee8:8", "const:4:8"]]
- 004baee8 ["CALL", null, ["callee:00c5a020:8"]]
+ 004baef8 ["INT_ADD", "register:40f0:8", ["const:4baef8:8", "const:4:8"]]
+ 004baef8 ["CALL", null, ["callee:00c5a020:8"]]
- 004baee8 bytes aa7b1e94
+ 004baef8 bytes 4a7c1e94
- 004baef8 ["INT_ADD", "register:40f0:8", ["const:4baef8:8", "const:4:8"]]
- 004baef8 ["CALL", null, ["callee:00c59e50:8"]]
+ 004baf08 ["INT_ADD", "register:40f0:8", ["const:4baf08:8", "const:4:8"]]
+ 004baf08 ["CALL", null, ["callee:00c59e50:8"]]
- 004baef8 bytes 327b1e94
+ 004baf08 bytes d27b1e94
- 004baf0c ["INT_ADD", "register:40f0:8", ["const:4baf0c:8", "const:4:8"]]
- 004baf0c ["CALL", null, ["callee:00c59e50:8"]]
+ 004baf1c ["INT_ADD", "register:40f0:8", ["const:4baf1c:8", "const:4:8"]]
+ 004baf1c ["CALL", null, ["callee:00c59e50:8"]]
- 004baf0c bytes 2d7b1e94
+ 004baf1c bytes cd7b1e94
~~~


<a id="compare-de1a1f6c03e0c810392ee8397373a815"></a>

### [`004baf3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004baf3c.md) → [`004baf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004baf4c.md) _ZN5Botan6BigIntC1Em

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c599c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c599c0.md) · 呼出先 1件 [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md)
- 新版 呼出元 1件 [`00c59c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59c50.md) · 呼出先 1件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004baf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004baf3c.md#insn-004baf68)
- 新版 [`004baf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004baf4c.md#insn-004baf78)

~~~diff
- 004baf68 ["INT_ADD", "register:40f0:8", ["const:4baf68:8", "const:4:8"]]
- 004baf68 ["CALL", null, ["callee:00540c90:8"]]
+ 004baf78 ["INT_ADD", "register:40f0:8", ["const:4baf78:8", "const:4:8"]]
+ 004baf78 ["CALL", null, ["callee:00540c90:8"]]
- 004baf68 bytes 46170294
+ 004baf78 bytes 46170294
~~~


<a id="compare-8b5fd030a4f321e63ebbf8c5e18a675a"></a>

### [`004baf94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004baf94.md) → [`004bafa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bafa4.md) _ZN5Botan6BigIntC1ENS0_4SignEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59cc0.md) · 呼出先 1件 [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md)
- 新版 呼出元 1件 [`00c59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f50.md) · 呼出先 1件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bafd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ba/004baf94.md#insn-004bafd8)
- 新版 [`004bafe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ba/004bafa4.md#insn-004bafe8)

~~~diff
- 004bafd8 ["INT_ADD", "register:40f0:8", ["const:4bafd8:8", "const:4:8"]]
- 004bafd8 ["CALL", null, ["callee:00540c90:8"]]
+ 004bafe8 ["INT_ADD", "register:40f0:8", ["const:4bafe8:8", "const:4:8"]]
+ 004bafe8 ["CALL", null, ["callee:00540c90:8"]]
- 004bafd8 bytes 2a170294
+ 004bafe8 bytes 2a170294
~~~


<a id="compare-00337ed23b4470066822842653789d60"></a>

### [`004bb000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb000.md) → [`004bb010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb010.md) _ZN5Botan6BigIntC2ERKS0_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59be0.md) · 呼出先 1件 [`00543a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543a3c.md)
- 新版 呼出元 1件 [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md) · 呼出先 1件 [`00543a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543a4c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb000.md#insn-004bb03c)
- 新版 [`004bb04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb010.md#insn-004bb04c)

~~~diff
- 004bb03c ["INT_ADD", "register:40f0:8", ["const:4bb03c:8", "const:4:8"]]
- 004bb03c ["CALL", null, ["callee:00543a4c:8"]]
+ 004bb04c ["INT_ADD", "register:40f0:8", ["const:4bb04c:8", "const:4:8"]]
+ 004bb04c ["CALL", null, ["callee:00543a4c:8"]]
- 004bb03c bytes 80220294
+ 004bb04c bytes 80220294
~~~


<a id="compare-80d07bac82f93124bdd0d9cd9bf37d8a"></a>

### [`004bb354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb354.md) → [`004bb364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb364.md) _ZN5Botan6BigIntC2ERNS_21RandomNumberGeneratorEmb

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a3f0.md) · 呼出先 1件 [`00c59d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d90.md)
- 新版 呼出元 1件 [`00c5a680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a680.md) · 呼出先 1件 [`00c5a020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb354.md#insn-004bb374)
- 新版 [`004bb384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb364.md#insn-004bb384)

~~~diff
- 004bb374 ["INT_ADD", "register:40f0:8", ["const:4bb374:8", "const:4:8"]]
- 004bb374 ["CALL", null, ["callee:00c5a020:8"]]
+ 004bb384 ["INT_ADD", "register:40f0:8", ["const:4bb384:8", "const:4:8"]]
+ 004bb384 ["CALL", null, ["callee:00c5a020:8"]]
- 004bb374 bytes 877a1e94
+ 004bb384 bytes 277b1e94
~~~


<a id="compare-75edd3dcd62ea17abcb464716eaa38ed"></a>

### [`004bb398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb398.md) → [`004bb3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb3a8.md) _ZNK5Botan6BigInt3cmpERKS0_b

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59bc0.md) · 呼出先 1件 [`004b8b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b8/004b8b14.md)
- 新版 呼出元 1件 [`00c59e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e50.md) · 呼出先 1件 [`004b8b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b8/004b8b24.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb398.md#insn-004bb428)
- 新版 [`004bb438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb3a8.md#insn-004bb438)

~~~diff
- 004bb428 ["INT_ADD", "register:40f0:8", ["const:4bb428:8", "const:4:8"]]
- 004bb428 ["CALL", null, ["callee:004b8b24:8"]]
+ 004bb438 ["INT_ADD", "register:40f0:8", ["const:4bb438:8", "const:4:8"]]
+ 004bb438 ["CALL", null, ["callee:004b8b24:8"]]
- 004bb428 bytes bbf5ff97
+ 004bb438 bytes bbf5ff97
~~~


<a id="compare-d9c432979a5c1ac193af3d3b2204ca51"></a>

### [`004bb8dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb8dc.md) → [`004bb8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb8ec.md) _ZN5Botan6BigInt7set_bitEm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00540c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00540c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb92c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb8dc.md#insn-004bb92c)
- 新版 [`004bb93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb8ec.md#insn-004bb93c)

~~~diff
- 004bb92c ["INT_ADD", "register:40f0:8", ["const:4bb92c:8", "const:4:8"]]
- 004bb92c ["CALL", null, ["callee:00540c90:8"]]
+ 004bb93c ["INT_ADD", "register:40f0:8", ["const:4bb93c:8", "const:4:8"]]
+ 004bb93c ["CALL", null, ["callee:00540c90:8"]]
- 004bb92c bytes d5140294
+ 004bb93c bytes d5140294
~~~


<a id="compare-a60036c7e600d82edf56393a98c2c17c"></a>

### [`004bb98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb98c.md) → [`004bb99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb99c.md) _ZNK5Botan6BigIntngEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59be0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bb9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bb98c.md#insn-004bb9a4)
- 新版 [`004bb9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bb99c.md#insn-004bb9b4)

~~~diff
- 004bb9a4 ["INT_ADD", "register:40f0:8", ["const:4bb9a4:8", "const:4:8"]]
- 004bb9a4 ["CALL", null, ["callee:00c59e70:8"]]
+ 004bb9b4 ["INT_ADD", "register:40f0:8", ["const:4bb9b4:8", "const:4:8"]]
+ 004bb9b4 ["CALL", null, ["callee:00c59e70:8"]]
- 004bb9a4 bytes 8f781e94
+ 004bb9b4 bytes 2f791e94
~~~


<a id="compare-12c5bf5cc8b0eef55d210aae60b8b723"></a>

### [`004bba04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bba04.md) → [`004bba14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bba14.md) _ZNK5Botan6BigInt3absEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59be0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59e70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bba1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bb/004bba04.md#insn-004bba1c)
- 新版 [`004bba2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bb/004bba14.md#insn-004bba2c)

~~~diff
- 004bba1c ["INT_ADD", "register:40f0:8", ["const:4bba1c:8", "const:4:8"]]
- 004bba1c ["CALL", null, ["callee:00c59e70:8"]]
+ 004bba2c ["INT_ADD", "register:40f0:8", ["const:4bba2c:8", "const:4:8"]]
+ 004bba2c ["CALL", null, ["callee:00c59e70:8"]]
- 004bba1c bytes 71781e94
+ 004bba2c bytes 11791e94
~~~


<a id="compare-58b1cce54b7b52d8bd653b19e23f7bba"></a>

### [`004bc278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc278.md) → [`004bc288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md) FUN_004bc288

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004c162c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c162c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004c163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bc2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc278.md#insn-004bc2c4) · [`004bc2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc278.md#insn-004bc2d4) · [`004bc310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc278.md#insn-004bc310)
- 新版 [`004bc2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md#insn-004bc2d4) · [`004bc2e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md#insn-004bc2e4) · [`004bc320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md#insn-004bc320)

~~~diff
- 004bc2c4 ["INT_ADD", "register:40f0:8", ["const:4bc2c4:8", "const:4:8"]]
- 004bc2c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004bc2d4 ["INT_ADD", "register:40f0:8", ["const:4bc2d4:8", "const:4:8"]]
+ 004bc2d4 ["CALL", null, ["callee:00c591e0:8"]]
- 004bc2c4 bytes 23731e94
+ 004bc2d4 bytes c3731e94
- 004bc2d4 ["INT_ADD", "register:40f0:8", ["const:4bc2d4:8", "const:4:8"]]
- 004bc2d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004bc2e4 ["INT_ADD", "register:40f0:8", ["const:4bc2e4:8", "const:4:8"]]
+ 004bc2e4 ["CALL", null, ["callee:00c591e0:8"]]
- 004bc2d4 bytes 1f731e94
+ 004bc2e4 bytes bf731e94
- 004bc310 ["INT_ADD", "register:40f0:8", ["const:4bc310:8", "const:4:8"]]
- 004bc310 ["CALL", null, ["callee:00c591e0:8"]]
+ 004bc320 ["INT_ADD", "register:40f0:8", ["const:4bc320:8", "const:4:8"]]
+ 004bc320 ["CALL", null, ["callee:00c591e0:8"]]
- 004bc310 bytes 10731e94
+ 004bc320 bytes b0731e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8ccc024a4ff017eb3c340896cf00b96"></a>

### [`004bc474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc474.md) → [`004bc484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md) _ZN5Botan11BlockCipher9providersERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`004738a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00473/004738a0.md) [`004bc5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc5d8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`004738b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00473/004738b0.md) [`004bc5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bc4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc474.md#insn-004bc4e4) · [`004bc4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc474.md#insn-004bc4f4) · [`004bc530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc474.md#insn-004bc530)
- 新版 [`004bc4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md#insn-004bc4f4) · [`004bc504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md#insn-004bc504) · [`004bc540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md#insn-004bc540)

~~~diff
- 004bc4e4 ["INT_ADD", "register:40f0:8", ["const:4bc4e4:8", "const:4:8"]]
- 004bc4e4 ["CALL", null, ["callee:004738b0:8"]]
+ 004bc4f4 ["INT_ADD", "register:40f0:8", ["const:4bc4f4:8", "const:4:8"]]
+ 004bc4f4 ["CALL", null, ["callee:004738b0:8"]]
- 004bc4e4 bytes efdcfe97
+ 004bc4f4 bytes efdcfe97
- 004bc4f4 ["INT_ADD", "register:40f0:8", ["const:4bc4f4:8", "const:4:8"]]
- 004bc4f4 ["CALL", null, ["callee:004bc5e8:8"]]
+ 004bc504 ["INT_ADD", "register:40f0:8", ["const:4bc504:8", "const:4:8"]]
+ 004bc504 ["CALL", null, ["callee:004bc5e8:8"]]
- 004bc4f4 bytes 39000094
+ 004bc504 bytes 39000094
- 004bc530 ["INT_ADD", "register:40f0:8", ["const:4bc530:8", "const:4:8"]]
- 004bc530 ["CALL", null, ["callee:00c591e0:8"]]
+ 004bc540 ["INT_ADD", "register:40f0:8", ["const:4bc540:8", "const:4:8"]]
+ 004bc540 ["CALL", null, ["callee:00c591e0:8"]]
- 004bc530 bytes 88721e94
+ 004bc540 bytes 28731e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3193d8c440f108f362b35cafa24a4363"></a>

### [`004bc5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc5d8.md) → [`004bc5e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md) FUN_004bc5e8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004bc474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc474.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`005410dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00541/005410dc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59dd0.md)
- 新版 呼出元 1件 [`004bc484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc484.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`005410ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00541/005410ec.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bc628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc5d8.md#insn-004bc628) · [`004bc63c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc5d8.md#insn-004bc63c) · [`004bc658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc5d8.md#insn-004bc658)
- 新版 [`004bc638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md#insn-004bc638) · [`004bc64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md#insn-004bc64c) · [`004bc668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc5e8.md#insn-004bc668)

~~~diff
- 004bc628 ["INT_ADD", "register:40f0:8", ["const:4bc628:8", "const:4:8"]]
- 004bc628 ["CALL", null, ["callee:005410ec:8"]]
+ 004bc638 ["INT_ADD", "register:40f0:8", ["const:4bc638:8", "const:4:8"]]
+ 004bc638 ["CALL", null, ["callee:005410ec:8"]]
- 004bc628 bytes ad120294
+ 004bc638 bytes ad120294
- 004bc63c ["COPY", "register:0:8", ["register:4040:8"]]
- 004bc63c ["INT_ADD", "register:40f0:8", ["const:4bc63c:8", "const:4:8"]]
- 004bc63c ["CALLIND", null, ["register:0:8"]]
+ 004bc64c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bc64c ["INT_ADD", "register:40f0:8", ["const:4bc64c:8", "const:4:8"]]
+ 004bc64c ["CALLIND", null, ["register:0:8"]]
- 004bc63c bytes 00013fd6
+ 004bc64c bytes 00013fd6
- 004bc658 ["INT_ADD", "register:40f0:8", ["const:4bc658:8", "const:4:8"]]
- 004bc658 ["CALL", null, ["callee:00c5a060:8"]]
+ 004bc668 ["INT_ADD", "register:40f0:8", ["const:4bc668:8", "const:4:8"]]
+ 004bc668 ["CALL", null, ["callee:00c5a060:8"]]
- 004bc658 bytes de751e94
+ 004bc668 bytes 7e761e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfd479d91de3193dbe6b2715f7631189"></a>

### [`004bca40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bca40.md) → [`004bca50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bca50.md) _ZN5Botan8CBC_Mode5clearEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bca5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bca40.md#insn-004bca5c)
- 新版 [`004bca6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bca50.md#insn-004bca6c)

~~~diff
- 004bca5c ["COPY", "register:0:8", ["register:4040:8"]]
- 004bca5c ["INT_ADD", "register:40f0:8", ["const:4bca5c:8", "const:4:8"]]
- 004bca5c ["CALLIND", null, ["register:0:8"]]
+ 004bca6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bca6c ["INT_ADD", "register:40f0:8", ["const:4bca6c:8", "const:4:8"]]
+ 004bca6c ["CALLIND", null, ["register:0:8"]]
- 004bca5c bytes 00013fd6
+ 004bca6c bytes 00013fd6
~~~


<a id="compare-56c3e7fd5151c1350cfac39c138e449d"></a>

### [`004bccdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bccdc.md) → [`004bccec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bccec.md) _ZNK5Botan8CBC_Mode18update_granularityEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bccf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bccdc.md#insn-004bccf8) · [`004bcd0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bccdc.md#insn-004bcd0c)
- 新版 [`004bcd08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bccec.md#insn-004bcd08) · [`004bcd1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bccec.md#insn-004bcd1c)

~~~diff
- 004bccf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bccf8 ["INT_ADD", "register:40f0:8", ["const:4bccf8:8", "const:4:8"]]
- 004bccf8 ["CALLIND", null, ["register:0:8"]]
+ 004bcd08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bcd08 ["INT_ADD", "register:40f0:8", ["const:4bcd08:8", "const:4:8"]]
+ 004bcd08 ["CALLIND", null, ["register:0:8"]]
- 004bccf8 bytes 00013fd6
+ 004bcd08 bytes 00013fd6
- 004bcd0c ["COPY", "register:0:8", ["register:4040:8"]]
- 004bcd0c ["INT_ADD", "register:40f0:8", ["const:4bcd0c:8", "const:4:8"]]
- 004bcd0c ["CALLIND", null, ["register:0:8"]]
+ 004bcd1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bcd1c ["INT_ADD", "register:40f0:8", ["const:4bcd1c:8", "const:4:8"]]
+ 004bcd1c ["CALLIND", null, ["register:0:8"]]
- 004bcd0c bytes 00013fd6
+ 004bcd1c bytes 00013fd6
~~~


<a id="compare-bbec01db99701756835c5c056300695b"></a>

### [`004be0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be0c8.md) → [`004be0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be0d8.md) _ZN5Botan14CBC_Decryption5resetEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004be0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004be0c8.md#insn-004be0ec)
- 新版 [`004be0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004be0d8.md#insn-004be0fc)

~~~diff
- 004be0ec ["INT_ADD", "register:40f0:8", ["const:4be0ec:8", "const:4:8"]]
- 004be0ec ["CALL", null, ["callee:00c593c0:8"]]
+ 004be0fc ["INT_ADD", "register:40f0:8", ["const:4be0fc:8", "const:4:8"]]
+ 004be0fc ["CALL", null, ["callee:00c593c0:8"]]
- 004be0ec bytes 116c1e94
+ 004be0fc bytes b16c1e94
~~~


<a id="compare-5ad2987e064c49bb3ea749141fa1fc5e"></a>

### [`004bee34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004bee34.md) → [`004bee44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bee44.md) _ZN5Botan11string_joinERKNSt6__ndk16vectorINS0_12basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEENS5_IS7_EEEEc

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c596a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bee80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004bee34.md#insn-004bee80) · [`004beea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004bee34.md#insn-004beea8)
- 新版 [`004bee90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bee44.md#insn-004bee90) · [`004beeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004be/004bee44.md#insn-004beeb8)

~~~diff
- 004bee80 ["INT_ADD", "register:40f0:8", ["const:4bee80:8", "const:4:8"]]
- 004bee80 ["CALL", null, ["callee:00c59930:8"]]
+ 004bee90 ["INT_ADD", "register:40f0:8", ["const:4bee90:8", "const:4:8"]]
+ 004bee90 ["CALL", null, ["callee:00c59930:8"]]
- 004bee80 bytes 086a1e94
+ 004bee90 bytes a86a1e94
- 004beea8 ["INT_ADD", "register:40f0:8", ["const:4beea8:8", "const:4:8"]]
- 004beea8 ["CALL", null, ["callee:00c592b0:8"]]
+ 004beeb8 ["INT_ADD", "register:40f0:8", ["const:4beeb8:8", "const:4:8"]]
+ 004beeb8 ["CALL", null, ["callee:00c592b0:8"]]
- 004beea8 bytes 5e681e94
+ 004beeb8 bytes fe681e94
~~~


<a id="compare-db1c0da77f6ed64e652d7d349a6892d7"></a>

### [`004beff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004beff8.md) → [`004bf008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md) _ZN5Botan5CPUID15bit_from_stringERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`004bf200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf200.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`004bf210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bf078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004beff8.md#insn-004bf078) · [`004bf0dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004beff8.md#insn-004bf0dc) · [`004bf128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004beff8.md#insn-004bf128)
- 新版 [`004bf088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md#insn-004bf088) · [`004bf0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md#insn-004bf0ec) · [`004bf138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md#insn-004bf138)

~~~diff
- 004bf078 ["INT_ADD", "register:40f0:8", ["const:4bf078:8", "const:4:8"]]
- 004bf078 ["CALL", null, ["callee:00c591c0:8"]]
+ 004bf088 ["INT_ADD", "register:40f0:8", ["const:4bf088:8", "const:4:8"]]
+ 004bf088 ["CALL", null, ["callee:00c591c0:8"]]
- 004bf078 bytes ae671e94
+ 004bf088 bytes 4e681e94
- 004bf0dc ["INT_ADD", "register:40f0:8", ["const:4bf0dc:8", "const:4:8"]]
- 004bf0dc ["CALL", null, ["callee:004bf210:8"]]
+ 004bf0ec ["INT_ADD", "register:40f0:8", ["const:4bf0ec:8", "const:4:8"]]
+ 004bf0ec ["CALL", null, ["callee:004bf210:8"]]
- 004bf0dc bytes 49000094
+ 004bf0ec bytes 49000094
- 004bf128 ["INT_ADD", "register:40f0:8", ["const:4bf128:8", "const:4:8"]]
- 004bf128 ["CALL", null, ["callee:00c591c0:8"]]
+ 004bf138 ["INT_ADD", "register:40f0:8", ["const:4bf138:8", "const:4:8"]]
+ 004bf138 ["CALL", null, ["callee:00c591c0:8"]]
- 004bf128 bytes 82671e94
+ 004bf138 bytes 22681e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bcef986eac0b3c268558ae6e574c2aa"></a>

### [`004bf200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf200.md) → [`004bf210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md) FUN_004bf210

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004beff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004be/004beff8.md) · 呼出先 5件 [`00543d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543d20.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`004bf008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf008.md) · 呼出先 5件 [`00543d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543d30.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bf234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf200.md#insn-004bf234) · [`004bf24c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf200.md#insn-004bf24c) · [`004bf268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf200.md#insn-004bf268)
- 新版 [`004bf244`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md#insn-004bf244) · [`004bf25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md#insn-004bf25c) · [`004bf278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf210.md#insn-004bf278)

~~~diff
- 004bf234 ["INT_ADD", "register:40f0:8", ["const:4bf234:8", "const:4:8"]]
- 004bf234 ["CALL", null, ["callee:00c591c0:8"]]
+ 004bf244 ["INT_ADD", "register:40f0:8", ["const:4bf244:8", "const:4:8"]]
+ 004bf244 ["CALL", null, ["callee:00c591c0:8"]]
- 004bf234 bytes 3f671e94
+ 004bf244 bytes df671e94
- 004bf24c ["INT_ADD", "register:40f0:8", ["const:4bf24c:8", "const:4:8"]]
- 004bf24c ["CALL", null, ["callee:00c59270:8"]]
+ 004bf25c ["INT_ADD", "register:40f0:8", ["const:4bf25c:8", "const:4:8"]]
+ 004bf25c ["CALL", null, ["callee:00c59270:8"]]
- 004bf24c bytes 65671e94
+ 004bf25c bytes 05681e94
- 004bf268 ["INT_ADD", "register:40f0:8", ["const:4bf268:8", "const:4:8"]]
- 004bf268 ["CALL", null, ["callee:00543d30:8"]]
+ 004bf278 ["INT_ADD", "register:40f0:8", ["const:4bf278:8", "const:4:8"]]
+ 004bf278 ["CALL", null, ["callee:00543d30:8"]]
- 004bf268 bytes ae120294
+ 004bf278 bytes ae120294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dfbc488c81e3fb9c51fac9d007e1f23"></a>

### [`004bf738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf738.md) → [`004bf748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf748.md) _ZNK5Botan8ECB_Mode18update_granularityEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bf754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf738.md#insn-004bf754) · [`004bf768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bf738.md#insn-004bf768)
- 新版 [`004bf764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf748.md#insn-004bf764) · [`004bf778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bf748.md#insn-004bf778)

~~~diff
- 004bf754 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bf754 ["INT_ADD", "register:40f0:8", ["const:4bf754:8", "const:4:8"]]
- 004bf754 ["CALLIND", null, ["register:0:8"]]
+ 004bf764 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bf764 ["INT_ADD", "register:40f0:8", ["const:4bf764:8", "const:4:8"]]
+ 004bf764 ["CALLIND", null, ["register:0:8"]]
- 004bf754 bytes 00013fd6
+ 004bf764 bytes 00013fd6
- 004bf768 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bf768 ["INT_ADD", "register:40f0:8", ["const:4bf768:8", "const:4:8"]]
- 004bf768 ["CALLIND", null, ["register:0:8"]]
+ 004bf778 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bf778 ["INT_ADD", "register:40f0:8", ["const:4bf778:8", "const:4:8"]]
+ 004bf778 ["CALLIND", null, ["register:0:8"]]
- 004bf768 bytes 00013fd6
+ 004bf778 bytes 00013fd6
~~~


<a id="compare-e0bec237c31cb5108a5af4c8e2b1252f"></a>

### [`004bffa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bffa0.md) → [`004bffb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bffb0.md) _ZN5Botan13EMSA_PKCS1v158raw_dataEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004bffc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bffa0.md#insn-004bffc0) · [`004bffcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bffa0.md#insn-004bffcc) · [`004bffe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bf/004bffa0.md#insn-004bffe0)
- 新版 [`004bffd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bffb0.md#insn-004bffd0) · [`004bffdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bffb0.md#insn-004bffdc) · [`004bfff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bf/004bffb0.md#insn-004bfff0)

~~~diff
- 004bffc0 ["COPY", "register:0:8", ["register:4048:8"]]
- 004bffc0 ["INT_ADD", "register:40f0:8", ["const:4bffc0:8", "const:4:8"]]
- 004bffc0 ["CALLIND", null, ["register:0:8"]]
+ 004bffd0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004bffd0 ["INT_ADD", "register:40f0:8", ["const:4bffd0:8", "const:4:8"]]
+ 004bffd0 ["CALLIND", null, ["register:0:8"]]
- 004bffc0 bytes 20013fd6
+ 004bffd0 bytes 20013fd6
- 004bffcc ["INT_ADD", "register:40f0:8", ["const:4bffcc:8", "const:4:8"]]
- 004bffcc ["CALL", null, ["callee:004b3878:8"]]
+ 004bffdc ["INT_ADD", "register:40f0:8", ["const:4bffdc:8", "const:4:8"]]
+ 004bffdc ["CALL", null, ["callee:004b3878:8"]]
- 004bffcc bytes 27ceff97
+ 004bffdc bytes 27ceff97
- 004bffe0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004bffe0 ["INT_ADD", "register:40f0:8", ["const:4bffe0:8", "const:4:8"]]
- 004bffe0 ["CALLIND", null, ["register:0:8"]]
+ 004bfff0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004bfff0 ["INT_ADD", "register:40f0:8", ["const:4bfff0:8", "const:4:8"]]
+ 004bfff0 ["CALLIND", null, ["register:0:8"]]
- 004bffe0 bytes 00013fd6
+ 004bfff0 bytes 00013fd6
~~~


<a id="compare-4f8ce0b8d36eecd8d5ca4dea0c81c1aa"></a>

### [`004c0004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0004.md) → [`004c0014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md) FUN_004c0014

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004c21a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c21a4.md) · 呼出先 1件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md)
- 新版 呼出元 1件 [`004c21b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c21b4.md) · 呼出先 1件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c0020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0004.md#insn-004c0020) · [`004c002c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0004.md#insn-004c002c) · [`004c0040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0004.md#insn-004c0040)
- 新版 [`004c0030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md#insn-004c0030) · [`004c003c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md#insn-004c003c) · [`004c0050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0014.md#insn-004c0050)

~~~diff
- 004c0020 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c0020 ["INT_ADD", "register:40f0:8", ["const:4c0020:8", "const:4:8"]]
- 004c0020 ["CALLIND", null, ["register:0:8"]]
+ 004c0030 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c0030 ["INT_ADD", "register:40f0:8", ["const:4c0030:8", "const:4:8"]]
+ 004c0030 ["CALLIND", null, ["register:0:8"]]
- 004c0020 bytes 20013fd6
+ 004c0030 bytes 20013fd6
- 004c002c ["INT_ADD", "register:40f0:8", ["const:4c002c:8", "const:4:8"]]
- 004c002c ["CALL", null, ["callee:004b3878:8"]]
+ 004c003c ["INT_ADD", "register:40f0:8", ["const:4c003c:8", "const:4:8"]]
+ 004c003c ["CALL", null, ["callee:004b3878:8"]]
- 004c002c bytes 0fceff97
+ 004c003c bytes 0fceff97
- 004c0040 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c0040 ["INT_ADD", "register:40f0:8", ["const:4c0040:8", "const:4:8"]]
- 004c0040 ["CALLIND", null, ["register:0:8"]]
+ 004c0050 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c0050 ["INT_ADD", "register:40f0:8", ["const:4c0050:8", "const:4:8"]]
+ 004c0050 ["CALLIND", null, ["register:0:8"]]
- 004c0040 bytes 00013fd6
+ 004c0050 bytes 00013fd6
~~~


<a id="compare-6ece0b636adc8b03c70be36858824807"></a>

### [`004c0a64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0a64.md) → [`004c0a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0a74.md) FUN_004c0a74

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004fdcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fd/004fdcdc.md) [`0088d874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0088d/0088d874.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`004fdcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fd/004fdcec.md) [`0088dbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0088d/0088dbdc.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c0ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0a64.md#insn-004c0ad0)
- 新版 [`004c0ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0a74.md#insn-004c0ae0)

~~~diff
- 004c0ad0 ["INT_ADD", "register:40f0:8", ["const:4c0ad0:8", "const:4:8"]]
- 004c0ad0 ["CALL", null, ["callee:00c59380:8"]]
+ 004c0ae0 ["INT_ADD", "register:40f0:8", ["const:4c0ae0:8", "const:4:8"]]
+ 004c0ae0 ["CALL", null, ["callee:00c59380:8"]]
- 004c0ad0 bytes 88611e94
+ 004c0ae0 bytes 28621e94
~~~


<a id="compare-12bb5fd09534fae73150467c84f25a72"></a>

### [`004c0b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0b14.md) → [`004c0b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md) FUN_004c0b24

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`004c04e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c04e8.md) [`004c285c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c2/004c285c.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c59e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e70.md)
- 新版 呼出元 2件 [`004c04f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c04f8.md) [`004c286c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c2/004c286c.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5a100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c0b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0b14.md#insn-004c0b60) · [`004c0b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0b14.md#insn-004c0b6c) · [`004c0b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0b14.md#insn-004c0b7c)
- 新版 [`004c0b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md#insn-004c0b70) · [`004c0b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md#insn-004c0b7c) · [`004c0b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0b24.md#insn-004c0b8c)

~~~diff
- 004c0b60 ["INT_ADD", "register:40f0:8", ["const:4c0b60:8", "const:4:8"]]
- 004c0b60 ["CALL", null, ["callee:0043be90:8"]]
+ 004c0b70 ["INT_ADD", "register:40f0:8", ["const:4c0b70:8", "const:4:8"]]
+ 004c0b70 ["CALL", null, ["callee:0043be90:8"]]
- 004c0b60 bytes c8ecfd97
+ 004c0b70 bytes c8ecfd97
- 004c0b6c ["INT_ADD", "register:40f0:8", ["const:4c0b6c:8", "const:4:8"]]
- 004c0b6c ["CALL", null, ["callee:00c5a100:8"]]
+ 004c0b7c ["INT_ADD", "register:40f0:8", ["const:4c0b7c:8", "const:4:8"]]
+ 004c0b7c ["CALL", null, ["callee:00c5a100:8"]]
- 004c0b6c bytes c1641e94
+ 004c0b7c bytes 61651e94
- 004c0b7c ["INT_ADD", "register:40f0:8", ["const:4c0b7c:8", "const:4:8"]]
- 004c0b7c ["CALL", null, ["callee:00c591e0:8"]]
+ 004c0b8c ["INT_ADD", "register:40f0:8", ["const:4c0b8c:8", "const:4:8"]]
+ 004c0b8c ["CALL", null, ["callee:00c591e0:8"]]
- 004c0b7c bytes f5601e94
+ 004c0b8c bytes 95611e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-daee680ee7e0338911716e0094cf1571"></a>

### [`004c0dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0dd8.md) → [`004c0de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0de8.md) FUN_004c0de8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0052d870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d870.md) [`0052e694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e694.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c0df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c0/004c0dd8.md#insn-004c0df4)
- 新版 [`004c0e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c0/004c0de8.md#insn-004c0e04)

~~~diff
- 004c0df4 ["INT_ADD", "register:40f0:8", ["const:4c0df4:8", "const:4:8"]]
- 004c0df4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004c0e04 ["INT_ADD", "register:40f0:8", ["const:4c0e04:8", "const:4:8"]]
+ 004c0e04 ["CALL", null, ["callee:00c591e0:8"]]
- 004c0df4 bytes 57601e94
+ 004c0e04 bytes f7601e94
~~~


<a id="compare-cce381dcf12a0a10751541956ae1c2db"></a>

### [`004c162c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c162c.md) → [`004c163c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md) _ZN5Botan12HashFunction6createERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEES9_

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59e90.md) · 呼出先 10件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`004bc278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004bc/004bc278.md) [`004cba8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cba8c.md) [`004cbc48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbc48.md) [`004cbdfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbdfc.md)
- 新版 呼出元 1件 [`00c5a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a120.md) · 呼出先 10件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`004bc288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004bc/004bc288.md) [`004cba9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cba9c.md) [`004cbc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbc58.md) [`004cbe0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbe0c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c1764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c162c.md#insn-004c1764) · [`004c176c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c162c.md#insn-004c176c) · [`004c17a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c162c.md#insn-004c17a0)
- 新版 [`004c1774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md#insn-004c1774) · [`004c177c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md#insn-004c177c) · [`004c17b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c163c.md#insn-004c17b0)

~~~diff
- 004c1764 ["INT_ADD", "register:40f0:8", ["const:4c1764:8", "const:4:8"]]
- 004c1764 ["CALL", null, ["callee:00c591c0:8"]]
+ 004c1774 ["INT_ADD", "register:40f0:8", ["const:4c1774:8", "const:4:8"]]
+ 004c1774 ["CALL", null, ["callee:00c591c0:8"]]
- 004c1764 bytes f35d1e94
+ 004c1774 bytes 935e1e94
- 004c176c ["INT_ADD", "register:40f0:8", ["const:4c176c:8", "const:4:8"]]
- 004c176c ["CALL", null, ["callee:004cbe0c:8"]]
+ 004c177c ["INT_ADD", "register:40f0:8", ["const:4c177c:8", "const:4:8"]]
+ 004c177c ["CALL", null, ["callee:004cbe0c:8"]]
- 004c176c bytes a4290094
+ 004c177c bytes a4290094
- 004c17a0 ["INT_ADD", "register:40f0:8", ["const:4c17a0:8", "const:4:8"]]
- 004c17a0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004c17b0 ["INT_ADD", "register:40f0:8", ["const:4c17b0:8", "const:4:8"]]
+ 004c17b0 ["CALL", null, ["callee:00c591c0:8"]]
- 004c17a0 bytes e45d1e94
+ 004c17b0 bytes 845e1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8698499ea18b714ded988eb80301e4b2"></a>

### [`004c18c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c18c0.md) → [`004c18d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c18d0.md) _ZN5Botan17EMSA_PKCS1v15_Raw6updateEPKhm

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0054084c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/0054084c.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0054085c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/0054085c.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c18f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c18c0.md#insn-004c18f8)
- 新版 [`004c1908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c18d0.md#insn-004c1908)

~~~diff
- 004c18f8 ["INT_ADD", "register:40f0:8", ["const:4c18f8:8", "const:4:8"]]
- 004c18f8 ["CALL", null, ["callee:0054085c:8"]]
+ 004c1908 ["INT_ADD", "register:40f0:8", ["const:4c1908:8", "const:4:8"]]
+ 004c1908 ["CALL", null, ["callee:0054085c:8"]]
- 004c18f8 bytes d5fb0194
+ 004c1908 bytes d5fb0194
~~~


<a id="compare-6a5388f56211dd8ee899888f085acc63"></a>

### [`004c1c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1c10.md) → [`004c1c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c20.md) _ZN5Botan4PSSR8raw_dataEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004b3868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004b3/004b3868.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004b3878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004b3/004b3878.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c1c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1c10.md#insn-004c1c30) · [`004c1c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1c10.md#insn-004c1c3c) · [`004c1c50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c1/004c1c10.md#insn-004c1c50)
- 新版 [`004c1c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c20.md#insn-004c1c40) · [`004c1c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c20.md#insn-004c1c4c) · [`004c1c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c1/004c1c20.md#insn-004c1c60)

~~~diff
- 004c1c30 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c1c30 ["INT_ADD", "register:40f0:8", ["const:4c1c30:8", "const:4:8"]]
- 004c1c30 ["CALLIND", null, ["register:0:8"]]
+ 004c1c40 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c1c40 ["INT_ADD", "register:40f0:8", ["const:4c1c40:8", "const:4:8"]]
+ 004c1c40 ["CALLIND", null, ["register:0:8"]]
- 004c1c30 bytes 20013fd6
+ 004c1c40 bytes 20013fd6
- 004c1c3c ["INT_ADD", "register:40f0:8", ["const:4c1c3c:8", "const:4:8"]]
- 004c1c3c ["CALL", null, ["callee:004b3878:8"]]
+ 004c1c4c ["INT_ADD", "register:40f0:8", ["const:4c1c4c:8", "const:4:8"]]
+ 004c1c4c ["CALL", null, ["callee:004b3878:8"]]
- 004c1c3c bytes 0bc7ff97
+ 004c1c4c bytes 0bc7ff97
- 004c1c50 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c1c50 ["INT_ADD", "register:40f0:8", ["const:4c1c50:8", "const:4:8"]]
- 004c1c50 ["CALLIND", null, ["register:0:8"]]
+ 004c1c60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c1c60 ["INT_ADD", "register:40f0:8", ["const:4c1c60:8", "const:4:8"]]
+ 004c1c60 ["CALLIND", null, ["register:0:8"]]
- 004c1c50 bytes 00013fd6
+ 004c1c60 bytes 00013fd6
~~~


<a id="compare-7742ea366cf71259b1697da5d1d8eb22"></a>

### [`004c364c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c364c.md) → [`004c365c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c365c.md) _ZN5Botan15Entropy_Sources10add_sourceENSt6__ndk110unique_ptrINS_14Entropy_SourceENS1_14default_deleteIS3_EEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59ed0.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00543fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00543/00543fa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5a160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a160.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00543fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00543/00543fb8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c36d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c364c.md#insn-004c36d0) · [`004c3708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c364c.md#insn-004c3708) · [`004c371c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c364c.md#insn-004c371c)
- 新版 [`004c36e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c365c.md#insn-004c36e0) · [`004c3718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c365c.md#insn-004c3718) · [`004c372c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c365c.md#insn-004c372c)

~~~diff
- 004c36d0 ["INT_ADD", "register:40f0:8", ["const:4c36d0:8", "const:4:8"]]
- 004c36d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 004c36e0 ["INT_ADD", "register:40f0:8", ["const:4c36e0:8", "const:4:8"]]
+ 004c36e0 ["CALL", null, ["callee:00c591c0:8"]]
- 004c36d0 bytes 18561e94
+ 004c36e0 bytes b8561e94
- 004c3708 ["INT_ADD", "register:40f0:8", ["const:4c3708:8", "const:4:8"]]
- 004c3708 ["CALL", null, ["callee:00c59330:8"]]
+ 004c3718 ["INT_ADD", "register:40f0:8", ["const:4c3718:8", "const:4:8"]]
+ 004c3718 ["CALL", null, ["callee:00c59330:8"]]
- 004c3708 bytes 66561e94
+ 004c3718 bytes 06571e94
- 004c371c ["INT_ADD", "register:40f0:8", ["const:4c371c:8", "const:4:8"]]
- 004c371c ["CALL", null, ["callee:00c591e0:8"]]
+ 004c372c ["INT_ADD", "register:40f0:8", ["const:4c372c:8", "const:4:8"]]
+ 004c372c ["CALL", null, ["callee:00c591e0:8"]]
- 004c371c bytes 0d561e94
+ 004c372c bytes ad561e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-086ed2eb7134de67f9ecb6759c2b25bf"></a>

### [`004c3744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3744.md) → [`004c3754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3754.md) _ZNK5Botan15Entropy_Sources15enabled_sourcesEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c37e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3744.md#insn-004c37e8) · [`004c3850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3744.md#insn-004c3850) · [`004c3894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3744.md#insn-004c3894)
- 新版 [`004c37f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3754.md#insn-004c37f8) · [`004c3860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3754.md#insn-004c3860) · [`004c38a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3754.md#insn-004c38a4)

~~~diff
- 004c37e8 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c37e8 ["INT_ADD", "register:40f0:8", ["const:4c37e8:8", "const:4:8"]]
- 004c37e8 ["CALLIND", null, ["register:0:8"]]
+ 004c37f8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c37f8 ["INT_ADD", "register:40f0:8", ["const:4c37f8:8", "const:4:8"]]
+ 004c37f8 ["CALLIND", null, ["register:0:8"]]
- 004c37e8 bytes 20013fd6
+ 004c37f8 bytes 20013fd6
- 004c3850 ["INT_ADD", "register:40f0:8", ["const:4c3850:8", "const:4:8"]]
- 004c3850 ["CALL", null, ["callee:00c591c0:8"]]
+ 004c3860 ["INT_ADD", "register:40f0:8", ["const:4c3860:8", "const:4:8"]]
+ 004c3860 ["CALL", null, ["callee:00c591c0:8"]]
- 004c3850 bytes b8551e94
+ 004c3860 bytes 58561e94
- 004c3894 ["INT_ADD", "register:40f0:8", ["const:4c3894:8", "const:4:8"]]
- 004c3894 ["CALL", null, ["callee:00c59330:8"]]
+ 004c38a4 ["INT_ADD", "register:40f0:8", ["const:4c38a4:8", "const:4:8"]]
+ 004c38a4 ["CALL", null, ["callee:00c59330:8"]]
- 004c3894 bytes 03561e94
+ 004c38a4 bytes a3561e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6900f19961bc18d4942f3d8cce845751"></a>

### [`004c398c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c398c.md) → [`004c399c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c399c.md) _ZN5Botan15Entropy_Sources4pollERNS_21RandomNumberGeneratorEmNSt6__ndk16chrono8durationIxNS3_5ratioILl1ELl1000EEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59620.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c39b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c398c.md#insn-004c39b0) · [`004c39e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c398c.md#insn-004c39e0) · [`004c39f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c398c.md#insn-004c39f0)
- 新版 [`004c39c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c399c.md#insn-004c39c0) · [`004c39f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c399c.md#insn-004c39f0) · [`004c3a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c399c.md#insn-004c3a00)

~~~diff
- 004c39b0 ["INT_ADD", "register:40f0:8", ["const:4c39b0:8", "const:4:8"]]
- 004c39b0 ["CALL", null, ["callee:00c598b0:8"]]
+ 004c39c0 ["INT_ADD", "register:40f0:8", ["const:4c39c0:8", "const:4:8"]]
+ 004c39c0 ["CALL", null, ["callee:00c598b0:8"]]
- 004c39b0 bytes 1c571e94
+ 004c39c0 bytes bc571e94
- 004c39e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 004c39e0 ["INT_ADD", "register:40f0:8", ["const:4c39e0:8", "const:4:8"]]
- 004c39e0 ["CALLIND", null, ["register:0:8"]]
+ 004c39f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004c39f0 ["INT_ADD", "register:40f0:8", ["const:4c39f0:8", "const:4:8"]]
+ 004c39f0 ["CALLIND", null, ["register:0:8"]]
- 004c39e0 bytes 00013fd6
+ 004c39f0 bytes 00013fd6
- 004c39f0 ["INT_ADD", "register:40f0:8", ["const:4c39f0:8", "const:4:8"]]
- 004c39f0 ["CALL", null, ["callee:00c598b0:8"]]
+ 004c3a00 ["INT_ADD", "register:40f0:8", ["const:4c3a00:8", "const:4:8"]]
+ 004c3a00 ["CALL", null, ["callee:00c598b0:8"]]
- 004c39f0 bytes 0c571e94
+ 004c3a00 bytes ac571e94
~~~


<a id="compare-6e7f16a4e3c69ceeba7e898eb29aa27e"></a>

### [`004c3a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3a30.md) → [`004c3a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3a40.md) _ZN5Botan15Entropy_Sources9poll_justERNS_21RandomNumberGeneratorERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004c3a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3a30.md#insn-004c3a8c) · [`004c3a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3a30.md#insn-004c3a98) · [`004c3ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004c3/004c3a30.md#insn-004c3ac4)
- 新版 [`004c3a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3a40.md#insn-004c3a9c) · [`004c3aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3a40.md#insn-004c3aa8) · [`004c3ad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004c3/004c3a40.md#insn-004c3ad4)

~~~diff
- 004c3a8c ["INT_ADD", "register:40f0:8", ["const:4c3a8c:8", "const:4:8"]]
- 004c3a8c ["CALL", null, ["callee:00c59380:8"]]
+ 004c3a9c ["INT_ADD", "register:40f0:8", ["const:4c3a9c:8", "const:4:8"]]
+ 004c3a9c ["CALL", null, ["callee:00c59380:8"]]
- 004c3a8c bytes 99551e94
+ 004c3a9c bytes 39561e94
- 004c3a98 ["INT_ADD", "register:40f0:8", ["const:4c3a98:8", "const:4:8"]]
- 004c3a98 ["CALL", null, ["callee:00c591e0:8"]]
+ 004c3aa8 ["INT_ADD", "register:40f0:8", ["const:4c3aa8:8", "const:4:8"]]
+ 004c3aa8 ["CALL", null, ["callee:00c591e0:8"]]
- 004c3a98 bytes 2e551e94
+ 004c3aa8 bytes ce551e94
- 004c3ac4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004c3ac4 ["INT_ADD", "register:40f0:8", ["const:4c3ac4:8", "const:4:8"]]
- 004c3ac4 ["CALLIND", null, ["register:0:8"]]
+ 004c3ad4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004c3ad4 ["INT_ADD", "register:40f0:8", ["const:4c3ad4:8", "const:4:8"]]
+ 004c3ad4 ["CALLIND", null, ["register:0:8"]]
- 004c3ac4 bytes 20013fd6
+ 004c3ad4 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

