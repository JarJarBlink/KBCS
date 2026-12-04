# v16.0.3 → v16.0.4 · 要調査の変更候補 (36)

[一覧の目次](README.md)

<a id="compare-89ae3c35e8826d24c418fba3088070c1"></a>

### [`00b29e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29e9c.md) → [`00b2a120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a120.md) FUN_00b2a120

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b204b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b20/00b204b8.md) · 呼出先 1件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md)
- 新版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 1件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b29ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29e9c.md#insn-00b29ef8) · [`00b29f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29e9c.md#insn-00b29f20)
- 新版 [`00b2a17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a120.md#insn-00b2a17c) · [`00b2a1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a120.md#insn-00b2a1a4)

~~~diff
- 00b29ef8 ["INT_ADD", "register:40f0:8", ["const:b29ef8:8", "const:4:8"]]
- 00b29ef8 ["CALL", null, ["callee:0043be90:8"]]
+ 00b2a17c ["INT_ADD", "register:40f0:8", ["const:b2a17c:8", "const:4:8"]]
+ 00b2a17c ["CALL", null, ["callee:0043be90:8"]]
- 00b29ef8 bytes e247e497
+ 00b2a17c bytes 4547e497
- 00b29f20 ["INT_ADD", "register:40f0:8", ["const:b29f20:8", "const:4:8"]]
- 00b29f20 ["CALL", null, ["callee:0043be90:8"]]
+ 00b2a1a4 ["INT_ADD", "register:40f0:8", ["const:b2a1a4:8", "const:4:8"]]
+ 00b2a1a4 ["CALL", null, ["callee:0043be90:8"]]
- 00b29f20 bytes d847e497
+ 00b2a1a4 bytes 3b47e497
~~~


<a id="compare-a67de6660c4498cbdf7eae147f07c685"></a>

### [`00b29f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29f80.md) → [`00b2a204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a204.md) FUN_00b2a204

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b29fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29f80.md#insn-00b29fbc) · [`00b29fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29f80.md#insn-00b29fcc)
- 新版 [`00b2a240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a204.md#insn-00b2a240) · [`00b2a250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a204.md#insn-00b2a250)

~~~diff
- 00b29fbc ["INT_ADD", "register:40f0:8", ["const:b29fbc:8", "const:4:8"]]
- 00b29fbc ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2a240 ["INT_ADD", "register:40f0:8", ["const:b2a240:8", "const:4:8"]]
+ 00b2a240 ["CALL", null, ["callee:00c591e0:8"]]
- 00b29fbc bytes e5bb0494
+ 00b2a240 bytes e8bb0494
- 00b29fcc ["INT_ADD", "register:40f0:8", ["const:b29fcc:8", "const:4:8"]]
- 00b29fcc ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2a250 ["INT_ADD", "register:40f0:8", ["const:b2a250:8", "const:4:8"]]
+ 00b2a250 ["CALL", null, ["callee:00c591e0:8"]]
- 00b29fcc bytes e1bb0494
+ 00b2a250 bytes e4bb0494
~~~


<a id="compare-e6072d543b519646fa0c6695c618d042"></a>

### [`00b2af10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2a/00b2af10.md) → [`00b2b194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b194.md) FUN_00b2b194

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b1438c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b14/00b1438c.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00b2b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b0a0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2b324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b324.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2afb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2a/00b2af10.md#insn-00b2afb4) · [`00b2aff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2a/00b2af10.md#insn-00b2aff4) · [`00b2b040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2a/00b2af10.md#insn-00b2b040)
- 新版 [`00b2b238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b194.md#insn-00b2b238) · [`00b2b278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b194.md#insn-00b2b278) · [`00b2b2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b194.md#insn-00b2b2c4)

~~~diff
- 00b2afb4 ["INT_ADD", "register:40f0:8", ["const:b2afb4:8", "const:4:8"]]
- 00b2afb4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b2b238 ["INT_ADD", "register:40f0:8", ["const:b2b238:8", "const:4:8"]]
+ 00b2b238 ["CALL", null, ["callee:00c591c0:8"]]
- 00b2afb4 bytes dfb70494
+ 00b2b238 bytes e2b70494
- 00b2aff4 ["INT_ADD", "register:40f0:8", ["const:b2aff4:8", "const:4:8"]]
- 00b2aff4 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b278 ["INT_ADD", "register:40f0:8", ["const:b2b278:8", "const:4:8"]]
+ 00b2b278 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2aff4 bytes 4fb80494
+ 00b2b278 bytes 52b80494
- 00b2b040 ["INT_ADD", "register:40f0:8", ["const:b2b040:8", "const:4:8"]]
- 00b2b040 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b2c4 ["INT_ADD", "register:40f0:8", ["const:b2b2c4:8", "const:4:8"]]
+ 00b2b2c4 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2b040 bytes 3cb80494
+ 00b2b2c4 bytes 3fb80494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1d77ff508f1181b4e70030df0cc56e2"></a>

### [`00b2b0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b0b4.md) → [`00b2b338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b338.md) FUN_00b2b338

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b1438c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b14/00b1438c.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00b2b1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b1e0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2b464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b464.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2b12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b0b4.md#insn-00b2b12c) · [`00b2b150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b0b4.md#insn-00b2b150) · [`00b2b17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b0b4.md#insn-00b2b17c)
- 新版 [`00b2b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b338.md#insn-00b2b3b0) · [`00b2b3d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b338.md#insn-00b2b3d4) · [`00b2b400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b338.md#insn-00b2b400)

~~~diff
- 00b2b12c ["INT_ADD", "register:40f0:8", ["const:b2b12c:8", "const:4:8"]]
- 00b2b12c ["CALL", null, ["callee:00c591c0:8"]]
+ 00b2b3b0 ["INT_ADD", "register:40f0:8", ["const:b2b3b0:8", "const:4:8"]]
+ 00b2b3b0 ["CALL", null, ["callee:00c591c0:8"]]
- 00b2b12c bytes 81b70494
+ 00b2b3b0 bytes 84b70494
- 00b2b150 ["INT_ADD", "register:40f0:8", ["const:b2b150:8", "const:4:8"]]
- 00b2b150 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b3d4 ["INT_ADD", "register:40f0:8", ["const:b2b3d4:8", "const:4:8"]]
+ 00b2b3d4 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2b150 bytes f8b70494
+ 00b2b3d4 bytes fbb70494
- 00b2b17c ["INT_ADD", "register:40f0:8", ["const:b2b17c:8", "const:4:8"]]
- 00b2b17c ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b400 ["INT_ADD", "register:40f0:8", ["const:b2b400:8", "const:4:8"]]
+ 00b2b400 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2b17c bytes edb70494
+ 00b2b400 bytes f0b70494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8b12032826f64485cd66a99201043339"></a>

### [`00b2b1f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b1f4.md) → [`00b2b478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b478.md) FUN_00b2b478

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b1438c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b14/00b1438c.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00b2b388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b388.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2b60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b60c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2b29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b1f4.md#insn-00b2b29c) · [`00b2b2dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b1f4.md#insn-00b2b2dc) · [`00b2b320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b1f4.md#insn-00b2b320)
- 新版 [`00b2b520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b478.md#insn-00b2b520) · [`00b2b560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b478.md#insn-00b2b560) · [`00b2b5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b478.md#insn-00b2b5a4)

~~~diff
- 00b2b29c ["INT_ADD", "register:40f0:8", ["const:b2b29c:8", "const:4:8"]]
- 00b2b29c ["CALL", null, ["callee:00c591c0:8"]]
+ 00b2b520 ["INT_ADD", "register:40f0:8", ["const:b2b520:8", "const:4:8"]]
+ 00b2b520 ["CALL", null, ["callee:00c591c0:8"]]
- 00b2b29c bytes 25b70494
+ 00b2b520 bytes 28b70494
- 00b2b2dc ["INT_ADD", "register:40f0:8", ["const:b2b2dc:8", "const:4:8"]]
- 00b2b2dc ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b560 ["INT_ADD", "register:40f0:8", ["const:b2b560:8", "const:4:8"]]
+ 00b2b560 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2b2dc bytes 95b70494
+ 00b2b560 bytes 98b70494
- 00b2b320 ["INT_ADD", "register:40f0:8", ["const:b2b320:8", "const:4:8"]]
- 00b2b320 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b5a4 ["INT_ADD", "register:40f0:8", ["const:b2b5a4:8", "const:4:8"]]
+ 00b2b5a4 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2b320 bytes 84b70494
+ 00b2b5a4 bytes 87b70494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f1084951ec9ef8c240fdb6503a9021f0"></a>

### [`00b2b39c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b39c.md) → [`00b2b620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b620.md) FUN_00b2b620

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b1438c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b14/00b1438c.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00b2b52c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b52c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2b7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2b440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b39c.md#insn-00b2b440) · [`00b2b480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b39c.md#insn-00b2b480) · [`00b2b4cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b39c.md#insn-00b2b4cc)
- 新版 [`00b2b6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b620.md#insn-00b2b6c4) · [`00b2b704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b620.md#insn-00b2b704) · [`00b2b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b620.md#insn-00b2b750)

~~~diff
- 00b2b440 ["INT_ADD", "register:40f0:8", ["const:b2b440:8", "const:4:8"]]
- 00b2b440 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b2b6c4 ["INT_ADD", "register:40f0:8", ["const:b2b6c4:8", "const:4:8"]]
+ 00b2b6c4 ["CALL", null, ["callee:00c591c0:8"]]
- 00b2b440 bytes bcb60494
+ 00b2b6c4 bytes bfb60494
- 00b2b480 ["INT_ADD", "register:40f0:8", ["const:b2b480:8", "const:4:8"]]
- 00b2b480 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b704 ["INT_ADD", "register:40f0:8", ["const:b2b704:8", "const:4:8"]]
+ 00b2b704 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2b480 bytes 2cb70494
+ 00b2b704 bytes 2fb70494
- 00b2b4cc ["INT_ADD", "register:40f0:8", ["const:b2b4cc:8", "const:4:8"]]
- 00b2b4cc ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b750 ["INT_ADD", "register:40f0:8", ["const:b2b750:8", "const:4:8"]]
+ 00b2b750 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2b4cc bytes 19b70494
+ 00b2b750 bytes 1cb70494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a67dfec880455d4a1c95fec50256519f"></a>

### [`00b2b554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b554.md) → [`00b2b7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7d8.md) FUN_00b2b7d8

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b1438c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b14/00b1438c.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00b2b680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b680.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00b2b904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b904.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2b5cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b554.md#insn-00b2b5cc) · [`00b2b5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b554.md#insn-00b2b5f0) · [`00b2b61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b554.md#insn-00b2b61c)
- 新版 [`00b2b850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7d8.md#insn-00b2b850) · [`00b2b874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7d8.md#insn-00b2b874) · [`00b2b8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2b7d8.md#insn-00b2b8a0)

~~~diff
- 00b2b5cc ["INT_ADD", "register:40f0:8", ["const:b2b5cc:8", "const:4:8"]]
- 00b2b5cc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b2b850 ["INT_ADD", "register:40f0:8", ["const:b2b850:8", "const:4:8"]]
+ 00b2b850 ["CALL", null, ["callee:00c591c0:8"]]
- 00b2b5cc bytes 59b60494
+ 00b2b850 bytes 5cb60494
- 00b2b5f0 ["INT_ADD", "register:40f0:8", ["const:b2b5f0:8", "const:4:8"]]
- 00b2b5f0 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b874 ["INT_ADD", "register:40f0:8", ["const:b2b874:8", "const:4:8"]]
+ 00b2b874 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2b5f0 bytes d0b60494
+ 00b2b874 bytes d3b60494
- 00b2b61c ["INT_ADD", "register:40f0:8", ["const:b2b61c:8", "const:4:8"]]
- 00b2b61c ["CALL", null, ["callee:00c593c0:8"]]
+ 00b2b8a0 ["INT_ADD", "register:40f0:8", ["const:b2b8a0:8", "const:4:8"]]
+ 00b2b8a0 ["CALL", null, ["callee:00c593c0:8"]]
- 00b2b61c bytes c5b60494
+ 00b2b8a0 bytes c8b60494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c5365cc814412f71367319e0e83525d6"></a>

### [`00b2baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2baa0.md) → [`00b2bd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bd24.md) FUN_00b2bd24

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2baf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2baa0.md#insn-00b2baf0) · [`00b2bb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2baa0.md#insn-00b2bb00) · [`00b2bb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2baa0.md#insn-00b2bb10)
- 新版 [`00b2bd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bd24.md#insn-00b2bd74) · [`00b2bd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bd24.md#insn-00b2bd84) · [`00b2bd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bd24.md#insn-00b2bd94)

~~~diff
- 00b2baf0 ["INT_ADD", "register:40f0:8", ["const:b2baf0:8", "const:4:8"]]
- 00b2baf0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2bd74 ["INT_ADD", "register:40f0:8", ["const:b2bd74:8", "const:4:8"]]
+ 00b2bd74 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2baf0 bytes 18b50494
+ 00b2bd74 bytes 1bb50494
- 00b2bb00 ["INT_ADD", "register:40f0:8", ["const:b2bb00:8", "const:4:8"]]
- 00b2bb00 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2bd84 ["INT_ADD", "register:40f0:8", ["const:b2bd84:8", "const:4:8"]]
+ 00b2bd84 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2bb00 bytes 14b50494
+ 00b2bd84 bytes 17b50494
- 00b2bb10 ["INT_ADD", "register:40f0:8", ["const:b2bb10:8", "const:4:8"]]
- 00b2bb10 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2bd94 ["INT_ADD", "register:40f0:8", ["const:b2bd94:8", "const:4:8"]]
+ 00b2bd94 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2bb10 bytes 10b50494
+ 00b2bd94 bytes 13b50494
~~~


<a id="compare-7f2575b3364852e1ae2c678880a3ef05"></a>

### [`00b2bb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bb54.md) → [`00b2bdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bdd8.md) FUN_00b2bdd8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2b8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2b8cc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00b2bb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bb50.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2bc14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bb54.md#insn-00b2bc14) · [`00b2bc24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bb54.md#insn-00b2bc24) · [`00b2bc34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bb54.md#insn-00b2bc34)
- 新版 [`00b2be98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bdd8.md#insn-00b2be98) · [`00b2bea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bdd8.md#insn-00b2bea8) · [`00b2beb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bdd8.md#insn-00b2beb8)

~~~diff
- 00b2bc14 ["INT_ADD", "register:40f0:8", ["const:b2bc14:8", "const:4:8"]]
- 00b2bc14 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2be98 ["INT_ADD", "register:40f0:8", ["const:b2be98:8", "const:4:8"]]
+ 00b2be98 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2bc14 bytes cfb40494
+ 00b2be98 bytes d2b40494
- 00b2bc24 ["INT_ADD", "register:40f0:8", ["const:b2bc24:8", "const:4:8"]]
- 00b2bc24 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2bea8 ["INT_ADD", "register:40f0:8", ["const:b2bea8:8", "const:4:8"]]
+ 00b2bea8 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2bc24 bytes cbb40494
+ 00b2bea8 bytes ceb40494
- 00b2bc34 ["INT_ADD", "register:40f0:8", ["const:b2bc34:8", "const:4:8"]]
- 00b2bc34 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2beb8 ["INT_ADD", "register:40f0:8", ["const:b2beb8:8", "const:4:8"]]
+ 00b2beb8 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2bc34 bytes c7b40494
+ 00b2beb8 bytes cab40494
~~~


<a id="compare-7cccbfc76c9e009eb7fa8b0c80cd4418"></a>

### [`00b2bc5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bc5c.md) → [`00b2bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bee0.md) FUN_00b2bee0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b204b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b20/00b204b8.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00540abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540abc.md) [`00794fa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00794/00794fa0.md) [`0080ea18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080e/0080ea18.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00540acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540acc.md) [`00794fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00794/00794fac.md) [`0080eb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080eb58.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2bd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bc5c.md#insn-00b2bd00) · [`00b2bd48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bc5c.md#insn-00b2bd48) · [`00b2bd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bc5c.md#insn-00b2bd60)
- 新版 [`00b2bf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bee0.md#insn-00b2bf84) · [`00b2bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bee0.md#insn-00b2bfcc) · [`00b2bfe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2b/00b2bee0.md#insn-00b2bfe4)

~~~diff
- 00b2bd00 ["INT_ADD", "register:40f0:8", ["const:b2bd00:8", "const:4:8"]]
- 00b2bd00 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b2bf84 ["INT_ADD", "register:40f0:8", ["const:b2bf84:8", "const:4:8"]]
+ 00b2bf84 ["CALL", null, ["callee:00c591c0:8"]]
- 00b2bd00 bytes 8cb40494
+ 00b2bf84 bytes 8fb40494
- 00b2bd48 ["INT_ADD", "register:40f0:8", ["const:b2bd48:8", "const:4:8"]]
- 00b2bd48 ["CALL", null, ["callee:00540acc:8"]]
+ 00b2bfcc ["INT_ADD", "register:40f0:8", ["const:b2bfcc:8", "const:4:8"]]
+ 00b2bfcc ["CALL", null, ["callee:00540acc:8"]]
- 00b2bd48 bytes 5d53e897
+ 00b2bfcc bytes c052e897
- 00b2bd60 ["INT_ADD", "register:40f0:8", ["const:b2bd60:8", "const:4:8"]]
- 00b2bd60 ["CALL", null, ["callee:0080eb58:8"]]
+ 00b2bfe4 ["INT_ADD", "register:40f0:8", ["const:b2bfe4:8", "const:4:8"]]
+ 00b2bfe4 ["CALL", null, ["callee:0080eb58:8"]]
- 00b2bd60 bytes 2e8bf397
+ 00b2bfe4 bytes dd8af397
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f38c7942bf1a13a948133490727f0ac"></a>

### [`00b2be6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2be6c.md) → [`00b2c0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c0f0.md) FUN_00b2c0f0

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b204b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b20/00b204b8.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`005e8588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8588.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005e8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2beec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2be6c.md#insn-00b2beec) · [`00b2bf20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2be6c.md#insn-00b2bf20) · [`00b2bf2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2be6c.md#insn-00b2bf2c)
- 新版 [`00b2c170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c0f0.md#insn-00b2c170) · [`00b2c1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c0f0.md#insn-00b2c1a4) · [`00b2c1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c0f0.md#insn-00b2c1b0)

~~~diff
- 00b2beec ["INT_ADD", "register:40f0:8", ["const:b2beec:8", "const:4:8"]]
- 00b2beec ["CALL", null, ["callee:00c591c0:8"]]
+ 00b2c170 ["INT_ADD", "register:40f0:8", ["const:b2c170:8", "const:4:8"]]
+ 00b2c170 ["CALL", null, ["callee:00c591c0:8"]]
- 00b2beec bytes 11b40494
+ 00b2c170 bytes 14b40494
- 00b2bf20 ["INT_ADD", "register:40f0:8", ["const:b2bf20:8", "const:4:8"]]
- 00b2bf20 ["CALL", null, ["callee:005e8598:8"]]
+ 00b2c1a4 ["INT_ADD", "register:40f0:8", ["const:b2c1a4:8", "const:4:8"]]
+ 00b2c1a4 ["CALL", null, ["callee:005e8598:8"]]
- 00b2bf20 bytes 9af1ea97
+ 00b2c1a4 bytes fdf0ea97
- 00b2bf2c ["INT_ADD", "register:40f0:8", ["const:b2bf2c:8", "const:4:8"]]
- 00b2bf2c ["CALL", null, ["callee:005e8598:8"]]
+ 00b2c1b0 ["INT_ADD", "register:40f0:8", ["const:b2c1b0:8", "const:4:8"]]
+ 00b2c1b0 ["CALL", null, ["callee:005e8598:8"]]
- 00b2bf2c bytes 97f1ea97
+ 00b2c1b0 bytes faf0ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b28b4b1d02d8ad350855471cc68e283d"></a>

### [`00b2bfd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bfd8.md) → [`00b2c25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c25c.md) FUN_00b2c25c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b204b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b20/00b204b8.md) · 呼出先 6件 [`006162bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00616/006162bc.md) [`006528b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00652/006528b0.md) [`0065293c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00652/0065293c.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00b2073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b20/00b2073c.md) · 呼出先 6件 [`006162cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00616/006162cc.md) [`006528c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/006528c0.md) [`0065294c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00652/0065294c.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2c050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bfd8.md#insn-00b2c050) · [`00b2c074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bfd8.md#insn-00b2c074) · [`00b2c0c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2b/00b2bfd8.md#insn-00b2c0c4)
- 新版 [`00b2c2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c25c.md#insn-00b2c2d4) · [`00b2c2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c25c.md#insn-00b2c2f8) · [`00b2c348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c25c.md#insn-00b2c348)

~~~diff
- 00b2c050 ["INT_ADD", "register:40f0:8", ["const:b2c050:8", "const:4:8"]]
- 00b2c050 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b2c2d4 ["INT_ADD", "register:40f0:8", ["const:b2c2d4:8", "const:4:8"]]
+ 00b2c2d4 ["CALL", null, ["callee:00c591c0:8"]]
- 00b2c050 bytes b8b30494
+ 00b2c2d4 bytes bbb30494
- 00b2c074 ["INT_ADD", "register:40f0:8", ["const:b2c074:8", "const:4:8"]]
- 00b2c074 ["CALL", null, ["callee:0065294c:8"]]
+ 00b2c2f8 ["INT_ADD", "register:40f0:8", ["const:b2c2f8:8", "const:4:8"]]
+ 00b2c2f8 ["CALL", null, ["callee:0065294c:8"]]
- 00b2c074 bytes 329aec97
+ 00b2c2f8 bytes 9599ec97
- 00b2c0c4 ["INT_ADD", "register:40f0:8", ["const:b2c0c4:8", "const:4:8"]]
- 00b2c0c4 ["CALL", null, ["callee:006162cc:8"]]
+ 00b2c348 ["INT_ADD", "register:40f0:8", ["const:b2c348:8", "const:4:8"]]
+ 00b2c348 ["CALL", null, ["callee:006162cc:8"]]
- 00b2c0c4 bytes 7ea8eb97
+ 00b2c348 bytes e1a7eb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-088ecadf823f7893d6490b91a7f9c865"></a>

### [`00b2c384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2c384.md) → [`00b2c608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c608.md) FUN_00b2c608

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2c100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2c100.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00b2c384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c384.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2c400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2c384.md#insn-00b2c400) · [`00b2c448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2c384.md#insn-00b2c448)
- 新版 [`00b2c684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c608.md#insn-00b2c684) · [`00b2c6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c608.md#insn-00b2c6cc)

~~~diff
- 00b2c400 ["INT_ADD", "register:40f0:8", ["const:b2c400:8", "const:4:8"]]
- 00b2c400 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2c684 ["INT_ADD", "register:40f0:8", ["const:b2c684:8", "const:4:8"]]
+ 00b2c684 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2c400 bytes d4b20494
+ 00b2c684 bytes d7b20494
- 00b2c448 ["INT_ADD", "register:40f0:8", ["const:b2c448:8", "const:4:8"]]
- 00b2c448 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2c6cc ["INT_ADD", "register:40f0:8", ["const:b2c6cc:8", "const:4:8"]]
+ 00b2c6cc ["CALL", null, ["callee:00c591e0:8"]]
- 00b2c448 bytes c2b20494
+ 00b2c6cc bytes c5b20494
~~~


<a id="compare-e44394fb2f35140f97dd07b115935d67"></a>

### [`00b2c4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2c4a0.md) → [`00b2c724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c724.md) FUN_00b2c724

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2c100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2c100.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00b2c384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c384.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2c4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2c4a0.md#insn-00b2c4d4) · [`00b2c524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2c4a0.md#insn-00b2c524)
- 新版 [`00b2c758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c724.md#insn-00b2c758) · [`00b2c7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2c724.md#insn-00b2c7a8)

~~~diff
- 00b2c4d4 ["INT_ADD", "register:40f0:8", ["const:b2c4d4:8", "const:4:8"]]
- 00b2c4d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2c758 ["INT_ADD", "register:40f0:8", ["const:b2c758:8", "const:4:8"]]
+ 00b2c758 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2c4d4 bytes 9fb20494
+ 00b2c758 bytes a2b20494
- 00b2c524 ["INT_ADD", "register:40f0:8", ["const:b2c524:8", "const:4:8"]]
- 00b2c524 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2c7a8 ["INT_ADD", "register:40f0:8", ["const:b2c7a8:8", "const:4:8"]]
+ 00b2c7a8 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2c524 bytes 8bb20494
+ 00b2c7a8 bytes 8eb20494
~~~


<a id="compare-167fa55e8aac434a007f869e00c59aac"></a>

### [`00b2cc5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2cc5c.md) → [`00b2cee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cee0.md) FUN_00b2cee0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0043b908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b908.md) [`0043b9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b9b8.md) · 呼出先 4件 [`0046ce04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046ce04.md) [`0046ce1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046ce1c.md) [`0046ce28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046ce28.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 2件 [`0043b918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b918.md) [`0043b9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b9c8.md) · 呼出先 4件 [`0046ce14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce14.md) [`0046ce2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce2c.md) [`0046ce38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046ce38.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2cc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2cc5c.md#insn-00b2cc6c) · [`00b2cc74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2cc5c.md#insn-00b2cc74) · [`00b2cc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2cc5c.md#insn-00b2cc7c)
- 新版 [`00b2cef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cee0.md#insn-00b2cef0) · [`00b2cef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cee0.md#insn-00b2cef8) · [`00b2cf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cee0.md#insn-00b2cf00)

~~~diff
- 00b2cc6c ["INT_ADD", "register:40f0:8", ["const:b2cc6c:8", "const:4:8"]]
- 00b2cc6c ["CALL", null, ["callee:00852654:8"]]
+ 00b2cef0 ["INT_ADD", "register:40f0:8", ["const:b2cef0:8", "const:4:8"]]
+ 00b2cef0 ["CALL", null, ["callee:00852654:8"]]
- 00b2cc6c bytes 2496f497
+ 00b2cef0 bytes d995f497
- 00b2cc74 ["INT_ADD", "register:40f0:8", ["const:b2cc74:8", "const:4:8"]]
- 00b2cc74 ["CALL", null, ["callee:0046ce2c:8"]]
+ 00b2cef8 ["INT_ADD", "register:40f0:8", ["const:b2cef8:8", "const:4:8"]]
+ 00b2cef8 ["CALL", null, ["callee:0046ce2c:8"]]
- 00b2cc74 bytes 6a00e597
+ 00b2cef8 bytes cdffe497
- 00b2cc7c ["INT_ADD", "register:40f0:8", ["const:b2cc7c:8", "const:4:8"]]
- 00b2cc7c ["CALL", null, ["callee:00852654:8"]]
+ 00b2cf00 ["INT_ADD", "register:40f0:8", ["const:b2cf00:8", "const:4:8"]]
+ 00b2cf00 ["CALL", null, ["callee:00852654:8"]]
- 00b2cc7c bytes 2096f497
+ 00b2cf00 bytes d595f497
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0faad0b12cb906e1b4002d40f7608bcd"></a>

### [`00b2ccc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2ccc4.md) → [`00b2cf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cf48.md) FUN_00b2cf48

採用 · 移動量 `+0x284` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0043b788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b788.md) · 呼出先 1件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 1件 [`0043b798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b798.md) · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2ccd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2c/00b2ccc4.md#insn-00b2ccd4)
- 新版 [`00b2cf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2c/00b2cf48.md#insn-00b2cf58)

~~~diff
- 00b2ccd4 ["INT_ADD", "register:40f0:8", ["const:b2ccd4:8", "const:4:8"]]
- 00b2ccd4 ["CALL", null, ["callee:00852654:8"]]
+ 00b2cf58 ["INT_ADD", "register:40f0:8", ["const:b2cf58:8", "const:4:8"]]
+ 00b2cf58 ["CALL", null, ["callee:00852654:8"]]
- 00b2ccd4 bytes 0a96f497
+ 00b2cf58 bytes bf95f497
~~~


<a id="compare-42f5606a9d32d753f01addd1416480ad"></a>

### [`00b2e2ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2e/00b2e2ec.md) → [`00b2e570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e570.md) FUN_00b2e570

採用 · 移動量 `+0x284` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043b6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b6c8.md) · 呼出先 1件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 1件 [`0043b6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b6d8.md) · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2e308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2e/00b2e2ec.md#insn-00b2e308)
- 新版 [`00b2e58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e570.md#insn-00b2e58c)

~~~diff
- 00b2e308 ["INT_ADD", "register:40f0:8", ["const:b2e308:8", "const:4:8"]]
- 00b2e308 ["CALL", null, ["callee:00852654:8"]]
+ 00b2e58c ["INT_ADD", "register:40f0:8", ["const:b2e58c:8", "const:4:8"]]
+ 00b2e58c ["CALL", null, ["callee:00852654:8"]]
- 00b2e308 bytes 7d90f497
+ 00b2e58c bytes 3290f497
~~~


<a id="compare-60ded16e833ad52708968d17632bb939"></a>

### [`00b2e334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2e/00b2e334.md) → [`00b2e5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e5b8.md) FUN_00b2e5b8

採用 · 移動量 `+0x284` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0043b6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b6c8.md) · 呼出先 1件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 1件 [`0043b6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b6d8.md) · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2e350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2e/00b2e334.md#insn-00b2e350)
- 新版 [`00b2e5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e5b8.md#insn-00b2e5d4)

~~~diff
- 00b2e350 ["INT_ADD", "register:40f0:8", ["const:b2e350:8", "const:4:8"]]
- 00b2e350 ["CALL", null, ["callee:00852654:8"]]
+ 00b2e5d4 ["INT_ADD", "register:40f0:8", ["const:b2e5d4:8", "const:4:8"]]
+ 00b2e5d4 ["CALL", null, ["callee:00852654:8"]]
- 00b2e350 bytes 6b90f497
+ 00b2e5d4 bytes 2090f497
~~~


<a id="compare-cc39d6847ccc215bc3d03ee911751043"></a>

### [`00b2e528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2e/00b2e528.md) → [`00b2e7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e7ac.md) FUN_00b2e7ac

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2e530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2e/00b2e528.md#insn-00b2e530)
- 新版 [`00b2e7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2e7ac.md#insn-00b2e7b4)

~~~diff
- 00b2e530 ["INT_ADD", "register:40f0:8", ["const:b2e530:8", "const:4:8"]]
- 00b2e530 ["CALL", null, ["callee:00852654:8"]]
+ 00b2e7b4 ["INT_ADD", "register:40f0:8", ["const:b2e7b4:8", "const:4:8"]]
+ 00b2e7b4 ["CALL", null, ["callee:00852654:8"]]
- 00b2e530 bytes f38ff497
+ 00b2e7b4 bytes a88ff497
~~~


<a id="compare-b5a485461961ee3cfcb940e0a2d71864"></a>

### [`00b2e8b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2e/00b2e8b4.md) → [`00b2eb38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2eb38.md) FUN_00b2eb38

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b2d4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2d/00b2d4e0.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00b2d764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2d/00b2d764.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b2e8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2e/00b2e8b4.md#insn-00b2e8d4)
- 新版 [`00b2eb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2e/00b2eb38.md#insn-00b2eb58)

~~~diff
- 00b2e8d4 ["INT_ADD", "register:40f0:8", ["const:b2e8d4:8", "const:4:8"]]
- 00b2e8d4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b2eb58 ["INT_ADD", "register:40f0:8", ["const:b2eb58:8", "const:4:8"]]
+ 00b2eb58 ["CALL", null, ["callee:00c591e0:8"]]
- 00b2e8d4 bytes 9fa90494
+ 00b2eb58 bytes a2a90494
~~~


<a id="compare-8523697647c35c2e1dd264862be3cdf6"></a>

### [`00b30880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b30/00b30880.md) → [`00b30b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b30/00b30b04.md) FUN_00b30b04

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 18件 [`0060ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060a/0060ac90.md) [`00664f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664f20.md) [`00664fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664fbc.md) [`0066510c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00665/0066510c.md) [`0070d7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0070d/0070d7c0.md) · 呼出先 1件 [`00b3cf24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b3c/00b3cf24.md)
- 新版 呼出元 18件 [`0060aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060a/0060aca0.md) [`00664f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664f30.md) [`00664fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664fcc.md) [`0066511c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00665/0066511c.md) [`0070d7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0070d/0070d7cc.md) · 呼出先 1件 [`00b3d1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3d1a8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b30888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b30/00b30880.md#insn-00b30888)
- 新版 [`00b30b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b30/00b30b04.md#insn-00b30b0c)

~~~diff
- 00b30888 ["INT_ADD", "register:40f0:8", ["const:b30888:8", "const:4:8"]]
- 00b30888 ["CALL", null, ["callee:00b3d1a8:8"]]
+ 00b30b0c ["INT_ADD", "register:40f0:8", ["const:b30b0c:8", "const:4:8"]]
+ 00b30b0c ["CALL", null, ["callee:00b3d1a8:8"]]
- 00b30888 bytes a7310094
+ 00b30b0c bytes a7310094
~~~


<a id="compare-f5a7b3704915a51a17c43b3487523860"></a>

### [`00b35790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35790.md) → [`00b35a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35a14.md) FUN_00b35a14

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b357ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35790.md#insn-00b357ac) · [`00b357e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35790.md#insn-00b357e8) · [`00b357f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35790.md#insn-00b357f8)
- 新版 [`00b35a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35a14.md#insn-00b35a30) · [`00b35a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35a14.md#insn-00b35a6c) · [`00b35a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35a14.md#insn-00b35a7c)

~~~diff
- 00b357ac ["INT_ADD", "register:40f0:8", ["const:b357ac:8", "const:4:8"]]
- 00b357ac ["CALL", null, ["callee:0046d800:8"]]
+ 00b35a30 ["INT_ADD", "register:40f0:8", ["const:b35a30:8", "const:4:8"]]
+ 00b35a30 ["CALL", null, ["callee:0046d800:8"]]
- 00b357ac bytes 11e0e497
+ 00b35a30 bytes 74dfe497
- 00b357e8 ["INT_ADD", "register:40f0:8", ["const:b357e8:8", "const:4:8"]]
- 00b357e8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b35a6c ["INT_ADD", "register:40f0:8", ["const:b35a6c:8", "const:4:8"]]
+ 00b35a6c ["CALL", null, ["callee:00c591e0:8"]]
- 00b357e8 bytes da8d0494
+ 00b35a6c bytes dd8d0494
- 00b357f8 ["INT_ADD", "register:40f0:8", ["const:b357f8:8", "const:4:8"]]
- 00b357f8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b35a7c ["INT_ADD", "register:40f0:8", ["const:b35a7c:8", "const:4:8"]]
+ 00b35a7c ["CALL", null, ["callee:00c591e0:8"]]
- 00b357f8 bytes d68d0494
+ 00b35a7c bytes d98d0494
~~~


<a id="compare-27009292dbc723495eca9dbc4548d883"></a>

### [`00b35828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35828.md) → [`00b35aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35aac.md) FUN_00b35aac

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00b35310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35310.md) [`00b37a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b37/00b37a84.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00b35594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35594.md) [`00b37d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b37/00b37d08.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b35894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35828.md#insn-00b35894) · [`00b358a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35828.md#insn-00b358a4) · [`00b358c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35828.md#insn-00b358c4)
- 新版 [`00b35b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35aac.md#insn-00b35b18) · [`00b35b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35aac.md#insn-00b35b28) · [`00b35b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35aac.md#insn-00b35b48)

~~~diff
- 00b35894 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b35894 ["INT_ADD", "register:40f0:8", ["const:b35894:8", "const:4:8"]]
- 00b35894 ["CALLIND", null, ["register:0:8"]]
+ 00b35b18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b35b18 ["INT_ADD", "register:40f0:8", ["const:b35b18:8", "const:4:8"]]
+ 00b35b18 ["CALLIND", null, ["register:0:8"]]
- 00b35894 bytes 00013fd6
+ 00b35b18 bytes 00013fd6
- 00b358a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b358a4 ["INT_ADD", "register:40f0:8", ["const:b358a4:8", "const:4:8"]]
- 00b358a4 ["CALLIND", null, ["register:0:8"]]
+ 00b35b28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b35b28 ["INT_ADD", "register:40f0:8", ["const:b35b28:8", "const:4:8"]]
+ 00b35b28 ["CALLIND", null, ["register:0:8"]]
- 00b358a4 bytes 00013fd6
+ 00b35b28 bytes 00013fd6
- 00b358c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b358c4 ["INT_ADD", "register:40f0:8", ["const:b358c4:8", "const:4:8"]]
- 00b358c4 ["CALLIND", null, ["register:0:8"]]
+ 00b35b48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b35b48 ["INT_ADD", "register:40f0:8", ["const:b35b48:8", "const:4:8"]]
+ 00b35b48 ["CALLIND", null, ["register:0:8"]]
- 00b358c4 bytes 00013fd6
+ 00b35b48 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60dbf491946f7712c3bd0ec62a441850"></a>

### [`00b35990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35990.md) → [`00b35c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35c14.md) FUN_00b35c14

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00b353d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b353d8.md) [`00b37b4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b37/00b37b4c.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`00b3565c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b3565c.md) [`00b37dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b37/00b37dd0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b359fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35990.md#insn-00b359fc) · [`00b35a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35990.md#insn-00b35a0c) · [`00b35a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35990.md#insn-00b35a2c)
- 新版 [`00b35c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35c14.md#insn-00b35c80) · [`00b35c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35c14.md#insn-00b35c90) · [`00b35cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35c14.md#insn-00b35cb0)

~~~diff
- 00b359fc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b359fc ["INT_ADD", "register:40f0:8", ["const:b359fc:8", "const:4:8"]]
- 00b359fc ["CALLIND", null, ["register:0:8"]]
+ 00b35c80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b35c80 ["INT_ADD", "register:40f0:8", ["const:b35c80:8", "const:4:8"]]
+ 00b35c80 ["CALLIND", null, ["register:0:8"]]
- 00b359fc bytes 00013fd6
+ 00b35c80 bytes 00013fd6
- 00b35a0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b35a0c ["INT_ADD", "register:40f0:8", ["const:b35a0c:8", "const:4:8"]]
- 00b35a0c ["CALLIND", null, ["register:0:8"]]
+ 00b35c90 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b35c90 ["INT_ADD", "register:40f0:8", ["const:b35c90:8", "const:4:8"]]
+ 00b35c90 ["CALLIND", null, ["register:0:8"]]
- 00b35a0c bytes 00013fd6
+ 00b35c90 bytes 00013fd6
- 00b35a2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b35a2c ["INT_ADD", "register:40f0:8", ["const:b35a2c:8", "const:4:8"]]
- 00b35a2c ["CALLIND", null, ["register:0:8"]]
+ 00b35cb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b35cb0 ["INT_ADD", "register:40f0:8", ["const:b35cb0:8", "const:4:8"]]
+ 00b35cb0 ["CALLIND", null, ["register:0:8"]]
- 00b35a2c bytes 00013fd6
+ 00b35cb0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fac837297519fa507b2638e9e2cf8977"></a>

### [`00b35af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35af8.md) → [`00b35d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35d7c.md) FUN_00b35d7c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b354a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b354a0.md) · 呼出先 9件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00b35724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35724.md) · 呼出先 9件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b35b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35af8.md#insn-00b35b98) · [`00b35bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35af8.md#insn-00b35bbc) · [`00b35c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35af8.md#insn-00b35c00)
- 新版 [`00b35e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35d7c.md#insn-00b35e1c) · [`00b35e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35d7c.md#insn-00b35e40) · [`00b35e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35d7c.md#insn-00b35e84)

~~~diff
- 00b35b98 ["INT_ADD", "register:40f0:8", ["const:b35b98:8", "const:4:8"]]
- 00b35b98 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b35e1c ["INT_ADD", "register:40f0:8", ["const:b35e1c:8", "const:4:8"]]
+ 00b35e1c ["CALL", null, ["callee:00c591c0:8"]]
- 00b35b98 bytes e68c0494
+ 00b35e1c bytes e98c0494
- 00b35bbc ["INT_ADD", "register:40f0:8", ["const:b35bbc:8", "const:4:8"]]
- 00b35bbc ["CALL", null, ["callee:00c59310:8"]]
+ 00b35e40 ["INT_ADD", "register:40f0:8", ["const:b35e40:8", "const:4:8"]]
+ 00b35e40 ["CALL", null, ["callee:00c59310:8"]]
- 00b35bbc bytes 318d0494
+ 00b35e40 bytes 348d0494
- 00b35c00 ["INT_ADD", "register:40f0:8", ["const:b35c00:8", "const:4:8"]]
- 00b35c00 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b35e84 ["INT_ADD", "register:40f0:8", ["const:b35e84:8", "const:4:8"]]
+ 00b35e84 ["CALL", null, ["callee:00c591c0:8"]]
- 00b35c00 bytes cc8c0494
+ 00b35e84 bytes cf8c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e68143684840726f5b10bd59d9de9107"></a>

### [`00b35cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35cf4.md) → [`00b35f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35f78.md) FUN_00b35f78

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b354a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b354a0.md) · 呼出先 9件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`004412bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004412bc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00b35724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35724.md) · 呼出先 9件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`004412cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004412cc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b35d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35cf4.md#insn-00b35d94) · [`00b35db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35cf4.md#insn-00b35db8) · [`00b35dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b35/00b35cf4.md#insn-00b35dfc)
- 新版 [`00b36018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35f78.md#insn-00b36018) · [`00b3603c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35f78.md#insn-00b3603c) · [`00b36080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b35/00b35f78.md#insn-00b36080)

~~~diff
- 00b35d94 ["INT_ADD", "register:40f0:8", ["const:b35d94:8", "const:4:8"]]
- 00b35d94 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b36018 ["INT_ADD", "register:40f0:8", ["const:b36018:8", "const:4:8"]]
+ 00b36018 ["CALL", null, ["callee:00c591c0:8"]]
- 00b35d94 bytes 678c0494
+ 00b36018 bytes 6a8c0494
- 00b35db8 ["INT_ADD", "register:40f0:8", ["const:b35db8:8", "const:4:8"]]
- 00b35db8 ["CALL", null, ["callee:00c59310:8"]]
+ 00b3603c ["INT_ADD", "register:40f0:8", ["const:b3603c:8", "const:4:8"]]
+ 00b3603c ["CALL", null, ["callee:00c59310:8"]]
- 00b35db8 bytes b28c0494
+ 00b3603c bytes b58c0494
- 00b35dfc ["INT_ADD", "register:40f0:8", ["const:b35dfc:8", "const:4:8"]]
- 00b35dfc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b36080 ["INT_ADD", "register:40f0:8", ["const:b36080:8", "const:4:8"]]
+ 00b36080 ["CALL", null, ["callee:00c591c0:8"]]
- 00b35dfc bytes 4d8c0494
+ 00b36080 bytes 508c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c45265cb0c50c712ce4c0cc49edc2dd"></a>

### [`00b38388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b38/00b38388.md) → [`00b3860c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b38/00b3860c.md) FUN_00b3860c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b39f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b39/00b39f18.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00b3a19c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3a/00b3a19c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b383c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b38/00b38388.md#insn-00b383c4) · [`00b383f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b38/00b38388.md#insn-00b383f4) · [`00b38424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b38/00b38388.md#insn-00b38424)
- 新版 [`00b38648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b38/00b3860c.md#insn-00b38648) · [`00b38678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b38/00b3860c.md#insn-00b38678) · [`00b386a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b38/00b3860c.md#insn-00b386a8)

~~~diff
- 00b383c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b383c4 ["INT_ADD", "register:40f0:8", ["const:b383c4:8", "const:4:8"]]
- 00b383c4 ["CALLIND", null, ["register:0:8"]]
+ 00b38648 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b38648 ["INT_ADD", "register:40f0:8", ["const:b38648:8", "const:4:8"]]
+ 00b38648 ["CALLIND", null, ["register:0:8"]]
- 00b383c4 bytes 00013fd6
+ 00b38648 bytes 00013fd6
- 00b383f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b383f4 ["INT_ADD", "register:40f0:8", ["const:b383f4:8", "const:4:8"]]
- 00b383f4 ["CALLIND", null, ["register:0:8"]]
+ 00b38678 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b38678 ["INT_ADD", "register:40f0:8", ["const:b38678:8", "const:4:8"]]
+ 00b38678 ["CALLIND", null, ["register:0:8"]]
- 00b383f4 bytes 00013fd6
+ 00b38678 bytes 00013fd6
- 00b38424 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b38424 ["INT_ADD", "register:40f0:8", ["const:b38424:8", "const:4:8"]]
- 00b38424 ["CALLIND", null, ["register:0:8"]]
+ 00b386a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b386a8 ["INT_ADD", "register:40f0:8", ["const:b386a8:8", "const:4:8"]]
+ 00b386a8 ["CALLIND", null, ["register:0:8"]]
- 00b38424 bytes 00013fd6
+ 00b386a8 bytes 00013fd6
~~~


<a id="compare-bb8fe6d31dc7f811dbc924d9b734e935"></a>

### [`00b3cef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b3c/00b3cef8.md) → [`00b3d17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3d17c.md) FUN_00b3d17c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00840888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00840/00840888.md) [`0084750c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/0084750c.md) · 呼出先 1件 [`005e8588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8588.md)
- 新版 呼出元 2件 [`008409e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008409e0.md) [`00847664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847664.md) · 呼出先 1件 [`005e8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b3cf0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b3c/00b3cef8.md#insn-00b3cf0c)
- 新版 [`00b3d190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3d/00b3d17c.md#insn-00b3d190)

~~~diff
- 00b3cf0c ["INT_ADD", "register:40f0:8", ["const:b3cf0c:8", "const:4:8"]]
- 00b3cf0c ["CALL", null, ["callee:005e8598:8"]]
+ 00b3d190 ["INT_ADD", "register:40f0:8", ["const:b3d190:8", "const:4:8"]]
+ 00b3d190 ["CALL", null, ["callee:005e8598:8"]]
- 00b3cf0c bytes 9fadea97
+ 00b3d190 bytes 02adea97
~~~


<a id="compare-46520282cee8bca5539c848f20f9e4b2"></a>

### [`00b40f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b40/00b40f00.md) → [`00b41184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41184.md) FUN_00b41184

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b4143c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b41/00b4143c.md) · 呼出先 2件 [`00c5ba00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5ba00.md) [`00c5bd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd00.md)
- 新版 呼出元 1件 [`00b416c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b416c0.md) · 呼出先 2件 [`00c5bc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc90.md) [`00c5bf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b40f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b40/00b40f00.md#insn-00b40f10) · [`00b40f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b40/00b40f00.md#insn-00b40f20)
- 新版 [`00b41194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41184.md#insn-00b41194) · [`00b411a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b41/00b41184.md#insn-00b411a4)

~~~diff
- 00b40f10 ["INT_ADD", "register:40f0:8", ["const:b40f10:8", "const:4:8"]]
- 00b40f10 ["CALL", null, ["callee:00c5bf90:8"]]
+ 00b41194 ["INT_ADD", "register:40f0:8", ["const:b41194:8", "const:4:8"]]
+ 00b41194 ["CALL", null, ["callee:00c5bf90:8"]]
- 00b40f10 bytes 7c6b0494
+ 00b41194 bytes 7f6b0494
- 00b40f20 ["INT_ADD", "register:40f0:8", ["const:b40f20:8", "const:4:8"]]
- 00b40f20 ["CALL", null, ["callee:00c5bc90:8"]]
+ 00b411a4 ["INT_ADD", "register:40f0:8", ["const:b411a4:8", "const:4:8"]]
+ 00b411a4 ["CALL", null, ["callee:00c5bc90:8"]]
- 00b40f20 bytes b86a0494
+ 00b411a4 bytes bb6a0494
~~~


<a id="compare-7fdd6c8e3af3f12ba8c28609420f300f"></a>

### [`00b45048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45048.md) → [`00b452cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b452cc.md) _ZN8firebase26ReferenceCountedFutureImpl7DeleteTINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00b43d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b43/00b43d40.md) [`00bbd868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbd/00bbd868.md) [`00bdf8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf8a8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`00b43fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b43/00b43fc4.md) [`00bbdaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbd/00bbdaec.md) [`00bdfb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b45068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45048.md#insn-00b45068)
- 新版 [`00b452ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b452cc.md#insn-00b452ec)

~~~diff
- 00b45068 ["INT_ADD", "register:40f0:8", ["const:b45068:8", "const:4:8"]]
- 00b45068 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b452ec ["INT_ADD", "register:40f0:8", ["const:b452ec:8", "const:4:8"]]
+ 00b452ec ["CALL", null, ["callee:00c591e0:8"]]
- 00b45068 bytes ba4f0494
+ 00b452ec bytes bd4f0494
~~~


<a id="compare-4eda378a7c2745ccded481916aa4d84c"></a>

### [`00b451b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451b0.md) → [`00b45434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45434.md) FUN_00b45434

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00b451e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451e0.md) [`00b456dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b456dc.md) [`00b45708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45708.md) · 呼出先 2件 [`00b45750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45750.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 3件 [`00b45464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45464.md) [`00b45960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45960.md) [`00b4598c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b4598c.md) · 呼出先 2件 [`00b459d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b459d4.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b451c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451b0.md#insn-00b451c4) · [`00b451dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b451b0.md#insn-00b451dc)
- 新版 [`00b45448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45434.md#insn-00b45448) · [`00b45460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b45/00b45434.md#insn-00b45460)

~~~diff
- 00b451c4 ["INT_ADD", "register:40f0:8", ["const:b451c4:8", "const:4:8"]]
- 00b451c4 ["CALL", null, ["callee:00b459d4:8"]]
+ 00b45448 ["INT_ADD", "register:40f0:8", ["const:b45448:8", "const:4:8"]]
+ 00b45448 ["CALL", null, ["callee:00b459d4:8"]]
- 00b451c4 bytes 63010094
+ 00b45448 bytes 63010094
- 00b451dc ["INT_ADD", "register:40f0:8", ["const:b451dc:8", "const:4:8"]]
- 00b451dc ["CALL", null, ["callee:00c5c470:8"]]
+ 00b45460 ["INT_ADD", "register:40f0:8", ["const:b45460:8", "const:4:8"]]
+ 00b45460 ["CALL", null, ["callee:00c5c470:8"]]
- 00b451dc bytes 015c0494
+ 00b45460 bytes 045c0494
~~~


<a id="compare-b9617d44bf27ee006c1ed276044dcfcc"></a>

### [`00b52794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52794.md) → [`00b52a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52a18.md) _ZN7_JNIEnv20CallStaticVoidMethodEP7_jclassP10_jmethodIDz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2e0.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c570.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b52808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52794.md#insn-00b52808) · [`00b5282c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52794.md#insn-00b5282c)
- 新版 [`00b52a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52a18.md#insn-00b52a8c) · [`00b52ab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52a18.md#insn-00b52ab0)

~~~diff
- 00b52808 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b52808 ["INT_ADD", "register:40f0:8", ["const:b52808:8", "const:4:8"]]
- 00b52808 ["CALLIND", null, ["register:0:8"]]
+ 00b52a8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b52a8c ["INT_ADD", "register:40f0:8", ["const:b52a8c:8", "const:4:8"]]
+ 00b52a8c ["CALLIND", null, ["register:0:8"]]
- 00b52808 bytes 00013fd6
+ 00b52a8c bytes 00013fd6
- 00b5282c ["INT_ADD", "register:40f0:8", ["const:b5282c:8", "const:4:8"]]
- 00b5282c ["CALL", null, ["callee:00c59210:8"]]
+ 00b52ab0 ["INT_ADD", "register:40f0:8", ["const:b52ab0:8", "const:4:8"]]
+ 00b52ab0 ["CALL", null, ["callee:00c59210:8"]]
- 00b5282c bytes d5190494
+ 00b52ab0 bytes d8190494
~~~


<a id="compare-618640aaf5015b37e2a13b2eefa1dbdc"></a>

### [`00b52830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52830.md) → [`00b52ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ab4.md) FUN_00b52ab4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00b45dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b45/00b45dd4.md) [`00b460ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b46/00b460ec.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1f0.md)
- 新版 呼出元 2件 [`00b46058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46058.md) [`00b46370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b46/00b46370.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b528a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52830.md#insn-00b528a0) · [`00b528c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b52/00b52830.md#insn-00b528c4)
- 新版 [`00b52b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ab4.md#insn-00b52b24) · [`00b52b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b52/00b52ab4.md#insn-00b52b48)

~~~diff
- 00b528a0 ["INT_ADD", "register:40f0:8", ["const:b528a0:8", "const:4:8"]]
- 00b528a0 ["CALL", null, ["callee:00c5c480:8"]]
+ 00b52b24 ["INT_ADD", "register:40f0:8", ["const:b52b24:8", "const:4:8"]]
+ 00b52b24 ["CALL", null, ["callee:00c5c480:8"]]
- 00b528a0 bytes 54260494
+ 00b52b24 bytes 57260494
- 00b528c4 ["INT_ADD", "register:40f0:8", ["const:b528c4:8", "const:4:8"]]
- 00b528c4 ["CALL", null, ["callee:00c59210:8"]]
+ 00b52b48 ["INT_ADD", "register:40f0:8", ["const:b52b48:8", "const:4:8"]]
+ 00b52b48 ["CALL", null, ["callee:00c59210:8"]]
- 00b528c4 bytes af190494
+ 00b52b48 bytes b2190494
~~~


<a id="compare-0b07b6d49595da2ddfe896f7fbff3f1a"></a>

### [`00b543dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b543dc.md) → [`00b54660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54660.md) _ZN8firebase4util17JniStringToStringEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c430.md) · 呼出先 1件 [`00c5bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfc0.md)
- 新版 呼出元 1件 [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md) · 呼出先 1件 [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b543f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b543dc.md#insn-00b543f0)
- 新版 [`00b54674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54660.md#insn-00b54674)

~~~diff
- 00b543f0 ["INT_ADD", "register:40f0:8", ["const:b543f0:8", "const:4:8"]]
- 00b543f0 ["CALL", null, ["callee:00c5c250:8"]]
+ 00b54674 ["INT_ADD", "register:40f0:8", ["const:b54674:8", "const:4:8"]]
+ 00b54674 ["CALL", null, ["callee:00c5c250:8"]]
- 00b543f0 bytes f41e0494
+ 00b54674 bytes f71e0494
~~~


<a id="compare-b9ca3a594b82f03577837c801901a4b9"></a>

### [`00b546d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b546d0.md) → [`00b54954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54954.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE7reserveEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5bc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc50.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bee0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5472c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b546d0.md#insn-00b5472c) · [`00b547a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b546d0.md#insn-00b547a4) · [`00b547dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b546d0.md#insn-00b547dc)
- 新版 [`00b549b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54954.md#insn-00b549b0) · [`00b54a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54954.md#insn-00b54a28) · [`00b54a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54954.md#insn-00b54a60)

~~~diff
- 00b5472c ["INT_ADD", "register:40f0:8", ["const:b5472c:8", "const:4:8"]]
- 00b5472c ["CALL", null, ["callee:00c591c0:8"]]
+ 00b549b0 ["INT_ADD", "register:40f0:8", ["const:b549b0:8", "const:4:8"]]
+ 00b549b0 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5472c bytes 01120494
+ 00b549b0 bytes 04120494
- 00b547a4 ["INT_ADD", "register:40f0:8", ["const:b547a4:8", "const:4:8"]]
- 00b547a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b54a28 ["INT_ADD", "register:40f0:8", ["const:b54a28:8", "const:4:8"]]
+ 00b54a28 ["CALL", null, ["callee:00c591e0:8"]]
- 00b547a4 bytes eb110494
+ 00b54a28 bytes ee110494
- 00b547dc ["INT_ADD", "register:40f0:8", ["const:b547dc:8", "const:4:8"]]
- 00b547dc ["CALL", null, ["callee:00c5c470:8"]]
+ 00b54a60 ["INT_ADD", "register:40f0:8", ["const:b54a60:8", "const:4:8"]]
+ 00b54a60 ["CALL", null, ["callee:00c5c470:8"]]
- 00b547dc bytes 811e0494
+ 00b54a60 bytes 841e0494
~~~


<a id="compare-e824d52f954220d0025d1cec0735c04c"></a>

### [`00b54ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54ca0.md) → [`00b54f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54f24.md) _ZNSt6__ndk16vectorIN8firebase7VariantENS_9allocatorIS2_EEE7reserveEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6d0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c960.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b54d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54ca0.md#insn-00b54d00) · [`00b54d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54ca0.md#insn-00b54d40) · [`00b54d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54ca0.md#insn-00b54d7c)
- 新版 [`00b54f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54f24.md#insn-00b54f84) · [`00b54fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54f24.md#insn-00b54fc4) · [`00b55000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b54/00b54f24.md#insn-00b55000)

~~~diff
- 00b54d00 ["INT_ADD", "register:40f0:8", ["const:b54d00:8", "const:4:8"]]
- 00b54d00 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b54f84 ["INT_ADD", "register:40f0:8", ["const:b54f84:8", "const:4:8"]]
+ 00b54f84 ["CALL", null, ["callee:00c591c0:8"]]
- 00b54d00 bytes 8c100494
+ 00b54f84 bytes 8f100494
- 00b54d40 ["INT_ADD", "register:40f0:8", ["const:b54d40:8", "const:4:8"]]
- 00b54d40 ["CALL", null, ["callee:00c5bb70:8"]]
+ 00b54fc4 ["INT_ADD", "register:40f0:8", ["const:b54fc4:8", "const:4:8"]]
+ 00b54fc4 ["CALL", null, ["callee:00c5bb70:8"]]
- 00b54d40 bytes e81a0494
+ 00b54fc4 bytes eb1a0494
- 00b54d7c ["INT_ADD", "register:40f0:8", ["const:b54d7c:8", "const:4:8"]]
- 00b54d7c ["CALL", null, ["callee:00c5bb60:8"]]
+ 00b55000 ["INT_ADD", "register:40f0:8", ["const:b55000:8", "const:4:8"]]
+ 00b55000 ["CALL", null, ["callee:00c5bb60:8"]]
- 00b54d7c bytes d51a0494
+ 00b55000 bytes d81a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-91e724d55a68f5e4b9253fbafd4a23e2"></a>

### [`00b54dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54dbc.md) → [`00b55040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55040.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2IDnEEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c660.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b54de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54dbc.md#insn-00b54de0) · [`00b54e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54dbc.md#insn-00b54e14) · [`00b54e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b54/00b54dbc.md#insn-00b54e34)
- 新版 [`00b55064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55040.md#insn-00b55064) · [`00b55098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55040.md#insn-00b55098) · [`00b550b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55040.md#insn-00b550b8)

~~~diff
- 00b54de0 ["INT_ADD", "register:40f0:8", ["const:b54de0:8", "const:4:8"]]
- 00b54de0 ["CALL", null, ["callee:00c59310:8"]]
+ 00b55064 ["INT_ADD", "register:40f0:8", ["const:b55064:8", "const:4:8"]]
+ 00b55064 ["CALL", null, ["callee:00c59310:8"]]
- 00b54de0 bytes a8100494
+ 00b55064 bytes ab100494
- 00b54e14 ["INT_ADD", "register:40f0:8", ["const:b54e14:8", "const:4:8"]]
- 00b54e14 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b55098 ["INT_ADD", "register:40f0:8", ["const:b55098:8", "const:4:8"]]
+ 00b55098 ["CALL", null, ["callee:00c591c0:8"]]
- 00b54e14 bytes 47100494
+ 00b55098 bytes 4a100494
- 00b54e34 ["INT_ADD", "register:40f0:8", ["const:b54e34:8", "const:4:8"]]
- 00b54e34 ["CALL", null, ["callee:00c59330:8"]]
+ 00b550b8 ["INT_ADD", "register:40f0:8", ["const:b550b8:8", "const:4:8"]]
+ 00b550b8 ["CALL", null, ["callee:00c59330:8"]]
- 00b54e34 bytes 9b100494
+ 00b550b8 bytes 9e100494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccc223d0d3b58cd836d31643dbf57ba1"></a>

### [`00b5506c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5506c.md) → [`00b552f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b552f0.md) _ZN7_JNIEnv14CallByteMethodEP8_jobjectP10_jmethodIDz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2a0.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c530.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b550e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5506c.md#insn-00b550e0) · [`00b55104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5506c.md#insn-00b55104)
- 新版 [`00b55364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b552f0.md#insn-00b55364) · [`00b55388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b552f0.md#insn-00b55388)

~~~diff
- 00b550e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b550e0 ["INT_ADD", "register:40f0:8", ["const:b550e0:8", "const:4:8"]]
- 00b550e0 ["CALLIND", null, ["register:0:8"]]
+ 00b55364 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55364 ["INT_ADD", "register:40f0:8", ["const:b55364:8", "const:4:8"]]
+ 00b55364 ["CALLIND", null, ["register:0:8"]]
- 00b550e0 bytes 00013fd6
+ 00b55364 bytes 00013fd6
- 00b55104 ["INT_ADD", "register:40f0:8", ["const:b55104:8", "const:4:8"]]
- 00b55104 ["CALL", null, ["callee:00c59210:8"]]
+ 00b55388 ["INT_ADD", "register:40f0:8", ["const:b55388:8", "const:4:8"]]
+ 00b55388 ["CALL", null, ["callee:00c59210:8"]]
- 00b55104 bytes 9f0f0494
+ 00b55388 bytes a20f0494
~~~


<a id="compare-24a326e6d83f7810703e97b97e0ac8bc"></a>

### [`00b55170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55170.md) → [`00b553f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b553f4.md) _ZN7_JNIEnv14CallCharMethodEP8_jobjectP10_jmethodIDz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2b0.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c540.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b551e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55170.md#insn-00b551e4) · [`00b55208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55170.md#insn-00b55208)
- 新版 [`00b55468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b553f4.md#insn-00b55468) · [`00b5548c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b553f4.md#insn-00b5548c)

~~~diff
- 00b551e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b551e4 ["INT_ADD", "register:40f0:8", ["const:b551e4:8", "const:4:8"]]
- 00b551e4 ["CALLIND", null, ["register:0:8"]]
+ 00b55468 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55468 ["INT_ADD", "register:40f0:8", ["const:b55468:8", "const:4:8"]]
+ 00b55468 ["CALLIND", null, ["register:0:8"]]
- 00b551e4 bytes 00013fd6
+ 00b55468 bytes 00013fd6
- 00b55208 ["INT_ADD", "register:40f0:8", ["const:b55208:8", "const:4:8"]]
- 00b55208 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5548c ["INT_ADD", "register:40f0:8", ["const:b5548c:8", "const:4:8"]]
+ 00b5548c ["CALL", null, ["callee:00c59210:8"]]
- 00b55208 bytes 5e0f0494
+ 00b5548c bytes 610f0494
~~~


<a id="compare-c83a6d321c1b5757ed87466fc29035c3"></a>

### [`00b55274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55274.md) → [`00b554f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b554f8.md) _ZN7_JNIEnv15CallShortMethodEP8_jobjectP10_jmethodIDz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2c0.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c550.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b552e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55274.md#insn-00b552e8) · [`00b5530c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55274.md#insn-00b5530c)
- 新版 [`00b5556c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b554f8.md#insn-00b5556c) · [`00b55590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b554f8.md#insn-00b55590)

~~~diff
- 00b552e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b552e8 ["INT_ADD", "register:40f0:8", ["const:b552e8:8", "const:4:8"]]
- 00b552e8 ["CALLIND", null, ["register:0:8"]]
+ 00b5556c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5556c ["INT_ADD", "register:40f0:8", ["const:b5556c:8", "const:4:8"]]
+ 00b5556c ["CALLIND", null, ["register:0:8"]]
- 00b552e8 bytes 00013fd6
+ 00b5556c bytes 00013fd6
- 00b5530c ["INT_ADD", "register:40f0:8", ["const:b5530c:8", "const:4:8"]]
- 00b5530c ["CALL", null, ["callee:00c59210:8"]]
+ 00b55590 ["INT_ADD", "register:40f0:8", ["const:b55590:8", "const:4:8"]]
+ 00b55590 ["CALL", null, ["callee:00c59210:8"]]
- 00b5530c bytes 1d0f0494
+ 00b55590 bytes 200f0494
~~~


<a id="compare-e05d393e25bdba57d5a6670c1b768270"></a>

### [`00b554c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b554c0.md) → [`00b55744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55744.md) _ZN7_JNIEnv16CallDoubleMethodEP8_jobjectP10_jmethodIDz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2d0.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c560.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b55534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b554c0.md#insn-00b55534) · [`00b55558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b554c0.md#insn-00b55558)
- 新版 [`00b557b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55744.md#insn-00b557b8) · [`00b557dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55744.md#insn-00b557dc)

~~~diff
- 00b55534 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55534 ["INT_ADD", "register:40f0:8", ["const:b55534:8", "const:4:8"]]
- 00b55534 ["CALLIND", null, ["register:0:8"]]
+ 00b557b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b557b8 ["INT_ADD", "register:40f0:8", ["const:b557b8:8", "const:4:8"]]
+ 00b557b8 ["CALLIND", null, ["register:0:8"]]
- 00b55534 bytes 00013fd6
+ 00b557b8 bytes 00013fd6
- 00b55558 ["INT_ADD", "register:40f0:8", ["const:b55558:8", "const:4:8"]]
- 00b55558 ["CALL", null, ["callee:00c59210:8"]]
+ 00b557dc ["INT_ADD", "register:40f0:8", ["const:b557dc:8", "const:4:8"]]
+ 00b557dc ["CALL", null, ["callee:00c59210:8"]]
- 00b55558 bytes 8a0e0494
+ 00b557dc bytes 8d0e0494
~~~


<a id="compare-7b5a8aa9ae81a52c5c00d3f751d254f9"></a>

### [`00b5591c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5591c.md) → [`00b55ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ba0.md) _ZN8firebase4util22JBooleanArrayToVariantEP7_JNIEnvP14_jbooleanArray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c550.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7e0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5595c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5591c.md#insn-00b5595c) · [`00b55978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5591c.md#insn-00b55978) · [`00b55984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b5591c.md#insn-00b55984)
- 新版 [`00b55be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ba0.md#insn-00b55be0) · [`00b55bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ba0.md#insn-00b55bfc) · [`00b55c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ba0.md#insn-00b55c08)

~~~diff
- 00b5595c ["COPY", "register:0:8", ["register:4048:8"]]
- 00b5595c ["INT_ADD", "register:40f0:8", ["const:b5595c:8", "const:4:8"]]
- 00b5595c ["CALLIND", null, ["register:0:8"]]
+ 00b55be0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b55be0 ["INT_ADD", "register:40f0:8", ["const:b55be0:8", "const:4:8"]]
+ 00b55be0 ["CALLIND", null, ["register:0:8"]]
- 00b5595c bytes 20013fd6
+ 00b55be0 bytes 20013fd6
- 00b55978 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55978 ["INT_ADD", "register:40f0:8", ["const:b55978:8", "const:4:8"]]
- 00b55978 ["CALLIND", null, ["register:0:8"]]
+ 00b55bfc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55bfc ["INT_ADD", "register:40f0:8", ["const:b55bfc:8", "const:4:8"]]
+ 00b55bfc ["CALLIND", null, ["register:0:8"]]
- 00b55978 bytes 00013fd6
+ 00b55bfc bytes 00013fd6
- 00b55984 ["INT_ADD", "register:40f0:8", ["const:b55984:8", "const:4:8"]]
- 00b55984 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b55c08 ["INT_ADD", "register:40f0:8", ["const:b55c08:8", "const:4:8"]]
+ 00b55c08 ["CALL", null, ["callee:00c591c0:8"]]
- 00b55984 bytes 6b0d0494
+ 00b55c08 bytes 6e0d0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-500a9cf4f55acb0bae48cf2a101dbffa"></a>

### [`00b55aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55aa0.md) → [`00b55d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55d24.md) _ZN8firebase4util19JByteArrayToVariantEP7_JNIEnvP11_jbyteArray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c470.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c700.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b55ae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55aa0.md#insn-00b55ae0) · [`00b55afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55aa0.md#insn-00b55afc) · [`00b55b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55aa0.md#insn-00b55b08)
- 新版 [`00b55d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55d24.md#insn-00b55d64) · [`00b55d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55d24.md#insn-00b55d80) · [`00b55d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55d24.md#insn-00b55d8c)

~~~diff
- 00b55ae0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b55ae0 ["INT_ADD", "register:40f0:8", ["const:b55ae0:8", "const:4:8"]]
- 00b55ae0 ["CALLIND", null, ["register:0:8"]]
+ 00b55d64 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b55d64 ["INT_ADD", "register:40f0:8", ["const:b55d64:8", "const:4:8"]]
+ 00b55d64 ["CALLIND", null, ["register:0:8"]]
- 00b55ae0 bytes 20013fd6
+ 00b55d64 bytes 20013fd6
- 00b55afc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55afc ["INT_ADD", "register:40f0:8", ["const:b55afc:8", "const:4:8"]]
- 00b55afc ["CALLIND", null, ["register:0:8"]]
+ 00b55d80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55d80 ["INT_ADD", "register:40f0:8", ["const:b55d80:8", "const:4:8"]]
+ 00b55d80 ["CALLIND", null, ["register:0:8"]]
- 00b55afc bytes 00013fd6
+ 00b55d80 bytes 00013fd6
- 00b55b08 ["INT_ADD", "register:40f0:8", ["const:b55b08:8", "const:4:8"]]
- 00b55b08 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b55d8c ["INT_ADD", "register:40f0:8", ["const:b55d8c:8", "const:4:8"]]
+ 00b55d8c ["CALL", null, ["callee:00c591c0:8"]]
- 00b55b08 bytes 0a0d0494
+ 00b55d8c bytes 0d0d0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cb764cde9d1ab306daf49a0cb4301df9"></a>

### [`00b55c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55c1c.md) → [`00b55ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ea0.md) _ZN8firebase4util19JCharArrayToVariantEP7_JNIEnvP11_jcharArray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c480.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c710.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b55c5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55c1c.md#insn-00b55c5c) · [`00b55c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55c1c.md#insn-00b55c78) · [`00b55c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55c1c.md#insn-00b55c84)
- 新版 [`00b55ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ea0.md#insn-00b55ee0) · [`00b55efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ea0.md#insn-00b55efc) · [`00b55f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b55/00b55ea0.md#insn-00b55f08)

~~~diff
- 00b55c5c ["COPY", "register:0:8", ["register:4048:8"]]
- 00b55c5c ["INT_ADD", "register:40f0:8", ["const:b55c5c:8", "const:4:8"]]
- 00b55c5c ["CALLIND", null, ["register:0:8"]]
+ 00b55ee0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b55ee0 ["INT_ADD", "register:40f0:8", ["const:b55ee0:8", "const:4:8"]]
+ 00b55ee0 ["CALLIND", null, ["register:0:8"]]
- 00b55c5c bytes 20013fd6
+ 00b55ee0 bytes 20013fd6
- 00b55c78 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55c78 ["INT_ADD", "register:40f0:8", ["const:b55c78:8", "const:4:8"]]
- 00b55c78 ["CALLIND", null, ["register:0:8"]]
+ 00b55efc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b55efc ["INT_ADD", "register:40f0:8", ["const:b55efc:8", "const:4:8"]]
+ 00b55efc ["CALLIND", null, ["register:0:8"]]
- 00b55c78 bytes 00013fd6
+ 00b55efc bytes 00013fd6
- 00b55c84 ["INT_ADD", "register:40f0:8", ["const:b55c84:8", "const:4:8"]]
- 00b55c84 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b55f08 ["INT_ADD", "register:40f0:8", ["const:b55f08:8", "const:4:8"]]
+ 00b55f08 ["CALL", null, ["callee:00c591c0:8"]]
- 00b55c84 bytes ab0c0494
+ 00b55f08 bytes ae0c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00b741042282e87793ed8b9a5943cdaf"></a>

### [`00b55d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55d9c.md) → [`00b56020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56020.md) _ZN8firebase4util20JShortArrayToVariantEP7_JNIEnvP12_jshortArray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c500.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c790.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b55ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55d9c.md#insn-00b55ddc) · [`00b55df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55d9c.md#insn-00b55df8) · [`00b55e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55d9c.md#insn-00b55e04)
- 新版 [`00b56060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56020.md#insn-00b56060) · [`00b5607c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56020.md#insn-00b5607c) · [`00b56088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56020.md#insn-00b56088)

~~~diff
- 00b55ddc ["COPY", "register:0:8", ["register:4048:8"]]
- 00b55ddc ["INT_ADD", "register:40f0:8", ["const:b55ddc:8", "const:4:8"]]
- 00b55ddc ["CALLIND", null, ["register:0:8"]]
+ 00b56060 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b56060 ["INT_ADD", "register:40f0:8", ["const:b56060:8", "const:4:8"]]
+ 00b56060 ["CALLIND", null, ["register:0:8"]]
- 00b55ddc bytes 20013fd6
+ 00b56060 bytes 20013fd6
- 00b55df8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55df8 ["INT_ADD", "register:40f0:8", ["const:b55df8:8", "const:4:8"]]
- 00b55df8 ["CALLIND", null, ["register:0:8"]]
+ 00b5607c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5607c ["INT_ADD", "register:40f0:8", ["const:b5607c:8", "const:4:8"]]
+ 00b5607c ["CALLIND", null, ["register:0:8"]]
- 00b55df8 bytes 00013fd6
+ 00b5607c bytes 00013fd6
- 00b55e04 ["INT_ADD", "register:40f0:8", ["const:b55e04:8", "const:4:8"]]
- 00b55e04 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b56088 ["INT_ADD", "register:40f0:8", ["const:b56088:8", "const:4:8"]]
+ 00b56088 ["CALL", null, ["callee:00c591c0:8"]]
- 00b55e04 bytes 4b0c0494
+ 00b56088 bytes 4e0c0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6cd6c8ecce619020b6f159add493936e"></a>

### [`00b55f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55f18.md) → [`00b5619c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5619c.md) _ZN8firebase4util18JIntArrayToVariantEP7_JNIEnvP10_jintArray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c450.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6e0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b55f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55f18.md#insn-00b55f58) · [`00b55f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55f18.md#insn-00b55f74) · [`00b55f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b55/00b55f18.md#insn-00b55f80)
- 新版 [`00b561dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5619c.md#insn-00b561dc) · [`00b561f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5619c.md#insn-00b561f8) · [`00b56204`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5619c.md#insn-00b56204)

~~~diff
- 00b55f58 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b55f58 ["INT_ADD", "register:40f0:8", ["const:b55f58:8", "const:4:8"]]
- 00b55f58 ["CALLIND", null, ["register:0:8"]]
+ 00b561dc ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b561dc ["INT_ADD", "register:40f0:8", ["const:b561dc:8", "const:4:8"]]
+ 00b561dc ["CALLIND", null, ["register:0:8"]]
- 00b55f58 bytes 20013fd6
+ 00b561dc bytes 20013fd6
- 00b55f74 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b55f74 ["INT_ADD", "register:40f0:8", ["const:b55f74:8", "const:4:8"]]
- 00b55f74 ["CALLIND", null, ["register:0:8"]]
+ 00b561f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b561f8 ["INT_ADD", "register:40f0:8", ["const:b561f8:8", "const:4:8"]]
+ 00b561f8 ["CALLIND", null, ["register:0:8"]]
- 00b55f74 bytes 00013fd6
+ 00b561f8 bytes 00013fd6
- 00b55f80 ["INT_ADD", "register:40f0:8", ["const:b55f80:8", "const:4:8"]]
- 00b55f80 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b56204 ["INT_ADD", "register:40f0:8", ["const:b56204:8", "const:4:8"]]
+ 00b56204 ["CALL", null, ["callee:00c591c0:8"]]
- 00b55f80 bytes ec0b0494
+ 00b56204 bytes ef0b0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da339d5f17f246cc3329ee8035d5c62d"></a>

### [`00b56094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56094.md) → [`00b56318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56318.md) _ZN8firebase4util19JLongArrayToVariantEP7_JNIEnvP11_jlongArray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c490.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c720.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b560d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56094.md#insn-00b560d4) · [`00b560f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56094.md#insn-00b560f0) · [`00b560fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56094.md#insn-00b560fc)
- 新版 [`00b56358`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56318.md#insn-00b56358) · [`00b56374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56318.md#insn-00b56374) · [`00b56380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56318.md#insn-00b56380)

~~~diff
- 00b560d4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b560d4 ["INT_ADD", "register:40f0:8", ["const:b560d4:8", "const:4:8"]]
- 00b560d4 ["CALLIND", null, ["register:0:8"]]
+ 00b56358 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b56358 ["INT_ADD", "register:40f0:8", ["const:b56358:8", "const:4:8"]]
+ 00b56358 ["CALLIND", null, ["register:0:8"]]
- 00b560d4 bytes 20013fd6
+ 00b56358 bytes 20013fd6
- 00b560f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b560f0 ["INT_ADD", "register:40f0:8", ["const:b560f0:8", "const:4:8"]]
- 00b560f0 ["CALLIND", null, ["register:0:8"]]
+ 00b56374 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b56374 ["INT_ADD", "register:40f0:8", ["const:b56374:8", "const:4:8"]]
+ 00b56374 ["CALLIND", null, ["register:0:8"]]
- 00b560f0 bytes 00013fd6
+ 00b56374 bytes 00013fd6
- 00b560fc ["INT_ADD", "register:40f0:8", ["const:b560fc:8", "const:4:8"]]
- 00b560fc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b56380 ["INT_ADD", "register:40f0:8", ["const:b56380:8", "const:4:8"]]
+ 00b56380 ["CALL", null, ["callee:00c591c0:8"]]
- 00b560fc bytes 8d0b0494
+ 00b56380 bytes 900b0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-42a8caceaa2f59352cb1f5f366ea23f8"></a>

### [`00b56210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56210.md) → [`00b56494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56494.md) _ZN8firebase4util20JFloatArrayToVariantEP7_JNIEnvP12_jfloatArray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c4f0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c780.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b56254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56210.md#insn-00b56254) · [`00b56270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56210.md#insn-00b56270) · [`00b5627c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56210.md#insn-00b5627c)
- 新版 [`00b564d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56494.md#insn-00b564d8) · [`00b564f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56494.md#insn-00b564f4) · [`00b56500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56494.md#insn-00b56500)

~~~diff
- 00b56254 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b56254 ["INT_ADD", "register:40f0:8", ["const:b56254:8", "const:4:8"]]
- 00b56254 ["CALLIND", null, ["register:0:8"]]
+ 00b564d8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b564d8 ["INT_ADD", "register:40f0:8", ["const:b564d8:8", "const:4:8"]]
+ 00b564d8 ["CALLIND", null, ["register:0:8"]]
- 00b56254 bytes 20013fd6
+ 00b564d8 bytes 20013fd6
- 00b56270 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56270 ["INT_ADD", "register:40f0:8", ["const:b56270:8", "const:4:8"]]
- 00b56270 ["CALLIND", null, ["register:0:8"]]
+ 00b564f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b564f4 ["INT_ADD", "register:40f0:8", ["const:b564f4:8", "const:4:8"]]
+ 00b564f4 ["CALLIND", null, ["register:0:8"]]
- 00b56270 bytes 00013fd6
+ 00b564f4 bytes 00013fd6
- 00b5627c ["INT_ADD", "register:40f0:8", ["const:b5627c:8", "const:4:8"]]
- 00b5627c ["CALL", null, ["callee:00c591c0:8"]]
+ 00b56500 ["INT_ADD", "register:40f0:8", ["const:b56500:8", "const:4:8"]]
+ 00b56500 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5627c bytes 2d0b0494
+ 00b56500 bytes 300b0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aef058a266eed295cfdc8a6db1b95fdc"></a>

### [`00b56398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56398.md) → [`00b5661c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5661c.md) _ZN8firebase4util21JDoubleArrayToVariantEP7_JNIEnvP13_jdoubleArray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c520.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7b0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b563d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56398.md#insn-00b563d8) · [`00b563f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56398.md#insn-00b563f4) · [`00b56400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56398.md#insn-00b56400)
- 新版 [`00b5665c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5661c.md#insn-00b5665c) · [`00b56678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5661c.md#insn-00b56678) · [`00b56684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b5661c.md#insn-00b56684)

~~~diff
- 00b563d8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b563d8 ["INT_ADD", "register:40f0:8", ["const:b563d8:8", "const:4:8"]]
- 00b563d8 ["CALLIND", null, ["register:0:8"]]
+ 00b5665c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b5665c ["INT_ADD", "register:40f0:8", ["const:b5665c:8", "const:4:8"]]
+ 00b5665c ["CALLIND", null, ["register:0:8"]]
- 00b563d8 bytes 20013fd6
+ 00b5665c bytes 20013fd6
- 00b563f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b563f4 ["INT_ADD", "register:40f0:8", ["const:b563f4:8", "const:4:8"]]
- 00b563f4 ["CALLIND", null, ["register:0:8"]]
+ 00b56678 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b56678 ["INT_ADD", "register:40f0:8", ["const:b56678:8", "const:4:8"]]
+ 00b56678 ["CALLIND", null, ["register:0:8"]]
- 00b563f4 bytes 00013fd6
+ 00b56678 bytes 00013fd6
- 00b56400 ["INT_ADD", "register:40f0:8", ["const:b56400:8", "const:4:8"]]
- 00b56400 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b56684 ["INT_ADD", "register:40f0:8", ["const:b56684:8", "const:4:8"]]
+ 00b56684 ["CALL", null, ["callee:00c591c0:8"]]
- 00b56400 bytes cc0a0494
+ 00b56684 bytes cf0a0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62d2104999cf952d06e6216e4917635d"></a>

### [`00b56514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56514.md) → [`00b56798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56798.md) _ZN8firebase4util21JObjectArrayToVariantEP7_JNIEnvP13_jobjectArray

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c530.md) · 呼出先 7件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c4b0.md)
- 新版 呼出元 1件 [`00c5c7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7c0.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b56554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56514.md#insn-00b56554) · [`00b56564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56514.md#insn-00b56564) · [`00b56578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56514.md#insn-00b56578)
- 新版 [`00b567d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56798.md#insn-00b567d8) · [`00b567e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56798.md#insn-00b567e8) · [`00b567fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56798.md#insn-00b567fc)

~~~diff
- 00b56554 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b56554 ["INT_ADD", "register:40f0:8", ["const:b56554:8", "const:4:8"]]
- 00b56554 ["CALLIND", null, ["register:0:8"]]
+ 00b567d8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b567d8 ["INT_ADD", "register:40f0:8", ["const:b567d8:8", "const:4:8"]]
+ 00b567d8 ["CALLIND", null, ["register:0:8"]]
- 00b56554 bytes 20013fd6
+ 00b567d8 bytes 20013fd6
- 00b56564 ["INT_ADD", "register:40f0:8", ["const:b56564:8", "const:4:8"]]
- 00b56564 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b567e8 ["INT_ADD", "register:40f0:8", ["const:b567e8:8", "const:4:8"]]
+ 00b567e8 ["CALL", null, ["callee:00c591c0:8"]]
- 00b56564 bytes 730a0494
+ 00b567e8 bytes 760a0494
- 00b56578 ["INT_ADD", "register:40f0:8", ["const:b56578:8", "const:4:8"]]
- 00b56578 ["CALL", null, ["callee:00c5c960:8"]]
+ 00b567fc ["INT_ADD", "register:40f0:8", ["const:b567fc:8", "const:4:8"]]
+ 00b567fc ["CALL", null, ["callee:00c5c960:8"]]
- 00b56578 bytes 56180494
+ 00b567fc bytes 59180494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-611a9f34bd4681ed0b9a3ad76266cbb4"></a>

### [`00b56aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56aa0.md) → [`00b56d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d24.md) _ZN8firebase4util25ByteBufferToJavaByteArrayEP7_JNIEnvPKhm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b56ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56aa0.md#insn-00b56ac8) · [`00b56aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56aa0.md#insn-00b56aec)
- 新版 [`00b56d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d24.md#insn-00b56d4c) · [`00b56d70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b56/00b56d24.md#insn-00b56d70)

~~~diff
- 00b56ac8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56ac8 ["INT_ADD", "register:40f0:8", ["const:b56ac8:8", "const:4:8"]]
- 00b56ac8 ["CALLIND", null, ["register:0:8"]]
+ 00b56d4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b56d4c ["INT_ADD", "register:40f0:8", ["const:b56d4c:8", "const:4:8"]]
+ 00b56d4c ["CALLIND", null, ["register:0:8"]]
- 00b56ac8 bytes 00013fd6
+ 00b56d4c bytes 00013fd6
- 00b56aec ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56aec ["INT_ADD", "register:40f0:8", ["const:b56aec:8", "const:4:8"]]
- 00b56aec ["CALLIND", null, ["register:0:8"]]
+ 00b56d70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b56d70 ["INT_ADD", "register:40f0:8", ["const:b56d70:8", "const:4:8"]]
+ 00b56d70 ["CALLIND", null, ["register:0:8"]]
- 00b56aec bytes 00013fd6
+ 00b56d70 bytes 00013fd6
~~~


<a id="compare-084c3e4e0818fe9a75bd77f40a8dced7"></a>

### [`00b56e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56e28.md) → [`00b570ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b570ac.md) _ZN8firebase4util20JniByteArrayToVectorEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c510.md) · 呼出先 1件 [`00c5c700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c700.md)
- 新版 呼出元 1件 [`00c5c7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c7a0.md) · 呼出先 1件 [`00c5c990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b56e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56e28.md#insn-00b56e54) · [`00b56e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56e28.md#insn-00b56e68) · [`00b56e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56e28.md#insn-00b56e88)
- 新版 [`00b570d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b570ac.md#insn-00b570d8) · [`00b570ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b570ac.md#insn-00b570ec) · [`00b5710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b570ac.md#insn-00b5710c)

~~~diff
- 00b56e54 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56e54 ["INT_ADD", "register:40f0:8", ["const:b56e54:8", "const:4:8"]]
- 00b56e54 ["CALLIND", null, ["register:0:8"]]
+ 00b570d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b570d8 ["INT_ADD", "register:40f0:8", ["const:b570d8:8", "const:4:8"]]
+ 00b570d8 ["CALLIND", null, ["register:0:8"]]
- 00b56e54 bytes 00013fd6
+ 00b570d8 bytes 00013fd6
- 00b56e68 ["INT_ADD", "register:40f0:8", ["const:b56e68:8", "const:4:8"]]
- 00b56e68 ["CALL", null, ["callee:00c5c990:8"]]
+ 00b570ec ["INT_ADD", "register:40f0:8", ["const:b570ec:8", "const:4:8"]]
+ 00b570ec ["CALL", null, ["callee:00c5c990:8"]]
- 00b56e68 bytes 26160494
+ 00b570ec bytes 29160494
- 00b56e88 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56e88 ["INT_ADD", "register:40f0:8", ["const:b56e88:8", "const:4:8"]]
- 00b56e88 ["CALLIND", null, ["register:0:8"]]
+ 00b5710c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5710c ["INT_ADD", "register:40f0:8", ["const:b5710c:8", "const:4:8"]]
+ 00b5710c ["CALLIND", null, ["register:0:8"]]
- 00b56e88 bytes 00013fd6
+ 00b5710c bytes 00013fd6
~~~


<a id="compare-efd526cae85d085fe5ccd0e46a646a4a"></a>

### [`00b56eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56eac.md) → [`00b57130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57130.md) _ZN8firebase4util22LocalToGlobalReferenceEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b56ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56eac.md#insn-00b56ed0) · [`00b56ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56eac.md#insn-00b56ee8)
- 新版 [`00b57154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57130.md#insn-00b57154) · [`00b5716c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b57130.md#insn-00b5716c)

~~~diff
- 00b56ed0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56ed0 ["INT_ADD", "register:40f0:8", ["const:b56ed0:8", "const:4:8"]]
- 00b56ed0 ["CALLIND", null, ["register:0:8"]]
+ 00b57154 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b57154 ["INT_ADD", "register:40f0:8", ["const:b57154:8", "const:4:8"]]
+ 00b57154 ["CALLIND", null, ["register:0:8"]]
- 00b56ed0 bytes 00013fd6
+ 00b57154 bytes 00013fd6
- 00b56ee8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56ee8 ["INT_ADD", "register:40f0:8", ["const:b56ee8:8", "const:4:8"]]
- 00b56ee8 ["CALLIND", null, ["register:0:8"]]
+ 00b5716c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5716c ["INT_ADD", "register:40f0:8", ["const:b5716c:8", "const:4:8"]]
+ 00b5716c ["CALLIND", null, ["register:0:8"]]
- 00b56ee8 bytes 00013fd6
+ 00b5716c bytes 00013fd6
~~~


<a id="compare-160d69b31e28d9d5669ee8924bc0b899"></a>

### [`00b56f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56f08.md) → [`00b5718c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b5718c.md) _ZN8firebase4util15ContinueBuilderEP7_JNIEnvP8_jobjectS4_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b56f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b56/00b56f08.md#insn-00b56f20)
- 新版 [`00b571a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b57/00b5718c.md#insn-00b571a4)

~~~diff
- 00b56f20 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b56f20 ["INT_ADD", "register:40f0:8", ["const:b56f20:8", "const:4:8"]]
- 00b56f20 ["CALLIND", null, ["register:0:8"]]
+ 00b571a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b571a4 ["INT_ADD", "register:40f0:8", ["const:b571a4:8", "const:4:8"]]
+ 00b571a4 ["CALLIND", null, ["register:0:8"]]
- 00b56f20 bytes 00013fd6
+ 00b571a4 bytes 00013fd6
~~~


<a id="compare-7f078c1b9a1cd78a70a5ba1d2bffa33b"></a>

### [`00b58028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58028.md) → [`00b582ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b582ac.md) _ZNSt6__ndk1plIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_12basic_stringIT_T0_T1_EERKS9_S6_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c710.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9a0.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b58098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58028.md#insn-00b58098) · [`00b580b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58028.md#insn-00b580b8) · [`00b58108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58028.md#insn-00b58108)
- 新版 [`00b5831c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b582ac.md#insn-00b5831c) · [`00b5833c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b582ac.md#insn-00b5833c) · [`00b5838c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b582ac.md#insn-00b5838c)

~~~diff
- 00b58098 ["INT_ADD", "register:40f0:8", ["const:b58098:8", "const:4:8"]]
- 00b58098 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5831c ["INT_ADD", "register:40f0:8", ["const:b5831c:8", "const:4:8"]]
+ 00b5831c ["CALL", null, ["callee:00c591c0:8"]]
- 00b58098 bytes a6030494
+ 00b5831c bytes a9030494
- 00b580b8 ["INT_ADD", "register:40f0:8", ["const:b580b8:8", "const:4:8"]]
- 00b580b8 ["CALL", null, ["callee:00c59330:8"]]
+ 00b5833c ["INT_ADD", "register:40f0:8", ["const:b5833c:8", "const:4:8"]]
+ 00b5833c ["CALL", null, ["callee:00c59330:8"]]
- 00b580b8 bytes fa030494
+ 00b5833c bytes fd030494
- 00b58108 ["INT_ADD", "register:40f0:8", ["const:b58108:8", "const:4:8"]]
- 00b58108 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b5838c ["INT_ADD", "register:40f0:8", ["const:b5838c:8", "const:4:8"]]
+ 00b5838c ["CALL", null, ["callee:00c5bc10:8"]]
- 00b58108 bytes 1e0e0494
+ 00b5838c bytes 210e0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-169101624156e1aa90b75181794f3917"></a>

### [`00b58454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58454.md) → [`00b586d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b586d8.md) _ZN8firebase4util27GetAndClearExceptionMessageEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c010.md) · 呼出先 1件 [`00c5bff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bff0.md)
- 新版 呼出元 1件 [`00c5c2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c2a0.md) · 呼出先 1件 [`00c5c280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c280.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b58474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58454.md#insn-00b58474) · [`00b5848c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58454.md#insn-00b5848c) · [`00b5849c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58454.md#insn-00b5849c)
- 新版 [`00b586f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b586d8.md#insn-00b586f8) · [`00b58710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b586d8.md#insn-00b58710) · [`00b58720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b586d8.md#insn-00b58720)

~~~diff
- 00b58474 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b58474 ["INT_ADD", "register:40f0:8", ["const:b58474:8", "const:4:8"]]
- 00b58474 ["CALLIND", null, ["register:0:8"]]
+ 00b586f8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b586f8 ["INT_ADD", "register:40f0:8", ["const:b586f8:8", "const:4:8"]]
+ 00b586f8 ["CALLIND", null, ["register:0:8"]]
- 00b58474 bytes 20013fd6
+ 00b586f8 bytes 20013fd6
- 00b5848c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5848c ["INT_ADD", "register:40f0:8", ["const:b5848c:8", "const:4:8"]]
- 00b5848c ["CALLIND", null, ["register:0:8"]]
+ 00b58710 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b58710 ["INT_ADD", "register:40f0:8", ["const:b58710:8", "const:4:8"]]
+ 00b58710 ["CALLIND", null, ["register:0:8"]]
- 00b5848c bytes 00013fd6
+ 00b58710 bytes 00013fd6
- 00b5849c ["INT_ADD", "register:40f0:8", ["const:b5849c:8", "const:4:8"]]
- 00b5849c ["CALL", null, ["callee:00c5c280:8"]]
+ 00b58720 ["INT_ADD", "register:40f0:8", ["const:b58720:8", "const:4:8"]]
+ 00b58720 ["CALL", null, ["callee:00c5c280:8"]]
- 00b5849c bytes d50e0494
+ 00b58720 bytes d80e0494
~~~


<a id="compare-88573ce7fecfb934d86707724740f6fc"></a>

### [`00b58930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58930.md) → [`00b58bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58bb4.md) DetachJVMThreads

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b589a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b589a8.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00b58c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58c2c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b58960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58930.md#insn-00b58960) · [`00b58970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58930.md#insn-00b58970) · [`00b58994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58930.md#insn-00b58994)
- 新版 [`00b58be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58bb4.md#insn-00b58be4) · [`00b58bf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58bb4.md#insn-00b58bf4) · [`00b58c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58bb4.md#insn-00b58c18)

~~~diff
- 00b58960 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b58960 ["INT_ADD", "register:40f0:8", ["const:b58960:8", "const:4:8"]]
- 00b58960 ["CALLIND", null, ["register:0:8"]]
+ 00b58be4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b58be4 ["INT_ADD", "register:40f0:8", ["const:b58be4:8", "const:4:8"]]
+ 00b58be4 ["CALLIND", null, ["register:0:8"]]
- 00b58960 bytes 00013fd6
+ 00b58be4 bytes 00013fd6
- 00b58970 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b58970 ["INT_ADD", "register:40f0:8", ["const:b58970:8", "const:4:8"]]
- 00b58970 ["CALLIND", null, ["register:0:8"]]
+ 00b58bf4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b58bf4 ["INT_ADD", "register:40f0:8", ["const:b58bf4:8", "const:4:8"]]
+ 00b58bf4 ["CALLIND", null, ["register:0:8"]]
- 00b58970 bytes 00013fd6
+ 00b58bf4 bytes 00013fd6
- 00b58994 ["INT_ADD", "register:40f0:8", ["const:b58994:8", "const:4:8"]]
- 00b58994 ["CALL", null, ["callee:00c59210:8"]]
+ 00b58c18 ["INT_ADD", "register:40f0:8", ["const:b58c18:8", "const:4:8"]]
+ 00b58c18 ["CALL", null, ["callee:00c59210:8"]]
- 00b58994 bytes 7b010494
+ 00b58c18 bytes 7e010494
~~~


<a id="compare-1b99385b459633f940d853bdbfbaaa3b"></a>

### [`00b58a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58a4c.md) → [`00b58cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cd0.md) _ZN8firebase4util16GetJNIEnvFromAppEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c3e0.md) · 呼出先 3件 [`00c5c120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c120.md) [`00c5c2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c2f0.md) [`00c5c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c300.md)
- 新版 呼出元 1件 [`00c5c670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c670.md) · 呼出先 3件 [`00c5c3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3b0.md) [`00c5c580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c580.md) [`00c5c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c590.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b58a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58a4c.md#insn-00b58a54) · [`00b58a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58a4c.md#insn-00b58a5c)
- 新版 [`00b58cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cd0.md#insn-00b58cd8) · [`00b58ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cd0.md#insn-00b58ce0)

~~~diff
- 00b58a54 ["INT_ADD", "register:40f0:8", ["const:b58a54:8", "const:4:8"]]
- 00b58a54 ["CALL", null, ["callee:00c5c580:8"]]
+ 00b58cd8 ["INT_ADD", "register:40f0:8", ["const:b58cd8:8", "const:4:8"]]
+ 00b58cd8 ["CALL", null, ["callee:00c5c580:8"]]
- 00b58a54 bytes 270e0494
+ 00b58cd8 bytes 2a0e0494
- 00b58a5c ["INT_ADD", "register:40f0:8", ["const:b58a5c:8", "const:4:8"]]
- 00b58a5c ["CALL", null, ["callee:00c5c590:8"]]
+ 00b58ce0 ["INT_ADD", "register:40f0:8", ["const:b58ce0:8", "const:4:8"]]
+ 00b58ce0 ["CALL", null, ["callee:00c5c590:8"]]
- 00b58a5c bytes 290e0494
+ 00b58ce0 bytes 2c0e0494
~~~


<a id="compare-a0355573ed3673b008e44eb1641a9175"></a>

### [`00b58a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58a74.md) → [`00b58cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cf8.md) _ZN8firebase7Variant18set_mutable_stringERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c620.md) · 呼出先 3件 [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b9a0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5c8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8b0.md) · 呼出先 3件 [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc30.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b58ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58a74.md#insn-00b58ab0) · [`00b58ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58a74.md#insn-00b58ad4) · [`00b58ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58a74.md#insn-00b58ae4)
- 新版 [`00b58d34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cf8.md#insn-00b58d34) · [`00b58d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cf8.md#insn-00b58d58) · [`00b58d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58cf8.md#insn-00b58d68)

~~~diff
- 00b58ab0 ["INT_ADD", "register:40f0:8", ["const:b58ab0:8", "const:4:8"]]
- 00b58ab0 ["CALL", null, ["callee:00c5bb60:8"]]
+ 00b58d34 ["INT_ADD", "register:40f0:8", ["const:b58d34:8", "const:4:8"]]
+ 00b58d34 ["CALL", null, ["callee:00c5bb60:8"]]
- 00b58ab0 bytes 880b0494
+ 00b58d34 bytes 8b0b0494
- 00b58ad4 ["INT_ADD", "register:40f0:8", ["const:b58ad4:8", "const:4:8"]]
- 00b58ad4 ["CALL", null, ["callee:00c5bc30:8"]]
+ 00b58d58 ["INT_ADD", "register:40f0:8", ["const:b58d58:8", "const:4:8"]]
+ 00b58d58 ["CALL", null, ["callee:00c5bc30:8"]]
- 00b58ad4 bytes b30b0494
+ 00b58d58 bytes b60b0494
- 00b58ae4 ["INT_ADD", "register:40f0:8", ["const:b58ae4:8", "const:4:8"]]
- 00b58ae4 ["CALL", null, ["callee:00c5bb60:8"]]
+ 00b58d68 ["INT_ADD", "register:40f0:8", ["const:b58d68:8", "const:4:8"]]
+ 00b58d68 ["CALL", null, ["callee:00c5bb60:8"]]
- 00b58ae4 bytes 7b0b0494
+ 00b58d68 bytes 7e0b0494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24211ee8d8459b3c4eca4f2da040411e"></a>

### [`00b58b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58b1c.md) → [`00b58da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58da0.md) _ZNSt6__ndk16__treeINS_12__value_typeIPKcNS_4listIN8firebase4util12CallbackDataENS_9allocatorIS7_EEEEEENS_19__map_value_compareIS3_SB_NS_4le

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6b0.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6b0.md)
- 新版 呼出元 1件 [`00c5c940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c940.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c940.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b58b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58b1c.md#insn-00b58b3c) · [`00b58b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58b1c.md#insn-00b58b48) · [`00b58b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58b1c.md#insn-00b58b80)
- 新版 [`00b58dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58da0.md#insn-00b58dc0) · [`00b58dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58da0.md#insn-00b58dcc) · [`00b58e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58da0.md#insn-00b58e04)

~~~diff
- 00b58b3c ["INT_ADD", "register:40f0:8", ["const:b58b3c:8", "const:4:8"]]
- 00b58b3c ["CALL", null, ["callee:00c5c940:8"]]
+ 00b58dc0 ["INT_ADD", "register:40f0:8", ["const:b58dc0:8", "const:4:8"]]
+ 00b58dc0 ["CALL", null, ["callee:00c5c940:8"]]
- 00b58b3c bytes dd0e0494
+ 00b58dc0 bytes e00e0494
- 00b58b48 ["INT_ADD", "register:40f0:8", ["const:b58b48:8", "const:4:8"]]
- 00b58b48 ["CALL", null, ["callee:00c5c940:8"]]
+ 00b58dcc ["INT_ADD", "register:40f0:8", ["const:b58dcc:8", "const:4:8"]]
+ 00b58dcc ["CALL", null, ["callee:00c5c940:8"]]
- 00b58b48 bytes da0e0494
+ 00b58dcc bytes dd0e0494
- 00b58b80 ["INT_ADD", "register:40f0:8", ["const:b58b80:8", "const:4:8"]]
- 00b58b80 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b58e04 ["INT_ADD", "register:40f0:8", ["const:b58e04:8", "const:4:8"]]
+ 00b58e04 ["CALL", null, ["callee:00c591e0:8"]]
- 00b58b80 bytes f4000494
+ 00b58e04 bytes f7000494
~~~


<a id="compare-c79791ce64258423425bed6f40c5e8d1"></a>

### [`00b58d48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58d48.md) → [`00b58fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58fcc.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b58db4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58d48.md#insn-00b58db4) · [`00b58dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58d48.md#insn-00b58dd4) · [`00b58dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58d48.md#insn-00b58dec)
- 新版 [`00b59038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58fcc.md#insn-00b59038) · [`00b59058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58fcc.md#insn-00b59058) · [`00b59070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b58/00b58fcc.md#insn-00b59070)

~~~diff
- 00b58db4 ["INT_ADD", "register:40f0:8", ["const:b58db4:8", "const:4:8"]]
- 00b58db4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b59038 ["INT_ADD", "register:40f0:8", ["const:b59038:8", "const:4:8"]]
+ 00b59038 ["CALL", null, ["callee:00c591c0:8"]]
- 00b58db4 bytes 5f000494
+ 00b59038 bytes 62000494
- 00b58dd4 ["INT_ADD", "register:40f0:8", ["const:b58dd4:8", "const:4:8"]]
- 00b58dd4 ["CALL", null, ["callee:00c59330:8"]]
+ 00b59058 ["INT_ADD", "register:40f0:8", ["const:b59058:8", "const:4:8"]]
+ 00b59058 ["CALL", null, ["callee:00c59330:8"]]
- 00b58dd4 bytes b3000494
+ 00b59058 bytes b6000494
- 00b58dec ["INT_ADD", "register:40f0:8", ["const:b58dec:8", "const:4:8"]]
- 00b58dec ["CALL", null, ["callee:00c5c470:8"]]
+ 00b59070 ["INT_ADD", "register:40f0:8", ["const:b59070:8", "const:4:8"]]
+ 00b59070 ["CALL", null, ["callee:00c5c470:8"]]
- 00b58dec bytes fd0c0494
+ 00b59070 bytes 000d0494
~~~


<a id="compare-29cab5695a8069f2e7117fe8962191c2"></a>

### [`00b58df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58df0.md) → [`00b59074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59074.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE25__emp

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c690.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c640.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md)
- 新版 呼出元 1件 [`00c5c920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c920.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b58e2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58df0.md#insn-00b58e2c) · [`00b58e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58df0.md#insn-00b58e50) · [`00b58e90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58df0.md#insn-00b58e90)
- 新版 [`00b590b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59074.md#insn-00b590b0) · [`00b590d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59074.md#insn-00b590d4) · [`00b59114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59074.md#insn-00b59114)

~~~diff
- 00b58e2c ["INT_ADD", "register:40f0:8", ["const:b58e2c:8", "const:4:8"]]
- 00b58e2c ["CALL", null, ["callee:00c5c8d0:8"]]
+ 00b590b0 ["INT_ADD", "register:40f0:8", ["const:b590b0:8", "const:4:8"]]
+ 00b590b0 ["CALL", null, ["callee:00c5c8d0:8"]]
- 00b58e2c bytes 050e0494
+ 00b590b0 bytes 080e0494
- 00b58e50 ["INT_ADD", "register:40f0:8", ["const:b58e50:8", "const:4:8"]]
- 00b58e50 ["CALL", null, ["callee:00c5c8d0:8"]]
+ 00b590d4 ["INT_ADD", "register:40f0:8", ["const:b590d4:8", "const:4:8"]]
+ 00b590d4 ["CALL", null, ["callee:00c5c8d0:8"]]
- 00b58e50 bytes fc0d0494
+ 00b590d4 bytes ff0d0494
- 00b58e90 ["INT_ADD", "register:40f0:8", ["const:b58e90:8", "const:4:8"]]
- 00b58e90 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b59114 ["INT_ADD", "register:40f0:8", ["const:b59114:8", "const:4:8"]]
+ 00b59114 ["CALL", null, ["callee:00c591c0:8"]]
- 00b58e90 bytes 28000494
+ 00b59114 bytes 2b000494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8403307e53b73d4241634f198a50f3d2"></a>

### [`00b58f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58f0c.md) → [`00b59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59190.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIRKS6_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6e0.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md)
- 新版 呼出元 1件 [`00c5c970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c970.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b58f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58f0c.md#insn-00b58f8c) · [`00b58fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58f0c.md#insn-00b58fa4) · [`00b59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b58/00b58f0c.md#insn-00b59020)
- 新版 [`00b59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59190.md#insn-00b59210) · [`00b59228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59190.md#insn-00b59228) · [`00b592a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59190.md#insn-00b592a4)

~~~diff
- 00b58f8c ["INT_ADD", "register:40f0:8", ["const:b58f8c:8", "const:4:8"]]
- 00b58f8c ["CALL", null, ["callee:00c591c0:8"]]
+ 00b59210 ["INT_ADD", "register:40f0:8", ["const:b59210:8", "const:4:8"]]
+ 00b59210 ["CALL", null, ["callee:00c591c0:8"]]
- 00b58f8c bytes e9ff0394
+ 00b59210 bytes ecff0394
- 00b58fa4 ["INT_ADD", "register:40f0:8", ["const:b58fa4:8", "const:4:8"]]
- 00b58fa4 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b59228 ["INT_ADD", "register:40f0:8", ["const:b59228:8", "const:4:8"]]
+ 00b59228 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b58fa4 bytes ab0d0494
+ 00b59228 bytes ae0d0494
- 00b59020 ["INT_ADD", "register:40f0:8", ["const:b59020:8", "const:4:8"]]
- 00b59020 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b592a4 ["INT_ADD", "register:40f0:8", ["const:b592a4:8", "const:4:8"]]
+ 00b592a4 ["CALL", null, ["callee:00c591e0:8"]]
- 00b59020 bytes ccff0394
+ 00b592a4 bytes cfff0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-77f4ed8c8a6b69fdde6406e5ad8e375b"></a>

### [`00b5905c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b5905c.md) → [`00b592e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b592e0.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE21__push_back_slow_pathIS6_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6f0.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c980.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b590dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b5905c.md#insn-00b590dc) · [`00b59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b5905c.md#insn-00b59180) · [`00b591b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b5905c.md#insn-00b591b8)
- 新版 [`00b59360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b592e0.md#insn-00b59360) · [`00b59404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b592e0.md#insn-00b59404) · [`00b5943c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b592e0.md#insn-00b5943c)

~~~diff
- 00b590dc ["INT_ADD", "register:40f0:8", ["const:b590dc:8", "const:4:8"]]
- 00b590dc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b59360 ["INT_ADD", "register:40f0:8", ["const:b59360:8", "const:4:8"]]
+ 00b59360 ["CALL", null, ["callee:00c591c0:8"]]
- 00b590dc bytes 95ff0394
+ 00b59360 bytes 98ff0394
- 00b59180 ["INT_ADD", "register:40f0:8", ["const:b59180:8", "const:4:8"]]
- 00b59180 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b59404 ["INT_ADD", "register:40f0:8", ["const:b59404:8", "const:4:8"]]
+ 00b59404 ["CALL", null, ["callee:00c591e0:8"]]
- 00b59180 bytes 74ff0394
+ 00b59404 bytes 77ff0394
- 00b591b8 ["INT_ADD", "register:40f0:8", ["const:b591b8:8", "const:4:8"]]
- 00b591b8 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b5943c ["INT_ADD", "register:40f0:8", ["const:b5943c:8", "const:4:8"]]
+ 00b5943c ["CALL", null, ["callee:00c5c470:8"]]
- 00b591b8 bytes 0a0c0494
+ 00b5943c bytes 0d0c0494
~~~


<a id="compare-986534f1e2208d17e454f75aeee0c525"></a>

### [`00b591bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b591bc.md) → [`00b59440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59440.md) _ZNSt6__ndk16vectorIN8firebase7VariantENS_9allocatorIS2_EEE21__push_back_slow_pathIS2_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6c0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5b8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8d0.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c950.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb60.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b591bc.md#insn-00b59244) · [`00b59268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b591bc.md#insn-00b59268) · [`00b59294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b591bc.md#insn-00b59294)
- 新版 [`00b594c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59440.md#insn-00b594c8) · [`00b594ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59440.md#insn-00b594ec) · [`00b59518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59440.md#insn-00b59518)

~~~diff
- 00b59244 ["INT_ADD", "register:40f0:8", ["const:b59244:8", "const:4:8"]]
- 00b59244 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b594c8 ["INT_ADD", "register:40f0:8", ["const:b594c8:8", "const:4:8"]]
+ 00b594c8 ["CALL", null, ["callee:00c591c0:8"]]
- 00b59244 bytes 3bff0394
+ 00b594c8 bytes 3eff0394
- 00b59268 ["INT_ADD", "register:40f0:8", ["const:b59268:8", "const:4:8"]]
- 00b59268 ["CALL", null, ["callee:00c5bb70:8"]]
+ 00b594ec ["INT_ADD", "register:40f0:8", ["const:b594ec:8", "const:4:8"]]
+ 00b594ec ["CALL", null, ["callee:00c5bb70:8"]]
- 00b59268 bytes 9e090494
+ 00b594ec bytes a1090494
- 00b59294 ["INT_ADD", "register:40f0:8", ["const:b59294:8", "const:4:8"]]
- 00b59294 ["CALL", null, ["callee:00c5bb70:8"]]
+ 00b59518 ["INT_ADD", "register:40f0:8", ["const:b59518:8", "const:4:8"]]
+ 00b59518 ["CALL", null, ["callee:00c5bb70:8"]]
- 00b59294 bytes 93090494
+ 00b59518 bytes 96090494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cff5f404acc462f7935c6a99f4dfac55"></a>

### [`00b59320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59320.md) → [`00b595a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b595a4.md) _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE8__appendEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c700.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5c990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c990.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5939c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59320.md#insn-00b5939c) · [`00b593b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59320.md#insn-00b593b4) · [`00b593d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59320.md#insn-00b593d0)
- 新版 [`00b59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b595a4.md#insn-00b59620) · [`00b59638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b595a4.md#insn-00b59638) · [`00b59654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b595a4.md#insn-00b59654)

~~~diff
- 00b5939c ["INT_ADD", "register:40f0:8", ["const:b5939c:8", "const:4:8"]]
- 00b5939c ["CALL", null, ["callee:00c593c0:8"]]
+ 00b59620 ["INT_ADD", "register:40f0:8", ["const:b59620:8", "const:4:8"]]
+ 00b59620 ["CALL", null, ["callee:00c593c0:8"]]
- 00b5939c bytes 65ff0394
+ 00b59620 bytes 68ff0394
- 00b593b4 ["INT_ADD", "register:40f0:8", ["const:b593b4:8", "const:4:8"]]
- 00b593b4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b59638 ["INT_ADD", "register:40f0:8", ["const:b59638:8", "const:4:8"]]
+ 00b59638 ["CALL", null, ["callee:00c591c0:8"]]
- 00b593b4 bytes dffe0394
+ 00b59638 bytes e2fe0394
- 00b593d0 ["INT_ADD", "register:40f0:8", ["const:b593d0:8", "const:4:8"]]
- 00b593d0 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b59654 ["INT_ADD", "register:40f0:8", ["const:b59654:8", "const:4:8"]]
+ 00b59654 ["CALL", null, ["callee:00c593c0:8"]]
- 00b593d0 bytes 58ff0394
+ 00b59654 bytes 5bff0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02ff7b7088dff666ef4e3ea9d7c5996e"></a>

### [`00b59430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59430.md) → [`00b596b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b596b4.md) _ZNSt6__ndk16__treeINS_12__value_typeIPKcNS_4listIN8firebase4util12CallbackDataENS_9allocatorIS7_EEEEEENS_19__map_value_compareIS3_SB_NS_4le

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6a0.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c670.md)
- 新版 呼出元 1件 [`00c5c930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c930.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b594ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59430.md#insn-00b594ac) · [`00b594e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59430.md#insn-00b594e4) · [`00b594f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59430.md#insn-00b594f8)
- 新版 [`00b59730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b596b4.md#insn-00b59730) · [`00b59768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b596b4.md#insn-00b59768) · [`00b5977c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b596b4.md#insn-00b5977c)

~~~diff
- 00b594ac ["INT_ADD", "register:40f0:8", ["const:b594ac:8", "const:4:8"]]
- 00b594ac ["CALL", null, ["callee:00c5c900:8"]]
+ 00b59730 ["INT_ADD", "register:40f0:8", ["const:b59730:8", "const:4:8"]]
+ 00b59730 ["CALL", null, ["callee:00c5c900:8"]]
- 00b594ac bytes 710c0494
+ 00b59730 bytes 740c0494
- 00b594e4 ["INT_ADD", "register:40f0:8", ["const:b594e4:8", "const:4:8"]]
- 00b594e4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b59768 ["INT_ADD", "register:40f0:8", ["const:b59768:8", "const:4:8"]]
+ 00b59768 ["CALL", null, ["callee:00c591e0:8"]]
- 00b594e4 bytes 9bfe0394
+ 00b59768 bytes 9efe0394
- 00b594f8 ["INT_ADD", "register:40f0:8", ["const:b594f8:8", "const:4:8"]]
- 00b594f8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b5977c ["INT_ADD", "register:40f0:8", ["const:b5977c:8", "const:4:8"]]
+ 00b5977c ["CALL", null, ["callee:00c591e0:8"]]
- 00b594f8 bytes 96fe0394
+ 00b5977c bytes 99fe0394
~~~


<a id="compare-da4d061488de5a131c110d99398a3ccc"></a>

### [`00b598c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b598c0.md) → [`00b59b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59b44.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) · 呼出先 2件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c140.md)
- 新版 呼出元 1件 [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) · 呼出先 2件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b598c0.md#insn-00b59924) · [`00b5994c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b598c0.md#insn-00b5994c)
- 新版 [`00b59ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59b44.md#insn-00b59ba8) · [`00b59bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59b44.md#insn-00b59bd0)

~~~diff
- 00b59924 ["INT_ADD", "register:40f0:8", ["const:b59924:8", "const:4:8"]]
- 00b59924 ["CALL", null, ["callee:00c5c3d0:8"]]
+ 00b59ba8 ["INT_ADD", "register:40f0:8", ["const:b59ba8:8", "const:4:8"]]
+ 00b59ba8 ["CALL", null, ["callee:00c5c3d0:8"]]
- 00b59924 bytes 070a0494
+ 00b59ba8 bytes 0a0a0494
- 00b5994c ["INT_ADD", "register:40f0:8", ["const:b5994c:8", "const:4:8"]]
- 00b5994c ["CALL", null, ["callee:00c59330:8"]]
+ 00b59bd0 ["INT_ADD", "register:40f0:8", ["const:b59bd0:8", "const:4:8"]]
+ 00b59bd0 ["CALL", null, ["callee:00c59330:8"]]
- 00b5994c bytes d5fd0394
+ 00b59bd0 bytes d8fd0394
~~~


<a id="compare-d96574ba7a5f28ff03391cc8b758a54a"></a>

### [`00b59984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59984.md) → [`00b59c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59c08.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE9__grow_byEmmmmmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59984.md#insn-00b59a20) · [`00b59a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59984.md#insn-00b59a38) · [`00b59a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59984.md#insn-00b59a58)
- 新版 [`00b59ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59c08.md#insn-00b59ca4) · [`00b59cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59c08.md#insn-00b59cbc) · [`00b59cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59c08.md#insn-00b59cdc)

~~~diff
- 00b59a20 ["INT_ADD", "register:40f0:8", ["const:b59a20:8", "const:4:8"]]
- 00b59a20 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b59ca4 ["INT_ADD", "register:40f0:8", ["const:b59ca4:8", "const:4:8"]]
+ 00b59ca4 ["CALL", null, ["callee:00c591c0:8"]]
- 00b59a20 bytes 44fd0394
+ 00b59ca4 bytes 47fd0394
- 00b59a38 ["INT_ADD", "register:40f0:8", ["const:b59a38:8", "const:4:8"]]
- 00b59a38 ["CALL", null, ["callee:00c59330:8"]]
+ 00b59cbc ["INT_ADD", "register:40f0:8", ["const:b59cbc:8", "const:4:8"]]
+ 00b59cbc ["CALL", null, ["callee:00c59330:8"]]
- 00b59a38 bytes 9afd0394
+ 00b59cbc bytes 9dfd0394
- 00b59a58 ["INT_ADD", "register:40f0:8", ["const:b59a58:8", "const:4:8"]]
- 00b59a58 ["CALL", null, ["callee:00c59330:8"]]
+ 00b59cdc ["INT_ADD", "register:40f0:8", ["const:b59cdc:8", "const:4:8"]]
+ 00b59cdc ["CALL", null, ["callee:00c59330:8"]]
- 00b59a58 bytes 92fd0394
+ 00b59cdc bytes 95fd0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-727be3c6781bceba7ff0dd6d46880738"></a>

### [`00b59b80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59b80.md) → [`00b59e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59e04.md) _ZN8firebase8internal16JObjectReferenceC1EP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c230.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4c0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59b80.md#insn-00b59bb8) · [`00b59be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59b80.md#insn-00b59be4)
- 新版 [`00b59e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59e04.md#insn-00b59e3c) · [`00b59e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59e04.md#insn-00b59e68)

~~~diff
- 00b59bb8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00b59bb8 ["INT_ADD", "register:40f0:8", ["const:b59bb8:8", "const:4:8"]]
- 00b59bb8 ["CALLIND", null, ["register:0:8"]]
+ 00b59e3c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b59e3c ["INT_ADD", "register:40f0:8", ["const:b59e3c:8", "const:4:8"]]
+ 00b59e3c ["CALLIND", null, ["register:0:8"]]
- 00b59bb8 bytes 20013fd6
+ 00b59e3c bytes 20013fd6
- 00b59be4 ["INT_ADD", "register:40f0:8", ["const:b59be4:8", "const:4:8"]]
- 00b59be4 ["CALL", null, ["callee:00c59210:8"]]
+ 00b59e68 ["INT_ADD", "register:40f0:8", ["const:b59e68:8", "const:4:8"]]
+ 00b59e68 ["CALL", null, ["callee:00c59210:8"]]
- 00b59be4 bytes e7fc0394
+ 00b59e68 bytes eafc0394
~~~


<a id="compare-be49352103673031da48bc116cfd9175"></a>

### [`00b59be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59be8.md) → [`00b59e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59e6c.md) _ZN8firebase8internal16JObjectReference9GetJavaVMEP7_JNIEnv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59be8.md#insn-00b59c14) · [`00b59c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59be8.md#insn-00b59c3c)
- 新版 [`00b59e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59e6c.md#insn-00b59e98) · [`00b59ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59e6c.md#insn-00b59ec0)

~~~diff
- 00b59c14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59c14 ["INT_ADD", "register:40f0:8", ["const:b59c14:8", "const:4:8"]]
- 00b59c14 ["CALLIND", null, ["register:0:8"]]
+ 00b59e98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b59e98 ["INT_ADD", "register:40f0:8", ["const:b59e98:8", "const:4:8"]]
+ 00b59e98 ["CALLIND", null, ["register:0:8"]]
- 00b59c14 bytes 00013fd6
+ 00b59e98 bytes 00013fd6
- 00b59c3c ["INT_ADD", "register:40f0:8", ["const:b59c3c:8", "const:4:8"]]
- 00b59c3c ["CALL", null, ["callee:00c59210:8"]]
+ 00b59ec0 ["INT_ADD", "register:40f0:8", ["const:b59ec0:8", "const:4:8"]]
+ 00b59ec0 ["CALL", null, ["callee:00c59210:8"]]
- 00b59c3c bytes d1fc0394
+ 00b59ec0 bytes d4fc0394
~~~


<a id="compare-a6c087e00070523c966b12e5b381ada6"></a>

### [`00b59c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59c40.md) → [`00b59ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59ec4.md) _ZN8firebase8internal16JObjectReferenceC2EP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59c40.md#insn-00b59c80) · [`00b59ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59c40.md#insn-00b59ca0) · [`00b59ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59c40.md#insn-00b59ccc)
- 新版 [`00b59f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59ec4.md#insn-00b59f04) · [`00b59f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59ec4.md#insn-00b59f24) · [`00b59f50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59ec4.md#insn-00b59f50)

~~~diff
- 00b59c80 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59c80 ["INT_ADD", "register:40f0:8", ["const:b59c80:8", "const:4:8"]]
- 00b59c80 ["CALLIND", null, ["register:0:8"]]
+ 00b59f04 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b59f04 ["INT_ADD", "register:40f0:8", ["const:b59f04:8", "const:4:8"]]
+ 00b59f04 ["CALLIND", null, ["register:0:8"]]
- 00b59c80 bytes 00013fd6
+ 00b59f04 bytes 00013fd6
- 00b59ca0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59ca0 ["INT_ADD", "register:40f0:8", ["const:b59ca0:8", "const:4:8"]]
- 00b59ca0 ["CALLIND", null, ["register:0:8"]]
+ 00b59f24 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b59f24 ["INT_ADD", "register:40f0:8", ["const:b59f24:8", "const:4:8"]]
+ 00b59f24 ["CALLIND", null, ["register:0:8"]]
- 00b59ca0 bytes 00013fd6
+ 00b59f24 bytes 00013fd6
- 00b59ccc ["INT_ADD", "register:40f0:8", ["const:b59ccc:8", "const:4:8"]]
- 00b59ccc ["CALL", null, ["callee:00c59210:8"]]
+ 00b59f50 ["INT_ADD", "register:40f0:8", ["const:b59f50:8", "const:4:8"]]
+ 00b59f50 ["CALL", null, ["callee:00c59210:8"]]
- 00b59ccc bytes adfc0394
+ 00b59f50 bytes b0fc0394
~~~


<a id="compare-a5941a4cca8f046da04ae42e2a73db04"></a>

### [`00b59cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59cd0.md) → [`00b59f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59f54.md) _ZN8firebase8internal16JObjectReference10InitializeEP7_JavaVMP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59cd0.md#insn-00b59cf8)
- 新版 [`00b59f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59f54.md#insn-00b59f7c)

~~~diff
- 00b59cf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59cf8 ["INT_ADD", "register:40f0:8", ["const:b59cf8:8", "const:4:8"]]
- 00b59cf8 ["CALLIND", null, ["register:0:8"]]
+ 00b59f7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b59f7c ["INT_ADD", "register:40f0:8", ["const:b59f7c:8", "const:4:8"]]
+ 00b59f7c ["CALLIND", null, ["register:0:8"]]
- 00b59cf8 bytes 00013fd6
+ 00b59f7c bytes 00013fd6
~~~


<a id="compare-cb2ca5ef1217a9236a47792264ef6d41"></a>

### [`00b59d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59d0c.md) → [`00b59f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59f90.md) _ZN8firebase8internal16JObjectReferenceC2ERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c240.md) · 呼出先 1件 [`00c5c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c460.md)
- 新版 呼出元 1件 [`00c5c4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4d0.md) · 呼出先 1件 [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59d0c.md#insn-00b59d30) · [`00b59d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59d0c.md#insn-00b59d50)
- 新版 [`00b59fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59f90.md#insn-00b59fb4) · [`00b59fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b59/00b59f90.md#insn-00b59fd4)

~~~diff
- 00b59d30 ["INT_ADD", "register:40f0:8", ["const:b59d30:8", "const:4:8"]]
- 00b59d30 ["CALL", null, ["callee:00c5c6f0:8"]]
+ 00b59fb4 ["INT_ADD", "register:40f0:8", ["const:b59fb4:8", "const:4:8"]]
+ 00b59fb4 ["CALL", null, ["callee:00c5c6f0:8"]]
- 00b59d30 bytes cc090494
+ 00b59fb4 bytes cf090494
- 00b59d50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59d50 ["INT_ADD", "register:40f0:8", ["const:b59d50:8", "const:4:8"]]
- 00b59d50 ["CALLIND", null, ["register:0:8"]]
+ 00b59fd4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b59fd4 ["INT_ADD", "register:40f0:8", ["const:b59fd4:8", "const:4:8"]]
+ 00b59fd4 ["CALLIND", null, ["register:0:8"]]
- 00b59d50 bytes 00013fd6
+ 00b59fd4 bytes 00013fd6
~~~


<a id="compare-5037c08f6a602aaad1e95278249fb593"></a>

### [`00b59d98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59d98.md) → [`00b5a01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a01c.md) _ZN8firebase8internal16JObjectReferenceD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c5c250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c250.md) [`00c5c260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c260.md) · 呼出先 1件 [`00c5c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c460.md)
- 新版 呼出元 2件 [`00c5c4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4e0.md) [`00c5c4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4f0.md) · 呼出先 1件 [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59d98.md#insn-00b59db0) · [`00b59dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59d98.md#insn-00b59dc8)
- 新版 [`00b5a034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a01c.md#insn-00b5a034) · [`00b5a04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a01c.md#insn-00b5a04c)

~~~diff
- 00b59db0 ["INT_ADD", "register:40f0:8", ["const:b59db0:8", "const:4:8"]]
- 00b59db0 ["CALL", null, ["callee:00c5c6f0:8"]]
+ 00b5a034 ["INT_ADD", "register:40f0:8", ["const:b5a034:8", "const:4:8"]]
+ 00b5a034 ["CALL", null, ["callee:00c5c6f0:8"]]
- 00b59db0 bytes ac090494
+ 00b5a034 bytes af090494
- 00b59dc8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59dc8 ["INT_ADD", "register:40f0:8", ["const:b59dc8:8", "const:4:8"]]
- 00b59dc8 ["CALLIND", null, ["register:0:8"]]
+ 00b5a04c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a04c ["INT_ADD", "register:40f0:8", ["const:b5a04c:8", "const:4:8"]]
+ 00b5a04c ["CALLIND", null, ["register:0:8"]]
- 00b59dc8 bytes 00013fd6
+ 00b5a04c bytes 00013fd6
~~~


<a id="compare-b05ae334f45d9b9faf641ab36b5b4794"></a>

### [`00b59ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59ddc.md) → [`00b5a060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a060.md) _ZN8firebase8internal16JObjectReference3SetEP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c220.md) · 呼出先 1件 [`00c5c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c460.md)
- 新版 呼出元 1件 [`00c5c4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4b0.md) · 呼出先 1件 [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59dfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59ddc.md#insn-00b59dfc) · [`00b59e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59ddc.md#insn-00b59e1c) · [`00b59e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59ddc.md#insn-00b59e48)
- 新版 [`00b5a080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a060.md#insn-00b5a080) · [`00b5a0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a060.md#insn-00b5a0a0) · [`00b5a0cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a060.md#insn-00b5a0cc)

~~~diff
- 00b59dfc ["INT_ADD", "register:40f0:8", ["const:b59dfc:8", "const:4:8"]]
- 00b59dfc ["CALL", null, ["callee:00c5c6f0:8"]]
+ 00b5a080 ["INT_ADD", "register:40f0:8", ["const:b5a080:8", "const:4:8"]]
+ 00b5a080 ["CALL", null, ["callee:00c5c6f0:8"]]
- 00b59dfc bytes 99090494
+ 00b5a080 bytes 9c090494
- 00b59e1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59e1c ["INT_ADD", "register:40f0:8", ["const:b59e1c:8", "const:4:8"]]
- 00b59e1c ["CALLIND", null, ["register:0:8"]]
+ 00b5a0a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a0a0 ["INT_ADD", "register:40f0:8", ["const:b5a0a0:8", "const:4:8"]]
+ 00b5a0a0 ["CALLIND", null, ["register:0:8"]]
- 00b59e1c bytes 00013fd6
+ 00b5a0a0 bytes 00013fd6
- 00b59e48 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59e48 ["INT_ADD", "register:40f0:8", ["const:b59e48:8", "const:4:8"]]
- 00b59e48 ["CALLIND", null, ["register:0:8"]]
+ 00b5a0cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a0cc ["INT_ADD", "register:40f0:8", ["const:b5a0cc:8", "const:4:8"]]
+ 00b5a0cc ["CALLIND", null, ["register:0:8"]]
- 00b59e48 bytes 00013fd6
+ 00b5a0cc bytes 00013fd6
~~~


<a id="compare-3bbdd67e25db95dc8a6b34ec5fb18e57"></a>

### [`00b59e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59e60.md) → [`00b5a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a0e4.md) _ZN8firebase8internal16JObjectReferenceaSERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c460.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59e60.md#insn-00b59e94) · [`00b59eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59e60.md#insn-00b59eb8) · [`00b59ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59e60.md#insn-00b59ee0)
- 新版 [`00b5a118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a0e4.md#insn-00b5a118) · [`00b5a13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a0e4.md#insn-00b5a13c) · [`00b5a164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a0e4.md#insn-00b5a164)

~~~diff
- 00b59e94 ["INT_ADD", "register:40f0:8", ["const:b59e94:8", "const:4:8"]]
- 00b59e94 ["CALL", null, ["callee:00c5c6f0:8"]]
+ 00b5a118 ["INT_ADD", "register:40f0:8", ["const:b5a118:8", "const:4:8"]]
+ 00b5a118 ["CALL", null, ["callee:00c5c6f0:8"]]
- 00b59e94 bytes 73090494
+ 00b5a118 bytes 76090494
- 00b59eb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59eb8 ["INT_ADD", "register:40f0:8", ["const:b59eb8:8", "const:4:8"]]
- 00b59eb8 ["CALLIND", null, ["register:0:8"]]
+ 00b5a13c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a13c ["INT_ADD", "register:40f0:8", ["const:b5a13c:8", "const:4:8"]]
+ 00b5a13c ["CALLIND", null, ["register:0:8"]]
- 00b59eb8 bytes 00013fd6
+ 00b5a13c bytes 00013fd6
- 00b59ee0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59ee0 ["INT_ADD", "register:40f0:8", ["const:b59ee0:8", "const:4:8"]]
- 00b59ee0 ["CALLIND", null, ["register:0:8"]]
+ 00b5a164 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a164 ["INT_ADD", "register:40f0:8", ["const:b5a164:8", "const:4:8"]]
+ 00b5a164 ["CALLIND", null, ["register:0:8"]]
- 00b59ee0 bytes 00013fd6
+ 00b5a164 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-55e1f6b4f07a345129182d05973a7ef7"></a>

### [`00b59f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59f34.md) → [`00b5a1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a1b8.md) _ZN8firebase8internal16JObjectReference3SetEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59f34.md#insn-00b59f78) · [`00b59f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59f34.md#insn-00b59f94) · [`00b59fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59f34.md#insn-00b59fb4)
- 新版 [`00b5a1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a1b8.md#insn-00b5a1fc) · [`00b5a218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a1b8.md#insn-00b5a218) · [`00b5a238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a1b8.md#insn-00b5a238)

~~~diff
- 00b59f78 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59f78 ["INT_ADD", "register:40f0:8", ["const:b59f78:8", "const:4:8"]]
- 00b59f78 ["CALLIND", null, ["register:0:8"]]
+ 00b5a1fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a1fc ["INT_ADD", "register:40f0:8", ["const:b5a1fc:8", "const:4:8"]]
+ 00b5a1fc ["CALLIND", null, ["register:0:8"]]
- 00b59f78 bytes 00013fd6
+ 00b5a1fc bytes 00013fd6
- 00b59f94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59f94 ["INT_ADD", "register:40f0:8", ["const:b59f94:8", "const:4:8"]]
- 00b59f94 ["CALLIND", null, ["register:0:8"]]
+ 00b5a218 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a218 ["INT_ADD", "register:40f0:8", ["const:b5a218:8", "const:4:8"]]
+ 00b5a218 ["CALLIND", null, ["register:0:8"]]
- 00b59f94 bytes 00013fd6
+ 00b5a218 bytes 00013fd6
- 00b59fb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b59fb4 ["INT_ADD", "register:40f0:8", ["const:b59fb4:8", "const:4:8"]]
- 00b59fb4 ["CALLIND", null, ["register:0:8"]]
+ 00b5a238 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a238 ["INT_ADD", "register:40f0:8", ["const:b5a238:8", "const:4:8"]]
+ 00b5a238 ["CALLIND", null, ["register:0:8"]]
- 00b59fb4 bytes 00013fd6
+ 00b5a238 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a1ae92779850bde30eca6396aa12e557"></a>

### [`00b59fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59fe4.md) → [`00b5a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a268.md) _ZNK8firebase8internal16JObjectReference11GetLocalRefEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c270.md) · 呼出先 1件 [`00c5c460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c460.md)
- 新版 呼出元 1件 [`00c5c500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c500.md) · 呼出先 1件 [`00c5c6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b59ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b59/00b59fe4.md#insn-00b59ffc)
- 新版 [`00b5a280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a268.md#insn-00b5a280)

~~~diff
- 00b59ffc ["INT_ADD", "register:40f0:8", ["const:b59ffc:8", "const:4:8"]]
- 00b59ffc ["CALL", null, ["callee:00c5c6f0:8"]]
+ 00b5a280 ["INT_ADD", "register:40f0:8", ["const:b5a280:8", "const:4:8"]]
+ 00b5a280 ["CALL", null, ["callee:00c5c6f0:8"]]
- 00b59ffc bytes 19090494
+ 00b5a280 bytes 1c090494
~~~


<a id="compare-5dc9ac7cc507126accf187ba1fdf74ba"></a>

### [`00b5a030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a030.md) → [`00b5a2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a2b4.md) _ZN8firebase8internal16JObjectReference18FromLocalReferenceEP7_JNIEnvP8_jobject

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5c210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c210.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00c5c4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c4a0.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5a06c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a030.md#insn-00b5a06c) · [`00b5a08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a030.md#insn-00b5a08c) · [`00b5a0a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5a030.md#insn-00b5a0a4)
- 新版 [`00b5a2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a2b4.md#insn-00b5a2f0) · [`00b5a310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a2b4.md#insn-00b5a310) · [`00b5a328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5a2b4.md#insn-00b5a328)

~~~diff
- 00b5a06c ["COPY", "register:0:8", ["register:4048:8"]]
- 00b5a06c ["INT_ADD", "register:40f0:8", ["const:b5a06c:8", "const:4:8"]]
- 00b5a06c ["CALLIND", null, ["register:0:8"]]
+ 00b5a2f0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00b5a2f0 ["INT_ADD", "register:40f0:8", ["const:b5a2f0:8", "const:4:8"]]
+ 00b5a2f0 ["CALLIND", null, ["register:0:8"]]
- 00b5a06c bytes 20013fd6
+ 00b5a2f0 bytes 20013fd6
- 00b5a08c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5a08c ["INT_ADD", "register:40f0:8", ["const:b5a08c:8", "const:4:8"]]
- 00b5a08c ["CALLIND", null, ["register:0:8"]]
+ 00b5a310 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a310 ["INT_ADD", "register:40f0:8", ["const:b5a310:8", "const:4:8"]]
+ 00b5a310 ["CALLIND", null, ["register:0:8"]]
- 00b5a08c bytes 00013fd6
+ 00b5a310 bytes 00013fd6
- 00b5a0a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5a0a4 ["INT_ADD", "register:40f0:8", ["const:b5a0a4:8", "const:4:8"]]
- 00b5a0a4 ["CALLIND", null, ["register:0:8"]]
+ 00b5a328 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5a328 ["INT_ADD", "register:40f0:8", ["const:b5a328:8", "const:4:8"]]
+ 00b5a328 ["CALLIND", null, ["register:0:8"]]
- 00b5a0a4 bytes 00013fd6
+ 00b5a328 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e13e1864caef2c2952b0526ca5282274"></a>

### [`00b5b168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b168.md) → [`00b5b3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md) _ZN8firebase10app_common15LibraryRegistry15UpdateUserAgentEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c7b0.md) · 呼出先 5件 [`00b5bc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5c890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c890.md)
- 新版 呼出元 1件 [`00c5ca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ca40.md) · 呼出先 5件 [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5b1f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b168.md#insn-00b5b1f8) · [`00b5b21c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b168.md#insn-00b5b21c) · [`00b5b244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b168.md#insn-00b5b244)
- 新版 [`00b5b47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md#insn-00b5b47c) · [`00b5b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md#insn-00b5b4a0) · [`00b5b4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md#insn-00b5b4c8)

~~~diff
- 00b5b1f8 ["INT_ADD", "register:40f0:8", ["const:b5b1f8:8", "const:4:8"]]
- 00b5b1f8 ["CALL", null, ["callee:00b5bec8:8"]]
+ 00b5b47c ["INT_ADD", "register:40f0:8", ["const:b5b47c:8", "const:4:8"]]
+ 00b5b47c ["CALL", null, ["callee:00b5bec8:8"]]
- 00b5b1f8 bytes 93020094
+ 00b5b47c bytes 93020094
- 00b5b21c ["INT_ADD", "register:40f0:8", ["const:b5b21c:8", "const:4:8"]]
- 00b5b21c ["CALL", null, ["callee:00c592b0:8"]]
+ 00b5b4a0 ["INT_ADD", "register:40f0:8", ["const:b5b4a0:8", "const:4:8"]]
+ 00b5b4a0 ["CALL", null, ["callee:00c592b0:8"]]
- 00b5b21c bytes 81f70394
+ 00b5b4a0 bytes 84f70394
- 00b5b244 ["INT_ADD", "register:40f0:8", ["const:b5b244:8", "const:4:8"]]
- 00b5b244 ["CALL", null, ["callee:00c592b0:8"]]
+ 00b5b4c8 ["INT_ADD", "register:40f0:8", ["const:b5b4c8:8", "const:4:8"]]
+ 00b5b4c8 ["CALL", null, ["callee:00c592b0:8"]]
- 00b5b244 bytes 77f70394
+ 00b5b4c8 bytes 7af70394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8327dd29fb3378a6405060cc5b367423"></a>

### [`00b5bc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md) → [`00b5bec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md) FUN_00b5bec8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`00b5b168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5b168.md) [`00b5e6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e6c8.md) [`00b5e78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5e/00b5e78c.md) [`00b72e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72e44.md) [`00b73fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73fec.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 9件 [`00b5b3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5b3ec.md) [`00b5e94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5e94c.md) [`00b5ea10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5e/00b5ea10.md) [`00b730c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b73/00b730c8.md) [`00b74270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b74270.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5bc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md#insn-00b5bc80) · [`00b5bc98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md#insn-00b5bc98) · [`00b5bcd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bc44.md#insn-00b5bcd8)
- 新版 [`00b5bf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md#insn-00b5bf04) · [`00b5bf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md#insn-00b5bf1c) · [`00b5bf5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bec8.md#insn-00b5bf5c)

~~~diff
- 00b5bc80 ["INT_ADD", "register:40f0:8", ["const:b5bc80:8", "const:4:8"]]
- 00b5bc80 ["CALL", null, ["callee:00c59310:8"]]
+ 00b5bf04 ["INT_ADD", "register:40f0:8", ["const:b5bf04:8", "const:4:8"]]
+ 00b5bf04 ["CALL", null, ["callee:00c59310:8"]]
- 00b5bc80 bytes 00f50394
+ 00b5bf04 bytes 03f50394
- 00b5bc98 ["INT_ADD", "register:40f0:8", ["const:b5bc98:8", "const:4:8"]]
- 00b5bc98 ["CALL", null, ["callee:00c59310:8"]]
+ 00b5bf1c ["INT_ADD", "register:40f0:8", ["const:b5bf1c:8", "const:4:8"]]
+ 00b5bf1c ["CALL", null, ["callee:00c59310:8"]]
- 00b5bc98 bytes faf40394
+ 00b5bf1c bytes fdf40394
- 00b5bcd8 ["INT_ADD", "register:40f0:8", ["const:b5bcd8:8", "const:4:8"]]
- 00b5bcd8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5bf5c ["INT_ADD", "register:40f0:8", ["const:b5bf5c:8", "const:4:8"]]
+ 00b5bf5c ["CALL", null, ["callee:00c591c0:8"]]
- 00b5bcd8 bytes 96f40394
+ 00b5bf5c bytes 99f40394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9459f6b4c94c71d9f6016afddd5bf4c9"></a>

### [`00b5bd2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bd2c.md) → [`00b5bfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bfb0.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEC2ERKS5_mmRKS4_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c890.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb20.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5bdac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bd2c.md#insn-00b5bdac) · [`00b5bdcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bd2c.md#insn-00b5bdcc) · [`00b5bde8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bd2c.md#insn-00b5bde8)
- 新版 [`00b5c030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bfb0.md#insn-00b5c030) · [`00b5c050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bfb0.md#insn-00b5c050) · [`00b5c06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5b/00b5bfb0.md#insn-00b5c06c)

~~~diff
- 00b5bdac ["INT_ADD", "register:40f0:8", ["const:b5bdac:8", "const:4:8"]]
- 00b5bdac ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5c030 ["INT_ADD", "register:40f0:8", ["const:b5c030:8", "const:4:8"]]
+ 00b5c030 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5bdac bytes 61f40394
+ 00b5c030 bytes 64f40394
- 00b5bdcc ["INT_ADD", "register:40f0:8", ["const:b5bdcc:8", "const:4:8"]]
- 00b5bdcc ["CALL", null, ["callee:00c59330:8"]]
+ 00b5c050 ["INT_ADD", "register:40f0:8", ["const:b5c050:8", "const:4:8"]]
+ 00b5c050 ["CALL", null, ["callee:00c59330:8"]]
- 00b5bdcc bytes b5f40394
+ 00b5c050 bytes b8f40394
- 00b5bde8 ["INT_ADD", "register:40f0:8", ["const:b5bde8:8", "const:4:8"]]
- 00b5bde8 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b5c06c ["INT_ADD", "register:40f0:8", ["const:b5c06c:8", "const:4:8"]]
+ 00b5c06c ["CALL", null, ["callee:00c5c470:8"]]
- 00b5bde8 bytes fe000494
+ 00b5c06c bytes 01010494
~~~


<a id="compare-aa5c1a0b67fce88d4235defba4b59ca8"></a>

### [`00b5bdec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bdec.md) → [`00b5c070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c070.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrIN8firebase10app_common7AppDa

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8a0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5cb30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb30.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5be88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bdec.md#insn-00b5be88) · [`00b5bec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bdec.md#insn-00b5bec8)
- 新版 [`00b5c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c070.md#insn-00b5c10c) · [`00b5c14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c070.md#insn-00b5c14c)

~~~diff
- 00b5be88 ["INT_ADD", "register:40f0:8", ["const:b5be88:8", "const:4:8"]]
- 00b5be88 ["CALL", null, ["callee:00c59380:8"]]
+ 00b5c10c ["INT_ADD", "register:40f0:8", ["const:b5c10c:8", "const:4:8"]]
+ 00b5c10c ["CALL", null, ["callee:00c59380:8"]]
- 00b5be88 bytes 9af40394
+ 00b5c10c bytes 9df40394
- 00b5bec8 ["INT_ADD", "register:40f0:8", ["const:b5bec8:8", "const:4:8"]]
- 00b5bec8 ["CALL", null, ["callee:00c59380:8"]]
+ 00b5c14c ["INT_ADD", "register:40f0:8", ["const:b5c14c:8", "const:4:8"]]
+ 00b5c14c ["CALL", null, ["callee:00c59380:8"]]
- 00b5bec8 bytes 8af40394
+ 00b5c14c bytes 8df40394
~~~


<a id="compare-246235bebe5dacb2129205c642c849d8"></a>

### [`00b5bf0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bf0c.md) → [`00b5c190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c190.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrIN8firebase10app_common7AppDa

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8b0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5cb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb40.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5bfa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bf0c.md#insn-00b5bfa4) · [`00b5bfec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5b/00b5bf0c.md#insn-00b5bfec)
- 新版 [`00b5c228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c190.md#insn-00b5c228) · [`00b5c270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c190.md#insn-00b5c270)

~~~diff
- 00b5bfa4 ["INT_ADD", "register:40f0:8", ["const:b5bfa4:8", "const:4:8"]]
- 00b5bfa4 ["CALL", null, ["callee:00c59380:8"]]
+ 00b5c228 ["INT_ADD", "register:40f0:8", ["const:b5c228:8", "const:4:8"]]
+ 00b5c228 ["CALL", null, ["callee:00c59380:8"]]
- 00b5bfa4 bytes 53f40394
+ 00b5c228 bytes 56f40394
- 00b5bfec ["INT_ADD", "register:40f0:8", ["const:b5bfec:8", "const:4:8"]]
- 00b5bfec ["CALL", null, ["callee:00c59380:8"]]
+ 00b5c270 ["INT_ADD", "register:40f0:8", ["const:b5c270:8", "const:4:8"]]
+ 00b5c270 ["CALL", null, ["callee:00c59380:8"]]
- 00b5bfec bytes 41f40394
+ 00b5c270 bytes 44f40394
~~~


<a id="compare-1966731a7800aac4ff78e0bebdefa75b"></a>

### [`00b5c020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c020.md) → [`00b5c2a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c2a4.md) _ZNSt6__ndk16vectorIPN8firebase3AppENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8e0.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5cb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb70.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c020.md#insn-00b5c084) · [`00b5c090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c020.md#insn-00b5c090) · [`00b5c0bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c020.md#insn-00b5c0bc)
- 新版 [`00b5c308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c2a4.md#insn-00b5c308) · [`00b5c314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c2a4.md#insn-00b5c314) · [`00b5c340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c2a4.md#insn-00b5c340)

~~~diff
- 00b5c084 ["INT_ADD", "register:40f0:8", ["const:b5c084:8", "const:4:8"]]
- 00b5c084 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b5c308 ["INT_ADD", "register:40f0:8", ["const:b5c308:8", "const:4:8"]]
+ 00b5c308 ["CALL", null, ["callee:00c5c470:8"]]
- 00b5c084 bytes 57000494
+ 00b5c308 bytes 5a000494
- 00b5c090 ["INT_ADD", "register:40f0:8", ["const:b5c090:8", "const:4:8"]]
- 00b5c090 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b5c314 ["INT_ADD", "register:40f0:8", ["const:b5c314:8", "const:4:8"]]
+ 00b5c314 ["CALL", null, ["callee:00c591c0:8"]]
- 00b5c090 bytes a8f30394
+ 00b5c314 bytes abf30394
- 00b5c0bc ["INT_ADD", "register:40f0:8", ["const:b5c0bc:8", "const:4:8"]]
- 00b5c0bc ["CALL", null, ["callee:00c59330:8"]]
+ 00b5c340 ["INT_ADD", "register:40f0:8", ["const:b5c340:8", "const:4:8"]]
+ 00b5c340 ["CALL", null, ["callee:00c59330:8"]]
- 00b5c0bc bytes f9f30394
+ 00b5c340 bytes fcf30394
~~~


<a id="compare-a03422052fe5bca91841292d6f9c2e3a"></a>

### [`00b5c108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c108.md) → [`00b5c38c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c38c.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrIN8firebase10app_common7AppDa

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8c0.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcd0.md) [`00c5c200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c200.md) [`00c5c670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c670.md)
- 新版 呼出元 1件 [`00c5cb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb50.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf60.md) [`00c5c490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c490.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c108.md#insn-00b5c184) · [`00b5c198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c108.md#insn-00b5c198) · [`00b5c1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c108.md#insn-00b5c1a0)
- 新版 [`00b5c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c38c.md#insn-00b5c408) · [`00b5c41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c38c.md#insn-00b5c41c) · [`00b5c424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c38c.md#insn-00b5c424)

~~~diff
- 00b5c184 ["INT_ADD", "register:40f0:8", ["const:b5c184:8", "const:4:8"]]
- 00b5c184 ["CALL", null, ["callee:00c5c900:8"]]
+ 00b5c408 ["INT_ADD", "register:40f0:8", ["const:b5c408:8", "const:4:8"]]
+ 00b5c408 ["CALL", null, ["callee:00c5c900:8"]]
- 00b5c184 bytes 3b010494
+ 00b5c408 bytes 3e010494
- 00b5c198 ["INT_ADD", "register:40f0:8", ["const:b5c198:8", "const:4:8"]]
- 00b5c198 ["CALL", null, ["callee:00c5c490:8"]]
+ 00b5c41c ["INT_ADD", "register:40f0:8", ["const:b5c41c:8", "const:4:8"]]
+ 00b5c41c ["CALL", null, ["callee:00c5c490:8"]]
- 00b5c198 bytes 1a000494
+ 00b5c41c bytes 1d000494
- 00b5c1a0 ["INT_ADD", "register:40f0:8", ["const:b5c1a0:8", "const:4:8"]]
- 00b5c1a0 ["CALL", null, ["callee:00c5bf60:8"]]
+ 00b5c424 ["INT_ADD", "register:40f0:8", ["const:b5c424:8", "const:4:8"]]
+ 00b5c424 ["CALL", null, ["callee:00c5bf60:8"]]
- 00b5c1a0 bytes ccfe0394
+ 00b5c424 bytes cffe0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8be504985cbe1d31cf7c012dea4079a"></a>

### [`00b5c1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c1d8.md) → [`00b5c45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c45c.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_10unique_ptrIN8firebase10app_common7AppDa

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5c8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8d0.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcd0.md) [`00c5c200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c200.md) [`00c5c8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8d0.md)
- 新版 呼出元 1件 [`00c5cb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb60.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf60.md) [`00c5c490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c490.md) [`00c5cb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c1f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c1d8.md#insn-00b5c1f4) · [`00b5c200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c1d8.md#insn-00b5c200) · [`00b5c214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c1d8.md#insn-00b5c214)
- 新版 [`00b5c478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c45c.md#insn-00b5c478) · [`00b5c484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c45c.md#insn-00b5c484) · [`00b5c498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c45c.md#insn-00b5c498)

~~~diff
- 00b5c1f4 ["INT_ADD", "register:40f0:8", ["const:b5c1f4:8", "const:4:8"]]
- 00b5c1f4 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00b5c478 ["INT_ADD", "register:40f0:8", ["const:b5c478:8", "const:4:8"]]
+ 00b5c478 ["CALL", null, ["callee:00c5cb60:8"]]
- 00b5c1f4 bytes b7010494
+ 00b5c478 bytes ba010494
- 00b5c200 ["INT_ADD", "register:40f0:8", ["const:b5c200:8", "const:4:8"]]
- 00b5c200 ["CALL", null, ["callee:00c5cb60:8"]]
+ 00b5c484 ["INT_ADD", "register:40f0:8", ["const:b5c484:8", "const:4:8"]]
+ 00b5c484 ["CALL", null, ["callee:00c5cb60:8"]]
- 00b5c200 bytes b4010494
+ 00b5c484 bytes b7010494
- 00b5c214 ["INT_ADD", "register:40f0:8", ["const:b5c214:8", "const:4:8"]]
- 00b5c214 ["CALL", null, ["callee:00c5c490:8"]]
+ 00b5c498 ["INT_ADD", "register:40f0:8", ["const:b5c498:8", "const:4:8"]]
+ 00b5c498 ["CALL", null, ["callee:00c5c490:8"]]
- 00b5c214 bytes fbff0394
+ 00b5c498 bytes feff0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e6eafdf3d9b9a82c139115c05e587c3"></a>

### [`00b5c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c2a4.md) → [`00b5c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c528.md) _ZNK8firebase10LoggerBase8LogDebugEPKcz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c2a4.md#insn-00b5c31c) · [`00b5c348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c2a4.md#insn-00b5c348) · [`00b5c370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c2a4.md#insn-00b5c370)
- 新版 [`00b5c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c528.md#insn-00b5c5a0) · [`00b5c5cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c528.md#insn-00b5c5cc) · [`00b5c5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c528.md#insn-00b5c5f4)

~~~diff
- 00b5c31c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c31c ["INT_ADD", "register:40f0:8", ["const:b5c31c:8", "const:4:8"]]
- 00b5c31c ["CALLIND", null, ["register:0:8"]]
+ 00b5c5a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c5a0 ["INT_ADD", "register:40f0:8", ["const:b5c5a0:8", "const:4:8"]]
+ 00b5c5a0 ["CALLIND", null, ["register:0:8"]]
- 00b5c31c bytes 00013fd6
+ 00b5c5a0 bytes 00013fd6
- 00b5c348 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c348 ["INT_ADD", "register:40f0:8", ["const:b5c348:8", "const:4:8"]]
- 00b5c348 ["CALLIND", null, ["register:0:8"]]
+ 00b5c5cc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c5cc ["INT_ADD", "register:40f0:8", ["const:b5c5cc:8", "const:4:8"]]
+ 00b5c5cc ["CALLIND", null, ["register:0:8"]]
- 00b5c348 bytes 00013fd6
+ 00b5c5cc bytes 00013fd6
- 00b5c370 ["INT_ADD", "register:40f0:8", ["const:b5c370:8", "const:4:8"]]
- 00b5c370 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5c5f4 ["INT_ADD", "register:40f0:8", ["const:b5c5f4:8", "const:4:8"]]
+ 00b5c5f4 ["CALL", null, ["callee:00c59210:8"]]
- 00b5c370 bytes 04f30394
+ 00b5c5f4 bytes 07f30394
~~~


<a id="compare-4219a27e6b6d20e78b3534596213da5c"></a>

### [`00b5c374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c374.md) → [`00b5c5f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c5f8.md) _ZNK8firebase10LoggerBase17FilterLogMessageVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c374.md#insn-00b5c3b0) · [`00b5c3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c374.md#insn-00b5c3dc) · [`00b5c408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c374.md#insn-00b5c408)
- 新版 [`00b5c634`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c5f8.md#insn-00b5c634) · [`00b5c660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c5f8.md#insn-00b5c660) · [`00b5c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c5f8.md#insn-00b5c68c)

~~~diff
- 00b5c3b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c3b0 ["INT_ADD", "register:40f0:8", ["const:b5c3b0:8", "const:4:8"]]
- 00b5c3b0 ["CALLIND", null, ["register:0:8"]]
+ 00b5c634 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c634 ["INT_ADD", "register:40f0:8", ["const:b5c634:8", "const:4:8"]]
+ 00b5c634 ["CALLIND", null, ["register:0:8"]]
- 00b5c3b0 bytes 00013fd6
+ 00b5c634 bytes 00013fd6
- 00b5c3dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c3dc ["INT_ADD", "register:40f0:8", ["const:b5c3dc:8", "const:4:8"]]
- 00b5c3dc ["CALLIND", null, ["register:0:8"]]
+ 00b5c660 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c660 ["INT_ADD", "register:40f0:8", ["const:b5c660:8", "const:4:8"]]
+ 00b5c660 ["CALLIND", null, ["register:0:8"]]
- 00b5c3dc bytes 00013fd6
+ 00b5c660 bytes 00013fd6
- 00b5c408 ["INT_ADD", "register:40f0:8", ["const:b5c408:8", "const:4:8"]]
- 00b5c408 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5c68c ["INT_ADD", "register:40f0:8", ["const:b5c68c:8", "const:4:8"]]
+ 00b5c68c ["CALL", null, ["callee:00c59210:8"]]
- 00b5c408 bytes def20394
+ 00b5c68c bytes e1f20394
~~~


<a id="compare-dd7d4d6bb270264e69a9f63baa9c819c"></a>

### [`00b5c40c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c40c.md) → [`00b5c690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c690.md) _ZNK8firebase10LoggerBase7LogInfoEPKcz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c484`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c40c.md#insn-00b5c484) · [`00b5c4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c40c.md#insn-00b5c4b0) · [`00b5c4d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c40c.md#insn-00b5c4d8)
- 新版 [`00b5c708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c690.md#insn-00b5c708) · [`00b5c734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c690.md#insn-00b5c734) · [`00b5c75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c690.md#insn-00b5c75c)

~~~diff
- 00b5c484 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c484 ["INT_ADD", "register:40f0:8", ["const:b5c484:8", "const:4:8"]]
- 00b5c484 ["CALLIND", null, ["register:0:8"]]
+ 00b5c708 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c708 ["INT_ADD", "register:40f0:8", ["const:b5c708:8", "const:4:8"]]
+ 00b5c708 ["CALLIND", null, ["register:0:8"]]
- 00b5c484 bytes 00013fd6
+ 00b5c708 bytes 00013fd6
- 00b5c4b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c4b0 ["INT_ADD", "register:40f0:8", ["const:b5c4b0:8", "const:4:8"]]
- 00b5c4b0 ["CALLIND", null, ["register:0:8"]]
+ 00b5c734 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c734 ["INT_ADD", "register:40f0:8", ["const:b5c734:8", "const:4:8"]]
+ 00b5c734 ["CALLIND", null, ["register:0:8"]]
- 00b5c4b0 bytes 00013fd6
+ 00b5c734 bytes 00013fd6
- 00b5c4d8 ["INT_ADD", "register:40f0:8", ["const:b5c4d8:8", "const:4:8"]]
- 00b5c4d8 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5c75c ["INT_ADD", "register:40f0:8", ["const:b5c75c:8", "const:4:8"]]
+ 00b5c75c ["CALL", null, ["callee:00c59210:8"]]
- 00b5c4d8 bytes aaf20394
+ 00b5c75c bytes adf20394
~~~


<a id="compare-53e2a08b92bbf7955ae3acd4e2f7efa3"></a>

### [`00b5c4dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c4dc.md) → [`00b5c760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c760.md) _ZNK8firebase10LoggerBase10LogWarningEPKcz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c4dc.md#insn-00b5c554) · [`00b5c580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c4dc.md#insn-00b5c580) · [`00b5c5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c4dc.md#insn-00b5c5a8)
- 新版 [`00b5c7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c760.md#insn-00b5c7d8) · [`00b5c804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c760.md#insn-00b5c804) · [`00b5c82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c760.md#insn-00b5c82c)

~~~diff
- 00b5c554 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c554 ["INT_ADD", "register:40f0:8", ["const:b5c554:8", "const:4:8"]]
- 00b5c554 ["CALLIND", null, ["register:0:8"]]
+ 00b5c7d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c7d8 ["INT_ADD", "register:40f0:8", ["const:b5c7d8:8", "const:4:8"]]
+ 00b5c7d8 ["CALLIND", null, ["register:0:8"]]
- 00b5c554 bytes 00013fd6
+ 00b5c7d8 bytes 00013fd6
- 00b5c580 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c580 ["INT_ADD", "register:40f0:8", ["const:b5c580:8", "const:4:8"]]
- 00b5c580 ["CALLIND", null, ["register:0:8"]]
+ 00b5c804 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c804 ["INT_ADD", "register:40f0:8", ["const:b5c804:8", "const:4:8"]]
+ 00b5c804 ["CALLIND", null, ["register:0:8"]]
- 00b5c580 bytes 00013fd6
+ 00b5c804 bytes 00013fd6
- 00b5c5a8 ["INT_ADD", "register:40f0:8", ["const:b5c5a8:8", "const:4:8"]]
- 00b5c5a8 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5c82c ["INT_ADD", "register:40f0:8", ["const:b5c82c:8", "const:4:8"]]
+ 00b5c82c ["CALL", null, ["callee:00c59210:8"]]
- 00b5c5a8 bytes 76f20394
+ 00b5c82c bytes 79f20394
~~~


<a id="compare-ebfbe59746efb16b9801dd5c9c7ee380"></a>

### [`00b5c5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c5ac.md) → [`00b5c830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c830.md) _ZNK8firebase10LoggerBase8LogErrorEPKcz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c5ac.md#insn-00b5c624) · [`00b5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c5ac.md#insn-00b5c650) · [`00b5c678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c5ac.md#insn-00b5c678)
- 新版 [`00b5c8a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c830.md#insn-00b5c8a8) · [`00b5c8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c830.md#insn-00b5c8d4) · [`00b5c8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c830.md#insn-00b5c8fc)

~~~diff
- 00b5c624 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c624 ["INT_ADD", "register:40f0:8", ["const:b5c624:8", "const:4:8"]]
- 00b5c624 ["CALLIND", null, ["register:0:8"]]
+ 00b5c8a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c8a8 ["INT_ADD", "register:40f0:8", ["const:b5c8a8:8", "const:4:8"]]
+ 00b5c8a8 ["CALLIND", null, ["register:0:8"]]
- 00b5c624 bytes 00013fd6
+ 00b5c8a8 bytes 00013fd6
- 00b5c650 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c650 ["INT_ADD", "register:40f0:8", ["const:b5c650:8", "const:4:8"]]
- 00b5c650 ["CALLIND", null, ["register:0:8"]]
+ 00b5c8d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c8d4 ["INT_ADD", "register:40f0:8", ["const:b5c8d4:8", "const:4:8"]]
+ 00b5c8d4 ["CALLIND", null, ["register:0:8"]]
- 00b5c650 bytes 00013fd6
+ 00b5c8d4 bytes 00013fd6
- 00b5c678 ["INT_ADD", "register:40f0:8", ["const:b5c678:8", "const:4:8"]]
- 00b5c678 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5c8fc ["INT_ADD", "register:40f0:8", ["const:b5c8fc:8", "const:4:8"]]
+ 00b5c8fc ["CALL", null, ["callee:00c59210:8"]]
- 00b5c678 bytes 42f20394
+ 00b5c8fc bytes 45f20394
~~~


<a id="compare-7e62abbd096fe8de7f9e1f485bddae18"></a>

### [`00b5c67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c67c.md) → [`00b5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c900.md) _ZNK8firebase10LoggerBase9LogAssertEPKcz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c6f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c67c.md#insn-00b5c6f4) · [`00b5c720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c67c.md#insn-00b5c720) · [`00b5c748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c67c.md#insn-00b5c748)
- 新版 [`00b5c978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c900.md#insn-00b5c978) · [`00b5c9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c900.md#insn-00b5c9a4) · [`00b5c9cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c900.md#insn-00b5c9cc)

~~~diff
- 00b5c6f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c6f4 ["INT_ADD", "register:40f0:8", ["const:b5c6f4:8", "const:4:8"]]
- 00b5c6f4 ["CALLIND", null, ["register:0:8"]]
+ 00b5c978 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c978 ["INT_ADD", "register:40f0:8", ["const:b5c978:8", "const:4:8"]]
+ 00b5c978 ["CALLIND", null, ["register:0:8"]]
- 00b5c6f4 bytes 00013fd6
+ 00b5c978 bytes 00013fd6
- 00b5c720 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c720 ["INT_ADD", "register:40f0:8", ["const:b5c720:8", "const:4:8"]]
- 00b5c720 ["CALLIND", null, ["register:0:8"]]
+ 00b5c9a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5c9a4 ["INT_ADD", "register:40f0:8", ["const:b5c9a4:8", "const:4:8"]]
+ 00b5c9a4 ["CALLIND", null, ["register:0:8"]]
- 00b5c720 bytes 00013fd6
+ 00b5c9a4 bytes 00013fd6
- 00b5c748 ["INT_ADD", "register:40f0:8", ["const:b5c748:8", "const:4:8"]]
- 00b5c748 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5c9cc ["INT_ADD", "register:40f0:8", ["const:b5c9cc:8", "const:4:8"]]
+ 00b5c9cc ["CALL", null, ["callee:00c59210:8"]]
- 00b5c748 bytes 0ef20394
+ 00b5c9cc bytes 11f20394
~~~


<a id="compare-70555c3f4750b8432fa38e92df23e203"></a>

### [`00b5c74c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c74c.md) → [`00b5c9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c9d0.md) _ZNK8firebase10LoggerBase10LogMessageENS_8LogLevelEPKcz

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c7cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c74c.md#insn-00b5c7cc) · [`00b5c7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c74c.md#insn-00b5c7f8) · [`00b5c824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c74c.md#insn-00b5c824)
- 新版 [`00b5ca50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c9d0.md#insn-00b5ca50) · [`00b5ca7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c9d0.md#insn-00b5ca7c) · [`00b5caa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5c9d0.md#insn-00b5caa8)

~~~diff
- 00b5c7cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c7cc ["INT_ADD", "register:40f0:8", ["const:b5c7cc:8", "const:4:8"]]
- 00b5c7cc ["CALLIND", null, ["register:0:8"]]
+ 00b5ca50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5ca50 ["INT_ADD", "register:40f0:8", ["const:b5ca50:8", "const:4:8"]]
+ 00b5ca50 ["CALLIND", null, ["register:0:8"]]
- 00b5c7cc bytes 00013fd6
+ 00b5ca50 bytes 00013fd6
- 00b5c7f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c7f8 ["INT_ADD", "register:40f0:8", ["const:b5c7f8:8", "const:4:8"]]
- 00b5c7f8 ["CALLIND", null, ["register:0:8"]]
+ 00b5ca7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5ca7c ["INT_ADD", "register:40f0:8", ["const:b5ca7c:8", "const:4:8"]]
+ 00b5ca7c ["CALLIND", null, ["register:0:8"]]
- 00b5c7f8 bytes 00013fd6
+ 00b5ca7c bytes 00013fd6
- 00b5c824 ["INT_ADD", "register:40f0:8", ["const:b5c824:8", "const:4:8"]]
- 00b5c824 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5caa8 ["INT_ADD", "register:40f0:8", ["const:b5caa8:8", "const:4:8"]]
+ 00b5caa8 ["CALL", null, ["callee:00c59210:8"]]
- 00b5c824 bytes d7f10394
+ 00b5caa8 bytes daf10394
~~~


<a id="compare-74dfa9258549bcb8d535d5f8ea2280a7"></a>

### [`00b5c828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c828.md) → [`00b5caac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5caac.md) _ZNK8firebase10LoggerBase11LogMessageVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c828.md#insn-00b5c864) · [`00b5c890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c828.md#insn-00b5c890) · [`00b5c8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c828.md#insn-00b5c8b8)
- 新版 [`00b5cae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5caac.md#insn-00b5cae8) · [`00b5cb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5caac.md#insn-00b5cb14) · [`00b5cb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5caac.md#insn-00b5cb3c)

~~~diff
- 00b5c864 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c864 ["INT_ADD", "register:40f0:8", ["const:b5c864:8", "const:4:8"]]
- 00b5c864 ["CALLIND", null, ["register:0:8"]]
+ 00b5cae8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5cae8 ["INT_ADD", "register:40f0:8", ["const:b5cae8:8", "const:4:8"]]
+ 00b5cae8 ["CALLIND", null, ["register:0:8"]]
- 00b5c864 bytes 00013fd6
+ 00b5cae8 bytes 00013fd6
- 00b5c890 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c890 ["INT_ADD", "register:40f0:8", ["const:b5c890:8", "const:4:8"]]
- 00b5c890 ["CALLIND", null, ["register:0:8"]]
+ 00b5cb14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5cb14 ["INT_ADD", "register:40f0:8", ["const:b5cb14:8", "const:4:8"]]
+ 00b5cb14 ["CALLIND", null, ["register:0:8"]]
- 00b5c890 bytes 00013fd6
+ 00b5cb14 bytes 00013fd6
- 00b5c8b8 ["INT_ADD", "register:40f0:8", ["const:b5c8b8:8", "const:4:8"]]
- 00b5c8b8 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5cb3c ["INT_ADD", "register:40f0:8", ["const:b5cb3c:8", "const:4:8"]]
+ 00b5cb3c ["CALL", null, ["callee:00c59210:8"]]
- 00b5c8b8 bytes b2f10394
+ 00b5cb3c bytes b5f10394
~~~


<a id="compare-512bbf44a01172dbd23185aa48d8b3d2"></a>

### [`00b5c8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c8cc.md) → [`00b5cb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cb50.md) _ZNK8firebase12SystemLogger15LogMessageImplVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c450.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c8cc.md#insn-00b5c900) · [`00b5c924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c8cc.md#insn-00b5c924)
- 新版 [`00b5cb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cb50.md#insn-00b5cb84) · [`00b5cba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cb50.md#insn-00b5cba8)

~~~diff
- 00b5c900 ["INT_ADD", "register:40f0:8", ["const:b5c900:8", "const:4:8"]]
- 00b5c900 ["CALL", null, ["callee:00c5c450:8"]]
+ 00b5cb84 ["INT_ADD", "register:40f0:8", ["const:b5cb84:8", "const:4:8"]]
+ 00b5cb84 ["CALL", null, ["callee:00c5c450:8"]]
- 00b5c900 bytes 30fe0394
+ 00b5cb84 bytes 33fe0394
- 00b5c924 ["INT_ADD", "register:40f0:8", ["const:b5c924:8", "const:4:8"]]
- 00b5c924 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5cba8 ["INT_ADD", "register:40f0:8", ["const:b5cba8:8", "const:4:8"]]
+ 00b5cba8 ["CALL", null, ["callee:00c59210:8"]]
- 00b5c924 bytes 97f10394
+ 00b5cba8 bytes 9af10394
~~~


<a id="compare-23801bb05d9fb6fe955d42d5f36b5b1a"></a>

### [`00b5c93c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c93c.md) → [`00b5cbc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cbc0.md) _ZNK8firebase6Logger15LogMessageImplVENS_8LogLevelEPKcSt9__va_list

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5c97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c93c.md#insn-00b5c97c) · [`00b5c9a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c93c.md#insn-00b5c9a8) · [`00b5c9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5c93c.md#insn-00b5c9d0)
- 新版 [`00b5cc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cbc0.md#insn-00b5cc00) · [`00b5cc2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cbc0.md#insn-00b5cc2c) · [`00b5cc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cbc0.md#insn-00b5cc54)

~~~diff
- 00b5c97c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c97c ["INT_ADD", "register:40f0:8", ["const:b5c97c:8", "const:4:8"]]
- 00b5c97c ["CALLIND", null, ["register:0:8"]]
+ 00b5cc00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5cc00 ["INT_ADD", "register:40f0:8", ["const:b5cc00:8", "const:4:8"]]
+ 00b5cc00 ["CALLIND", null, ["register:0:8"]]
- 00b5c97c bytes 00013fd6
+ 00b5cc00 bytes 00013fd6
- 00b5c9a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5c9a8 ["INT_ADD", "register:40f0:8", ["const:b5c9a8:8", "const:4:8"]]
- 00b5c9a8 ["CALLIND", null, ["register:0:8"]]
+ 00b5cc2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5cc2c ["INT_ADD", "register:40f0:8", ["const:b5cc2c:8", "const:4:8"]]
+ 00b5cc2c ["CALLIND", null, ["register:0:8"]]
- 00b5c9a8 bytes 00013fd6
+ 00b5cc2c bytes 00013fd6
- 00b5c9d0 ["INT_ADD", "register:40f0:8", ["const:b5c9d0:8", "const:4:8"]]
- 00b5c9d0 ["CALL", null, ["callee:00c59210:8"]]
+ 00b5cc54 ["INT_ADD", "register:40f0:8", ["const:b5cc54:8", "const:4:8"]]
+ 00b5cc54 ["CALL", null, ["callee:00c59210:8"]]
- 00b5c9d0 bytes 6cf10394
+ 00b5cc54 bytes 6ff10394
~~~


<a id="compare-0c40dd27af93506cad015f97b7021225"></a>

### [`00b5cabc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cabc.md) → [`00b5cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cd40.md) _ZN8firebase8callback18CallbackDispatcher14FlushCallbacksEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cbc0.md) · 呼出先 4件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5ce50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce50.md) · 呼出先 4件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5cadc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cabc.md#insn-00b5cadc) · [`00b5caf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cabc.md#insn-00b5caf4) · [`00b5cb38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5c/00b5cabc.md#insn-00b5cb38)
- 新版 [`00b5cd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cd40.md#insn-00b5cd60) · [`00b5cd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cd40.md#insn-00b5cd78) · [`00b5cdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5c/00b5cd40.md#insn-00b5cdbc)

~~~diff
- 00b5cadc ["INT_ADD", "register:40f0:8", ["const:b5cadc:8", "const:4:8"]]
- 00b5cadc ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5cd60 ["INT_ADD", "register:40f0:8", ["const:b5cd60:8", "const:4:8"]]
+ 00b5cd60 ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5cadc bytes f1fb0394
+ 00b5cd60 bytes f4fb0394
- 00b5caf4 ["INT_ADD", "register:40f0:8", ["const:b5caf4:8", "const:4:8"]]
- 00b5caf4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b5cd78 ["INT_ADD", "register:40f0:8", ["const:b5cd78:8", "const:4:8"]]
+ 00b5cd78 ["CALL", null, ["callee:00c591e0:8"]]
- 00b5caf4 bytes 17f10394
+ 00b5cd78 bytes 1af10394
- 00b5cb38 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5cb38 ["INT_ADD", "register:40f0:8", ["const:b5cb38:8", "const:4:8"]]
- 00b5cb38 ["CALLIND", null, ["register:0:8"]]
+ 00b5cdbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5cdbc ["INT_ADD", "register:40f0:8", ["const:b5cdbc:8", "const:4:8"]]
+ 00b5cdbc ["CALLIND", null, ["register:0:8"]]
- 00b5cb38 bytes 00013fd6
+ 00b5cdbc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2507ccc38c841566c521ee241f26442e"></a>

### [`00b5d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d1b4.md) → [`00b5d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d438.md) _ZN8firebase8callback18CallbackDispatcher17DispatchCallbacksEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5cbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cbd0.md) · 呼出先 5件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5cba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cba0.md)
- 新版 呼出元 1件 [`00c5ce60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce60.md) · 呼出先 5件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ce30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5ce30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b5d1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d1b4.md#insn-00b5d1d8) · [`00b5d25c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d1b4.md#insn-00b5d25c) · [`00b5d264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5d/00b5d1b4.md#insn-00b5d264)
- 新版 [`00b5d45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d438.md#insn-00b5d45c) · [`00b5d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d438.md#insn-00b5d4e0) · [`00b5d4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5d/00b5d438.md#insn-00b5d4e8)

~~~diff
- 00b5d1d8 ["INT_ADD", "register:40f0:8", ["const:b5d1d8:8", "const:4:8"]]
- 00b5d1d8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00b5d45c ["INT_ADD", "register:40f0:8", ["const:b5d45c:8", "const:4:8"]]
+ 00b5d45c ["CALL", null, ["callee:00c5bd30:8"]]
- 00b5d1d8 bytes 32fa0394
+ 00b5d45c bytes 35fa0394
- 00b5d25c ["COPY", "register:0:8", ["register:4040:8"]]
- 00b5d25c ["INT_ADD", "register:40f0:8", ["const:b5d25c:8", "const:4:8"]]
- 00b5d25c ["CALLIND", null, ["register:0:8"]]
+ 00b5d4e0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b5d4e0 ["INT_ADD", "register:40f0:8", ["const:b5d4e0:8", "const:4:8"]]
+ 00b5d4e0 ["CALLIND", null, ["register:0:8"]]
- 00b5d25c bytes 00013fd6
+ 00b5d4e0 bytes 00013fd6
- 00b5d264 ["INT_ADD", "register:40f0:8", ["const:b5d264:8", "const:4:8"]]
- 00b5d264 ["CALL", null, ["callee:00c591b0:8"]]
+ 00b5d4e8 ["INT_ADD", "register:40f0:8", ["const:b5d4e8:8", "const:4:8"]]
+ 00b5d4e8 ["CALL", null, ["callee:00c591b0:8"]]
- 00b5d264 bytes 2fef0394
+ 00b5d4e8 bytes 32ef0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

