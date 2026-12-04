# v16.0.3 → v16.0.4 · 要調査の変更候補 (14)

[一覧の目次](README.md)

<a id="compare-117140fde8532d7fd2b332f510cd1f05"></a>

### [`005764b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005764b0.md) → [`005764c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md) FUN_005764c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00575b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00575/00575b30.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00575b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00575/00575b40.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057651c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005764b0.md#insn-0057651c) · [`0057652c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005764b0.md#insn-0057652c) · [`0057654c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/005764b0.md#insn-0057654c)
- 新版 [`0057652c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md#insn-0057652c) · [`0057653c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md#insn-0057653c) · [`0057655c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/005764c0.md#insn-0057655c)

~~~diff
- 0057651c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057651c ["INT_ADD", "register:40f0:8", ["const:57651c:8", "const:4:8"]]
- 0057651c ["CALLIND", null, ["register:0:8"]]
+ 0057652c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057652c ["INT_ADD", "register:40f0:8", ["const:57652c:8", "const:4:8"]]
+ 0057652c ["CALLIND", null, ["register:0:8"]]
- 0057651c bytes 00013fd6
+ 0057652c bytes 00013fd6
- 0057652c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057652c ["INT_ADD", "register:40f0:8", ["const:57652c:8", "const:4:8"]]
- 0057652c ["CALLIND", null, ["register:0:8"]]
+ 0057653c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057653c ["INT_ADD", "register:40f0:8", ["const:57653c:8", "const:4:8"]]
+ 0057653c ["CALLIND", null, ["register:0:8"]]
- 0057652c bytes 00013fd6
+ 0057653c bytes 00013fd6
- 0057654c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057654c ["INT_ADD", "register:40f0:8", ["const:57654c:8", "const:4:8"]]
- 0057654c ["CALLIND", null, ["register:0:8"]]
+ 0057655c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057655c ["INT_ADD", "register:40f0:8", ["const:57655c:8", "const:4:8"]]
+ 0057655c ["CALLIND", null, ["register:0:8"]]
- 0057654c bytes 00013fd6
+ 0057655c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f7f055d220e77c888daa224853588c2"></a>

### [`00576618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md) → [`00576628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md) FUN_00576628

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 26件 [`00576cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576cfc.md) [`00577678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577678.md) [`00577c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577c40.md) [`00577fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577fe0.md) [`0057aa9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057aa9c.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 26件 [`00576d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md) [`00577688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md) [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) [`0057aaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057aaac.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057668c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md#insn-0057668c) · [`005766b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576618.md#insn-005766b0)
- 新版 [`0057669c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md#insn-0057669c) · [`005766c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576628.md#insn-005766c0)

~~~diff
- 0057668c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057668c ["INT_ADD", "register:40f0:8", ["const:57668c:8", "const:4:8"]]
- 0057668c ["CALLIND", null, ["register:0:8"]]
+ 0057669c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057669c ["INT_ADD", "register:40f0:8", ["const:57669c:8", "const:4:8"]]
+ 0057669c ["CALLIND", null, ["register:0:8"]]
- 0057668c bytes 00013fd6
+ 0057669c bytes 00013fd6
- 005766b0 ["INT_ADD", "register:40f0:8", ["const:5766b0:8", "const:4:8"]]
- 005766b0 ["CALL", null, ["callee:00c59210:8"]]
+ 005766c0 ["INT_ADD", "register:40f0:8", ["const:5766c0:8", "const:4:8"]]
+ 005766c0 ["CALL", null, ["callee:00c59210:8"]]
- 005766b0 bytes 348a1b94
+ 005766c0 bytes d48a1b94
~~~


<a id="compare-aff182c99690e43c471f3bb0db749995"></a>

### [`00576b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576b88.md) → [`00576b98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576b98.md) FUN_00576b98

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00576a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576a60.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00576a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a70.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00576b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576b88.md#insn-00576b98)
- 新版 [`00576ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576b98.md#insn-00576ba8)

~~~diff
- 00576b98 ["INT_ADD", "register:40f0:8", ["const:576b98:8", "const:4:8"]]
- 00576b98 ["CALL", null, ["callee:00576a70:8"]]
+ 00576ba8 ["INT_ADD", "register:40f0:8", ["const:576ba8:8", "const:4:8"]]
+ 00576ba8 ["CALL", null, ["callee:00576a70:8"]]
- 00576b98 bytes b2ffff97
+ 00576ba8 bytes b2ffff97
~~~


<a id="compare-18c9914de018f64aab0a11ed331d0072"></a>

### [`005773e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005773e0.md) → [`005773f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md) FUN_005773f0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00577678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577678.md) [`00577c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577c40.md) [`00577fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577fe0.md) · 呼出先 2件 [`0057c208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c208.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`00577688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577688.md) [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) · 呼出先 2件 [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057741c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005773e0.md#insn-0057741c) · [`00577448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005773e0.md#insn-00577448) · [`00577458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005773e0.md#insn-00577458)
- 新版 [`0057742c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md#insn-0057742c) · [`00577458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md#insn-00577458) · [`00577468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md#insn-00577468)

~~~diff
- 0057741c ["COPY", "register:0:8", ["register:4048:8"]]
- 0057741c ["INT_ADD", "register:40f0:8", ["const:57741c:8", "const:4:8"]]
- 0057741c ["CALLIND", null, ["register:0:8"]]
+ 0057742c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0057742c ["INT_ADD", "register:40f0:8", ["const:57742c:8", "const:4:8"]]
+ 0057742c ["CALLIND", null, ["register:0:8"]]
- 0057741c bytes 20013fd6
+ 0057742c bytes 20013fd6
- 00577448 ["COPY", "register:0:8", ["register:4040:8"]]
- 00577448 ["INT_ADD", "register:40f0:8", ["const:577448:8", "const:4:8"]]
- 00577448 ["CALLIND", null, ["register:0:8"]]
+ 00577458 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00577458 ["INT_ADD", "register:40f0:8", ["const:577458:8", "const:4:8"]]
+ 00577458 ["CALLIND", null, ["register:0:8"]]
- 00577448 bytes 00013fd6
+ 00577458 bytes 00013fd6
- 00577458 ["INT_ADD", "register:40f0:8", ["const:577458:8", "const:4:8"]]
- 00577458 ["CALL", null, ["callee:0057c218:8"]]
+ 00577468 ["INT_ADD", "register:40f0:8", ["const:577468:8", "const:4:8"]]
+ 00577468 ["CALL", null, ["callee:0057c218:8"]]
- 00577458 bytes 6c130094
+ 00577468 bytes 6c130094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7225ddf9f42316d80d0e70d497efbec8"></a>

### [`00577628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577628.md) → [`00577638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577638.md) FUN_00577638

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00577644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577628.md#insn-00577644) · [`00577664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577628.md#insn-00577664)
- 新版 [`00577654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577638.md#insn-00577654) · [`00577674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577638.md#insn-00577674)

~~~diff
- 00577644 ["INT_ADD", "register:40f0:8", ["const:577644:8", "const:4:8"]]
- 00577644 ["CALL", null, ["callee:00c55020:8"]]
+ 00577654 ["INT_ADD", "register:40f0:8", ["const:577654:8", "const:4:8"]]
+ 00577654 ["CALL", null, ["callee:00c55020:8"]]
- 00577644 bytes d3751b94
+ 00577654 bytes 73761b94
- 00577664 ["COPY", "register:0:8", ["register:4040:8"]]
- 00577664 ["INT_ADD", "register:40f0:8", ["const:577664:8", "const:4:8"]]
- 00577664 ["CALLIND", null, ["register:0:8"]]
+ 00577674 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00577674 ["INT_ADD", "register:40f0:8", ["const:577674:8", "const:4:8"]]
+ 00577674 ["CALLIND", null, ["register:0:8"]]
- 00577664 bytes 00013fd6
+ 00577674 bytes 00013fd6
~~~


<a id="compare-b466652a64a0cbf619997e7cd91d51f5"></a>

### [`00577bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577bf0.md) → [`00577c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c00.md) FUN_00577c00

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00577c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577bf0.md#insn-00577c0c) · [`00577c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577bf0.md#insn-00577c2c)
- 新版 [`00577c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c00.md#insn-00577c1c) · [`00577c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c00.md#insn-00577c3c)

~~~diff
- 00577c0c ["INT_ADD", "register:40f0:8", ["const:577c0c:8", "const:4:8"]]
- 00577c0c ["CALL", null, ["callee:00c55020:8"]]
+ 00577c1c ["INT_ADD", "register:40f0:8", ["const:577c1c:8", "const:4:8"]]
+ 00577c1c ["CALL", null, ["callee:00c55020:8"]]
- 00577c0c bytes 61741b94
+ 00577c1c bytes 01751b94
- 00577c2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00577c2c ["INT_ADD", "register:40f0:8", ["const:577c2c:8", "const:4:8"]]
- 00577c2c ["CALLIND", null, ["register:0:8"]]
+ 00577c3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00577c3c ["INT_ADD", "register:40f0:8", ["const:577c3c:8", "const:4:8"]]
+ 00577c3c ["CALLIND", null, ["register:0:8"]]
- 00577c2c bytes 00013fd6
+ 00577c3c bytes 00013fd6
~~~


<a id="compare-2a1cd8cb592849688ed4d6803aa5c93b"></a>

### [`00578524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578524.md) → [`00578534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578534.md) FUN_00578534

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00578380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578380.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00578390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578390.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00578534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578524.md#insn-00578534)
- 新版 [`00578544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578534.md#insn-00578544)

~~~diff
- 00578534 ["INT_ADD", "register:40f0:8", ["const:578534:8", "const:4:8"]]
- 00578534 ["CALL", null, ["callee:00578390:8"]]
+ 00578544 ["INT_ADD", "register:40f0:8", ["const:578544:8", "const:4:8"]]
+ 00578544 ["CALL", null, ["callee:00578390:8"]]
- 00578534 bytes 93ffff97
+ 00578544 bytes 93ffff97
~~~


<a id="compare-47a977f9f2f73753189115497d5a2914"></a>

### [`0057a604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a604.md) → [`0057a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a614.md) FUN_0057a614

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0057c67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c67c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0057c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057a658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a604.md#insn-0057a658)
- 新版 [`0057a668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a614.md#insn-0057a668)

~~~diff
- 0057a658 ["INT_ADD", "register:40f0:8", ["const:57a658:8", "const:4:8"]]
- 0057a658 ["CALL", null, ["callee:0057c68c:8"]]
+ 0057a668 ["INT_ADD", "register:40f0:8", ["const:57a668:8", "const:4:8"]]
+ 0057a668 ["CALL", null, ["callee:0057c68c:8"]]
- 0057a658 bytes 09080094
+ 0057a668 bytes 09080094
~~~


<a id="compare-57d84b5373d32382eb949bfa764578f5"></a>

### [`0057a65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a65c.md) → [`0057a66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a66c.md) FUN_0057a66c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0057c67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c67c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0057c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057a6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a65c.md#insn-0057a6a0)
- 新版 [`0057a6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a66c.md#insn-0057a6b0)

~~~diff
- 0057a6a0 ["INT_ADD", "register:40f0:8", ["const:57a6a0:8", "const:4:8"]]
- 0057a6a0 ["CALL", null, ["callee:0057c68c:8"]]
+ 0057a6b0 ["INT_ADD", "register:40f0:8", ["const:57a6b0:8", "const:4:8"]]
+ 0057a6b0 ["CALL", null, ["callee:0057c68c:8"]]
- 0057a6a0 bytes f7070094
+ 0057a6b0 bytes f7070094
~~~


<a id="compare-f84c60bf373e64dc41e3182f89b0207c"></a>

### [`0057a6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a6a4.md) → [`0057a6b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a6b4.md) FUN_0057a6b4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0057c67c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c67c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0057c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c68c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057a6e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a6a4.md#insn-0057a6e8)
- 新版 [`0057a6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a6b4.md#insn-0057a6f8)

~~~diff
- 0057a6e8 ["INT_ADD", "register:40f0:8", ["const:57a6e8:8", "const:4:8"]]
- 0057a6e8 ["CALL", null, ["callee:0057c68c:8"]]
+ 0057a6f8 ["INT_ADD", "register:40f0:8", ["const:57a6f8:8", "const:4:8"]]
+ 0057a6f8 ["CALL", null, ["callee:0057c68c:8"]]
- 0057a6e8 bytes e5070094
+ 0057a6f8 bytes e5070094
~~~


<a id="compare-29e6c5e908109b4bef957f291527b19d"></a>

### [`0057bfec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bfec.md) → [`0057bffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md) FUN_0057bffc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0057690c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/0057690c.md) [`0057bfec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bfec.md) · 呼出先 2件 [`0057bfec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bfec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0057691c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/0057691c.md) [`0057bffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md) · 呼出先 2件 [`0057bffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bfec.md#insn-0057c008) · [`0057c014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bfec.md#insn-0057c014) · [`0057c04c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057bfec.md#insn-0057c04c)
- 新版 [`0057c018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md#insn-0057c018) · [`0057c024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md#insn-0057c024) · [`0057c05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057bffc.md#insn-0057c05c)

~~~diff
- 0057c008 ["INT_ADD", "register:40f0:8", ["const:57c008:8", "const:4:8"]]
- 0057c008 ["CALL", null, ["local:b0:8"]]
+ 0057c018 ["INT_ADD", "register:40f0:8", ["const:57c018:8", "const:4:8"]]
+ 0057c018 ["CALL", null, ["local:b0:8"]]
- 0057c008 bytes f9ffff97
+ 0057c018 bytes f9ffff97
- 0057c014 ["INT_ADD", "register:40f0:8", ["const:57c014:8", "const:4:8"]]
- 0057c014 ["CALL", null, ["local:b0:8"]]
+ 0057c024 ["INT_ADD", "register:40f0:8", ["const:57c024:8", "const:4:8"]]
+ 0057c024 ["CALL", null, ["local:b0:8"]]
- 0057c014 bytes f6ffff97
+ 0057c024 bytes f6ffff97
- 0057c04c ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c04c ["INT_ADD", "register:40f0:8", ["const:57c04c:8", "const:4:8"]]
- 0057c04c ["CALLIND", null, ["register:0:8"]]
+ 0057c05c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057c05c ["INT_ADD", "register:40f0:8", ["const:57c05c:8", "const:4:8"]]
+ 0057c05c ["CALLIND", null, ["register:0:8"]]
- 0057c04c bytes 00013fd6
+ 0057c05c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-84eb6e0ccaa4e0473e81ac05e8931685"></a>

### [`0057c08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c08c.md) → [`0057c09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md) FUN_0057c09c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00576914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576914.md) [`0057c08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c08c.md) · 呼出先 2件 [`0057c08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c08c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00576924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576924.md) [`0057c09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md) · 呼出先 2件 [`0057c09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c08c.md#insn-0057c0a8) · [`0057c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c08c.md#insn-0057c0b4) · [`0057c0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c08c.md#insn-0057c0e8)
- 新版 [`0057c0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md#insn-0057c0b8) · [`0057c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md#insn-0057c0c4) · [`0057c0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c09c.md#insn-0057c0f8)

~~~diff
- 0057c0a8 ["INT_ADD", "register:40f0:8", ["const:57c0a8:8", "const:4:8"]]
- 0057c0a8 ["CALL", null, ["local:b0:8"]]
+ 0057c0b8 ["INT_ADD", "register:40f0:8", ["const:57c0b8:8", "const:4:8"]]
+ 0057c0b8 ["CALL", null, ["local:b0:8"]]
- 0057c0a8 bytes f9ffff97
+ 0057c0b8 bytes f9ffff97
- 0057c0b4 ["INT_ADD", "register:40f0:8", ["const:57c0b4:8", "const:4:8"]]
- 0057c0b4 ["CALL", null, ["local:b0:8"]]
+ 0057c0c4 ["INT_ADD", "register:40f0:8", ["const:57c0c4:8", "const:4:8"]]
+ 0057c0c4 ["CALL", null, ["local:b0:8"]]
- 0057c0b4 bytes f6ffff97
+ 0057c0c4 bytes f6ffff97
- 0057c0e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c0e8 ["INT_ADD", "register:40f0:8", ["const:57c0e8:8", "const:4:8"]]
- 0057c0e8 ["CALLIND", null, ["register:0:8"]]
+ 0057c0f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057c0f8 ["INT_ADD", "register:40f0:8", ["const:57c0f8:8", "const:4:8"]]
+ 0057c0f8 ["CALLIND", null, ["register:0:8"]]
- 0057c0e8 bytes 00013fd6
+ 0057c0f8 bytes 00013fd6
~~~


<a id="compare-bae8ff3ea9be6562cbbb8d69e319d2a9"></a>

### [`0057c0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c0fc.md) → [`0057c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md) FUN_0057c10c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00576a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576a58.md) [`0057c0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c0fc.md) · 呼出先 4件 [`0057c0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c0fc.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00576a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576a68.md) [`0057c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md) · 呼出先 4件 [`0057c10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c0fc.md#insn-0057c118) · [`0057c124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c0fc.md#insn-0057c124) · [`0057c138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c0fc.md#insn-0057c138)
- 新版 [`0057c128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md#insn-0057c128) · [`0057c134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md#insn-0057c134) · [`0057c148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c10c.md#insn-0057c148)

~~~diff
- 0057c118 ["INT_ADD", "register:40f0:8", ["const:57c118:8", "const:4:8"]]
- 0057c118 ["CALL", null, ["local:b0:8"]]
+ 0057c128 ["INT_ADD", "register:40f0:8", ["const:57c128:8", "const:4:8"]]
+ 0057c128 ["CALL", null, ["local:b0:8"]]
- 0057c118 bytes f9ffff97
+ 0057c128 bytes f9ffff97
- 0057c124 ["INT_ADD", "register:40f0:8", ["const:57c124:8", "const:4:8"]]
- 0057c124 ["CALL", null, ["local:b0:8"]]
+ 0057c134 ["INT_ADD", "register:40f0:8", ["const:57c134:8", "const:4:8"]]
+ 0057c134 ["CALL", null, ["local:b0:8"]]
- 0057c124 bytes f6ffff97
+ 0057c134 bytes f6ffff97
- 0057c138 ["INT_ADD", "register:40f0:8", ["const:57c138:8", "const:4:8"]]
- 0057c138 ["CALL", null, ["callee:00c55020:8"]]
+ 0057c148 ["INT_ADD", "register:40f0:8", ["const:57c148:8", "const:4:8"]]
+ 0057c148 ["CALL", null, ["callee:00c55020:8"]]
- 0057c138 bytes 16631b94
+ 0057c148 bytes b6631b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-118ae97cf60233c7efacbb280378ded1"></a>

### [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) → [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) FUN_0057c17c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 11件 [`00576cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00576/00576cfc.md) [`0057f050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f050.md) [`0057f1c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f1c8.md) [`0057f33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f33c.md) [`0057f4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f4bc.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 11件 [`00576d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00576/00576d0c.md) [`0057f060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f060.md) [`0057f1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f1d8.md) [`0057f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f34c.md) [`0057f4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f4cc.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md#insn-0057c1e0) · [`0057c204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md#insn-0057c204)
- 新版 [`0057c1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md#insn-0057c1f0) · [`0057c214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md#insn-0057c214)

~~~diff
- 0057c1e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c1e0 ["INT_ADD", "register:40f0:8", ["const:57c1e0:8", "const:4:8"]]
- 0057c1e0 ["CALLIND", null, ["register:0:8"]]
+ 0057c1f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057c1f0 ["INT_ADD", "register:40f0:8", ["const:57c1f0:8", "const:4:8"]]
+ 0057c1f0 ["CALLIND", null, ["register:0:8"]]
- 0057c1e0 bytes 00013fd6
+ 0057c1f0 bytes 00013fd6
- 0057c204 ["INT_ADD", "register:40f0:8", ["const:57c204:8", "const:4:8"]]
- 0057c204 ["CALL", null, ["callee:00c59210:8"]]
+ 0057c214 ["INT_ADD", "register:40f0:8", ["const:57c214:8", "const:4:8"]]
+ 0057c214 ["CALL", null, ["callee:00c59210:8"]]
- 0057c204 bytes 5f731b94
+ 0057c214 bytes ff731b94
~~~


<a id="compare-72c044eed43bed42edc3f8f9ea784ff2"></a>

### [`0057c208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c208.md) → [`0057c218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md) FUN_0057c218

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 16件 [`005773e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/005773e0.md) [`0057ad14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057ad14.md) [`0058cb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058cb24.md) [`006c408c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c4/006c408c.md) [`006d23ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d2/006d23ec.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 16件 [`005773f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/005773f0.md) [`0057ad24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057ad24.md) [`0058cb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058cb34.md) [`006c4098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c4/006c4098.md) [`006d23f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d2/006d23f8.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c208.md#insn-0057c274) · [`0057c284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c208.md#insn-0057c284) · [`0057c2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c208.md#insn-0057c2a4)
- 新版 [`0057c284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md#insn-0057c284) · [`0057c294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md#insn-0057c294) · [`0057c2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c218.md#insn-0057c2b4)

~~~diff
- 0057c274 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c274 ["INT_ADD", "register:40f0:8", ["const:57c274:8", "const:4:8"]]
- 0057c274 ["CALLIND", null, ["register:0:8"]]
+ 0057c284 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057c284 ["INT_ADD", "register:40f0:8", ["const:57c284:8", "const:4:8"]]
+ 0057c284 ["CALLIND", null, ["register:0:8"]]
- 0057c274 bytes 00013fd6
+ 0057c284 bytes 00013fd6
- 0057c284 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c284 ["INT_ADD", "register:40f0:8", ["const:57c284:8", "const:4:8"]]
- 0057c284 ["CALLIND", null, ["register:0:8"]]
+ 0057c294 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057c294 ["INT_ADD", "register:40f0:8", ["const:57c294:8", "const:4:8"]]
+ 0057c294 ["CALLIND", null, ["register:0:8"]]
- 0057c284 bytes 00013fd6
+ 0057c294 bytes 00013fd6
- 0057c2a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c2a4 ["INT_ADD", "register:40f0:8", ["const:57c2a4:8", "const:4:8"]]
- 0057c2a4 ["CALLIND", null, ["register:0:8"]]
+ 0057c2b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057c2b4 ["INT_ADD", "register:40f0:8", ["const:57c2b4:8", "const:4:8"]]
+ 0057c2b4 ["CALLIND", null, ["register:0:8"]]
- 0057c2a4 bytes 00013fd6
+ 0057c2b4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1d621d609d45889fd0f68e1d967a15f"></a>

### [`0057c410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c410.md) → [`0057c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c420.md) FUN_0057c420

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00577c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577c40.md) [`00577fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00577/00577fe0.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0057c56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c56c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`00577c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577c50.md) [`00577ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00577/00577ff0.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0057c57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c57c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c47c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c410.md#insn-0057c47c) · [`0057c4a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c410.md#insn-0057c4a8) · [`0057c508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c410.md#insn-0057c508)
- 新版 [`0057c48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c420.md#insn-0057c48c) · [`0057c4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c420.md#insn-0057c4b8) · [`0057c518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c420.md#insn-0057c518)

~~~diff
- 0057c47c ["INT_ADD", "register:40f0:8", ["const:57c47c:8", "const:4:8"]]
- 0057c47c ["CALL", null, ["callee:00c591c0:8"]]
+ 0057c48c ["INT_ADD", "register:40f0:8", ["const:57c48c:8", "const:4:8"]]
+ 0057c48c ["CALL", null, ["callee:00c591c0:8"]]
- 0057c47c bytes ad721b94
+ 0057c48c bytes 4d731b94
- 0057c4a8 ["INT_ADD", "register:40f0:8", ["const:57c4a8:8", "const:4:8"]]
- 0057c4a8 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0057c4b8 ["INT_ADD", "register:40f0:8", ["const:57c4b8:8", "const:4:8"]]
+ 0057c4b8 ["CALL", null, ["callee:00c54ff0:8"]]
- 0057c4a8 bytes 2e621b94
+ 0057c4b8 bytes ce621b94
- 0057c508 ["INT_ADD", "register:40f0:8", ["const:57c508:8", "const:4:8"]]
- 0057c508 ["CALL", null, ["callee:00c55020:8"]]
+ 0057c518 ["INT_ADD", "register:40f0:8", ["const:57c518:8", "const:4:8"]]
+ 0057c518 ["CALL", null, ["callee:00c55020:8"]]
- 0057c508 bytes 22621b94
+ 0057c518 bytes c2621b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60a504f1451afdfe148b1e65a91e45d2"></a>

### [`0057c580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c580.md) → [`0057c590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c590.md) FUN_0057c590

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00578380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578380.md) · 呼出先 4件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00578390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578390.md) · 呼出先 4件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c580.md#insn-0057c630) · [`0057c644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c580.md#insn-0057c644) · [`0057c658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c580.md#insn-0057c658)
- 新版 [`0057c640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c590.md#insn-0057c640) · [`0057c654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c590.md#insn-0057c654) · [`0057c668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c590.md#insn-0057c668)

~~~diff
- 0057c630 ["INT_ADD", "register:40f0:8", ["const:57c630:8", "const:4:8"]]
- 0057c630 ["CALL", null, ["callee:00494980:8"]]
+ 0057c640 ["INT_ADD", "register:40f0:8", ["const:57c640:8", "const:4:8"]]
+ 0057c640 ["CALL", null, ["callee:00494980:8"]]
- 0057c630 bytes d060fc97
+ 0057c640 bytes d060fc97
- 0057c644 ["INT_ADD", "register:40f0:8", ["const:57c644:8", "const:4:8"]]
- 0057c644 ["CALL", null, ["callee:00c55020:8"]]
+ 0057c654 ["INT_ADD", "register:40f0:8", ["const:57c654:8", "const:4:8"]]
+ 0057c654 ["CALL", null, ["callee:00c55020:8"]]
- 0057c644 bytes d3611b94
+ 0057c654 bytes 73621b94
- 0057c658 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c658 ["INT_ADD", "register:40f0:8", ["const:57c658:8", "const:4:8"]]
- 0057c658 ["CALLIND", null, ["register:0:8"]]
+ 0057c668 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057c668 ["INT_ADD", "register:40f0:8", ["const:57c668:8", "const:4:8"]]
+ 0057c668 ["CALLIND", null, ["register:0:8"]]
- 0057c658 bytes 00013fd6
+ 0057c668 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-619d592244fcaed0d2505ab03b1bc547"></a>

### [`0057c690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c690.md) → [`0057c6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md) FUN_0057c6a0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0057a95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057a95c.md) · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0057c56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c56c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0057a96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057a96c.md) · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0057c57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c57c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c6fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c690.md#insn-0057c6fc) · [`0057c728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c690.md#insn-0057c728) · [`0057c788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c690.md#insn-0057c788)
- 新版 [`0057c70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md#insn-0057c70c) · [`0057c738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md#insn-0057c738) · [`0057c798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c6a0.md#insn-0057c798)

~~~diff
- 0057c6fc ["INT_ADD", "register:40f0:8", ["const:57c6fc:8", "const:4:8"]]
- 0057c6fc ["CALL", null, ["callee:00c591c0:8"]]
+ 0057c70c ["INT_ADD", "register:40f0:8", ["const:57c70c:8", "const:4:8"]]
+ 0057c70c ["CALL", null, ["callee:00c591c0:8"]]
- 0057c6fc bytes 0d721b94
+ 0057c70c bytes ad721b94
- 0057c728 ["INT_ADD", "register:40f0:8", ["const:57c728:8", "const:4:8"]]
- 0057c728 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0057c738 ["INT_ADD", "register:40f0:8", ["const:57c738:8", "const:4:8"]]
+ 0057c738 ["CALL", null, ["callee:00c54ff0:8"]]
- 0057c728 bytes 8e611b94
+ 0057c738 bytes 2e621b94
- 0057c788 ["INT_ADD", "register:40f0:8", ["const:57c788:8", "const:4:8"]]
- 0057c788 ["CALL", null, ["callee:00c55020:8"]]
+ 0057c798 ["INT_ADD", "register:40f0:8", ["const:57c798:8", "const:4:8"]]
+ 0057c798 ["CALL", null, ["callee:00c55020:8"]]
- 0057c788 bytes 82611b94
+ 0057c798 bytes 22621b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0346b118b6866ca80edcdea665c15961"></a>

### [`0057c88c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c88c.md) → [`0057c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md) FUN_0057c89c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0057acb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057acb0.md) [`0057c88c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c88c.md) · 呼出先 2件 [`0057c88c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c88c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0057acc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acc0.md) [`0057c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md) · 呼出先 2件 [`0057c89c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c88c.md#insn-0057c8a8) · [`0057c8b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c88c.md#insn-0057c8b4) · [`0057c8e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c88c.md#insn-0057c8e8)
- 新版 [`0057c8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md#insn-0057c8b8) · [`0057c8c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md#insn-0057c8c4) · [`0057c8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c89c.md#insn-0057c8f8)

~~~diff
- 0057c8a8 ["INT_ADD", "register:40f0:8", ["const:57c8a8:8", "const:4:8"]]
- 0057c8a8 ["CALL", null, ["local:b0:8"]]
+ 0057c8b8 ["INT_ADD", "register:40f0:8", ["const:57c8b8:8", "const:4:8"]]
+ 0057c8b8 ["CALL", null, ["local:b0:8"]]
- 0057c8a8 bytes f9ffff97
+ 0057c8b8 bytes f9ffff97
- 0057c8b4 ["INT_ADD", "register:40f0:8", ["const:57c8b4:8", "const:4:8"]]
- 0057c8b4 ["CALL", null, ["local:b0:8"]]
+ 0057c8c4 ["INT_ADD", "register:40f0:8", ["const:57c8c4:8", "const:4:8"]]
+ 0057c8c4 ["CALL", null, ["local:b0:8"]]
- 0057c8b4 bytes f6ffff97
+ 0057c8c4 bytes f6ffff97
- 0057c8e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c8e8 ["INT_ADD", "register:40f0:8", ["const:57c8e8:8", "const:4:8"]]
- 0057c8e8 ["CALLIND", null, ["register:0:8"]]
+ 0057c8f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057c8f8 ["INT_ADD", "register:40f0:8", ["const:57c8f8:8", "const:4:8"]]
+ 0057c8f8 ["CALLIND", null, ["register:0:8"]]
- 0057c8e8 bytes 00013fd6
+ 0057c8f8 bytes 00013fd6
~~~


<a id="compare-49448491479ba78ccd35a58d5e40d581"></a>

### [`0057c8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c8fc.md) → [`0057c90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md) FUN_0057c90c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0057acb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057a/0057acb8.md) [`0057c8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c8fc.md) [`0058c788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058c/0058c788.md) · 呼出先 2件 [`0057c8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c8fc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`0057acc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057a/0057acc8.md) [`0057c90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md) [`0058c798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058c/0058c798.md) · 呼出先 2件 [`0057c90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057c918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c8fc.md#insn-0057c918) · [`0057c924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c8fc.md#insn-0057c924) · [`0057c958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c8fc.md#insn-0057c958)
- 新版 [`0057c928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md#insn-0057c928) · [`0057c934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md#insn-0057c934) · [`0057c968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c90c.md#insn-0057c968)

~~~diff
- 0057c918 ["INT_ADD", "register:40f0:8", ["const:57c918:8", "const:4:8"]]
- 0057c918 ["CALL", null, ["local:b0:8"]]
+ 0057c928 ["INT_ADD", "register:40f0:8", ["const:57c928:8", "const:4:8"]]
+ 0057c928 ["CALL", null, ["local:b0:8"]]
- 0057c918 bytes f9ffff97
+ 0057c928 bytes f9ffff97
- 0057c924 ["INT_ADD", "register:40f0:8", ["const:57c924:8", "const:4:8"]]
- 0057c924 ["CALL", null, ["local:b0:8"]]
+ 0057c934 ["INT_ADD", "register:40f0:8", ["const:57c934:8", "const:4:8"]]
+ 0057c934 ["CALL", null, ["local:b0:8"]]
- 0057c924 bytes f6ffff97
+ 0057c934 bytes f6ffff97
- 0057c958 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057c958 ["INT_ADD", "register:40f0:8", ["const:57c958:8", "const:4:8"]]
- 0057c958 ["CALLIND", null, ["register:0:8"]]
+ 0057c968 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057c968 ["INT_ADD", "register:40f0:8", ["const:57c968:8", "const:4:8"]]
+ 0057c968 ["CALLIND", null, ["register:0:8"]]
- 0057c958 bytes 00013fd6
+ 0057c968 bytes 00013fd6
~~~


<a id="compare-3e428dcc977130e8d2b0db30a2a75637"></a>

### [`0057c9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c9b4.md) → [`0057c9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md) FUN_0057c9c4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0057b4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057b/0057b4c4.md) [`00936e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00936/00936e3c.md) [`00ac9bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ac9/00ac9bac.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`0057b4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057b/0057b4d4.md) [`009371a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00937/009371a4.md) [`00ac9e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9e30.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057ca20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c9b4.md#insn-0057ca20) · [`0057ca30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c9b4.md#insn-0057ca30) · [`0057ca50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c9b4.md#insn-0057ca50)
- 新版 [`0057ca30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md#insn-0057ca30) · [`0057ca40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md#insn-0057ca40) · [`0057ca60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c9c4.md#insn-0057ca60)

~~~diff
- 0057ca20 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057ca20 ["INT_ADD", "register:40f0:8", ["const:57ca20:8", "const:4:8"]]
- 0057ca20 ["CALLIND", null, ["register:0:8"]]
+ 0057ca30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057ca30 ["INT_ADD", "register:40f0:8", ["const:57ca30:8", "const:4:8"]]
+ 0057ca30 ["CALLIND", null, ["register:0:8"]]
- 0057ca20 bytes 00013fd6
+ 0057ca30 bytes 00013fd6
- 0057ca30 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057ca30 ["INT_ADD", "register:40f0:8", ["const:57ca30:8", "const:4:8"]]
- 0057ca30 ["CALLIND", null, ["register:0:8"]]
+ 0057ca40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057ca40 ["INT_ADD", "register:40f0:8", ["const:57ca40:8", "const:4:8"]]
+ 0057ca40 ["CALLIND", null, ["register:0:8"]]
- 0057ca30 bytes 00013fd6
+ 0057ca40 bytes 00013fd6
- 0057ca50 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057ca50 ["INT_ADD", "register:40f0:8", ["const:57ca50:8", "const:4:8"]]
- 0057ca50 ["CALLIND", null, ["register:0:8"]]
+ 0057ca60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057ca60 ["INT_ADD", "register:40f0:8", ["const:57ca60:8", "const:4:8"]]
+ 0057ca60 ["CALLIND", null, ["register:0:8"]]
- 0057ca50 bytes 00013fd6
+ 0057ca60 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e26c6884a71e96b2a5cc9ddc50fcc633"></a>

### [`0057d034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d034.md) → [`0057d044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d044.md) FUN_0057d044

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b1e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d04c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d034.md#insn-0057d04c)
- 新版 [`0057d05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d044.md#insn-0057d05c)

~~~diff
- 0057d04c ["INT_ADD", "register:40f0:8", ["const:57d04c:8", "const:4:8"]]
- 0057d04c ["CALL", null, ["callee:00c5b470:8"]]
+ 0057d05c ["INT_ADD", "register:40f0:8", ["const:57d05c:8", "const:4:8"]]
+ 0057d05c ["CALL", null, ["callee:00c5b470:8"]]
- 0057d04c bytes 65781b94
+ 0057d05c bytes 05791b94
~~~


<a id="compare-61e2963b8bd59277a8ae74b820052f4f"></a>

### [`0057d0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d0c0.md) → [`0057d0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d0d0.md) FUN_0057d0d0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d0c0.md#insn-0057d0e0) · [`0057d0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d0c0.md#insn-0057d0f4)
- 新版 [`0057d0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d0d0.md#insn-0057d0f0) · [`0057d104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d0d0.md#insn-0057d104)

~~~diff
- 0057d0e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057d0e0 ["INT_ADD", "register:40f0:8", ["const:57d0e0:8", "const:4:8"]]
- 0057d0e0 ["CALLIND", null, ["register:0:8"]]
+ 0057d0f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057d0f0 ["INT_ADD", "register:40f0:8", ["const:57d0f0:8", "const:4:8"]]
+ 0057d0f0 ["CALLIND", null, ["register:0:8"]]
- 0057d0e0 bytes 00013fd6
+ 0057d0f0 bytes 00013fd6
- 0057d0f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057d0f4 ["INT_ADD", "register:40f0:8", ["const:57d0f4:8", "const:4:8"]]
- 0057d0f4 ["CALLIND", null, ["register:0:8"]]
+ 0057d104 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057d104 ["INT_ADD", "register:40f0:8", ["const:57d104:8", "const:4:8"]]
+ 0057d104 ["CALLIND", null, ["register:0:8"]]
- 0057d0f4 bytes 00013fd6
+ 0057d104 bytes 00013fd6
~~~


<a id="compare-22ccb807b5b930c7be0d06d1a5c2aae9"></a>

### [`0057d1c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d1c8.md) → [`0057d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d1d8.md) FUN_0057d1d8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b210.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d1c8.md#insn-0057d1e4)
- 新版 [`0057d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d1d8.md#insn-0057d1f4)

~~~diff
- 0057d1e4 ["INT_ADD", "register:40f0:8", ["const:57d1e4:8", "const:4:8"]]
- 0057d1e4 ["CALL", null, ["callee:00c5b4a0:8"]]
+ 0057d1f4 ["INT_ADD", "register:40f0:8", ["const:57d1f4:8", "const:4:8"]]
+ 0057d1f4 ["CALL", null, ["callee:00c5b4a0:8"]]
- 0057d1e4 bytes 0b781b94
+ 0057d1f4 bytes ab781b94
~~~


<a id="compare-715633939718a860cbe9abcfe7e6b912"></a>

### [`0057d48c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d48c.md) → [`0057d49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d49c.md) FUN_0057d49c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b1f0.md) [`00c5b210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b210.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b480.md) [`00c5b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d48c.md#insn-0057d4a4) · [`0057d4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d48c.md#insn-0057d4b4)
- 新版 [`0057d4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d49c.md#insn-0057d4b4) · [`0057d4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d49c.md#insn-0057d4c4)

~~~diff
- 0057d4a4 ["INT_ADD", "register:40f0:8", ["const:57d4a4:8", "const:4:8"]]
- 0057d4a4 ["CALL", null, ["callee:00c5b480:8"]]
+ 0057d4b4 ["INT_ADD", "register:40f0:8", ["const:57d4b4:8", "const:4:8"]]
+ 0057d4b4 ["CALL", null, ["callee:00c5b480:8"]]
- 0057d4a4 bytes 53771b94
+ 0057d4b4 bytes f3771b94
- 0057d4b4 ["INT_ADD", "register:40f0:8", ["const:57d4b4:8", "const:4:8"]]
- 0057d4b4 ["CALL", null, ["callee:00c5b4a0:8"]]
+ 0057d4c4 ["INT_ADD", "register:40f0:8", ["const:57d4c4:8", "const:4:8"]]
+ 0057d4c4 ["CALL", null, ["callee:00c5b4a0:8"]]
- 0057d4b4 bytes 57771b94
+ 0057d4c4 bytes f7771b94
~~~


<a id="compare-d4db2d154748a4d04b8407e00a277279"></a>

### [`0057d518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d518.md) → [`0057d528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d528.md) FUN_0057d528

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d518.md#insn-0057d530)
- 新版 [`0057d540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d528.md#insn-0057d540)

~~~diff
- 0057d530 ["INT_ADD", "register:40f0:8", ["const:57d530:8", "const:4:8"]]
- 0057d530 ["CALL", null, ["callee:00c5b330:8"]]
+ 0057d540 ["INT_ADD", "register:40f0:8", ["const:57d540:8", "const:4:8"]]
+ 0057d540 ["CALL", null, ["callee:00c5b330:8"]]
- 0057d530 bytes dc761b94
+ 0057d540 bytes 7c771b94
~~~


<a id="compare-aebb0e443f201b8337c67f9c1188e63e"></a>

### [`0057d54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d54c.md) → [`0057d55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d55c.md) FUN_0057d55c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5b260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b260.md) [`00c5b270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b270.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md) [`00c5b500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b500.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d54c.md#insn-0057d564) · [`0057d578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d54c.md#insn-0057d578) · [`0057d57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d54c.md#insn-0057d57c)
- 新版 [`0057d574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d55c.md#insn-0057d574) · [`0057d588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d55c.md#insn-0057d588) · [`0057d58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d55c.md#insn-0057d58c)

~~~diff
- 0057d564 ["INT_ADD", "register:40f0:8", ["const:57d564:8", "const:4:8"]]
- 0057d564 ["CALL", null, ["callee:00c5b4e0:8"]]
+ 0057d574 ["INT_ADD", "register:40f0:8", ["const:57d574:8", "const:4:8"]]
+ 0057d574 ["CALL", null, ["callee:00c5b4e0:8"]]
- 0057d564 bytes 3b771b94
+ 0057d574 bytes db771b94
- 0057d578 ["INT_ADD", "register:40f0:8", ["const:57d578:8", "const:4:8"]]
- 0057d578 ["CALL", null, ["callee:00c5b4f0:8"]]
+ 0057d588 ["INT_ADD", "register:40f0:8", ["const:57d588:8", "const:4:8"]]
+ 0057d588 ["CALL", null, ["callee:00c5b4f0:8"]]
- 0057d578 bytes 3a771b94
+ 0057d588 bytes da771b94
- 0057d57c ["INT_ADD", "register:40f0:8", ["const:57d57c:8", "const:4:8"]]
- 0057d57c ["CALL", null, ["callee:00c5b500:8"]]
+ 0057d58c ["INT_ADD", "register:40f0:8", ["const:57d58c:8", "const:4:8"]]
+ 0057d58c ["CALL", null, ["callee:00c5b500:8"]]
- 0057d57c bytes 3d771b94
+ 0057d58c bytes dd771b94
~~~


<a id="compare-3261c62dc6962b575a7679521e14fafe"></a>

### [`0057d594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d594.md) → [`0057d5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d5a4.md) FUN_0057d5a4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b260.md) [`00c5b280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b280.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md) [`00c5b510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d594.md#insn-0057d5b8) · [`0057d5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d594.md#insn-0057d5c0) · [`0057d5f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d594.md#insn-0057d5f4)
- 新版 [`0057d5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d5a4.md#insn-0057d5c8) · [`0057d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d5a4.md#insn-0057d5d0) · [`0057d604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d5a4.md#insn-0057d604)

~~~diff
- 0057d5b8 ["INT_ADD", "register:40f0:8", ["const:57d5b8:8", "const:4:8"]]
- 0057d5b8 ["CALL", null, ["callee:00c5b4f0:8"]]
+ 0057d5c8 ["INT_ADD", "register:40f0:8", ["const:57d5c8:8", "const:4:8"]]
+ 0057d5c8 ["CALL", null, ["callee:00c5b4f0:8"]]
- 0057d5b8 bytes 2a771b94
+ 0057d5c8 bytes ca771b94
- 0057d5c0 ["INT_ADD", "register:40f0:8", ["const:57d5c0:8", "const:4:8"]]
- 0057d5c0 ["CALL", null, ["callee:00c5b510:8"]]
+ 0057d5d0 ["INT_ADD", "register:40f0:8", ["const:57d5d0:8", "const:4:8"]]
+ 0057d5d0 ["CALL", null, ["callee:00c5b510:8"]]
- 0057d5c0 bytes 30771b94
+ 0057d5d0 bytes d0771b94
- 0057d5f4 ["INT_ADD", "register:40f0:8", ["const:57d5f4:8", "const:4:8"]]
- 0057d5f4 ["CALL", null, ["callee:00c59210:8"]]
+ 0057d604 ["INT_ADD", "register:40f0:8", ["const:57d604:8", "const:4:8"]]
+ 0057d604 ["CALL", null, ["callee:00c59210:8"]]
- 0057d5f4 bytes 636e1b94
+ 0057d604 bytes 036f1b94
~~~


<a id="compare-81172991fb79c6bc855d8fb533018d48"></a>

### [`0057d62c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d62c.md) → [`0057d63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d63c.md) FUN_0057d63c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b260.md) [`00c5b280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b280.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md) [`00c5b510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d62c.md#insn-0057d650) · [`0057d658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d62c.md#insn-0057d658) · [`0057d680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d62c.md#insn-0057d680)
- 新版 [`0057d660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d63c.md#insn-0057d660) · [`0057d668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d63c.md#insn-0057d668) · [`0057d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d63c.md#insn-0057d690)

~~~diff
- 0057d650 ["INT_ADD", "register:40f0:8", ["const:57d650:8", "const:4:8"]]
- 0057d650 ["CALL", null, ["callee:00c5b4f0:8"]]
+ 0057d660 ["INT_ADD", "register:40f0:8", ["const:57d660:8", "const:4:8"]]
+ 0057d660 ["CALL", null, ["callee:00c5b4f0:8"]]
- 0057d650 bytes 04771b94
+ 0057d660 bytes a4771b94
- 0057d658 ["INT_ADD", "register:40f0:8", ["const:57d658:8", "const:4:8"]]
- 0057d658 ["CALL", null, ["callee:00c5b510:8"]]
+ 0057d668 ["INT_ADD", "register:40f0:8", ["const:57d668:8", "const:4:8"]]
+ 0057d668 ["CALL", null, ["callee:00c5b510:8"]]
- 0057d658 bytes 0a771b94
+ 0057d668 bytes aa771b94
- 0057d680 ["INT_ADD", "register:40f0:8", ["const:57d680:8", "const:4:8"]]
- 0057d680 ["CALL", null, ["callee:00c59210:8"]]
+ 0057d690 ["INT_ADD", "register:40f0:8", ["const:57d690:8", "const:4:8"]]
+ 0057d690 ["CALL", null, ["callee:00c59210:8"]]
- 0057d680 bytes 406e1b94
+ 0057d690 bytes e06e1b94
~~~


<a id="compare-fbe9620037b7833b1cf5c92bd7b5e607"></a>

### [`0057d77c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d77c.md) → [`0057d78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d78c.md) FUN_0057d78c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057d7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d77c.md#insn-0057d7a4) · [`0057d7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057d77c.md#insn-0057d7b8)
- 新版 [`0057d7b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d78c.md#insn-0057d7b4) · [`0057d7c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057d78c.md#insn-0057d7c8)

~~~diff
- 0057d7a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057d7a4 ["INT_ADD", "register:40f0:8", ["const:57d7a4:8", "const:4:8"]]
- 0057d7a4 ["CALLIND", null, ["register:0:8"]]
+ 0057d7b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057d7b4 ["INT_ADD", "register:40f0:8", ["const:57d7b4:8", "const:4:8"]]
+ 0057d7b4 ["CALLIND", null, ["register:0:8"]]
- 0057d7a4 bytes 00013fd6
+ 0057d7b4 bytes 00013fd6
- 0057d7b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057d7b8 ["INT_ADD", "register:40f0:8", ["const:57d7b8:8", "const:4:8"]]
- 0057d7b8 ["CALLIND", null, ["register:0:8"]]
+ 0057d7c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057d7c8 ["INT_ADD", "register:40f0:8", ["const:57d7c8:8", "const:4:8"]]
+ 0057d7c8 ["CALLIND", null, ["register:0:8"]]
- 0057d7b8 bytes 00013fd6
+ 0057d7c8 bytes 00013fd6
~~~


<a id="compare-6f0ddf557d87756295eee89bc17d97b7"></a>

### [`0057da44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057da44.md) → [`0057da54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057da54.md) FUN_0057da54

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057da54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057da44.md#insn-0057da54)
- 新版 [`0057da64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057da54.md#insn-0057da64)

~~~diff
- 0057da54 ["INT_ADD", "register:40f0:8", ["const:57da54:8", "const:4:8"]]
- 0057da54 ["CALL", null, ["callee:00c5b390:8"]]
+ 0057da64 ["INT_ADD", "register:40f0:8", ["const:57da64:8", "const:4:8"]]
+ 0057da64 ["CALL", null, ["callee:00c5b390:8"]]
- 0057da54 bytes ab751b94
+ 0057da64 bytes 4b761b94
~~~


<a id="compare-f4d84f1b22f7c8652730b263753cdf9d"></a>

### [`0057da68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057da68.md) → [`0057da78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057da78.md) FUN_0057da78

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b530.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057da84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057da68.md#insn-0057da84)
- 新版 [`0057da94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057da78.md#insn-0057da94)

~~~diff
- 0057da84 ["INT_ADD", "register:40f0:8", ["const:57da84:8", "const:4:8"]]
- 0057da84 ["CALL", null, ["callee:00c5b530:8"]]
+ 0057da94 ["INT_ADD", "register:40f0:8", ["const:57da94:8", "const:4:8"]]
+ 0057da94 ["CALL", null, ["callee:00c5b530:8"]]
- 0057da84 bytes 07761b94
+ 0057da94 bytes a7761b94
~~~


<a id="compare-078465bbeb0de1dcde6f2b01962f1804"></a>

### [`0057db24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057db24.md) → [`0057db34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057db34.md) FUN_0057db34

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057db60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057db24.md#insn-0057db60)
- 新版 [`0057db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057db34.md#insn-0057db70)

~~~diff
- 0057db60 ["INT_ADD", "register:40f0:8", ["const:57db60:8", "const:4:8"]]
- 0057db60 ["CALL", null, ["callee:00c5b550:8"]]
+ 0057db70 ["INT_ADD", "register:40f0:8", ["const:57db70:8", "const:4:8"]]
+ 0057db70 ["CALL", null, ["callee:00c5b550:8"]]
- 0057db60 bytes d8751b94
+ 0057db70 bytes 78761b94
~~~


<a id="compare-5e0e8c107daf8f9854babc1800a1d7ab"></a>

### [`0057db80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057db80.md) → [`0057db90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057db90.md) FUN_0057db90

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057dba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057db80.md#insn-0057dba8)
- 新版 [`0057dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057db90.md#insn-0057dbb8)

~~~diff
- 0057dba8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0057dba8 ["INT_ADD", "register:40f0:8", ["const:57dba8:8", "const:4:8"]]
- 0057dba8 ["CALLIND", null, ["register:0:8"]]
+ 0057dbb8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0057dbb8 ["INT_ADD", "register:40f0:8", ["const:57dbb8:8", "const:4:8"]]
+ 0057dbb8 ["CALLIND", null, ["register:0:8"]]
- 0057dba8 bytes 20013fd6
+ 0057dbb8 bytes 20013fd6
~~~


<a id="compare-2f15f5ad1d8420420f3980354c07664e"></a>

### [`0057dbd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dbd4.md) → [`0057dbe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dbe4.md) FUN_0057dbe4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057dc04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dbd4.md#insn-0057dc04) · [`0057dc28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dbd4.md#insn-0057dc28) · [`0057dc38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dbd4.md#insn-0057dc38)
- 新版 [`0057dc14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dbe4.md#insn-0057dc14) · [`0057dc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dbe4.md#insn-0057dc38) · [`0057dc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dbe4.md#insn-0057dc48)

~~~diff
- 0057dc04 ["COPY", "register:0:8", ["register:4048:8"]]
- 0057dc04 ["INT_ADD", "register:40f0:8", ["const:57dc04:8", "const:4:8"]]
- 0057dc04 ["CALLIND", null, ["register:0:8"]]
+ 0057dc14 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0057dc14 ["INT_ADD", "register:40f0:8", ["const:57dc14:8", "const:4:8"]]
+ 0057dc14 ["CALLIND", null, ["register:0:8"]]
- 0057dc04 bytes 20013fd6
+ 0057dc14 bytes 20013fd6
- 0057dc28 ["COPY", "register:0:8", ["register:4048:8"]]
- 0057dc28 ["INT_ADD", "register:40f0:8", ["const:57dc28:8", "const:4:8"]]
- 0057dc28 ["CALLIND", null, ["register:0:8"]]
+ 0057dc38 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0057dc38 ["INT_ADD", "register:40f0:8", ["const:57dc38:8", "const:4:8"]]
+ 0057dc38 ["CALLIND", null, ["register:0:8"]]
- 0057dc28 bytes 20013fd6
+ 0057dc38 bytes 20013fd6
- 0057dc38 ["INT_ADD", "register:40f0:8", ["const:57dc38:8", "const:4:8"]]
- 0057dc38 ["CALL", null, ["callee:00c5b550:8"]]
+ 0057dc48 ["INT_ADD", "register:40f0:8", ["const:57dc48:8", "const:4:8"]]
+ 0057dc48 ["CALL", null, ["callee:00c5b550:8"]]
- 0057dc38 bytes a2751b94
+ 0057dc48 bytes 42761b94
~~~


<a id="compare-9e604481c7302d9272b87beb0a6bf2b2"></a>

### [`0057dc64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dc64.md) → [`0057dc74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dc74.md) FUN_0057dc74

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b260.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057dc84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dc64.md#insn-0057dc84)
- 新版 [`0057dc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dc74.md#insn-0057dc94)

~~~diff
- 0057dc84 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057dc84 ["INT_ADD", "register:40f0:8", ["const:57dc84:8", "const:4:8"]]
- 0057dc84 ["CALLIND", null, ["register:0:8"]]
+ 0057dc94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057dc94 ["INT_ADD", "register:40f0:8", ["const:57dc94:8", "const:4:8"]]
+ 0057dc94 ["CALLIND", null, ["register:0:8"]]
- 0057dc84 bytes 00013fd6
+ 0057dc94 bytes 00013fd6
~~~


<a id="compare-a8c13c51f89bbf00aee3369e17183a50"></a>

### [`0057dcb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dcb4.md) → [`0057dcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dcc4.md) FUN_0057dcc4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b260.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057dcd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057d/0057dcb4.md#insn-0057dcd8)
- 新版 [`0057dce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057d/0057dcc4.md#insn-0057dce8)

~~~diff
- 0057dcd8 ["COPY", "register:0:8", ["register:4040:8"]]
- 0057dcd8 ["INT_ADD", "register:40f0:8", ["const:57dcd8:8", "const:4:8"]]
- 0057dcd8 ["CALLIND", null, ["register:0:8"]]
+ 0057dce8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057dce8 ["INT_ADD", "register:40f0:8", ["const:57dce8:8", "const:4:8"]]
+ 0057dce8 ["CALLIND", null, ["register:0:8"]]
- 0057dcd8 bytes 00013fd6
+ 0057dce8 bytes 00013fd6
~~~


<a id="compare-c4e71ae6edbab42bec61ceeeb66fb477"></a>

### [`0057e034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e034.md) → [`0057e044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e044.md) FUN_0057e044

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5b2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2d0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5b560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b560.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e034.md#insn-0057e05c) · [`0057e0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e034.md#insn-0057e0d0) · [`0057e0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e034.md#insn-0057e0f0)
- 新版 [`0057e06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e044.md#insn-0057e06c) · [`0057e0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e044.md#insn-0057e0e0) · [`0057e100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e044.md#insn-0057e100)

~~~diff
- 0057e05c ["INT_ADD", "register:40f0:8", ["const:57e05c:8", "const:4:8"]]
- 0057e05c ["CALL", null, ["callee:00c5b560:8"]]
+ 0057e06c ["INT_ADD", "register:40f0:8", ["const:57e06c:8", "const:4:8"]]
+ 0057e06c ["CALL", null, ["callee:00c5b560:8"]]
- 0057e05c bytes 9d741b94
+ 0057e06c bytes 3d751b94
- 0057e0d0 ["INT_ADD", "register:40f0:8", ["const:57e0d0:8", "const:4:8"]]
- 0057e0d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0057e0e0 ["INT_ADD", "register:40f0:8", ["const:57e0e0:8", "const:4:8"]]
+ 0057e0e0 ["CALL", null, ["callee:00c591c0:8"]]
- 0057e0d0 bytes 986b1b94
+ 0057e0e0 bytes 386c1b94
- 0057e0f0 ["INT_ADD", "register:40f0:8", ["const:57e0f0:8", "const:4:8"]]
- 0057e0f0 ["CALL", null, ["callee:00c59270:8"]]
+ 0057e100 ["INT_ADD", "register:40f0:8", ["const:57e100:8", "const:4:8"]]
+ 0057e100 ["CALL", null, ["callee:00c59270:8"]]
- 0057e0f0 bytes bc6b1b94
+ 0057e100 bytes 5c6c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74e2a6e6bfef0a2a26aed86370f85195"></a>

### [`0057e148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e148.md) → [`0057e158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e158.md) FUN_0057e158

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00580804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580804.md) · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 1件 [`00580814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580814.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e148.md#insn-0057e164)
- 新版 [`0057e174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e158.md#insn-0057e174)

~~~diff
- 0057e164 ["INT_ADD", "register:40f0:8", ["const:57e164:8", "const:4:8"]]
- 0057e164 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0057e174 ["INT_ADD", "register:40f0:8", ["const:57e174:8", "const:4:8"]]
+ 0057e174 ["CALL", null, ["callee:00c54ff0:8"]]
- 0057e164 bytes ff5a1b94
+ 0057e174 bytes 9f5b1b94
~~~


<a id="compare-d9263ea9ad6046a16e30c19101a868fd"></a>

### [`0057e3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e3a0.md) → [`0057e3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e3b0.md) FUN_0057e3b0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e3bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e3a0.md#insn-0057e3bc) · [`0057e3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e3a0.md#insn-0057e3dc)
- 新版 [`0057e3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e3b0.md#insn-0057e3cc) · [`0057e3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e3b0.md#insn-0057e3ec)

~~~diff
- 0057e3bc ["INT_ADD", "register:40f0:8", ["const:57e3bc:8", "const:4:8"]]
- 0057e3bc ["CALL", null, ["callee:00c55020:8"]]
+ 0057e3cc ["INT_ADD", "register:40f0:8", ["const:57e3cc:8", "const:4:8"]]
+ 0057e3cc ["CALL", null, ["callee:00c55020:8"]]
- 0057e3bc bytes 755a1b94
+ 0057e3cc bytes 155b1b94
- 0057e3dc ["COPY", "register:0:8", ["register:4040:8"]]
- 0057e3dc ["INT_ADD", "register:40f0:8", ["const:57e3dc:8", "const:4:8"]]
- 0057e3dc ["CALLIND", null, ["register:0:8"]]
+ 0057e3ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 0057e3ec ["INT_ADD", "register:40f0:8", ["const:57e3ec:8", "const:4:8"]]
+ 0057e3ec ["CALLIND", null, ["register:0:8"]]
- 0057e3dc bytes 00013fd6
+ 0057e3ec bytes 00013fd6
~~~


<a id="compare-87a305d6a4de2a3a083f6816c98bf32c"></a>

### [`0057e748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e748.md) → [`0057e758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e758.md) FUN_0057e758

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00550f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f7c.md) · 呼出先 1件 [`00c5b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2f0.md)
- 新版 呼出元 1件 [`00550f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f8c.md) · 呼出先 1件 [`00c5b580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e748.md#insn-0057e764)
- 新版 [`0057e774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e758.md#insn-0057e774)

~~~diff
- 0057e764 ["INT_ADD", "register:40f0:8", ["const:57e764:8", "const:4:8"]]
- 0057e764 ["CALL", null, ["callee:00c5b580:8"]]
+ 0057e774 ["INT_ADD", "register:40f0:8", ["const:57e774:8", "const:4:8"]]
+ 0057e774 ["CALL", null, ["callee:00c5b580:8"]]
- 0057e764 bytes e3721b94
+ 0057e774 bytes 83731b94
~~~


<a id="compare-cd2d6df3214f0bc7059253cc55a77f76"></a>

### [`0057e778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e778.md) → [`0057e788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e788.md) FUN_0057e788

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00550f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f80.md) · 呼出先 5件 [`00550f04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f04.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a900.md)
- 新版 呼出元 1件 [`00550f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f90.md) · 呼出先 5件 [`00550f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550f14.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057e7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e778.md#insn-0057e7b0) · [`0057e7c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e778.md#insn-0057e7c4) · [`0057e7e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e778.md#insn-0057e7e0)
- 新版 [`0057e7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e788.md#insn-0057e7c0) · [`0057e7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e788.md#insn-0057e7d4) · [`0057e7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e788.md#insn-0057e7f0)

~~~diff
- 0057e7b0 ["INT_ADD", "register:40f0:8", ["const:57e7b0:8", "const:4:8"]]
- 0057e7b0 ["CALL", null, ["callee:00c5ab90:8"]]
+ 0057e7c0 ["INT_ADD", "register:40f0:8", ["const:57e7c0:8", "const:4:8"]]
+ 0057e7c0 ["CALL", null, ["callee:00c5ab90:8"]]
- 0057e7b0 bytes 54701b94
+ 0057e7c0 bytes f4701b94
- 0057e7c4 ["INT_ADD", "register:40f0:8", ["const:57e7c4:8", "const:4:8"]]
- 0057e7c4 ["CALL", null, ["callee:00550f14:8"]]
+ 0057e7d4 ["INT_ADD", "register:40f0:8", ["const:57e7d4:8", "const:4:8"]]
+ 0057e7d4 ["CALL", null, ["callee:00550f14:8"]]
- 0057e7c4 bytes d049ff97
+ 0057e7d4 bytes d049ff97
- 0057e7e0 ["INT_ADD", "register:40f0:8", ["const:57e7e0:8", "const:4:8"]]
- 0057e7e0 ["CALL", null, ["callee:00c55020:8"]]
+ 0057e7f0 ["INT_ADD", "register:40f0:8", ["const:57e7f0:8", "const:4:8"]]
+ 0057e7f0 ["CALL", null, ["callee:00c55020:8"]]
- 0057e7e0 bytes 6c591b94
+ 0057e7f0 bytes 0c5a1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54c11da9e4e5346ab0edfb8423685120"></a>

### [`0057eeec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057eeec.md) → [`0057eefc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eefc.md) FUN_0057eefc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00550f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550f90.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a900.md)
- 新版 呼出元 1件 [`00550fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550fa0.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057ef1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057eeec.md#insn-0057ef1c) · [`0057ef4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057eeec.md#insn-0057ef4c)
- 新版 [`0057ef2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eefc.md#insn-0057ef2c) · [`0057ef5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eefc.md#insn-0057ef5c)

~~~diff
- 0057ef1c ["INT_ADD", "register:40f0:8", ["const:57ef1c:8", "const:4:8"]]
- 0057ef1c ["CALL", null, ["callee:00c5ab90:8"]]
+ 0057ef2c ["INT_ADD", "register:40f0:8", ["const:57ef2c:8", "const:4:8"]]
+ 0057ef2c ["CALL", null, ["callee:00c5ab90:8"]]
- 0057ef1c bytes 796e1b94
+ 0057ef2c bytes 196f1b94
- 0057ef4c ["INT_ADD", "register:40f0:8", ["const:57ef4c:8", "const:4:8"]]
- 0057ef4c ["CALL", null, ["callee:00c59210:8"]]
+ 0057ef5c ["INT_ADD", "register:40f0:8", ["const:57ef5c:8", "const:4:8"]]
+ 0057ef5c ["CALL", null, ["callee:00c59210:8"]]
- 0057ef4c bytes 0d681b94
+ 0057ef5c bytes ad681b94
~~~


<a id="compare-5fefe8f9a773fba711dbfb51873b4e77"></a>

### [`0057ef54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057ef54.md) → [`0057ef64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057ef64.md) FUN_0057ef64

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0055108c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/0055108c.md) · 呼出先 1件 [`00c5b300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b300.md)
- 新版 呼出元 1件 [`0055109c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/0055109c.md) · 呼出先 1件 [`00c5b590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b590.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057ef6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057ef54.md#insn-0057ef6c)
- 新版 [`0057ef7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057ef64.md#insn-0057ef7c)

~~~diff
- 0057ef6c ["INT_ADD", "register:40f0:8", ["const:57ef6c:8", "const:4:8"]]
- 0057ef6c ["CALL", null, ["callee:00c5b590:8"]]
+ 0057ef7c ["INT_ADD", "register:40f0:8", ["const:57ef7c:8", "const:4:8"]]
+ 0057ef7c ["CALL", null, ["callee:00c5b590:8"]]
- 0057ef6c bytes e5701b94
+ 0057ef7c bytes 85711b94
~~~


<a id="compare-f422343d0dd5f7fbbd8105b70a206219"></a>

### [`0057ef80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057ef80.md) → [`0057ef90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057ef90.md) FUN_0057ef90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00551090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/00551090.md) · 呼出先 1件 [`00c5b330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b330.md)
- 新版 呼出元 1件 [`005510a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a0.md) · 呼出先 1件 [`00c5b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b5c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057efa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057ef80.md#insn-0057efa8)
- 新版 [`0057efb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057ef90.md#insn-0057efb8)

~~~diff
- 0057efa8 ["INT_ADD", "register:40f0:8", ["const:57efa8:8", "const:4:8"]]
- 0057efa8 ["CALL", null, ["callee:00c5b5c0:8"]]
+ 0057efb8 ["INT_ADD", "register:40f0:8", ["const:57efb8:8", "const:4:8"]]
+ 0057efb8 ["CALL", null, ["callee:00c5b5c0:8"]]
- 0057efa8 bytes e2701b94
+ 0057efb8 bytes 82711b94
~~~


<a id="compare-65209f255e8d7cd0f85ec89ec03c9294"></a>

### [`0057efbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057efbc.md) → [`0057efcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057efcc.md) FUN_0057efcc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00551094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00551/00551094.md) · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b340.md)
- 新版 呼出元 1件 [`005510a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00551/005510a4.md) · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b5d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057efec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057efbc.md#insn-0057efec) · [`0057f024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057efbc.md#insn-0057f024)
- 新版 [`0057effc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057efcc.md#insn-0057effc) · [`0057f034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057efcc.md#insn-0057f034)

~~~diff
- 0057efec ["INT_ADD", "register:40f0:8", ["const:57efec:8", "const:4:8"]]
- 0057efec ["CALL", null, ["callee:00c5b5d0:8"]]
+ 0057effc ["INT_ADD", "register:40f0:8", ["const:57effc:8", "const:4:8"]]
+ 0057effc ["CALL", null, ["callee:00c5b5d0:8"]]
- 0057efec bytes d5701b94
+ 0057effc bytes 75711b94
- 0057f024 ["INT_ADD", "register:40f0:8", ["const:57f024:8", "const:4:8"]]
- 0057f024 ["CALL", null, ["callee:00c59210:8"]]
+ 0057f034 ["INT_ADD", "register:40f0:8", ["const:57f034:8", "const:4:8"]]
+ 0057f034 ["CALL", null, ["callee:00c59210:8"]]
- 0057f024 bytes d7671b94
+ 0057f034 bytes 77681b94
~~~


<a id="compare-03806eadf90d000b06cf22999126f99a"></a>

### [`0057f02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f02c.md) → [`0057f03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f03c.md) FUN_0057f03c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005555f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555f4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00555604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555604.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057f03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f02c.md#insn-0057f03c)
- 新版 [`0057f04c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f03c.md#insn-0057f04c)

~~~diff
- 0057f03c ["INT_ADD", "register:40f0:8", ["const:57f03c:8", "const:4:8"]]
- 0057f03c ["CALL", null, ["callee:00555604:8"]]
+ 0057f04c ["INT_ADD", "register:40f0:8", ["const:57f04c:8", "const:4:8"]]
+ 0057f04c ["CALL", null, ["callee:00555604:8"]]
- 0057f03c bytes 6e59ff97
+ 0057f04c bytes 6e59ff97
~~~


<a id="compare-bf96db0bbedb557bcfef20d6fabb204c"></a>

### [`0057f050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f050.md) → [`0057f060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f060.md) FUN_0057f060

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057f078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f050.md#insn-0057f078) · [`0057f080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f050.md#insn-0057f080) · [`0057f0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f050.md#insn-0057f0d0)
- 新版 [`0057f088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f060.md#insn-0057f088) · [`0057f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f060.md#insn-0057f090) · [`0057f0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f060.md#insn-0057f0e0)

~~~diff
- 0057f078 ["INT_ADD", "register:40f0:8", ["const:57f078:8", "const:4:8"]]
- 0057f078 ["CALL", null, ["callee:005891dc:8"]]
+ 0057f088 ["INT_ADD", "register:40f0:8", ["const:57f088:8", "const:4:8"]]
+ 0057f088 ["CALL", null, ["callee:005891dc:8"]]
- 0057f078 bytes 55280094
+ 0057f088 bytes 55280094
- 0057f080 ["INT_ADD", "register:40f0:8", ["const:57f080:8", "const:4:8"]]
- 0057f080 ["CALL", null, ["callee:005894cc:8"]]
+ 0057f090 ["INT_ADD", "register:40f0:8", ["const:57f090:8", "const:4:8"]]
+ 0057f090 ["CALL", null, ["callee:005894cc:8"]]
- 0057f080 bytes 0f290094
+ 0057f090 bytes 0f290094
- 0057f0d0 ["INT_ADD", "register:40f0:8", ["const:57f0d0:8", "const:4:8"]]
- 0057f0d0 ["CALL", null, ["callee:00589690:8"]]
+ 0057f0e0 ["INT_ADD", "register:40f0:8", ["const:57f0e0:8", "const:4:8"]]
+ 0057f0e0 ["CALL", null, ["callee:00589690:8"]]
- 0057f0d0 bytes 6c290094
+ 0057f0e0 bytes 6c290094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f5786113b3bc223818bf8d8c6911da6c"></a>

### [`0057f1c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f1c8.md) → [`0057f1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f1d8.md) FUN_0057f1d8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057f1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f1c8.md#insn-0057f1f0) · [`0057f1f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f1c8.md#insn-0057f1f8) · [`0057f244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f1c8.md#insn-0057f244)
- 新版 [`0057f200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f1d8.md#insn-0057f200) · [`0057f208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f1d8.md#insn-0057f208) · [`0057f254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f1d8.md#insn-0057f254)

~~~diff
- 0057f1f0 ["INT_ADD", "register:40f0:8", ["const:57f1f0:8", "const:4:8"]]
- 0057f1f0 ["CALL", null, ["callee:005891dc:8"]]
+ 0057f200 ["INT_ADD", "register:40f0:8", ["const:57f200:8", "const:4:8"]]
+ 0057f200 ["CALL", null, ["callee:005891dc:8"]]
- 0057f1f0 bytes f7270094
+ 0057f200 bytes f7270094
- 0057f1f8 ["INT_ADD", "register:40f0:8", ["const:57f1f8:8", "const:4:8"]]
- 0057f1f8 ["CALL", null, ["callee:005894cc:8"]]
+ 0057f208 ["INT_ADD", "register:40f0:8", ["const:57f208:8", "const:4:8"]]
+ 0057f208 ["CALL", null, ["callee:005894cc:8"]]
- 0057f1f8 bytes b1280094
+ 0057f208 bytes b1280094
- 0057f244 ["INT_ADD", "register:40f0:8", ["const:57f244:8", "const:4:8"]]
- 0057f244 ["CALL", null, ["callee:00589690:8"]]
+ 0057f254 ["INT_ADD", "register:40f0:8", ["const:57f254:8", "const:4:8"]]
+ 0057f254 ["CALL", null, ["callee:00589690:8"]]
- 0057f244 bytes 0f290094
+ 0057f254 bytes 0f290094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ca271f169524682ca02aacce58b0173"></a>

### [`0057f4bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f4bc.md) → [`0057f4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f4cc.md) FUN_0057f4cc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 7件 [`0057c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057c/0057c16c.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`0057c17c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057c/0057c17c.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0057f4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f4bc.md#insn-0057f4e4) · [`0057f4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f4bc.md#insn-0057f4ec) · [`0057f53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f4bc.md#insn-0057f53c)
- 新版 [`0057f4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f4cc.md#insn-0057f4f4) · [`0057f4fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f4cc.md#insn-0057f4fc) · [`0057f54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f4cc.md#insn-0057f54c)

~~~diff
- 0057f4e4 ["INT_ADD", "register:40f0:8", ["const:57f4e4:8", "const:4:8"]]
- 0057f4e4 ["CALL", null, ["callee:005891dc:8"]]
+ 0057f4f4 ["INT_ADD", "register:40f0:8", ["const:57f4f4:8", "const:4:8"]]
+ 0057f4f4 ["CALL", null, ["callee:005891dc:8"]]
- 0057f4e4 bytes 3a270094
+ 0057f4f4 bytes 3a270094
- 0057f4ec ["INT_ADD", "register:40f0:8", ["const:57f4ec:8", "const:4:8"]]
- 0057f4ec ["CALL", null, ["callee:005894cc:8"]]
+ 0057f4fc ["INT_ADD", "register:40f0:8", ["const:57f4fc:8", "const:4:8"]]
+ 0057f4fc ["CALL", null, ["callee:005894cc:8"]]
- 0057f4ec bytes f4270094
+ 0057f4fc bytes f4270094
- 0057f53c ["INT_ADD", "register:40f0:8", ["const:57f53c:8", "const:4:8"]]
- 0057f53c ["CALL", null, ["callee:00589690:8"]]
+ 0057f54c ["INT_ADD", "register:40f0:8", ["const:57f54c:8", "const:4:8"]]
+ 0057f54c ["CALL", null, ["callee:00589690:8"]]
- 0057f53c bytes 51280094
+ 0057f54c bytes 51280094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-784b00f01192643baa1ad61d0b058f5c"></a>

### [`00580080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580080.md) → [`00580090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580090.md) FUN_00580090

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005555fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/005555fc.md) · 呼出先 3件 [`0057fe6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fe6c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0055560c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/0055560c.md) · 呼出先 3件 [`0057fe7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005800a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580080.md#insn-005800a4) · [`005800b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580080.md#insn-005800b4) · [`00580104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580080.md#insn-00580104)
- 新版 [`005800b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580090.md#insn-005800b4) · [`005800c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580090.md#insn-005800c4) · [`00580114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580090.md#insn-00580114)

~~~diff
- 005800a4 ["INT_ADD", "register:40f0:8", ["const:5800a4:8", "const:4:8"]]
- 005800a4 ["CALL", null, ["callee:0057fe7c:8"]]
+ 005800b4 ["INT_ADD", "register:40f0:8", ["const:5800b4:8", "const:4:8"]]
+ 005800b4 ["CALL", null, ["callee:0057fe7c:8"]]
- 005800a4 bytes 72ffff97
+ 005800b4 bytes 72ffff97
- 005800b4 ["INT_ADD", "register:40f0:8", ["const:5800b4:8", "const:4:8"]]
- 005800b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005800c4 ["INT_ADD", "register:40f0:8", ["const:5800c4:8", "const:4:8"]]
+ 005800c4 ["CALL", null, ["callee:00c591e0:8"]]
- 005800b4 bytes a7631b94
+ 005800c4 bytes 47641b94
- 00580104 ["INT_ADD", "register:40f0:8", ["const:580104:8", "const:4:8"]]
- 00580104 ["CALL", null, ["callee:00c59210:8"]]
+ 00580114 ["INT_ADD", "register:40f0:8", ["const:580114:8", "const:4:8"]]
+ 00580114 ["CALL", null, ["callee:00c59210:8"]]
- 00580104 bytes 9f631b94
+ 00580114 bytes 3f641b94
~~~


<a id="compare-fd0166d8f39a03bb07388231952419b8"></a>

### [`0058025c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/0058025c.md) → [`0058026c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/0058026c.md) FUN_0058026c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00555608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00555/00555608.md) · 呼出先 3件 [`0057fe6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057fe6c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00555618`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00555/00555618.md) · 呼出先 3件 [`0057fe7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057fe7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058029c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/0058025c.md#insn-0058029c) · [`005802ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/0058025c.md#insn-005802ac) · [`005802fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/0058025c.md#insn-005802fc)
- 新版 [`005802ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/0058026c.md#insn-005802ac) · [`005802bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/0058026c.md#insn-005802bc) · [`0058030c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/0058026c.md#insn-0058030c)

~~~diff
- 0058029c ["INT_ADD", "register:40f0:8", ["const:58029c:8", "const:4:8"]]
- 0058029c ["CALL", null, ["callee:0057fe7c:8"]]
+ 005802ac ["INT_ADD", "register:40f0:8", ["const:5802ac:8", "const:4:8"]]
+ 005802ac ["CALL", null, ["callee:0057fe7c:8"]]
- 0058029c bytes f4feff97
+ 005802ac bytes f4feff97
- 005802ac ["INT_ADD", "register:40f0:8", ["const:5802ac:8", "const:4:8"]]
- 005802ac ["CALL", null, ["callee:00c591e0:8"]]
+ 005802bc ["INT_ADD", "register:40f0:8", ["const:5802bc:8", "const:4:8"]]
+ 005802bc ["CALL", null, ["callee:00c591e0:8"]]
- 005802ac bytes 29631b94
+ 005802bc bytes c9631b94
- 005802fc ["INT_ADD", "register:40f0:8", ["const:5802fc:8", "const:4:8"]]
- 005802fc ["CALL", null, ["callee:00c59210:8"]]
+ 0058030c ["INT_ADD", "register:40f0:8", ["const:58030c:8", "const:4:8"]]
+ 0058030c ["CALL", null, ["callee:00c59210:8"]]
- 005802fc bytes 21631b94
+ 0058030c bytes c1631b94
~~~


<a id="compare-b166dd0b6f3dfa23aaeb9b54d77a2d89"></a>

### [`00580b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580b48.md) → [`00580b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580b58.md) FUN_00580b58

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00580b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580b48.md#insn-00580b64) · [`00580b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580b48.md#insn-00580b84)
- 新版 [`00580b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580b58.md#insn-00580b74) · [`00580b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580b58.md#insn-00580b94)

~~~diff
- 00580b64 ["INT_ADD", "register:40f0:8", ["const:580b64:8", "const:4:8"]]
- 00580b64 ["CALL", null, ["callee:00c55020:8"]]
+ 00580b74 ["INT_ADD", "register:40f0:8", ["const:580b74:8", "const:4:8"]]
+ 00580b74 ["CALL", null, ["callee:00c55020:8"]]
- 00580b64 bytes 8b501b94
+ 00580b74 bytes 2b511b94
- 00580b84 ["COPY", "register:0:8", ["register:4040:8"]]
- 00580b84 ["INT_ADD", "register:40f0:8", ["const:580b84:8", "const:4:8"]]
- 00580b84 ["CALLIND", null, ["register:0:8"]]
+ 00580b94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00580b94 ["INT_ADD", "register:40f0:8", ["const:580b94:8", "const:4:8"]]
+ 00580b94 ["CALLIND", null, ["register:0:8"]]
- 00580b84 bytes 00013fd6
+ 00580b94 bytes 00013fd6
~~~


<a id="compare-e43f60901e4886f03c23d98e7da11451"></a>

### [`00580b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580b98.md) → [`00580ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ba8.md) FUN_00580ba8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00580bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580b98.md#insn-00580bb4) · [`00580bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580b98.md#insn-00580bd4)
- 新版 [`00580bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ba8.md#insn-00580bc4) · [`00580be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580ba8.md#insn-00580be4)

~~~diff
- 00580bb4 ["INT_ADD", "register:40f0:8", ["const:580bb4:8", "const:4:8"]]
- 00580bb4 ["CALL", null, ["callee:00c55020:8"]]
+ 00580bc4 ["INT_ADD", "register:40f0:8", ["const:580bc4:8", "const:4:8"]]
+ 00580bc4 ["CALL", null, ["callee:00c55020:8"]]
- 00580bb4 bytes 77501b94
+ 00580bc4 bytes 17511b94
- 00580bd4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00580bd4 ["INT_ADD", "register:40f0:8", ["const:580bd4:8", "const:4:8"]]
- 00580bd4 ["CALLIND", null, ["register:0:8"]]
+ 00580be4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00580be4 ["INT_ADD", "register:40f0:8", ["const:580be4:8", "const:4:8"]]
+ 00580be4 ["CALLIND", null, ["register:0:8"]]
- 00580bd4 bytes 00013fd6
+ 00580be4 bytes 00013fd6
~~~


<a id="compare-2ad74af2d9cdb8b8cb8c7a15f8956760"></a>

### [`00580de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580de8.md) → [`00580df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580df8.md) FUN_00580df8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005607b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607b8.md) · 呼出先 2件 [`00c59c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c40.md) [`00c59c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59c70.md)
- 新版 呼出元 1件 [`005607c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c8.md) · 呼出先 2件 [`00c59ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59ed0.md) [`00c59f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59f00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00580e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580de8.md#insn-00580e14) · [`00580e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580de8.md#insn-00580e28) · [`00580e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00580/00580de8.md#insn-00580e40)
- 新版 [`00580e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580df8.md#insn-00580e24) · [`00580e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580df8.md#insn-00580e38) · [`00580e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00580/00580df8.md#insn-00580e50)

~~~diff
- 00580e14 ["COPY", "register:0:8", ["register:4040:8"]]
- 00580e14 ["INT_ADD", "register:40f0:8", ["const:580e14:8", "const:4:8"]]
- 00580e14 ["CALLIND", null, ["register:0:8"]]
+ 00580e24 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00580e24 ["INT_ADD", "register:40f0:8", ["const:580e24:8", "const:4:8"]]
+ 00580e24 ["CALLIND", null, ["register:0:8"]]
- 00580e14 bytes 00013fd6
+ 00580e24 bytes 00013fd6
- 00580e28 ["COPY", "register:0:8", ["register:4040:8"]]
- 00580e28 ["INT_ADD", "register:40f0:8", ["const:580e28:8", "const:4:8"]]
- 00580e28 ["CALLIND", null, ["register:0:8"]]
+ 00580e38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00580e38 ["INT_ADD", "register:40f0:8", ["const:580e38:8", "const:4:8"]]
+ 00580e38 ["CALLIND", null, ["register:0:8"]]
- 00580e28 bytes 00013fd6
+ 00580e38 bytes 00013fd6
- 00580e40 ["COPY", "register:0:8", ["register:4048:8"]]
- 00580e40 ["INT_ADD", "register:40f0:8", ["const:580e40:8", "const:4:8"]]
- 00580e40 ["CALLIND", null, ["register:0:8"]]
+ 00580e50 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00580e50 ["INT_ADD", "register:40f0:8", ["const:580e50:8", "const:4:8"]]
+ 00580e50 ["CALLIND", null, ["register:0:8"]]
- 00580e40 bytes 20013fd6
+ 00580e50 bytes 20013fd6
~~~


<a id="compare-3a6c1a50d53e415369c76d88f1237263"></a>

### [`00581308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581308.md) → [`00581318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581318.md) FUN_00581318

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00581324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581308.md#insn-00581324) · [`00581344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581308.md#insn-00581344)
- 新版 [`00581334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581318.md#insn-00581334) · [`00581354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581318.md#insn-00581354)

~~~diff
- 00581324 ["INT_ADD", "register:40f0:8", ["const:581324:8", "const:4:8"]]
- 00581324 ["CALL", null, ["callee:00c55020:8"]]
+ 00581334 ["INT_ADD", "register:40f0:8", ["const:581334:8", "const:4:8"]]
+ 00581334 ["CALL", null, ["callee:00c55020:8"]]
- 00581324 bytes 9b4e1b94
+ 00581334 bytes 3b4f1b94
- 00581344 ["COPY", "register:0:8", ["register:4040:8"]]
- 00581344 ["INT_ADD", "register:40f0:8", ["const:581344:8", "const:4:8"]]
- 00581344 ["CALLIND", null, ["register:0:8"]]
+ 00581354 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00581354 ["INT_ADD", "register:40f0:8", ["const:581354:8", "const:4:8"]]
+ 00581354 ["CALLIND", null, ["register:0:8"]]
- 00581344 bytes 00013fd6
+ 00581354 bytes 00013fd6
~~~


<a id="compare-4ed6a8c6af1323e66e1e8f3d4624b2bd"></a>

### [`00581358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581358.md) → [`00581368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581368.md) FUN_00581368

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00581374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581358.md#insn-00581374) · [`00581394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581358.md#insn-00581394)
- 新版 [`00581384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581368.md#insn-00581384) · [`005813a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581368.md#insn-005813a4)

~~~diff
- 00581374 ["INT_ADD", "register:40f0:8", ["const:581374:8", "const:4:8"]]
- 00581374 ["CALL", null, ["callee:00c55020:8"]]
+ 00581384 ["INT_ADD", "register:40f0:8", ["const:581384:8", "const:4:8"]]
+ 00581384 ["CALL", null, ["callee:00c55020:8"]]
- 00581374 bytes 874e1b94
+ 00581384 bytes 274f1b94
- 00581394 ["COPY", "register:0:8", ["register:4040:8"]]
- 00581394 ["INT_ADD", "register:40f0:8", ["const:581394:8", "const:4:8"]]
- 00581394 ["CALLIND", null, ["register:0:8"]]
+ 005813a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005813a4 ["INT_ADD", "register:40f0:8", ["const:5813a4:8", "const:4:8"]]
+ 005813a4 ["CALLIND", null, ["register:0:8"]]
- 00581394 bytes 00013fd6
+ 005813a4 bytes 00013fd6
~~~


<a id="compare-4e5279d5ba58ddbede456266435c30b6"></a>

### [`00581f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581f58.md) → [`00581f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581f68.md) FUN_00581f68

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005607c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607c4.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59100.md) [`00c596a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596a0.md)
- 新版 呼出元 1件 [`005607d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607d4.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59390.md) [`00c59930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59930.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00581fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581f58.md#insn-00581fd4) · [`00582094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581f58.md#insn-00582094) · [`005820a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00581/00581f58.md#insn-005820a0)
- 新版 [`00581fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581f68.md#insn-00581fe4) · [`005820a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581f68.md#insn-005820a4) · [`005820b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00581/00581f68.md#insn-005820b0)

~~~diff
- 00581fd4 ["INT_ADD", "register:40f0:8", ["const:581fd4:8", "const:4:8"]]
- 00581fd4 ["CALL", null, ["callee:00c59930:8"]]
+ 00581fe4 ["INT_ADD", "register:40f0:8", ["const:581fe4:8", "const:4:8"]]
+ 00581fe4 ["CALL", null, ["callee:00c59930:8"]]
- 00581fd4 bytes b35d1b94
+ 00581fe4 bytes 535e1b94
- 00582094 ["INT_ADD", "register:40f0:8", ["const:582094:8", "const:4:8"]]
- 00582094 ["CALL", null, ["callee:00c59390:8"]]
+ 005820a4 ["INT_ADD", "register:40f0:8", ["const:5820a4:8", "const:4:8"]]
+ 005820a4 ["CALL", null, ["callee:00c59390:8"]]
- 00582094 bytes 1b5c1b94
+ 005820a4 bytes bb5c1b94
- 005820a0 ["INT_ADD", "register:40f0:8", ["const:5820a0:8", "const:4:8"]]
- 005820a0 ["CALL", null, ["callee:00c59930:8"]]
+ 005820b0 ["INT_ADD", "register:40f0:8", ["const:5820b0:8", "const:4:8"]]
+ 005820b0 ["CALL", null, ["callee:00c59930:8"]]
- 005820a0 bytes 805d1b94
+ 005820b0 bytes 205e1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e59f798ab4783b46439c9ee5b6289c4a"></a>

### [`00582294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582294.md) → [`005822a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822a4.md) FUN_005822a4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005822b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582294.md#insn-005822b4)
- 新版 [`005822c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/005822a4.md#insn-005822c4)

~~~diff
- 005822b4 ["COPY", "register:0:8", ["register:4050:8"]]
- 005822b4 ["INT_ADD", "register:40f0:8", ["const:5822b4:8", "const:4:8"]]
- 005822b4 ["CALLIND", null, ["register:0:8"]]
+ 005822c4 ["COPY", "register:0:8", ["register:4050:8"]]
+ 005822c4 ["INT_ADD", "register:40f0:8", ["const:5822c4:8", "const:4:8"]]
+ 005822c4 ["CALLIND", null, ["register:0:8"]]
- 005822b4 bytes 40013fd6
+ 005822c4 bytes 40013fd6
~~~


<a id="compare-a33a073056bf4b734f3eb6056bce7062"></a>

### [`00582e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582e98.md) → [`00582ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ea8.md) FUN_00582ea8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0059796c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059796c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0059797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059797c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00582ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582e98.md#insn-00582ed0) · [`00582eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582e98.md#insn-00582eec) · [`00582f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00582/00582e98.md#insn-00582f08)
- 新版 [`00582ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ea8.md#insn-00582ee0) · [`00582efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ea8.md#insn-00582efc) · [`00582f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00582/00582ea8.md#insn-00582f18)

~~~diff
- 00582ed0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00582ed0 ["INT_ADD", "register:40f0:8", ["const:582ed0:8", "const:4:8"]]
- 00582ed0 ["CALLIND", null, ["register:0:8"]]
+ 00582ee0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00582ee0 ["INT_ADD", "register:40f0:8", ["const:582ee0:8", "const:4:8"]]
+ 00582ee0 ["CALLIND", null, ["register:0:8"]]
- 00582ed0 bytes 20013fd6
+ 00582ee0 bytes 20013fd6
- 00582eec ["INT_ADD", "register:40f0:8", ["const:582eec:8", "const:4:8"]]
- 00582eec ["CALL", null, ["callee:00c591c0:8"]]
+ 00582efc ["INT_ADD", "register:40f0:8", ["const:582efc:8", "const:4:8"]]
+ 00582efc ["CALL", null, ["callee:00c591c0:8"]]
- 00582eec bytes 11581b94
+ 00582efc bytes b1581b94
- 00582f08 ["INT_ADD", "register:40f0:8", ["const:582f08:8", "const:4:8"]]
- 00582f08 ["CALL", null, ["callee:00c593c0:8"]]
+ 00582f18 ["INT_ADD", "register:40f0:8", ["const:582f18:8", "const:4:8"]]
+ 00582f18 ["CALL", null, ["callee:00c593c0:8"]]
- 00582f08 bytes 8a581b94
+ 00582f18 bytes 2a591b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-502186764ffffb7bc2e024026ca572d7"></a>

### [`00583524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583524.md) → [`00583534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583534.md) FUN_00583534

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0059796c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/0059796c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0059797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/0059797c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058355c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583524.md#insn-0058355c) · [`00583578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583524.md#insn-00583578) · [`00583594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583524.md#insn-00583594)
- 新版 [`0058356c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583534.md#insn-0058356c) · [`00583588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583534.md#insn-00583588) · [`005835a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583534.md#insn-005835a4)

~~~diff
- 0058355c ["COPY", "register:0:8", ["register:4048:8"]]
- 0058355c ["INT_ADD", "register:40f0:8", ["const:58355c:8", "const:4:8"]]
- 0058355c ["CALLIND", null, ["register:0:8"]]
+ 0058356c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0058356c ["INT_ADD", "register:40f0:8", ["const:58356c:8", "const:4:8"]]
+ 0058356c ["CALLIND", null, ["register:0:8"]]
- 0058355c bytes 20013fd6
+ 0058356c bytes 20013fd6
- 00583578 ["INT_ADD", "register:40f0:8", ["const:583578:8", "const:4:8"]]
- 00583578 ["CALL", null, ["callee:00c591c0:8"]]
+ 00583588 ["INT_ADD", "register:40f0:8", ["const:583588:8", "const:4:8"]]
+ 00583588 ["CALL", null, ["callee:00c591c0:8"]]
- 00583578 bytes 6e561b94
+ 00583588 bytes 0e571b94
- 00583594 ["INT_ADD", "register:40f0:8", ["const:583594:8", "const:4:8"]]
- 00583594 ["CALL", null, ["callee:00c593c0:8"]]
+ 005835a4 ["INT_ADD", "register:40f0:8", ["const:5835a4:8", "const:4:8"]]
+ 005835a4 ["CALL", null, ["callee:00c593c0:8"]]
- 00583594 bytes e7561b94
+ 005835a4 bytes 87571b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ebc70961916f1d7b8820eb9585404bc8"></a>

### [`005836fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/005836fc.md) → [`0058370c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058370c.md) FUN_0058370c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c5b380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b380.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c5b610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058374c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/005836fc.md#insn-0058374c) · [`00583788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/005836fc.md#insn-00583788)
- 新版 [`0058375c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058370c.md#insn-0058375c) · [`00583798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/0058370c.md#insn-00583798)

~~~diff
- 0058374c ["INT_ADD", "register:40f0:8", ["const:58374c:8", "const:4:8"]]
- 0058374c ["CALL", null, ["callee:00c5b610:8"]]
+ 0058375c ["INT_ADD", "register:40f0:8", ["const:58375c:8", "const:4:8"]]
+ 0058375c ["CALL", null, ["callee:00c5b610:8"]]
- 0058374c bytes 0d5f1b94
+ 0058375c bytes ad5f1b94
- 00583788 ["INT_ADD", "register:40f0:8", ["const:583788:8", "const:4:8"]]
- 00583788 ["CALL", null, ["callee:00c5b610:8"]]
+ 00583798 ["INT_ADD", "register:40f0:8", ["const:583798:8", "const:4:8"]]
+ 00583798 ["CALL", null, ["callee:00c5b610:8"]]
- 00583788 bytes fe5e1b94
+ 00583798 bytes 9e5f1b94
~~~


<a id="compare-140426098a3b88a7f48ccbcf58a53191"></a>

### [`00583a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583a1c.md) → [`00583a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a2c.md) FUN_00583a2c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00583a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583a1c.md#insn-00583a38) · [`00583a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583a1c.md#insn-00583a58)
- 新版 [`00583a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a2c.md#insn-00583a48) · [`00583a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a2c.md#insn-00583a68)

~~~diff
- 00583a38 ["INT_ADD", "register:40f0:8", ["const:583a38:8", "const:4:8"]]
- 00583a38 ["CALL", null, ["callee:00c55020:8"]]
+ 00583a48 ["INT_ADD", "register:40f0:8", ["const:583a48:8", "const:4:8"]]
+ 00583a48 ["CALL", null, ["callee:00c55020:8"]]
- 00583a38 bytes d6441b94
+ 00583a48 bytes 76451b94
- 00583a58 ["COPY", "register:0:8", ["register:4040:8"]]
- 00583a58 ["INT_ADD", "register:40f0:8", ["const:583a58:8", "const:4:8"]]
- 00583a58 ["CALLIND", null, ["register:0:8"]]
+ 00583a68 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00583a68 ["INT_ADD", "register:40f0:8", ["const:583a68:8", "const:4:8"]]
+ 00583a68 ["CALLIND", null, ["register:0:8"]]
- 00583a58 bytes 00013fd6
+ 00583a68 bytes 00013fd6
~~~


<a id="compare-96564b27b6cbffe0eab11dbab3f261cb"></a>

### [`00583a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583a6c.md) → [`00583a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a7c.md) FUN_00583a7c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00549434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/00549434.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00583abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583a6c.md#insn-00583abc) · [`00583ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583a6c.md#insn-00583ae8) · [`00583af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583a6c.md#insn-00583af4)
- 新版 [`00583acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a7c.md#insn-00583acc) · [`00583af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a7c.md#insn-00583af8) · [`00583b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583a7c.md#insn-00583b04)

~~~diff
- 00583abc ["INT_ADD", "register:40f0:8", ["const:583abc:8", "const:4:8"]]
- 00583abc ["CALL", null, ["callee:0043be90:8"]]
+ 00583acc ["INT_ADD", "register:40f0:8", ["const:583acc:8", "const:4:8"]]
+ 00583acc ["CALL", null, ["callee:0043be90:8"]]
- 00583abc bytes f1e0fa97
+ 00583acc bytes f1e0fa97
- 00583ae8 ["INT_ADD", "register:40f0:8", ["const:583ae8:8", "const:4:8"]]
- 00583ae8 ["CALL", null, ["callee:0043be90:8"]]
+ 00583af8 ["INT_ADD", "register:40f0:8", ["const:583af8:8", "const:4:8"]]
+ 00583af8 ["CALL", null, ["callee:0043be90:8"]]
- 00583ae8 bytes e6e0fa97
+ 00583af8 bytes e6e0fa97
- 00583af4 ["INT_ADD", "register:40f0:8", ["const:583af4:8", "const:4:8"]]
- 00583af4 ["CALL", null, ["callee:00549444:8"]]
+ 00583b04 ["INT_ADD", "register:40f0:8", ["const:583b04:8", "const:4:8"]]
+ 00583b04 ["CALL", null, ["callee:00549444:8"]]
- 00583af4 bytes 5016ff97
+ 00583b04 bytes 5016ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b12fe6f68d53d0c34f2aab73ccb9319f"></a>

### [`00583b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583b7c.md) → [`00583b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583b8c.md) FUN_00583b8c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00583b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583b7c.md#insn-00583b98)
- 新版 [`00583ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583b8c.md#insn-00583ba8)

~~~diff
- 00583b98 ["INT_ADD", "register:40f0:8", ["const:583b98:8", "const:4:8"]]
- 00583b98 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00583ba8 ["INT_ADD", "register:40f0:8", ["const:583ba8:8", "const:4:8"]]
+ 00583ba8 ["CALL", null, ["callee:00c54ff0:8"]]
- 00583b98 bytes 72441b94
+ 00583ba8 bytes 12451b94
~~~


<a id="compare-99d4ebfac16da58ed697f9fe1aff6f26"></a>

### [`00584b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584b30.md) → [`00584b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584b40.md) FUN_00584b40

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00584b6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584b30.md#insn-00584b6c) · [`00584ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584b30.md#insn-00584ba0)
- 新版 [`00584b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584b40.md#insn-00584b7c) · [`00584bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584b40.md#insn-00584bb0)

~~~diff
- 00584b6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00584b6c ["INT_ADD", "register:40f0:8", ["const:584b6c:8", "const:4:8"]]
- 00584b6c ["CALLIND", null, ["register:0:8"]]
+ 00584b7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00584b7c ["INT_ADD", "register:40f0:8", ["const:584b7c:8", "const:4:8"]]
+ 00584b7c ["CALLIND", null, ["register:0:8"]]
- 00584b6c bytes 00013fd6
+ 00584b7c bytes 00013fd6
- 00584ba0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00584ba0 ["INT_ADD", "register:40f0:8", ["const:584ba0:8", "const:4:8"]]
- 00584ba0 ["CALLIND", null, ["register:0:8"]]
+ 00584bb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00584bb0 ["INT_ADD", "register:40f0:8", ["const:584bb0:8", "const:4:8"]]
+ 00584bb0 ["CALLIND", null, ["register:0:8"]]
- 00584ba0 bytes 00013fd6
+ 00584bb0 bytes 00013fd6
~~~


<a id="compare-86935f3b7ea320a825d07af1acd08fe5"></a>

### [`00584f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584f20.md) → [`00584f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f30.md) FUN_00584f30

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00584f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584f20.md#insn-00584f3c) · [`00584f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584f20.md#insn-00584f5c)
- 新版 [`00584f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f30.md#insn-00584f4c) · [`00584f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f30.md#insn-00584f6c)

~~~diff
- 00584f3c ["INT_ADD", "register:40f0:8", ["const:584f3c:8", "const:4:8"]]
- 00584f3c ["CALL", null, ["callee:00c55020:8"]]
+ 00584f4c ["INT_ADD", "register:40f0:8", ["const:584f4c:8", "const:4:8"]]
+ 00584f4c ["CALL", null, ["callee:00c55020:8"]]
- 00584f3c bytes 953f1b94
+ 00584f4c bytes 35401b94
- 00584f5c ["COPY", "register:0:8", ["register:4040:8"]]
- 00584f5c ["INT_ADD", "register:40f0:8", ["const:584f5c:8", "const:4:8"]]
- 00584f5c ["CALLIND", null, ["register:0:8"]]
+ 00584f6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00584f6c ["INT_ADD", "register:40f0:8", ["const:584f6c:8", "const:4:8"]]
+ 00584f6c ["CALLIND", null, ["register:0:8"]]
- 00584f5c bytes 00013fd6
+ 00584f6c bytes 00013fd6
~~~


<a id="compare-43c9c4846594cd6135bd1e0d81bbe6c3"></a>

### [`00584f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584f70.md) → [`00584f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f80.md) FUN_00584f80

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00584f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584f70.md#insn-00584f8c) · [`00584fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584f70.md#insn-00584fac)
- 新版 [`00584f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f80.md#insn-00584f9c) · [`00584fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584f80.md#insn-00584fbc)

~~~diff
- 00584f8c ["INT_ADD", "register:40f0:8", ["const:584f8c:8", "const:4:8"]]
- 00584f8c ["CALL", null, ["callee:00c55020:8"]]
+ 00584f9c ["INT_ADD", "register:40f0:8", ["const:584f9c:8", "const:4:8"]]
+ 00584f9c ["CALL", null, ["callee:00c55020:8"]]
- 00584f8c bytes 813f1b94
+ 00584f9c bytes 21401b94
- 00584fac ["COPY", "register:0:8", ["register:4040:8"]]
- 00584fac ["INT_ADD", "register:40f0:8", ["const:584fac:8", "const:4:8"]]
- 00584fac ["CALLIND", null, ["register:0:8"]]
+ 00584fbc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00584fbc ["INT_ADD", "register:40f0:8", ["const:584fbc:8", "const:4:8"]]
+ 00584fbc ["CALLIND", null, ["register:0:8"]]
- 00584fac bytes 00013fd6
+ 00584fbc bytes 00013fd6
~~~


<a id="compare-ffa7e6451a179cb14aef32fc777c2817"></a>

### [`00584fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584fc0.md) → [`00584fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584fd0.md) FUN_00584fd0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00584fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584fc0.md#insn-00584fe4) · [`00584ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584fc0.md#insn-00584ffc) · [`00585020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584fc0.md#insn-00585020)
- 新版 [`00584ff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584fd0.md#insn-00584ff4) · [`0058500c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584fd0.md#insn-0058500c) · [`00585030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584fd0.md#insn-00585030)

~~~diff
- 00584fe4 ["INT_ADD", "register:40f0:8", ["const:584fe4:8", "const:4:8"]]
- 00584fe4 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00584ff4 ["INT_ADD", "register:40f0:8", ["const:584ff4:8", "const:4:8"]]
+ 00584ff4 ["CALL", null, ["callee:00c54ff0:8"]]
- 00584fe4 bytes 5f3f1b94
+ 00584ff4 bytes ff3f1b94
- 00584ffc ["INT_ADD", "register:40f0:8", ["const:584ffc:8", "const:4:8"]]
- 00584ffc ["CALL", null, ["callee:00c55020:8"]]
+ 0058500c ["INT_ADD", "register:40f0:8", ["const:58500c:8", "const:4:8"]]
+ 0058500c ["CALL", null, ["callee:00c55020:8"]]
- 00584ffc bytes 653f1b94
+ 0058500c bytes 05401b94
- 00585020 ["COPY", "register:0:8", ["register:4040:8"]]
- 00585020 ["INT_ADD", "register:40f0:8", ["const:585020:8", "const:4:8"]]
- 00585020 ["CALLIND", null, ["register:0:8"]]
+ 00585030 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00585030 ["INT_ADD", "register:40f0:8", ["const:585030:8", "const:4:8"]]
+ 00585030 ["CALLIND", null, ["register:0:8"]]
- 00585020 bytes 00013fd6
+ 00585030 bytes 00013fd6
~~~


<a id="compare-0cfa8ca63cda8de8de18abcd9602911b"></a>

### [`00585038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585038.md) → [`00585048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585048.md) FUN_00585048

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00597968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597968.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00585064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585038.md#insn-00585064) · [`00585084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585038.md#insn-00585084) · [`00585098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585038.md#insn-00585098)
- 新版 [`00585074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585048.md#insn-00585074) · [`00585094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585048.md#insn-00585094) · [`005850a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585048.md#insn-005850a8)

~~~diff
- 00585064 ["INT_ADD", "register:40f0:8", ["const:585064:8", "const:4:8"]]
- 00585064 ["CALL", null, ["callee:00597978:8"]]
+ 00585074 ["INT_ADD", "register:40f0:8", ["const:585074:8", "const:4:8"]]
+ 00585074 ["CALL", null, ["callee:00597978:8"]]
- 00585064 bytes 414a0094
+ 00585074 bytes 414a0094
- 00585084 ["INT_ADD", "register:40f0:8", ["const:585084:8", "const:4:8"]]
- 00585084 ["CALL", null, ["callee:00c55020:8"]]
+ 00585094 ["INT_ADD", "register:40f0:8", ["const:585094:8", "const:4:8"]]
+ 00585094 ["CALL", null, ["callee:00c55020:8"]]
- 00585084 bytes 433f1b94
+ 00585094 bytes e33f1b94
- 00585098 ["COPY", "register:0:8", ["register:4040:8"]]
- 00585098 ["INT_ADD", "register:40f0:8", ["const:585098:8", "const:4:8"]]
- 00585098 ["CALLIND", null, ["register:0:8"]]
+ 005850a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005850a8 ["INT_ADD", "register:40f0:8", ["const:5850a8:8", "const:4:8"]]
+ 005850a8 ["CALLIND", null, ["register:0:8"]]
- 00585098 bytes 00013fd6
+ 005850a8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3c4a6addb69c80b9596637ad29b0a0eb"></a>

### [`005850fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/005850fc.md) → [`0058510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md) FUN_0058510c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 8件 [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0058b0cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058b/0058b0cc.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0058b0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058b/0058b0dc.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00585140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/005850fc.md#insn-00585140) · [`00585158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/005850fc.md#insn-00585158) · [`00585168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/005850fc.md#insn-00585168)
- 新版 [`00585150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md#insn-00585150) · [`00585168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md#insn-00585168) · [`00585178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058510c.md#insn-00585178)

~~~diff
- 00585140 ["INT_ADD", "register:40f0:8", ["const:585140:8", "const:4:8"]]
- 00585140 ["CALL", null, ["callee:00c591c0:8"]]
+ 00585150 ["INT_ADD", "register:40f0:8", ["const:585150:8", "const:4:8"]]
+ 00585150 ["CALL", null, ["callee:00c591c0:8"]]
- 00585140 bytes 7c4f1b94
+ 00585150 bytes 1c501b94
- 00585158 ["INT_ADD", "register:40f0:8", ["const:585158:8", "const:4:8"]]
- 00585158 ["CALL", null, ["callee:00c59330:8"]]
+ 00585168 ["INT_ADD", "register:40f0:8", ["const:585168:8", "const:4:8"]]
+ 00585168 ["CALL", null, ["callee:00c59330:8"]]
- 00585158 bytes d24f1b94
+ 00585168 bytes 72501b94
- 00585168 ["INT_ADD", "register:40f0:8", ["const:585168:8", "const:4:8"]]
- 00585168 ["CALL", null, ["callee:0058b0dc:8"]]
+ 00585178 ["INT_ADD", "register:40f0:8", ["const:585178:8", "const:4:8"]]
+ 00585178 ["CALL", null, ["callee:0058b0dc:8"]]
- 00585168 bytes d9170094
+ 00585178 bytes d9170094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f10690c5e285f6b1f836fa47b322b3d4"></a>

### [`00585260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585260.md) → [`00585270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md) FUN_00585270

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00547f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00547/00547f10.md) [`00549434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00549/00549434.md) [`00564640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00564/00564640.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00547f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00547/00547f20.md) [`00549444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00549/00549444.md) [`00564650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00564/00564650.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00585294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585260.md#insn-00585294) · [`005852b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585260.md#insn-005852b0) · [`005852e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585260.md#insn-005852e4)
- 新版 [`005852a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md#insn-005852a4) · [`005852c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md#insn-005852c0) · [`005852f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585270.md#insn-005852f4)

~~~diff
- 00585294 ["INT_ADD", "register:40f0:8", ["const:585294:8", "const:4:8"]]
- 00585294 ["CALL", null, ["callee:00547f20:8"]]
+ 005852a4 ["INT_ADD", "register:40f0:8", ["const:5852a4:8", "const:4:8"]]
+ 005852a4 ["CALL", null, ["callee:00547f20:8"]]
- 00585294 bytes 1f0bff97
+ 005852a4 bytes 1f0bff97
- 005852b0 ["INT_ADD", "register:40f0:8", ["const:5852b0:8", "const:4:8"]]
- 005852b0 ["CALL", null, ["callee:00564650:8"]]
+ 005852c0 ["INT_ADD", "register:40f0:8", ["const:5852c0:8", "const:4:8"]]
+ 005852c0 ["CALL", null, ["callee:00564650:8"]]
- 005852b0 bytes e47cff97
+ 005852c0 bytes e47cff97
- 005852e4 ["INT_ADD", "register:40f0:8", ["const:5852e4:8", "const:4:8"]]
- 005852e4 ["CALL", null, ["callee:0043be90:8"]]
+ 005852f4 ["INT_ADD", "register:40f0:8", ["const:5852f4:8", "const:4:8"]]
+ 005852f4 ["CALL", null, ["callee:0043be90:8"]]
- 005852e4 bytes e7dafa97
+ 005852f4 bytes e7dafa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-adfc0dc97fda0e0ca252fcc2c8eb22cc"></a>

### [`00585574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585574.md) → [`00585584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585584.md) FUN_00585584

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005853c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/005853c0.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`005853d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/005853d0.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005855b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585574.md#insn-005855b4) · [`00585600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585574.md#insn-00585600) · [`00585614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585574.md#insn-00585614)
- 新版 [`005855c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585584.md#insn-005855c4) · [`00585610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585584.md#insn-00585610) · [`00585624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585584.md#insn-00585624)

~~~diff
- 005855b4 ["INT_ADD", "register:40f0:8", ["const:5855b4:8", "const:4:8"]]
- 005855b4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005855c4 ["INT_ADD", "register:40f0:8", ["const:5855c4:8", "const:4:8"]]
+ 005855c4 ["CALL", null, ["callee:00c591c0:8"]]
- 005855b4 bytes 5f4e1b94
+ 005855c4 bytes ff4e1b94
- 00585600 ["INT_ADD", "register:40f0:8", ["const:585600:8", "const:4:8"]]
- 00585600 ["CALL", null, ["callee:00c55020:8"]]
+ 00585610 ["INT_ADD", "register:40f0:8", ["const:585610:8", "const:4:8"]]
+ 00585610 ["CALL", null, ["callee:00c55020:8"]]
- 00585600 bytes e43d1b94
+ 00585610 bytes 843e1b94
- 00585614 ["COPY", "register:0:8", ["register:4040:8"]]
- 00585614 ["INT_ADD", "register:40f0:8", ["const:585614:8", "const:4:8"]]
- 00585614 ["CALLIND", null, ["register:0:8"]]
+ 00585624 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00585624 ["INT_ADD", "register:40f0:8", ["const:585624:8", "const:4:8"]]
+ 00585624 ["CALLIND", null, ["register:0:8"]]
- 00585614 bytes 00013fd6
+ 00585624 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd2d948045f72fce4a9e75560b22216d"></a>

### [`00585684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585684.md) → [`00585694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md) FUN_00585694

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00562094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00562/00562094.md) · 呼出先 3件 [`00588108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588108.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005620a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00562/005620a4.md) · 呼出先 3件 [`00588118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588118.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005856bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585684.md#insn-005856bc) · [`005856d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585684.md#insn-005856d0) · [`00585728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585684.md#insn-00585728)
- 新版 [`005856cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md#insn-005856cc) · [`005856e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md#insn-005856e0) · [`00585738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585694.md#insn-00585738)

~~~diff
- 005856bc ["INT_ADD", "register:40f0:8", ["const:5856bc:8", "const:4:8"]]
- 005856bc ["CALL", null, ["callee:00c591c0:8"]]
+ 005856cc ["INT_ADD", "register:40f0:8", ["const:5856cc:8", "const:4:8"]]
+ 005856cc ["CALL", null, ["callee:00c591c0:8"]]
- 005856bc bytes 1d4e1b94
+ 005856cc bytes bd4e1b94
- 005856d0 ["INT_ADD", "register:40f0:8", ["const:5856d0:8", "const:4:8"]]
- 005856d0 ["CALL", null, ["callee:00588118:8"]]
+ 005856e0 ["INT_ADD", "register:40f0:8", ["const:5856e0:8", "const:4:8"]]
+ 005856e0 ["CALL", null, ["callee:00588118:8"]]
- 005856d0 bytes 8e0a0094
+ 005856e0 bytes 8e0a0094
- 00585728 ["INT_ADD", "register:40f0:8", ["const:585728:8", "const:4:8"]]
- 00585728 ["CALL", null, ["callee:00c59210:8"]]
+ 00585738 ["INT_ADD", "register:40f0:8", ["const:585738:8", "const:4:8"]]
+ 00585738 ["CALL", null, ["callee:00c59210:8"]]
- 00585728 bytes 164e1b94
+ 00585738 bytes b64e1b94
~~~


<a id="compare-2bdaf00d3271eeba94e8e33265d35181"></a>

### [`005860b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/005860b0.md) → [`005860c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md) FUN_005860c0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00585a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/00585a2c.md) [`00586270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586270.md) · 呼出先 3件 [`0058856c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/0058856c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00585a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/00585a3c.md) [`00586280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586280.md) · 呼出先 3件 [`0058857c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058612c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/005860b0.md#insn-0058612c) · [`00586188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/005860b0.md#insn-00586188) · [`005861b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/005860b0.md#insn-005861b8)
- 新版 [`0058613c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md#insn-0058613c) · [`00586198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md#insn-00586198) · [`005861c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md#insn-005861c8)

~~~diff
- 0058612c ["INT_ADD", "register:40f0:8", ["const:58612c:8", "const:4:8"]]
- 0058612c ["CALL", null, ["callee:00c59380:8"]]
+ 0058613c ["INT_ADD", "register:40f0:8", ["const:58613c:8", "const:4:8"]]
+ 0058613c ["CALL", null, ["callee:00c59380:8"]]
- 0058612c bytes f14b1b94
+ 0058613c bytes 914c1b94
- 00586188 ["INT_ADD", "register:40f0:8", ["const:586188:8", "const:4:8"]]
- 00586188 ["CALL", null, ["callee:00c59380:8"]]
+ 00586198 ["INT_ADD", "register:40f0:8", ["const:586198:8", "const:4:8"]]
+ 00586198 ["CALL", null, ["callee:00c59380:8"]]
- 00586188 bytes da4b1b94
+ 00586198 bytes 7a4c1b94
- 005861b8 ["INT_ADD", "register:40f0:8", ["const:5861b8:8", "const:4:8"]]
- 005861b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005861c8 ["INT_ADD", "register:40f0:8", ["const:5861c8:8", "const:4:8"]]
+ 005861c8 ["CALL", null, ["callee:00c591e0:8"]]
- 005861b8 bytes 664b1b94
+ 005861c8 bytes 064c1b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1dbab24a1c58f6dda00b57683b51f1a4"></a>

### [`00586220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586220.md) → [`00586230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586230.md) FUN_00586230

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058623c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586220.md#insn-0058623c) · [`0058625c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586220.md#insn-0058625c)
- 新版 [`0058624c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586230.md#insn-0058624c) · [`0058626c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586230.md#insn-0058626c)

~~~diff
- 0058623c ["INT_ADD", "register:40f0:8", ["const:58623c:8", "const:4:8"]]
- 0058623c ["CALL", null, ["callee:00c55020:8"]]
+ 0058624c ["INT_ADD", "register:40f0:8", ["const:58624c:8", "const:4:8"]]
+ 0058624c ["CALL", null, ["callee:00c55020:8"]]
- 0058623c bytes d53a1b94
+ 0058624c bytes 753b1b94
- 0058625c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058625c ["INT_ADD", "register:40f0:8", ["const:58625c:8", "const:4:8"]]
- 0058625c ["CALLIND", null, ["register:0:8"]]
+ 0058626c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058626c ["INT_ADD", "register:40f0:8", ["const:58626c:8", "const:4:8"]]
+ 0058626c ["CALLIND", null, ["register:0:8"]]
- 0058625c bytes 00013fd6
+ 0058626c bytes 00013fd6
~~~


<a id="compare-1827ea6fcbb6a6d996762c14fef90847"></a>

### [`00586a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586a3c.md) → [`00586a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a4c.md) FUN_00586a4c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0058693c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/0058693c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0058694c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/0058694c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586a3c.md#insn-00586a4c)
- 新版 [`00586a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586a4c.md#insn-00586a5c)

~~~diff
- 00586a4c ["INT_ADD", "register:40f0:8", ["const:586a4c:8", "const:4:8"]]
- 00586a4c ["CALL", null, ["callee:0058694c:8"]]
+ 00586a5c ["INT_ADD", "register:40f0:8", ["const:586a5c:8", "const:4:8"]]
+ 00586a5c ["CALL", null, ["callee:0058694c:8"]]
- 00586a4c bytes bcffff97
+ 00586a5c bytes bcffff97
~~~


<a id="compare-a75c87419af7fa42991ad3a25ba60c3d"></a>

### [`00586b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586b70.md) → [`00586b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md) FUN_00586b80

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586b70.md#insn-00586ba8) · [`00586bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586b70.md#insn-00586bd0) · [`00586bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586b70.md#insn-00586bf0)
- 新版 [`00586bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md#insn-00586bb8) · [`00586be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md#insn-00586be0) · [`00586c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586b80.md#insn-00586c00)

~~~diff
- 00586ba8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00586ba8 ["INT_ADD", "register:40f0:8", ["const:586ba8:8", "const:4:8"]]
- 00586ba8 ["CALLIND", null, ["register:0:8"]]
+ 00586bb8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00586bb8 ["INT_ADD", "register:40f0:8", ["const:586bb8:8", "const:4:8"]]
+ 00586bb8 ["CALLIND", null, ["register:0:8"]]
- 00586ba8 bytes 20013fd6
+ 00586bb8 bytes 20013fd6
- 00586bd0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586bd0 ["INT_ADD", "register:40f0:8", ["const:586bd0:8", "const:4:8"]]
- 00586bd0 ["CALLIND", null, ["register:0:8"]]
+ 00586be0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00586be0 ["INT_ADD", "register:40f0:8", ["const:586be0:8", "const:4:8"]]
+ 00586be0 ["CALLIND", null, ["register:0:8"]]
- 00586bd0 bytes 00013fd6
+ 00586be0 bytes 00013fd6
- 00586bf0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586bf0 ["INT_ADD", "register:40f0:8", ["const:586bf0:8", "const:4:8"]]
- 00586bf0 ["CALLIND", null, ["register:0:8"]]
+ 00586c00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00586c00 ["INT_ADD", "register:40f0:8", ["const:586c00:8", "const:4:8"]]
+ 00586c00 ["CALLIND", null, ["register:0:8"]]
- 00586bf0 bytes 00013fd6
+ 00586c00 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3efe74b76702d34914ff6ff2782d1dea"></a>

### [`00586cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586cd4.md) → [`00586ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md) FUN_00586ce4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md) · 呼出先 0件 
- 新版 呼出元 1件 [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586d08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586cd4.md#insn-00586d08) · [`00586d30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586cd4.md#insn-00586d30) · [`00586d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586cd4.md#insn-00586d54)
- 新版 [`00586d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md#insn-00586d18) · [`00586d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md#insn-00586d40) · [`00586d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ce4.md#insn-00586d64)

~~~diff
- 00586d08 ["COPY", "register:0:8", ["register:4048:8"]]
- 00586d08 ["INT_ADD", "register:40f0:8", ["const:586d08:8", "const:4:8"]]
- 00586d08 ["CALLIND", null, ["register:0:8"]]
+ 00586d18 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00586d18 ["INT_ADD", "register:40f0:8", ["const:586d18:8", "const:4:8"]]
+ 00586d18 ["CALLIND", null, ["register:0:8"]]
- 00586d08 bytes 20013fd6
+ 00586d18 bytes 20013fd6
- 00586d30 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586d30 ["INT_ADD", "register:40f0:8", ["const:586d30:8", "const:4:8"]]
- 00586d30 ["CALLIND", null, ["register:0:8"]]
+ 00586d40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00586d40 ["INT_ADD", "register:40f0:8", ["const:586d40:8", "const:4:8"]]
+ 00586d40 ["CALLIND", null, ["register:0:8"]]
- 00586d30 bytes 00013fd6
+ 00586d40 bytes 00013fd6
- 00586d54 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586d54 ["INT_ADD", "register:40f0:8", ["const:586d54:8", "const:4:8"]]
- 00586d54 ["CALLIND", null, ["register:0:8"]]
+ 00586d64 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00586d64 ["INT_ADD", "register:40f0:8", ["const:586d64:8", "const:4:8"]]
+ 00586d64 ["CALLIND", null, ["register:0:8"]]
- 00586d54 bytes 00013fd6
+ 00586d64 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c24f365eeff9faaac2abfbf546dea9ed"></a>

### [`00586e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586e3c.md) → [`00586e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md) FUN_00586e4c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005836dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/005836dc.md) [`00586e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586e3c.md) · 呼出先 2件 [`00586e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586e3c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005836ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836ec.md) [`00586e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md) · 呼出先 2件 [`00586e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586e58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586e3c.md#insn-00586e58) · [`00586e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586e3c.md#insn-00586e64) · [`00586e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586e3c.md#insn-00586e98)
- 新版 [`00586e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md#insn-00586e68) · [`00586e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md#insn-00586e74) · [`00586ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586e4c.md#insn-00586ea8)

~~~diff
- 00586e58 ["INT_ADD", "register:40f0:8", ["const:586e58:8", "const:4:8"]]
- 00586e58 ["CALL", null, ["local:b0:8"]]
+ 00586e68 ["INT_ADD", "register:40f0:8", ["const:586e68:8", "const:4:8"]]
+ 00586e68 ["CALL", null, ["local:b0:8"]]
- 00586e58 bytes f9ffff97
+ 00586e68 bytes f9ffff97
- 00586e64 ["INT_ADD", "register:40f0:8", ["const:586e64:8", "const:4:8"]]
- 00586e64 ["CALL", null, ["local:b0:8"]]
+ 00586e74 ["INT_ADD", "register:40f0:8", ["const:586e74:8", "const:4:8"]]
+ 00586e74 ["CALL", null, ["local:b0:8"]]
- 00586e64 bytes f6ffff97
+ 00586e74 bytes f6ffff97
- 00586e98 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586e98 ["INT_ADD", "register:40f0:8", ["const:586e98:8", "const:4:8"]]
- 00586e98 ["CALLIND", null, ["register:0:8"]]
+ 00586ea8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00586ea8 ["INT_ADD", "register:40f0:8", ["const:586ea8:8", "const:4:8"]]
+ 00586ea8 ["CALLIND", null, ["register:0:8"]]
- 00586e98 bytes 00013fd6
+ 00586ea8 bytes 00013fd6
~~~


<a id="compare-3da9491b54c440d0a116c46dfae562f9"></a>

### [`00586eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586eac.md) → [`00586ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md) FUN_00586ebc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`005836e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/005836e4.md) [`00586eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586eac.md) · 呼出先 2件 [`00586eac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586eac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005836f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/005836f4.md) [`00586ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md) · 呼出先 2件 [`00586ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586ec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586eac.md#insn-00586ec8) · [`00586ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586eac.md#insn-00586ed4) · [`00586f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586eac.md#insn-00586f08)
- 新版 [`00586ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md#insn-00586ed8) · [`00586ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md#insn-00586ee4) · [`00586f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586ebc.md#insn-00586f18)

~~~diff
- 00586ec8 ["INT_ADD", "register:40f0:8", ["const:586ec8:8", "const:4:8"]]
- 00586ec8 ["CALL", null, ["local:b0:8"]]
+ 00586ed8 ["INT_ADD", "register:40f0:8", ["const:586ed8:8", "const:4:8"]]
+ 00586ed8 ["CALL", null, ["local:b0:8"]]
- 00586ec8 bytes f9ffff97
+ 00586ed8 bytes f9ffff97
- 00586ed4 ["INT_ADD", "register:40f0:8", ["const:586ed4:8", "const:4:8"]]
- 00586ed4 ["CALL", null, ["local:b0:8"]]
+ 00586ee4 ["INT_ADD", "register:40f0:8", ["const:586ee4:8", "const:4:8"]]
+ 00586ee4 ["CALL", null, ["local:b0:8"]]
- 00586ed4 bytes f6ffff97
+ 00586ee4 bytes f6ffff97
- 00586f08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00586f08 ["INT_ADD", "register:40f0:8", ["const:586f08:8", "const:4:8"]]
- 00586f08 ["CALLIND", null, ["register:0:8"]]
+ 00586f18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00586f18 ["INT_ADD", "register:40f0:8", ["const:586f18:8", "const:4:8"]]
+ 00586f18 ["CALLIND", null, ["register:0:8"]]
- 00586f08 bytes 00013fd6
+ 00586f18 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d85aa380390a98738332b7b366a092a3"></a>

### [`00586f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586f7c.md) → [`00586f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md) FUN_00586f8c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005886b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005886b4.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00587098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587098.md) [`00587310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587310.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005886c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/005886c4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005870a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md) [`00587320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00586fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586f7c.md#insn-00586fd8) · [`00587000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586f7c.md#insn-00587000) · [`0058702c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586f7c.md#insn-0058702c)
- 新版 [`00586fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md#insn-00586fe8) · [`00587010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md#insn-00587010) · [`0058703c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md#insn-0058703c)

~~~diff
- 00586fd8 ["INT_ADD", "register:40f0:8", ["const:586fd8:8", "const:4:8"]]
- 00586fd8 ["CALL", null, ["callee:005870a8:8"]]
+ 00586fe8 ["INT_ADD", "register:40f0:8", ["const:586fe8:8", "const:4:8"]]
+ 00586fe8 ["CALL", null, ["callee:005870a8:8"]]
- 00586fd8 bytes 30000094
+ 00586fe8 bytes 30000094
- 00587000 ["INT_ADD", "register:40f0:8", ["const:587000:8", "const:4:8"]]
- 00587000 ["CALL", null, ["callee:00587320:8"]]
+ 00587010 ["INT_ADD", "register:40f0:8", ["const:587010:8", "const:4:8"]]
+ 00587010 ["CALL", null, ["callee:00587320:8"]]
- 00587000 bytes c4000094
+ 00587010 bytes c4000094
- 0058702c ["INT_ADD", "register:40f0:8", ["const:58702c:8", "const:4:8"]]
- 0058702c ["CALL", null, ["callee:0043bf14:8"]]
+ 0058703c ["INT_ADD", "register:40f0:8", ["const:58703c:8", "const:4:8"]]
+ 0058703c ["CALL", null, ["callee:0043bf14:8"]]
- 0058702c bytes b6d3fa97
+ 0058703c bytes b6d3fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8e5a76ed65250697d644b22d5fd3b71"></a>

### [`00587098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587098.md) → [`005870a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md) FUN_005870a8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00586f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586f7c.md) · 呼出先 1件 [`00c5b380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b380.md)
- 新版 呼出元 1件 [`00586f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md) · 呼出先 1件 [`00c5b610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005870fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587098.md#insn-005870fc) · [`00587134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587098.md#insn-00587134) · [`005871a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587098.md#insn-005871a4)
- 新版 [`0058710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md#insn-0058710c) · [`00587144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md#insn-00587144) · [`005871b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005870a8.md#insn-005871b4)

~~~diff
- 005870fc ["INT_ADD", "register:40f0:8", ["const:5870fc:8", "const:4:8"]]
- 005870fc ["CALL", null, ["callee:00c5b610:8"]]
+ 0058710c ["INT_ADD", "register:40f0:8", ["const:58710c:8", "const:4:8"]]
+ 0058710c ["CALL", null, ["callee:00c5b610:8"]]
- 005870fc bytes a1501b94
+ 0058710c bytes 41511b94
- 00587134 ["INT_ADD", "register:40f0:8", ["const:587134:8", "const:4:8"]]
- 00587134 ["CALL", null, ["callee:00c5b610:8"]]
+ 00587144 ["INT_ADD", "register:40f0:8", ["const:587144:8", "const:4:8"]]
+ 00587144 ["CALL", null, ["callee:00c5b610:8"]]
- 00587134 bytes 93501b94
+ 00587144 bytes 33511b94
- 005871a4 ["INT_ADD", "register:40f0:8", ["const:5871a4:8", "const:4:8"]]
- 005871a4 ["CALL", null, ["callee:00c5b610:8"]]
+ 005871b4 ["INT_ADD", "register:40f0:8", ["const:5871b4:8", "const:4:8"]]
+ 005871b4 ["CALL", null, ["callee:00c5b610:8"]]
- 005871a4 bytes 77501b94
+ 005871b4 bytes 17511b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca1dfaf5d45aa8c9d6fac1964265ce5b"></a>

### [`00587310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587310.md) → [`00587320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md) FUN_00587320

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00586f7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/00586f7c.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00586f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/00586f8c.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587310.md#insn-00587330) · [`00587364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587310.md#insn-00587364) · [`00587390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587310.md#insn-00587390)
- 新版 [`00587340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md#insn-00587340) · [`00587374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md#insn-00587374) · [`005873a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587320.md#insn-005873a0)

~~~diff
- 00587330 ["INT_ADD", "register:40f0:8", ["const:587330:8", "const:4:8"]]
- 00587330 ["CALL", null, ["callee:00c591c0:8"]]
+ 00587340 ["INT_ADD", "register:40f0:8", ["const:587340:8", "const:4:8"]]
+ 00587340 ["CALL", null, ["callee:00c591c0:8"]]
- 00587330 bytes 00471b94
+ 00587340 bytes a0471b94
- 00587364 ["INT_ADD", "register:40f0:8", ["const:587364:8", "const:4:8"]]
- 00587364 ["CALL", null, ["callee:0043be90:8"]]
+ 00587374 ["INT_ADD", "register:40f0:8", ["const:587374:8", "const:4:8"]]
+ 00587374 ["CALL", null, ["callee:0043be90:8"]]
- 00587364 bytes c7d2fa97
+ 00587374 bytes c7d2fa97
- 00587390 ["INT_ADD", "register:40f0:8", ["const:587390:8", "const:4:8"]]
- 00587390 ["CALL", null, ["callee:0043be90:8"]]
+ 005873a0 ["INT_ADD", "register:40f0:8", ["const:5873a0:8", "const:4:8"]]
+ 005873a0 ["CALL", null, ["callee:0043be90:8"]]
- 00587390 bytes bcd2fa97
+ 005873a0 bytes bcd2fa97
~~~


<a id="compare-ad84a156543346eb168865f3c80c6600"></a>

### [`005873d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005873d8.md) → [`005873e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md) FUN_005873e8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`005873d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005873d8.md) [`00588274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588274.md) · 呼出先 2件 [`005873d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005873d8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`005873e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md) [`00588284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588284.md) · 呼出先 2件 [`005873e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005873f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005873d8.md#insn-005873f4) · [`00587400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005873d8.md#insn-00587400) · [`00587410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005873d8.md#insn-00587410)
- 新版 [`00587404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md#insn-00587404) · [`00587410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md#insn-00587410) · [`00587420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005873e8.md#insn-00587420)

~~~diff
- 005873f4 ["INT_ADD", "register:40f0:8", ["const:5873f4:8", "const:4:8"]]
- 005873f4 ["CALL", null, ["local:b0:8"]]
+ 00587404 ["INT_ADD", "register:40f0:8", ["const:587404:8", "const:4:8"]]
+ 00587404 ["CALL", null, ["local:b0:8"]]
- 005873f4 bytes f9ffff97
+ 00587404 bytes f9ffff97
- 00587400 ["INT_ADD", "register:40f0:8", ["const:587400:8", "const:4:8"]]
- 00587400 ["CALL", null, ["local:b0:8"]]
+ 00587410 ["INT_ADD", "register:40f0:8", ["const:587410:8", "const:4:8"]]
+ 00587410 ["CALL", null, ["local:b0:8"]]
- 00587400 bytes f6ffff97
+ 00587410 bytes f6ffff97
- 00587410 ["INT_ADD", "register:40f0:8", ["const:587410:8", "const:4:8"]]
- 00587410 ["CALL", null, ["callee:00c591e0:8"]]
+ 00587420 ["INT_ADD", "register:40f0:8", ["const:587420:8", "const:4:8"]]
+ 00587420 ["CALL", null, ["callee:00c591e0:8"]]
- 00587410 bytes d0461b94
+ 00587420 bytes 70471b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d4d31c3ab0fc2842426824b6dfad46b"></a>

### [`00587488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587488.md) → [`00587498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md) FUN_00587498

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00583c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00583/00583c0c.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00583c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00583/00583c1c.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005874f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587488.md#insn-005874f4) · [`00587550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587488.md#insn-00587550) · [`0058757c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587488.md#insn-0058757c)
- 新版 [`00587504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md#insn-00587504) · [`00587560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md#insn-00587560) · [`0058758c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587498.md#insn-0058758c)

~~~diff
- 005874f4 ["INT_ADD", "register:40f0:8", ["const:5874f4:8", "const:4:8"]]
- 005874f4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00587504 ["INT_ADD", "register:40f0:8", ["const:587504:8", "const:4:8"]]
+ 00587504 ["CALL", null, ["callee:00c591c0:8"]]
- 005874f4 bytes 8f461b94
+ 00587504 bytes 2f471b94
- 00587550 ["COPY", "register:0:8", ["register:4048:8"]]
- 00587550 ["INT_ADD", "register:40f0:8", ["const:587550:8", "const:4:8"]]
- 00587550 ["CALLIND", null, ["register:0:8"]]
+ 00587560 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00587560 ["INT_ADD", "register:40f0:8", ["const:587560:8", "const:4:8"]]
+ 00587560 ["CALLIND", null, ["register:0:8"]]
- 00587550 bytes 20013fd6
+ 00587560 bytes 20013fd6
- 0058757c ["INT_ADD", "register:40f0:8", ["const:58757c:8", "const:4:8"]]
- 0058757c ["CALL", null, ["callee:0043bf14:8"]]
+ 0058758c ["INT_ADD", "register:40f0:8", ["const:58758c:8", "const:4:8"]]
+ 0058758c ["CALL", null, ["callee:0043bf14:8"]]
- 0058757c bytes 62d2fa97
+ 0058758c bytes 62d2fa97
~~~


<a id="compare-62532a185c2f575fef8cbba2f523f0b0"></a>

### [`005875ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005875ac.md) → [`005875bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md) FUN_005875bc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0058450c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/0058450c.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00587694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587694.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0058451c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/0058451c.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`005876a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0058761c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005875ac.md#insn-0058761c) · [`00587634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005875ac.md#insn-00587634) · [`00587660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005875ac.md#insn-00587660)
- 新版 [`0058762c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md#insn-0058762c) · [`00587644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md#insn-00587644) · [`00587670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md#insn-00587670)

~~~diff
- 0058761c ["INT_ADD", "register:40f0:8", ["const:58761c:8", "const:4:8"]]
- 0058761c ["CALL", null, ["callee:00c591c0:8"]]
+ 0058762c ["INT_ADD", "register:40f0:8", ["const:58762c:8", "const:4:8"]]
+ 0058762c ["CALL", null, ["callee:00c591c0:8"]]
- 0058761c bytes 45461b94
+ 0058762c bytes e5461b94
- 00587634 ["INT_ADD", "register:40f0:8", ["const:587634:8", "const:4:8"]]
- 00587634 ["CALL", null, ["callee:005876a4:8"]]
+ 00587644 ["INT_ADD", "register:40f0:8", ["const:587644:8", "const:4:8"]]
+ 00587644 ["CALL", null, ["callee:005876a4:8"]]
- 00587634 bytes 18000094
+ 00587644 bytes 18000094
- 00587660 ["INT_ADD", "register:40f0:8", ["const:587660:8", "const:4:8"]]
- 00587660 ["CALL", null, ["callee:0043bf14:8"]]
+ 00587670 ["INT_ADD", "register:40f0:8", ["const:587670:8", "const:4:8"]]
+ 00587670 ["CALL", null, ["callee:0043bf14:8"]]
- 00587660 bytes 29d2fa97
+ 00587670 bytes 29d2fa97
~~~


<a id="compare-cfed2c438cce31be7f6bfebc1bd0ce8e"></a>

### [`00587694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587694.md) → [`005876a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md) FUN_005876a4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005875ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005875ac.md) · 呼出先 0件 
- 新版 呼出元 1件 [`005875bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005875bc.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005876e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587694.md#insn-005876e4) · [`00587728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587694.md#insn-00587728) · [`0058776c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587694.md#insn-0058776c)
- 新版 [`005876f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md#insn-005876f4) · [`00587738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md#insn-00587738) · [`0058777c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005876a4.md#insn-0058777c)

~~~diff
- 005876e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005876e4 ["INT_ADD", "register:40f0:8", ["const:5876e4:8", "const:4:8"]]
- 005876e4 ["CALLIND", null, ["register:0:8"]]
+ 005876f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005876f4 ["INT_ADD", "register:40f0:8", ["const:5876f4:8", "const:4:8"]]
+ 005876f4 ["CALLIND", null, ["register:0:8"]]
- 005876e4 bytes 00013fd6
+ 005876f4 bytes 00013fd6
- 00587728 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587728 ["INT_ADD", "register:40f0:8", ["const:587728:8", "const:4:8"]]
- 00587728 ["CALLIND", null, ["register:0:8"]]
+ 00587738 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00587738 ["INT_ADD", "register:40f0:8", ["const:587738:8", "const:4:8"]]
+ 00587738 ["CALLIND", null, ["register:0:8"]]
- 00587728 bytes 00013fd6
+ 00587738 bytes 00013fd6
- 0058776c ["COPY", "register:0:8", ["register:4040:8"]]
- 0058776c ["INT_ADD", "register:40f0:8", ["const:58776c:8", "const:4:8"]]
- 0058776c ["CALLIND", null, ["register:0:8"]]
+ 0058777c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0058777c ["INT_ADD", "register:40f0:8", ["const:58777c:8", "const:4:8"]]
+ 0058777c ["CALLIND", null, ["register:0:8"]]
- 0058776c bytes 00013fd6
+ 0058777c bytes 00013fd6
~~~


<a id="compare-9e979099e074da34eb8ddbb792eff1af"></a>

### [`00587828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587828.md) → [`00587838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md) FUN_00587838

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00584c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584c98.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587828.md#insn-00587850) · [`00587864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587828.md#insn-00587864) · [`0058786c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587828.md#insn-0058786c)
- 新版 [`00587860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md#insn-00587860) · [`00587874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md#insn-00587874) · [`0058787c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587838.md#insn-0058787c)

~~~diff
- 00587850 ["INT_ADD", "register:40f0:8", ["const:587850:8", "const:4:8"]]
- 00587850 ["CALL", null, ["callee:00c55020:8"]]
+ 00587860 ["INT_ADD", "register:40f0:8", ["const:587860:8", "const:4:8"]]
+ 00587860 ["CALL", null, ["callee:00c55020:8"]]
- 00587850 bytes 50351b94
+ 00587860 bytes f0351b94
- 00587864 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587864 ["INT_ADD", "register:40f0:8", ["const:587864:8", "const:4:8"]]
- 00587864 ["CALLIND", null, ["register:0:8"]]
+ 00587874 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00587874 ["INT_ADD", "register:40f0:8", ["const:587874:8", "const:4:8"]]
+ 00587874 ["CALLIND", null, ["register:0:8"]]
- 00587864 bytes 00013fd6
+ 00587874 bytes 00013fd6
- 0058786c ["INT_ADD", "register:40f0:8", ["const:58786c:8", "const:4:8"]]
- 0058786c ["CALL", null, ["callee:00c591b0:8"]]
+ 0058787c ["INT_ADD", "register:40f0:8", ["const:58787c:8", "const:4:8"]]
+ 0058787c ["CALL", null, ["callee:00c591b0:8"]]
- 0058786c bytes ad451b94
+ 0058787c bytes 4d461b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-990b88605b9b3965899459dc9112f69d"></a>

### [`005878b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005878b8.md) → [`005878c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005878c8.md) FUN_005878c8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005878d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005878b8.md#insn-005878d8) · [`005878f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005878b8.md#insn-005878f0) · [`00587910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/005878b8.md#insn-00587910)
- 新版 [`005878e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005878c8.md#insn-005878e8) · [`00587900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005878c8.md#insn-00587900) · [`00587920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/005878c8.md#insn-00587920)

~~~diff
- 005878d8 ["INT_ADD", "register:40f0:8", ["const:5878d8:8", "const:4:8"]]
- 005878d8 ["CALL", null, ["callee:00c55020:8"]]
+ 005878e8 ["INT_ADD", "register:40f0:8", ["const:5878e8:8", "const:4:8"]]
+ 005878e8 ["CALL", null, ["callee:00c55020:8"]]
- 005878d8 bytes 2e351b94
+ 005878e8 bytes ce351b94
- 005878f0 ["INT_ADD", "register:40f0:8", ["const:5878f0:8", "const:4:8"]]
- 005878f0 ["CALL", null, ["callee:00c55020:8"]]
+ 00587900 ["INT_ADD", "register:40f0:8", ["const:587900:8", "const:4:8"]]
+ 00587900 ["CALL", null, ["callee:00c55020:8"]]
- 005878f0 bytes 28351b94
+ 00587900 bytes c8351b94
- 00587910 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587910 ["INT_ADD", "register:40f0:8", ["const:587910:8", "const:4:8"]]
- 00587910 ["CALLIND", null, ["register:0:8"]]
+ 00587920 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00587920 ["INT_ADD", "register:40f0:8", ["const:587920:8", "const:4:8"]]
+ 00587920 ["CALLIND", null, ["register:0:8"]]
- 00587910 bytes 00013fd6
+ 00587920 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bfb897332977fcf115d16b88b05f074"></a>

### [`00587bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587bac.md) → [`00587bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587bbc.md) FUN_00587bbc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00584c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584c98.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587bac.md#insn-00587bc8) · [`00587be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587bac.md#insn-00587be8)
- 新版 [`00587bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587bbc.md#insn-00587bd8) · [`00587bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587bbc.md#insn-00587bf8)

~~~diff
- 00587bc8 ["INT_ADD", "register:40f0:8", ["const:587bc8:8", "const:4:8"]]
- 00587bc8 ["CALL", null, ["callee:00c55020:8"]]
+ 00587bd8 ["INT_ADD", "register:40f0:8", ["const:587bd8:8", "const:4:8"]]
+ 00587bd8 ["CALL", null, ["callee:00c55020:8"]]
- 00587bc8 bytes 72341b94
+ 00587bd8 bytes 12351b94
- 00587be8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587be8 ["INT_ADD", "register:40f0:8", ["const:587be8:8", "const:4:8"]]
- 00587be8 ["CALLIND", null, ["register:0:8"]]
+ 00587bf8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00587bf8 ["INT_ADD", "register:40f0:8", ["const:587bf8:8", "const:4:8"]]
+ 00587bf8 ["CALLIND", null, ["register:0:8"]]
- 00587be8 bytes 00013fd6
+ 00587bf8 bytes 00013fd6
~~~


<a id="compare-77e0b5af66a2bd175aa6490a4cc673a8"></a>

### [`00587bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587bfc.md) → [`00587c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c0c.md) FUN_00587c0c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00584c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584c98.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587bfc.md#insn-00587c1c) · [`00587c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587bfc.md#insn-00587c30) · [`00587c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587bfc.md#insn-00587c38)
- 新版 [`00587c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c0c.md#insn-00587c2c) · [`00587c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c0c.md#insn-00587c40) · [`00587c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c0c.md#insn-00587c48)

~~~diff
- 00587c1c ["INT_ADD", "register:40f0:8", ["const:587c1c:8", "const:4:8"]]
- 00587c1c ["CALL", null, ["callee:00c55020:8"]]
+ 00587c2c ["INT_ADD", "register:40f0:8", ["const:587c2c:8", "const:4:8"]]
+ 00587c2c ["CALL", null, ["callee:00c55020:8"]]
- 00587c1c bytes 5d341b94
+ 00587c2c bytes fd341b94
- 00587c30 ["COPY", "register:0:8", ["register:4040:8"]]
- 00587c30 ["INT_ADD", "register:40f0:8", ["const:587c30:8", "const:4:8"]]
- 00587c30 ["CALLIND", null, ["register:0:8"]]
+ 00587c40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00587c40 ["INT_ADD", "register:40f0:8", ["const:587c40:8", "const:4:8"]]
+ 00587c40 ["CALLIND", null, ["register:0:8"]]
- 00587c30 bytes 00013fd6
+ 00587c40 bytes 00013fd6
- 00587c38 ["INT_ADD", "register:40f0:8", ["const:587c38:8", "const:4:8"]]
- 00587c38 ["CALL", null, ["callee:00c591b0:8"]]
+ 00587c48 ["INT_ADD", "register:40f0:8", ["const:587c48:8", "const:4:8"]]
+ 00587c48 ["CALL", null, ["callee:00c591b0:8"]]
- 00587c38 bytes ba441b94
+ 00587c48 bytes 5a451b94
~~~


<a id="compare-52c715d4a7106f36219dbb8f9f24e457"></a>

### [`00587c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587c4c.md) → [`00587c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md) FUN_00587c5c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 6件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00587da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587da8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00587db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587c4c.md#insn-00587c8c) · [`00587ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587c4c.md#insn-00587ca4) · [`00587cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587c4c.md#insn-00587cb8)
- 新版 [`00587c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md#insn-00587c9c) · [`00587cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md#insn-00587cb4) · [`00587cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md#insn-00587cc8)

~~~diff
- 00587c8c ["INT_ADD", "register:40f0:8", ["const:587c8c:8", "const:4:8"]]
- 00587c8c ["CALL", null, ["callee:00c54ff0:8"]]
+ 00587c9c ["INT_ADD", "register:40f0:8", ["const:587c9c:8", "const:4:8"]]
+ 00587c9c ["CALL", null, ["callee:00c54ff0:8"]]
- 00587c8c bytes 35341b94
+ 00587c9c bytes d5341b94
- 00587ca4 ["INT_ADD", "register:40f0:8", ["const:587ca4:8", "const:4:8"]]
- 00587ca4 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00587cb4 ["INT_ADD", "register:40f0:8", ["const:587cb4:8", "const:4:8"]]
+ 00587cb4 ["CALL", null, ["callee:00c54ff0:8"]]
- 00587ca4 bytes 2f341b94
+ 00587cb4 bytes cf341b94
- 00587cb8 ["INT_ADD", "register:40f0:8", ["const:587cb8:8", "const:4:8"]]
- 00587cb8 ["CALL", null, ["callee:00587db8:8"]]
+ 00587cc8 ["INT_ADD", "register:40f0:8", ["const:587cc8:8", "const:4:8"]]
+ 00587cc8 ["CALL", null, ["callee:00587db8:8"]]
- 00587cb8 bytes 3c000094
+ 00587cc8 bytes 3c000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-489a5cb88c601ad9eb34a550eceb0767"></a>

### [`00587da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587da8.md) → [`00587db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md) FUN_00587db8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00587c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587c4c.md) · 呼出先 6件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 1件 [`00587c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587c5c.md) · 呼出先 6件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587da8.md#insn-00587dd4) · [`00587dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587da8.md#insn-00587dec) · [`00587e28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587da8.md#insn-00587e28)
- 新版 [`00587de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md#insn-00587de4) · [`00587dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md#insn-00587dfc) · [`00587e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587db8.md#insn-00587e38)

~~~diff
- 00587dd4 ["INT_ADD", "register:40f0:8", ["const:587dd4:8", "const:4:8"]]
- 00587dd4 ["CALL", null, ["callee:00c59410:8"]]
+ 00587de4 ["INT_ADD", "register:40f0:8", ["const:587de4:8", "const:4:8"]]
+ 00587de4 ["CALL", null, ["callee:00c59410:8"]]
- 00587dd4 bytes eb441b94
+ 00587de4 bytes 8b451b94
- 00587dec ["INT_ADD", "register:40f0:8", ["const:587dec:8", "const:4:8"]]
- 00587dec ["CALL", null, ["callee:00c59620:8"]]
+ 00587dfc ["INT_ADD", "register:40f0:8", ["const:587dfc:8", "const:4:8"]]
+ 00587dfc ["CALL", null, ["callee:00c59620:8"]]
- 00587dec bytes 69451b94
+ 00587dfc bytes 09461b94
- 00587e28 ["INT_ADD", "register:40f0:8", ["const:587e28:8", "const:4:8"]]
- 00587e28 ["CALL", null, ["callee:00c596b0:8"]]
+ 00587e38 ["INT_ADD", "register:40f0:8", ["const:587e38:8", "const:4:8"]]
+ 00587e38 ["CALL", null, ["callee:00c596b0:8"]]
- 00587e28 bytes 7e451b94
+ 00587e38 bytes 1e461b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6fa1e5601a914c051cfa8a793be3e6c"></a>

### [`00587e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587e98.md) → [`00587ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587ea8.md) FUN_00587ea8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00584c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00584/00584c98.md) · 呼出先 8件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 1件 [`00584ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00584/00584ca8.md) · 呼出先 8件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00587ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587e98.md#insn-00587ed4) · [`00587ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587e98.md#insn-00587ee0) · [`00587ef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587e98.md#insn-00587ef4)
- 新版 [`00587ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587ea8.md#insn-00587ee4) · [`00587ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587ea8.md#insn-00587ef0) · [`00587f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587ea8.md#insn-00587f04)

~~~diff
- 00587ed4 ["INT_ADD", "register:40f0:8", ["const:587ed4:8", "const:4:8"]]
- 00587ed4 ["CALL", null, ["callee:00c59410:8"]]
+ 00587ee4 ["INT_ADD", "register:40f0:8", ["const:587ee4:8", "const:4:8"]]
+ 00587ee4 ["CALL", null, ["callee:00c59410:8"]]
- 00587ed4 bytes ab441b94
+ 00587ee4 bytes 4b451b94
- 00587ee0 ["INT_ADD", "register:40f0:8", ["const:587ee0:8", "const:4:8"]]
- 00587ee0 ["CALL", null, ["callee:00c597d0:8"]]
+ 00587ef0 ["INT_ADD", "register:40f0:8", ["const:587ef0:8", "const:4:8"]]
+ 00587ef0 ["CALL", null, ["callee:00c597d0:8"]]
- 00587ee0 bytes 98451b94
+ 00587ef0 bytes 38461b94
- 00587ef4 ["INT_ADD", "register:40f0:8", ["const:587ef4:8", "const:4:8"]]
- 00587ef4 ["CALL", null, ["callee:00c59620:8"]]
+ 00587f04 ["INT_ADD", "register:40f0:8", ["const:587f04:8", "const:4:8"]]
+ 00587f04 ["CALL", null, ["callee:00c59620:8"]]
- 00587ef4 bytes 27451b94
+ 00587f04 bytes c7451b94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-24669dad6396c9fa34e6a8b140340066"></a>

### [`00587fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587fb4.md) → [`00587fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md) FUN_00587fc4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`005853c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/005853c0.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`005880f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/005880f4.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`005853d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/005853d0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00588104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588104.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587fb4.md#insn-00588020) · [`00588090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587fb4.md#insn-00588090) · [`005880a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00587/00587fb4.md#insn-005880a4)
- 新版 [`00588030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md#insn-00588030) · [`005880a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md#insn-005880a0) · [`005880b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00587/00587fc4.md#insn-005880b4)

~~~diff
- 00588020 ["INT_ADD", "register:40f0:8", ["const:588020:8", "const:4:8"]]
- 00588020 ["CALL", null, ["callee:00c591c0:8"]]
+ 00588030 ["INT_ADD", "register:40f0:8", ["const:588030:8", "const:4:8"]]
+ 00588030 ["CALL", null, ["callee:00c591c0:8"]]
- 00588020 bytes c4431b94
+ 00588030 bytes 64441b94
- 00588090 ["INT_ADD", "register:40f0:8", ["const:588090:8", "const:4:8"]]
- 00588090 ["CALL", null, ["callee:00c55020:8"]]
+ 005880a0 ["INT_ADD", "register:40f0:8", ["const:5880a0:8", "const:4:8"]]
+ 005880a0 ["CALL", null, ["callee:00c55020:8"]]
- 00588090 bytes 40331b94
+ 005880a0 bytes e0331b94
- 005880a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 005880a4 ["INT_ADD", "register:40f0:8", ["const:5880a4:8", "const:4:8"]]
- 005880a4 ["CALLIND", null, ["register:0:8"]]
+ 005880b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005880b4 ["INT_ADD", "register:40f0:8", ["const:5880b4:8", "const:4:8"]]
+ 005880b4 ["CALLIND", null, ["register:0:8"]]
- 005880a4 bytes 00013fd6
+ 005880b4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-965135e23dbbb53cf7d6394a620df644"></a>

### [`00588454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588454.md) → [`00588464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md) FUN_00588464

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0058572c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00585/0058572c.md) · 呼出先 2件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0058573c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00585/0058573c.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005884bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588454.md#insn-005884bc) · [`005884ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588454.md#insn-005884ec) · [`00588520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588454.md#insn-00588520)
- 新版 [`005884cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md#insn-005884cc) · [`005884fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md#insn-005884fc) · [`00588530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588464.md#insn-00588530)

~~~diff
- 005884bc ["INT_ADD", "register:40f0:8", ["const:5884bc:8", "const:4:8"]]
- 005884bc ["CALL", null, ["callee:00494980:8"]]
+ 005884cc ["INT_ADD", "register:40f0:8", ["const:5884cc:8", "const:4:8"]]
+ 005884cc ["CALL", null, ["callee:00494980:8"]]
- 005884bc bytes 2d31fc97
+ 005884cc bytes 2d31fc97
- 005884ec ["COPY", "register:0:8", ["register:4040:8"]]
- 005884ec ["INT_ADD", "register:40f0:8", ["const:5884ec:8", "const:4:8"]]
- 005884ec ["CALLIND", null, ["register:0:8"]]
+ 005884fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005884fc ["INT_ADD", "register:40f0:8", ["const:5884fc:8", "const:4:8"]]
+ 005884fc ["CALLIND", null, ["register:0:8"]]
- 005884ec bytes 00013fd6
+ 005884fc bytes 00013fd6
- 00588520 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588520 ["INT_ADD", "register:40f0:8", ["const:588520:8", "const:4:8"]]
- 00588520 ["CALLIND", null, ["register:0:8"]]
+ 00588530 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588530 ["INT_ADD", "register:40f0:8", ["const:588530:8", "const:4:8"]]
+ 00588530 ["CALLIND", null, ["register:0:8"]]
- 00588520 bytes 00013fd6
+ 00588530 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59147341b9e5b781bfb1e93f04d5e760"></a>

### [`0058856c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/0058856c.md) → [`0058857c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md) FUN_0058857c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005860b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00586/005860b0.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0054f4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054f/0054f4f4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`005860c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00586/005860c0.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054f504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005885ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/0058856c.md#insn-005885ac) · [`005885cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/0058856c.md#insn-005885cc) · [`00588600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/0058856c.md#insn-00588600)
- 新版 [`005885bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md#insn-005885bc) · [`005885dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md#insn-005885dc) · [`00588610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/0058857c.md#insn-00588610)

~~~diff
- 005885ac ["INT_ADD", "register:40f0:8", ["const:5885ac:8", "const:4:8"]]
- 005885ac ["CALL", null, ["callee:0054f504:8"]]
+ 005885bc ["INT_ADD", "register:40f0:8", ["const:5885bc:8", "const:4:8"]]
+ 005885bc ["CALL", null, ["callee:0054f504:8"]]
- 005885ac bytes d21bff97
+ 005885bc bytes d21bff97
- 005885cc ["INT_ADD", "register:40f0:8", ["const:5885cc:8", "const:4:8"]]
- 005885cc ["CALL", null, ["callee:00c591c0:8"]]
+ 005885dc ["INT_ADD", "register:40f0:8", ["const:5885dc:8", "const:4:8"]]
+ 005885dc ["CALL", null, ["callee:00c591c0:8"]]
- 005885cc bytes 59421b94
+ 005885dc bytes f9421b94
- 00588600 ["INT_ADD", "register:40f0:8", ["const:588600:8", "const:4:8"]]
- 00588600 ["CALL", null, ["callee:0043be90:8"]]
+ 00588610 ["INT_ADD", "register:40f0:8", ["const:588610:8", "const:4:8"]]
+ 00588610 ["CALL", null, ["callee:0043be90:8"]]
- 00588600 bytes 20cefa97
+ 00588610 bytes 20cefa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a8e7a62cd5bb2b2ef7c1cd4a085c47c1"></a>

### [`00588908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588908.md) → [`00588918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588918.md) FUN_00588918

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588908.md#insn-00588924) · [`00588944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588908.md#insn-00588944)
- 新版 [`00588934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588918.md#insn-00588934) · [`00588954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588918.md#insn-00588954)

~~~diff
- 00588924 ["INT_ADD", "register:40f0:8", ["const:588924:8", "const:4:8"]]
- 00588924 ["CALL", null, ["callee:00c55020:8"]]
+ 00588934 ["INT_ADD", "register:40f0:8", ["const:588934:8", "const:4:8"]]
+ 00588934 ["CALL", null, ["callee:00c55020:8"]]
- 00588924 bytes 1b311b94
+ 00588934 bytes bb311b94
- 00588944 ["COPY", "register:0:8", ["register:4040:8"]]
- 00588944 ["INT_ADD", "register:40f0:8", ["const:588944:8", "const:4:8"]]
- 00588944 ["CALLIND", null, ["register:0:8"]]
+ 00588954 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588954 ["INT_ADD", "register:40f0:8", ["const:588954:8", "const:4:8"]]
+ 00588954 ["CALLIND", null, ["register:0:8"]]
- 00588944 bytes 00013fd6
+ 00588954 bytes 00013fd6
~~~


<a id="compare-d284760062f3bdd213ec5fa3029e0afe"></a>

### [`00588c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588c54.md) → [`00588c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588c64.md) FUN_00588c64

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00588c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00588/00588c54.md#insn-00588c6c)
- 新版 [`00588c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00588/00588c64.md#insn-00588c7c)

~~~diff
- 00588c6c ["COPY", "register:0:8", ["register:4040:8"]]
- 00588c6c ["INT_ADD", "register:40f0:8", ["const:588c6c:8", "const:4:8"]]
- 00588c6c ["CALLIND", null, ["register:0:8"]]
+ 00588c7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00588c7c ["INT_ADD", "register:40f0:8", ["const:588c7c:8", "const:4:8"]]
+ 00588c7c ["CALLIND", null, ["register:0:8"]]
- 00588c6c bytes 00013fd6
+ 00588c7c bytes 00013fd6
~~~


