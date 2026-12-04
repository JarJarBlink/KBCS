# v16.0.3 → v16.0.4 · 要調査の変更候補 (5)

[一覧の目次](README.md)

<a id="compare-8aa7336eba990eef0dfd4e39efc737e5"></a>

### [`0048ab68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab68.md) → [`0048ab78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048ab78.md) FUN_0048ab78

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0047ec3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047e/0047ec3c.md) [`007bea00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007bea00.md) · 呼出先 2件 [`00489808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00489/00489808.md) [`0048ab94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab94.md)
- 新版 呼出元 2件 [`0047ec4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047e/0047ec4c.md) [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) · 呼出先 2件 [`00489818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md) [`0048aba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aba4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048ab78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab68.md#insn-0048ab78) · [`0048ab80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab68.md#insn-0048ab80)
- 新版 [`0048ab88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048ab78.md#insn-0048ab88) · [`0048ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048ab78.md#insn-0048ab90)

~~~diff
- 0048ab78 ["INT_ADD", "register:40f0:8", ["const:48ab78:8", "const:4:8"]]
- 0048ab78 ["CALL", null, ["callee:0048aba4:8"]]
+ 0048ab88 ["INT_ADD", "register:40f0:8", ["const:48ab88:8", "const:4:8"]]
+ 0048ab88 ["CALL", null, ["callee:0048aba4:8"]]
- 0048ab78 bytes 07000094
+ 0048ab88 bytes 07000094
- 0048ab80 ["INT_ADD", "register:40f0:8", ["const:48ab80:8", "const:4:8"]]
- 0048ab80 ["CALL", null, ["callee:00489818:8"]]
+ 0048ab90 ["INT_ADD", "register:40f0:8", ["const:48ab90:8", "const:4:8"]]
+ 0048ab90 ["CALL", null, ["callee:00489818:8"]]
- 0048ab80 bytes 22fbff97
+ 0048ab90 bytes 22fbff97
~~~


<a id="compare-55aa73fb3aee51c5152e24f628bb1e51"></a>

### [`0048ab94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab94.md) → [`0048aba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aba4.md) FUN_0048aba4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0048ab68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab68.md) [`00636468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00636/00636468.md) · 呼出先 5件 [`0048a2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048a2d0.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c594d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594d0.md)
- 新版 呼出元 2件 [`0048ab78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048ab78.md) [`00636478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00636/00636478.md) · 呼出先 5件 [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048abd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab94.md#insn-0048abd8) · [`0048abe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab94.md#insn-0048abe8) · [`0048ac08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048ab94.md#insn-0048ac08)
- 新版 [`0048abe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aba4.md#insn-0048abe8) · [`0048abf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aba4.md#insn-0048abf8) · [`0048ac18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048aba4.md#insn-0048ac18)

~~~diff
- 0048abd8 ["INT_ADD", "register:40f0:8", ["const:48abd8:8", "const:4:8"]]
- 0048abd8 ["CALL", null, ["callee:00c59760:8"]]
+ 0048abe8 ["INT_ADD", "register:40f0:8", ["const:48abe8:8", "const:4:8"]]
+ 0048abe8 ["CALL", null, ["callee:00c59760:8"]]
- 0048abd8 bytes 3e3a1f94
+ 0048abe8 bytes de3a1f94
- 0048abe8 ["INT_ADD", "register:40f0:8", ["const:48abe8:8", "const:4:8"]]
- 0048abe8 ["CALL", null, ["callee:0048a2e0:8"]]
+ 0048abf8 ["INT_ADD", "register:40f0:8", ["const:48abf8:8", "const:4:8"]]
+ 0048abf8 ["CALL", null, ["callee:0048a2e0:8"]]
- 0048abe8 bytes bafdff97
+ 0048abf8 bytes bafdff97
- 0048ac08 ["INT_ADD", "register:40f0:8", ["const:48ac08:8", "const:4:8"]]
- 0048ac08 ["CALL", null, ["callee:00c55020:8"]]
+ 0048ac18 ["INT_ADD", "register:40f0:8", ["const:48ac18:8", "const:4:8"]]
+ 0048ac18 ["CALL", null, ["callee:00c55020:8"]]
- 0048ac08 bytes 62281f94
+ 0048ac18 bytes 02291f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-815443742391818bf91ff00ce34102e3"></a>

### [`0048adb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048adb0.md) → [`0048adc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md) FUN_0048adc0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0048af80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048af80.md) [`0086c1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086c/0086c1d8.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`0048af90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048af90.md) [`0086c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c540.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048adf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048adb0.md#insn-0048adf8) · [`0048ae18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048adb0.md#insn-0048ae18) · [`0048ae2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048adb0.md#insn-0048ae2c)
- 新版 [`0048ae08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md#insn-0048ae08) · [`0048ae28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md#insn-0048ae28) · [`0048ae3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048adc0.md#insn-0048ae3c)

~~~diff
- 0048adf8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0048adf8 ["INT_ADD", "register:40f0:8", ["const:48adf8:8", "const:4:8"]]
- 0048adf8 ["CALLIND", null, ["register:0:8"]]
+ 0048ae08 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0048ae08 ["INT_ADD", "register:40f0:8", ["const:48ae08:8", "const:4:8"]]
+ 0048ae08 ["CALLIND", null, ["register:0:8"]]
- 0048adf8 bytes 20013fd6
+ 0048ae08 bytes 20013fd6
- 0048ae18 ["INT_ADD", "register:40f0:8", ["const:48ae18:8", "const:4:8"]]
- 0048ae18 ["CALL", null, ["callee:00c55020:8"]]
+ 0048ae28 ["INT_ADD", "register:40f0:8", ["const:48ae28:8", "const:4:8"]]
+ 0048ae28 ["CALL", null, ["callee:00c55020:8"]]
- 0048ae18 bytes de271f94
+ 0048ae28 bytes 7e281f94
- 0048ae2c ["COPY", "register:0:8", ["register:4040:8"]]
- 0048ae2c ["INT_ADD", "register:40f0:8", ["const:48ae2c:8", "const:4:8"]]
- 0048ae2c ["CALLIND", null, ["register:0:8"]]
+ 0048ae3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048ae3c ["INT_ADD", "register:40f0:8", ["const:48ae3c:8", "const:4:8"]]
+ 0048ae3c ["CALLIND", null, ["register:0:8"]]
- 0048ae2c bytes 00013fd6
+ 0048ae3c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6a4575feb33683648f720ec06fbe9e12"></a>

### [`0048aff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048aff0.md) → [`0048b000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md) FUN_0048b000

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00469068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/00469068.md) · 呼出先 6件 [`0046c518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c518.md) [`0046c590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c590.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00469078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469078.md) · 呼出先 6件 [`0046c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md) [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048aff0.md#insn-0048b194) · [`0048b1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048aff0.md#insn-0048b1a0) · [`0048b1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048aff0.md#insn-0048b1b4)
- 新版 [`0048b1a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md#insn-0048b1a4) · [`0048b1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md#insn-0048b1b0) · [`0048b1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b000.md#insn-0048b1c4)

~~~diff
- 0048b194 ["INT_ADD", "register:40f0:8", ["const:48b194:8", "const:4:8"]]
- 0048b194 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0048b1a4 ["INT_ADD", "register:40f0:8", ["const:48b1a4:8", "const:4:8"]]
+ 0048b1a4 ["CALL", null, ["callee:00c54ff0:8"]]
- 0048b194 bytes f3261f94
+ 0048b1a4 bytes 93271f94
- 0048b1a0 ["INT_ADD", "register:40f0:8", ["const:48b1a0:8", "const:4:8"]]
- 0048b1a0 ["CALL", null, ["callee:0046c528:8"]]
+ 0048b1b0 ["INT_ADD", "register:40f0:8", ["const:48b1b0:8", "const:4:8"]]
+ 0048b1b0 ["CALL", null, ["callee:0046c528:8"]]
- 0048b1a0 bytes de84ff97
+ 0048b1b0 bytes de84ff97
- 0048b1b4 ["INT_ADD", "register:40f0:8", ["const:48b1b4:8", "const:4:8"]]
- 0048b1b4 ["CALL", null, ["callee:00c55020:8"]]
+ 0048b1c4 ["INT_ADD", "register:40f0:8", ["const:48b1c4:8", "const:4:8"]]
+ 0048b1c4 ["CALL", null, ["callee:00c55020:8"]]
- 0048b1b4 bytes f7261f94
+ 0048b1c4 bytes 97271f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59787a9f296c01f67860a4dc91ed0969"></a>

### [`0048b238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b238.md) → [`0048b248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md) FUN_0048b248

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00469180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00469/00469180.md) · 呼出先 6件 [`0046c518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c518.md) [`0046c590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c590.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00469190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00469/00469190.md) · 呼出先 6件 [`0046c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md) [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b238.md#insn-0048b398) · [`0048b3a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b238.md#insn-0048b3a4) · [`0048b3b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b238.md#insn-0048b3b8)
- 新版 [`0048b3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md#insn-0048b3a8) · [`0048b3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md#insn-0048b3b4) · [`0048b3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b248.md#insn-0048b3c8)

~~~diff
- 0048b398 ["INT_ADD", "register:40f0:8", ["const:48b398:8", "const:4:8"]]
- 0048b398 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0048b3a8 ["INT_ADD", "register:40f0:8", ["const:48b3a8:8", "const:4:8"]]
+ 0048b3a8 ["CALL", null, ["callee:00c54ff0:8"]]
- 0048b398 bytes 72261f94
+ 0048b3a8 bytes 12271f94
- 0048b3a4 ["INT_ADD", "register:40f0:8", ["const:48b3a4:8", "const:4:8"]]
- 0048b3a4 ["CALL", null, ["callee:0046c528:8"]]
+ 0048b3b4 ["INT_ADD", "register:40f0:8", ["const:48b3b4:8", "const:4:8"]]
+ 0048b3b4 ["CALL", null, ["callee:0046c528:8"]]
- 0048b3a4 bytes 5d84ff97
+ 0048b3b4 bytes 5d84ff97
- 0048b3b8 ["INT_ADD", "register:40f0:8", ["const:48b3b8:8", "const:4:8"]]
- 0048b3b8 ["CALL", null, ["callee:00c55020:8"]]
+ 0048b3c8 ["INT_ADD", "register:40f0:8", ["const:48b3c8:8", "const:4:8"]]
+ 0048b3c8 ["CALL", null, ["callee:00c55020:8"]]
- 0048b3b8 bytes 76261f94
+ 0048b3c8 bytes 16271f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5583da58594e80187695deae25f67871"></a>

### [`0048b43c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b43c.md) → [`0048b44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md) FUN_0048b44c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0046ad5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046a/0046ad5c.md) [`0046b000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046b/0046b000.md) · 呼出先 6件 [`0046c518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c518.md) [`0046c590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c590.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`0046ad6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046ad6c.md) [`0046b010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046b/0046b010.md) · 呼出先 6件 [`0046c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md) [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b43c.md#insn-0048b50c) · [`0048b518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b43c.md#insn-0048b518) · [`0048b52c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b43c.md#insn-0048b52c)
- 新版 [`0048b51c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md#insn-0048b51c) · [`0048b528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md#insn-0048b528) · [`0048b53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b44c.md#insn-0048b53c)

~~~diff
- 0048b50c ["INT_ADD", "register:40f0:8", ["const:48b50c:8", "const:4:8"]]
- 0048b50c ["CALL", null, ["callee:00c54ff0:8"]]
+ 0048b51c ["INT_ADD", "register:40f0:8", ["const:48b51c:8", "const:4:8"]]
+ 0048b51c ["CALL", null, ["callee:00c54ff0:8"]]
- 0048b50c bytes 15261f94
+ 0048b51c bytes b5261f94
- 0048b518 ["INT_ADD", "register:40f0:8", ["const:48b518:8", "const:4:8"]]
- 0048b518 ["CALL", null, ["callee:0046c528:8"]]
+ 0048b528 ["INT_ADD", "register:40f0:8", ["const:48b528:8", "const:4:8"]]
+ 0048b528 ["CALL", null, ["callee:0046c528:8"]]
- 0048b518 bytes 0084ff97
+ 0048b528 bytes 0084ff97
- 0048b52c ["INT_ADD", "register:40f0:8", ["const:48b52c:8", "const:4:8"]]
- 0048b52c ["CALL", null, ["callee:00c55020:8"]]
+ 0048b53c ["INT_ADD", "register:40f0:8", ["const:48b53c:8", "const:4:8"]]
+ 0048b53c ["CALL", null, ["callee:00c55020:8"]]
- 0048b52c bytes 19261f94
+ 0048b53c bytes b9261f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7de3b0bceb2eaedf48f9e1d7cb49d45"></a>

### [`0048b5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b5b0.md) → [`0048b5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md) FUN_0048b5c0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0046aea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046a/0046aea8.md) · 呼出先 6件 [`0046c518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c518.md) [`0046c590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c590.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`0046aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046a/0046aeb8.md) · 呼出先 6件 [`0046c528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c528.md) [`0046c5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c5a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b64c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b5b0.md#insn-0048b64c) · [`0048b658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b5b0.md#insn-0048b658) · [`0048b66c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b5b0.md#insn-0048b66c)
- 新版 [`0048b65c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md#insn-0048b65c) · [`0048b668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md#insn-0048b668) · [`0048b67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b5c0.md#insn-0048b67c)

~~~diff
- 0048b64c ["INT_ADD", "register:40f0:8", ["const:48b64c:8", "const:4:8"]]
- 0048b64c ["CALL", null, ["callee:00c54ff0:8"]]
+ 0048b65c ["INT_ADD", "register:40f0:8", ["const:48b65c:8", "const:4:8"]]
+ 0048b65c ["CALL", null, ["callee:00c54ff0:8"]]
- 0048b64c bytes c5251f94
+ 0048b65c bytes 65261f94
- 0048b658 ["INT_ADD", "register:40f0:8", ["const:48b658:8", "const:4:8"]]
- 0048b658 ["CALL", null, ["callee:0046c528:8"]]
+ 0048b668 ["INT_ADD", "register:40f0:8", ["const:48b668:8", "const:4:8"]]
+ 0048b668 ["CALL", null, ["callee:0046c528:8"]]
- 0048b658 bytes b083ff97
+ 0048b668 bytes b083ff97
- 0048b66c ["INT_ADD", "register:40f0:8", ["const:48b66c:8", "const:4:8"]]
- 0048b66c ["CALL", null, ["callee:00c55020:8"]]
+ 0048b67c ["INT_ADD", "register:40f0:8", ["const:48b67c:8", "const:4:8"]]
+ 0048b67c ["CALL", null, ["callee:00c55020:8"]]
- 0048b66c bytes c9251f94
+ 0048b67c bytes 69261f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6ea264e35e04dad1422a168187473aa0"></a>

### [`0048b730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b730.md) → [`0048b740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b740.md) FUN_0048b740

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00489524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00489/00489524.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0046de4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046de4c.md) [`0048b8a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b8a4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00489534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0046de5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046de5c.md) [`0048b8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8b4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b7a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b730.md#insn-0048b7a8) · [`0048b7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b730.md#insn-0048b7c8) · [`0048b800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b730.md#insn-0048b800)
- 新版 [`0048b7b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b740.md#insn-0048b7b8) · [`0048b7d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b740.md#insn-0048b7d8) · [`0048b810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b740.md#insn-0048b810)

~~~diff
- 0048b7a8 ["INT_ADD", "register:40f0:8", ["const:48b7a8:8", "const:4:8"]]
- 0048b7a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0048b7b8 ["INT_ADD", "register:40f0:8", ["const:48b7b8:8", "const:4:8"]]
+ 0048b7b8 ["CALL", null, ["callee:00c591c0:8"]]
- 0048b7a8 bytes e2351f94
+ 0048b7b8 bytes 82361f94
- 0048b7c8 ["INT_ADD", "register:40f0:8", ["const:48b7c8:8", "const:4:8"]]
- 0048b7c8 ["CALL", null, ["callee:0046de5c:8"]]
+ 0048b7d8 ["INT_ADD", "register:40f0:8", ["const:48b7d8:8", "const:4:8"]]
+ 0048b7d8 ["CALL", null, ["callee:0046de5c:8"]]
- 0048b7c8 bytes a189ff97
+ 0048b7d8 bytes a189ff97
- 0048b800 ["INT_ADD", "register:40f0:8", ["const:48b800:8", "const:4:8"]]
- 0048b800 ["CALL", null, ["callee:0046de5c:8"]]
+ 0048b810 ["INT_ADD", "register:40f0:8", ["const:48b810:8", "const:4:8"]]
+ 0048b810 ["CALL", null, ["callee:0046de5c:8"]]
- 0048b800 bytes 9389ff97
+ 0048b810 bytes 9389ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4a39315c98eb611723052c66e2b8df11"></a>

### [`0048b8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b8b8.md) → [`0048b8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md) FUN_0048b8c8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0048a2c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048a2c8.md) [`0048b8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b8b8.md) · 呼出先 4件 [`0048b8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b8b8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0048a2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2d8.md) [`0048b8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md) · 呼出先 4件 [`0048b8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b8b8.md#insn-0048b8d4) · [`0048b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b8b8.md#insn-0048b8e0) · [`0048b8f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b8b8.md#insn-0048b8f4)
- 新版 [`0048b8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md#insn-0048b8e4) · [`0048b8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md#insn-0048b8f0) · [`0048b904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b8c8.md#insn-0048b904)

~~~diff
- 0048b8d4 ["INT_ADD", "register:40f0:8", ["const:48b8d4:8", "const:4:8"]]
- 0048b8d4 ["CALL", null, ["local:b0:8"]]
+ 0048b8e4 ["INT_ADD", "register:40f0:8", ["const:48b8e4:8", "const:4:8"]]
+ 0048b8e4 ["CALL", null, ["local:b0:8"]]
- 0048b8d4 bytes f9ffff97
+ 0048b8e4 bytes f9ffff97
- 0048b8e0 ["INT_ADD", "register:40f0:8", ["const:48b8e0:8", "const:4:8"]]
- 0048b8e0 ["CALL", null, ["local:b0:8"]]
+ 0048b8f0 ["INT_ADD", "register:40f0:8", ["const:48b8f0:8", "const:4:8"]]
+ 0048b8f0 ["CALL", null, ["local:b0:8"]]
- 0048b8e0 bytes f6ffff97
+ 0048b8f0 bytes f6ffff97
- 0048b8f4 ["INT_ADD", "register:40f0:8", ["const:48b8f4:8", "const:4:8"]]
- 0048b8f4 ["CALL", null, ["callee:00c55020:8"]]
+ 0048b904 ["INT_ADD", "register:40f0:8", ["const:48b904:8", "const:4:8"]]
+ 0048b904 ["CALL", null, ["callee:00c55020:8"]]
- 0048b8f4 bytes 27251f94
+ 0048b904 bytes c7251f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab17e2b0560774f1731d435f2e4f3a69"></a>

### [`0048b944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b944.md) → [`0048b954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md) FUN_0048b954

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0048a2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048a2d0.md) · 呼出先 2件 [`0048ba3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048ba3c.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) · 呼出先 2件 [`0048ba4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048ba4c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048b96c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b944.md#insn-0048b96c) · [`0048b9c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b944.md#insn-0048b9c4) · [`0048ba0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b944.md#insn-0048ba0c)
- 新版 [`0048b97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md#insn-0048b97c) · [`0048b9d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md#insn-0048b9d4) · [`0048ba1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md#insn-0048ba1c)

~~~diff
- 0048b96c ["INT_ADD", "register:40f0:8", ["const:48b96c:8", "const:4:8"]]
- 0048b96c ["CALL", null, ["callee:0048ba4c:8"]]
+ 0048b97c ["INT_ADD", "register:40f0:8", ["const:48b97c:8", "const:4:8"]]
+ 0048b97c ["CALL", null, ["callee:0048ba4c:8"]]
- 0048b96c bytes 34000094
+ 0048b97c bytes 34000094
- 0048b9c4 ["INT_ADD", "register:40f0:8", ["const:48b9c4:8", "const:4:8"]]
- 0048b9c4 ["CALL", null, ["callee:00c59380:8"]]
+ 0048b9d4 ["INT_ADD", "register:40f0:8", ["const:48b9d4:8", "const:4:8"]]
+ 0048b9d4 ["CALL", null, ["callee:00c59380:8"]]
- 0048b9c4 bytes cb351f94
+ 0048b9d4 bytes 6b361f94
- 0048ba0c ["INT_ADD", "register:40f0:8", ["const:48ba0c:8", "const:4:8"]]
- 0048ba0c ["CALL", null, ["callee:00c59380:8"]]
+ 0048ba1c ["INT_ADD", "register:40f0:8", ["const:48ba1c:8", "const:4:8"]]
+ 0048ba1c ["CALL", null, ["callee:00c59380:8"]]
- 0048ba0c bytes b9351f94
+ 0048ba1c bytes 59361f94
~~~


<a id="compare-2090a720af2e513dd2a31ce4a37edbfc"></a>

### [`0048ba3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048ba3c.md) → [`0048ba4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048ba4c.md) FUN_0048ba4c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0048b944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048b944.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0048b954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048b954.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048ba3c.md#insn-0048bac4) · [`0048baf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048ba3c.md#insn-0048baf0)
- 新版 [`0048bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048ba4c.md#insn-0048bad4) · [`0048bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048ba4c.md#insn-0048bb00)

~~~diff
- 0048bac4 ["INT_ADD", "register:40f0:8", ["const:48bac4:8", "const:4:8"]]
- 0048bac4 ["CALL", null, ["callee:00c59380:8"]]
+ 0048bad4 ["INT_ADD", "register:40f0:8", ["const:48bad4:8", "const:4:8"]]
+ 0048bad4 ["CALL", null, ["callee:00c59380:8"]]
- 0048bac4 bytes 8b351f94
+ 0048bad4 bytes 2b361f94
- 0048baf0 ["INT_ADD", "register:40f0:8", ["const:48baf0:8", "const:4:8"]]
- 0048baf0 ["CALL", null, ["callee:00c59380:8"]]
+ 0048bb00 ["INT_ADD", "register:40f0:8", ["const:48bb00:8", "const:4:8"]]
+ 0048bb00 ["CALL", null, ["callee:00c59380:8"]]
- 0048baf0 bytes 80351f94
+ 0048bb00 bytes 20361f94
~~~


<a id="compare-f360f46436e5bd9c58fbb7dfa94428e2"></a>

### [`0048bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bb58.md) → [`0048bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md) FUN_0048bb68

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0048a2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048a/0048a2d0.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0048bc8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bc8c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0048a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048a/0048a2e0.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0048bc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048bb8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bb58.md#insn-0048bb8c) · [`0048bbac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bb58.md#insn-0048bbac) · [`0048bbe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bb58.md#insn-0048bbe8)
- 新版 [`0048bb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md#insn-0048bb9c) · [`0048bbbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md#insn-0048bbbc) · [`0048bbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md#insn-0048bbf8)

~~~diff
- 0048bb8c ["INT_ADD", "register:40f0:8", ["const:48bb8c:8", "const:4:8"]]
- 0048bb8c ["CALL", null, ["callee:0048bc9c:8"]]
+ 0048bb9c ["INT_ADD", "register:40f0:8", ["const:48bb9c:8", "const:4:8"]]
+ 0048bb9c ["CALL", null, ["callee:0048bc9c:8"]]
- 0048bb8c bytes 40000094
+ 0048bb9c bytes 40000094
- 0048bbac ["INT_ADD", "register:40f0:8", ["const:48bbac:8", "const:4:8"]]
- 0048bbac ["CALL", null, ["callee:00c591c0:8"]]
+ 0048bbbc ["INT_ADD", "register:40f0:8", ["const:48bbbc:8", "const:4:8"]]
+ 0048bbbc ["CALL", null, ["callee:00c591c0:8"]]
- 0048bbac bytes e1341f94
+ 0048bbbc bytes 81351f94
- 0048bbe8 ["INT_ADD", "register:40f0:8", ["const:48bbe8:8", "const:4:8"]]
- 0048bbe8 ["CALL", null, ["callee:0043be90:8"]]
+ 0048bbf8 ["INT_ADD", "register:40f0:8", ["const:48bbf8:8", "const:4:8"]]
+ 0048bbf8 ["CALL", null, ["callee:0043be90:8"]]
- 0048bbe8 bytes a6c0fe97
+ 0048bbf8 bytes a6c0fe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-145008abb5a9abdc7262b400666d7b32"></a>

### [`0048bc8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bc8c.md) → [`0048bc9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md) FUN_0048bc9c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0048bb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bb58.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0048bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bb68.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048bd18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bc8c.md#insn-0048bd18) · [`0048bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bc8c.md#insn-0048bd40) · [`0048bd7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bc8c.md#insn-0048bd7c)
- 新版 [`0048bd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md#insn-0048bd28) · [`0048bd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md#insn-0048bd50) · [`0048bd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bc9c.md#insn-0048bd8c)

~~~diff
- 0048bd18 ["INT_ADD", "register:40f0:8", ["const:48bd18:8", "const:4:8"]]
- 0048bd18 ["CALL", null, ["callee:00c59380:8"]]
+ 0048bd28 ["INT_ADD", "register:40f0:8", ["const:48bd28:8", "const:4:8"]]
+ 0048bd28 ["CALL", null, ["callee:00c59380:8"]]
- 0048bd18 bytes f6341f94
+ 0048bd28 bytes 96351f94
- 0048bd40 ["INT_ADD", "register:40f0:8", ["const:48bd40:8", "const:4:8"]]
- 0048bd40 ["CALL", null, ["callee:00c59380:8"]]
+ 0048bd50 ["INT_ADD", "register:40f0:8", ["const:48bd50:8", "const:4:8"]]
+ 0048bd50 ["CALL", null, ["callee:00c59380:8"]]
- 0048bd40 bytes ec341f94
+ 0048bd50 bytes 8c351f94
- 0048bd7c ["INT_ADD", "register:40f0:8", ["const:48bd7c:8", "const:4:8"]]
- 0048bd7c ["CALL", null, ["callee:00c59380:8"]]
+ 0048bd8c ["INT_ADD", "register:40f0:8", ["const:48bd8c:8", "const:4:8"]]
+ 0048bd8c ["CALL", null, ["callee:00c59380:8"]]
- 0048bd7c bytes dd341f94
+ 0048bd8c bytes 7d351f94
~~~


<a id="compare-195d2982e48c5089cc605a423ab723a0"></a>

### [`0048bdd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bdd4.md) → [`0048bde4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bde4.md) FUN_0048bde4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048be04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bdd4.md#insn-0048be04) · [`0048be18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bdd4.md#insn-0048be18) · [`0048be20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048bdd4.md#insn-0048be20)
- 新版 [`0048be14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bde4.md#insn-0048be14) · [`0048be28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bde4.md#insn-0048be28) · [`0048be30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048bde4.md#insn-0048be30)

~~~diff
- 0048be04 ["INT_ADD", "register:40f0:8", ["const:48be04:8", "const:4:8"]]
- 0048be04 ["CALL", null, ["callee:00c55020:8"]]
+ 0048be14 ["INT_ADD", "register:40f0:8", ["const:48be14:8", "const:4:8"]]
+ 0048be14 ["CALL", null, ["callee:00c55020:8"]]
- 0048be04 bytes e3231f94
+ 0048be14 bytes 83241f94
- 0048be18 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048be18 ["INT_ADD", "register:40f0:8", ["const:48be18:8", "const:4:8"]]
- 0048be18 ["CALLIND", null, ["register:0:8"]]
+ 0048be28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048be28 ["INT_ADD", "register:40f0:8", ["const:48be28:8", "const:4:8"]]
+ 0048be28 ["CALLIND", null, ["register:0:8"]]
- 0048be18 bytes 00013fd6
+ 0048be28 bytes 00013fd6
- 0048be20 ["INT_ADD", "register:40f0:8", ["const:48be20:8", "const:4:8"]]
- 0048be20 ["CALL", null, ["callee:00c591b0:8"]]
+ 0048be30 ["INT_ADD", "register:40f0:8", ["const:48be30:8", "const:4:8"]]
+ 0048be30 ["CALL", null, ["callee:00c591b0:8"]]
- 0048be20 bytes 40341f94
+ 0048be30 bytes e0341f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-408d4ebdd86926c7b91142a850d365b5"></a>

### [`0048d0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d0d4.md) → [`0048d0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d0e4.md) FUN_0048d0e4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`0048d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d058.md) [`0048e018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e018.md) [`0048e0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e0a0.md) [`0048e850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e850.md) [`0048ec60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ec60.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 6件 [`0048d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d068.md) [`0048e028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e028.md) [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e860.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d0d4.md#insn-0048d0f4) · [`0048d108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d0d4.md#insn-0048d108) · [`0048d110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d0d4.md#insn-0048d110)
- 新版 [`0048d104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d0e4.md#insn-0048d104) · [`0048d118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d0e4.md#insn-0048d118) · [`0048d120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d0e4.md#insn-0048d120)

~~~diff
- 0048d0f4 ["INT_ADD", "register:40f0:8", ["const:48d0f4:8", "const:4:8"]]
- 0048d0f4 ["CALL", null, ["callee:00c55020:8"]]
+ 0048d104 ["INT_ADD", "register:40f0:8", ["const:48d104:8", "const:4:8"]]
+ 0048d104 ["CALL", null, ["callee:00c55020:8"]]
- 0048d0f4 bytes 271f1f94
+ 0048d104 bytes c71f1f94
- 0048d108 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048d108 ["INT_ADD", "register:40f0:8", ["const:48d108:8", "const:4:8"]]
- 0048d108 ["CALLIND", null, ["register:0:8"]]
+ 0048d118 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048d118 ["INT_ADD", "register:40f0:8", ["const:48d118:8", "const:4:8"]]
+ 0048d118 ["CALLIND", null, ["register:0:8"]]
- 0048d108 bytes 00013fd6
+ 0048d118 bytes 00013fd6
- 0048d110 ["INT_ADD", "register:40f0:8", ["const:48d110:8", "const:4:8"]]
- 0048d110 ["CALL", null, ["callee:00c591b0:8"]]
+ 0048d120 ["INT_ADD", "register:40f0:8", ["const:48d120:8", "const:4:8"]]
+ 0048d120 ["CALL", null, ["callee:00c591b0:8"]]
- 0048d110 bytes 842f1f94
+ 0048d120 bytes 24301f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-005c07fdff5454208ebd2fc580cfc219"></a>

### [`0048d1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md) → [`0048d1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md) FUN_0048d1c4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 368件 [`0047a4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a4e0.md) [`00489524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00489/00489524.md) [`005b1ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1ba8.md) [`005b1f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1f74.md) [`005b9f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9f44.md) · 呼出先 2件 [`0046d404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d404.md) [`0046d75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d75c.md)
- 新版 呼出元 369件 [`0047a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a4f0.md) [`00489534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489534.md) [`005b1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md) [`005b1f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md) [`005b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md) · 呼出先 2件 [`0046d414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d414.md) [`0046d76c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d76c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d1c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1b4.md#insn-0048d1c8)
- 新版 [`0048d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1c4.md#insn-0048d1d8)

~~~diff
- 0048d1c8 ["INT_ADD", "register:40f0:8", ["const:48d1c8:8", "const:4:8"]]
- 0048d1c8 ["CALL", null, ["callee:0046d414:8"]]
+ 0048d1d8 ["INT_ADD", "register:40f0:8", ["const:48d1d8:8", "const:4:8"]]
+ 0048d1d8 ["CALL", null, ["callee:0046d414:8"]]
- 0048d1c8 bytes 8f80ff97
+ 0048d1d8 bytes 8f80ff97
~~~


<a id="compare-e8d4838081f69d9d833525989376959d"></a>

### [`0048d1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1e4.md) → [`0048d1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md) FUN_0048d1f4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 108件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) [`0043d914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043d914.md) [`0043efc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043efc0.md) [`00445180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00445/00445180.md) [`005b9e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9e88.md) · 呼出先 1件 [`00c59620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59620.md)
- 新版 呼出元 109件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043d924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043d924.md) [`0043efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043efd0.md) [`00445190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00445/00445190.md) [`005b9e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9e98.md) · 呼出先 1件 [`00c598b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c598b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d1e4.md#insn-0048d1ec)
- 新版 [`0048d1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d1f4.md#insn-0048d1fc)

~~~diff
- 0048d1ec ["INT_ADD", "register:40f0:8", ["const:48d1ec:8", "const:4:8"]]
- 0048d1ec ["CALL", null, ["callee:00c598b0:8"]]
+ 0048d1fc ["INT_ADD", "register:40f0:8", ["const:48d1fc:8", "const:4:8"]]
+ 0048d1fc ["CALL", null, ["callee:00c598b0:8"]]
- 0048d1ec bytes 0d311f94
+ 0048d1fc bytes ad311f94
~~~


<a id="compare-0e1c405ea798c954c325cffb909dbccf"></a>

### [`0048d218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d218.md) → [`0048d228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md) FUN_0048d228

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0074e78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0074e/0074e78c.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 4件 [`00478674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478674.md) [`004789f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/004789f0.md) [`00478f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00478/00478f74.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`0074e798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0074e/0074e798.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 4件 [`00478684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478684.md) [`00478a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478a00.md) [`00478f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00478/00478f84.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d218.md#insn-0048d240) · [`0048d264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d218.md#insn-0048d264) · [`0048d270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d218.md#insn-0048d270)
- 新版 [`0048d250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md#insn-0048d250) · [`0048d274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md#insn-0048d274) · [`0048d280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d228.md#insn-0048d280)

~~~diff
- 0048d240 ["INT_ADD", "register:40f0:8", ["const:48d240:8", "const:4:8"]]
- 0048d240 ["CALL", null, ["callee:00478a00:8"]]
+ 0048d250 ["INT_ADD", "register:40f0:8", ["const:48d250:8", "const:4:8"]]
+ 0048d250 ["CALL", null, ["callee:00478a00:8"]]
- 0048d240 bytes ecadff97
+ 0048d250 bytes ecadff97
- 0048d264 ["INT_ADD", "register:40f0:8", ["const:48d264:8", "const:4:8"]]
- 0048d264 ["CALL", null, ["callee:00478684:8"]]
+ 0048d274 ["INT_ADD", "register:40f0:8", ["const:48d274:8", "const:4:8"]]
+ 0048d274 ["CALL", null, ["callee:00478684:8"]]
- 0048d264 bytes 04adff97
+ 0048d274 bytes 04adff97
- 0048d270 ["INT_ADD", "register:40f0:8", ["const:48d270:8", "const:4:8"]]
- 0048d270 ["CALL", null, ["callee:00478f84:8"]]
+ 0048d280 ["INT_ADD", "register:40f0:8", ["const:48d280:8", "const:4:8"]]
+ 0048d280 ["CALL", null, ["callee:00478f84:8"]]
- 0048d270 bytes 41afff97
+ 0048d280 bytes 41afff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fe0950c5561db11133f2d09797e41ca"></a>

### [`0048d61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d61c.md) → [`0048d62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d62c.md) FUN_0048d62c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00484b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00484/00484b20.md) · 呼出先 5件 [`0055ebd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055ebd4.md) [`005607b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607b8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00484b30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00484/00484b30.md) · 呼出先 5件 [`0055ebe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055ebe4.md) [`005607c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d61c.md#insn-0048d644) · [`0048d654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d61c.md#insn-0048d654) · [`0048d668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d61c.md#insn-0048d668)
- 新版 [`0048d654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d62c.md#insn-0048d654) · [`0048d664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d62c.md#insn-0048d664) · [`0048d678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d62c.md#insn-0048d678)

~~~diff
- 0048d644 ["INT_ADD", "register:40f0:8", ["const:48d644:8", "const:4:8"]]
- 0048d644 ["CALL", null, ["callee:0055ebe4:8"]]
+ 0048d654 ["INT_ADD", "register:40f0:8", ["const:48d654:8", "const:4:8"]]
+ 0048d654 ["CALL", null, ["callee:0055ebe4:8"]]
- 0048d644 bytes 64450394
+ 0048d654 bytes 64450394
- 0048d654 ["INT_ADD", "register:40f0:8", ["const:48d654:8", "const:4:8"]]
- 0048d654 ["CALL", null, ["callee:005607c8:8"]]
+ 0048d664 ["INT_ADD", "register:40f0:8", ["const:48d664:8", "const:4:8"]]
+ 0048d664 ["CALL", null, ["callee:005607c8:8"]]
- 0048d654 bytes 594c0394
+ 0048d664 bytes 594c0394
- 0048d668 ["INT_ADD", "register:40f0:8", ["const:48d668:8", "const:4:8"]]
- 0048d668 ["CALL", null, ["callee:00c55020:8"]]
+ 0048d678 ["INT_ADD", "register:40f0:8", ["const:48d678:8", "const:4:8"]]
+ 0048d678 ["CALL", null, ["callee:00c55020:8"]]
- 0048d668 bytes ca1d1f94
+ 0048d678 bytes 6a1e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-290e31c800e78a1ba6d481739ec14023"></a>

### [`0048d6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d6d0.md) → [`0048d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md) FUN_0048d6e0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 15件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) [`0043efc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043efc0.md) [`0043fc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043fc7c.md) [`00471294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471294.md) [`00488af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00488/00488af0.md) · 呼出先 5件 [`0055eab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055e/0055eab0.md) [`005607b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/005607b8.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 15件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`0043efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043efd0.md) [`0043fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fc8c.md) [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00488b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488b00.md) · 呼出先 5件 [`0055eac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055e/0055eac0.md) [`005607c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/005607c8.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d6d0.md#insn-0048d6f8) · [`0048d708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d6d0.md#insn-0048d708) · [`0048d71c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d6d0.md#insn-0048d71c)
- 新版 [`0048d708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md#insn-0048d708) · [`0048d718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md#insn-0048d718) · [`0048d72c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d6e0.md#insn-0048d72c)

~~~diff
- 0048d6f8 ["INT_ADD", "register:40f0:8", ["const:48d6f8:8", "const:4:8"]]
- 0048d6f8 ["CALL", null, ["callee:0055eac0:8"]]
+ 0048d708 ["INT_ADD", "register:40f0:8", ["const:48d708:8", "const:4:8"]]
+ 0048d708 ["CALL", null, ["callee:0055eac0:8"]]
- 0048d6f8 bytes ee440394
+ 0048d708 bytes ee440394
- 0048d708 ["INT_ADD", "register:40f0:8", ["const:48d708:8", "const:4:8"]]
- 0048d708 ["CALL", null, ["callee:005607c8:8"]]
+ 0048d718 ["INT_ADD", "register:40f0:8", ["const:48d718:8", "const:4:8"]]
+ 0048d718 ["CALL", null, ["callee:005607c8:8"]]
- 0048d708 bytes 2c4c0394
+ 0048d718 bytes 2c4c0394
- 0048d71c ["INT_ADD", "register:40f0:8", ["const:48d71c:8", "const:4:8"]]
- 0048d71c ["CALL", null, ["callee:00c55020:8"]]
+ 0048d72c ["INT_ADD", "register:40f0:8", ["const:48d72c:8", "const:4:8"]]
+ 0048d72c ["CALL", null, ["callee:00c55020:8"]]
- 0048d71c bytes 9d1d1f94
+ 0048d72c bytes 3d1e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d93babc4fe16127a23b42c1d9b02e73b"></a>

### [`0048d784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d784.md) → [`0048d794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d794.md) FUN_0048d794

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0043c5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043c/0043c5b8.md) [`00982878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00982/00982878.md) · 呼出先 5件 [`0055f068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f068.md) [`00597968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597968.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`0043c5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043c/0043c5c8.md) [`00982be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00982/00982be0.md) · 呼出先 5件 [`0055f078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f078.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d784.md#insn-0048d7b0) · [`0048d7cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d784.md#insn-0048d7cc) · [`0048d7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d784.md#insn-0048d7ec)
- 新版 [`0048d7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d794.md#insn-0048d7c0) · [`0048d7dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d794.md#insn-0048d7dc) · [`0048d7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d794.md#insn-0048d7fc)

~~~diff
- 0048d7b0 ["INT_ADD", "register:40f0:8", ["const:48d7b0:8", "const:4:8"]]
- 0048d7b0 ["CALL", null, ["callee:00597978:8"]]
+ 0048d7c0 ["INT_ADD", "register:40f0:8", ["const:48d7c0:8", "const:4:8"]]
+ 0048d7c0 ["CALL", null, ["callee:00597978:8"]]
- 0048d7b0 bytes 6e280494
+ 0048d7c0 bytes 6e280494
- 0048d7cc ["INT_ADD", "register:40f0:8", ["const:48d7cc:8", "const:4:8"]]
- 0048d7cc ["CALL", null, ["callee:0055f078:8"]]
+ 0048d7dc ["INT_ADD", "register:40f0:8", ["const:48d7dc:8", "const:4:8"]]
+ 0048d7dc ["CALL", null, ["callee:0055f078:8"]]
- 0048d7cc bytes 27460394
+ 0048d7dc bytes 27460394
- 0048d7ec ["INT_ADD", "register:40f0:8", ["const:48d7ec:8", "const:4:8"]]
- 0048d7ec ["CALL", null, ["callee:00c55020:8"]]
+ 0048d7fc ["INT_ADD", "register:40f0:8", ["const:48d7fc:8", "const:4:8"]]
+ 0048d7fc ["CALL", null, ["callee:00c55020:8"]]
- 0048d7ec bytes 691d1f94
+ 0048d7fc bytes 091e1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b0894d34c8a5acd34ef357ee31586f3"></a>

### [`0048d890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d890.md) → [`0048d8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d8a0.md) FUN_0048d8a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0043efc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043e/0043efc0.md) [`00a39150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a39/00a39150.md) · 呼出先 6件 [`0055f3f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f3f4.md) [`00597968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597968.md) [`00597978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597978.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 2件 [`0043efd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043e/0043efd0.md) [`00a394b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a39/00a394b8.md) · 呼出先 6件 [`0055f404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f404.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00597988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597988.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048d8c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d890.md#insn-0048d8c4) · [`0048d8dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d890.md#insn-0048d8dc) · [`0048d8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048d890.md#insn-0048d8f0)
- 新版 [`0048d8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d8a0.md#insn-0048d8d4) · [`0048d8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d8a0.md#insn-0048d8ec) · [`0048d900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048d8a0.md#insn-0048d900)

~~~diff
- 0048d8c4 ["INT_ADD", "register:40f0:8", ["const:48d8c4:8", "const:4:8"]]
- 0048d8c4 ["CALL", null, ["callee:00597978:8"]]
+ 0048d8d4 ["INT_ADD", "register:40f0:8", ["const:48d8d4:8", "const:4:8"]]
+ 0048d8d4 ["CALL", null, ["callee:00597978:8"]]
- 0048d8c4 bytes 29280494
+ 0048d8d4 bytes 29280494
- 0048d8dc ["INT_ADD", "register:40f0:8", ["const:48d8dc:8", "const:4:8"]]
- 0048d8dc ["CALL", null, ["callee:0055f404:8"]]
+ 0048d8ec ["INT_ADD", "register:40f0:8", ["const:48d8ec:8", "const:4:8"]]
+ 0048d8ec ["CALL", null, ["callee:0055f404:8"]]
- 0048d8dc bytes c6460394
+ 0048d8ec bytes c6460394
- 0048d8f0 ["INT_ADD", "register:40f0:8", ["const:48d8f0:8", "const:4:8"]]
- 0048d8f0 ["CALL", null, ["callee:00c55020:8"]]
+ 0048d900 ["INT_ADD", "register:40f0:8", ["const:48d900:8", "const:4:8"]]
+ 0048d900 ["CALL", null, ["callee:00c55020:8"]]
- 0048d8f0 bytes 281d1f94
+ 0048d900 bytes c81d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d603b3ed63615c8836aaeef0877a7a7b"></a>

### [`0048db7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048db7c.md) → [`0048db8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048db8c.md) FUN_0048db8c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 7件 [`0043fc7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043f/0043fc7c.md) [`00471294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00471/00471294.md) [`00488af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00488/00488af0.md) [`004899fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00489/004899fc.md) [`00637c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00637/00637c40.md) · 呼出先 5件 [`0055f3f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0055f/0055f3f8.md) [`00597968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00597/00597968.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 7件 [`0043fc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043f/0043fc8c.md) [`004712a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00471/004712a4.md) [`00488b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00488/00488b00.md) [`00489a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489a0c.md) [`00637c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00637/00637c50.md) · 呼出先 5件 [`0055f408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0055f/0055f408.md) [`00597978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00597/00597978.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048dba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048db7c.md#insn-0048dba8) · [`0048dbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048db7c.md#insn-0048dbc4) · [`0048dbd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048db7c.md#insn-0048dbd8)
- 新版 [`0048dbb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048db8c.md#insn-0048dbb8) · [`0048dbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048db8c.md#insn-0048dbd4) · [`0048dbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048db8c.md#insn-0048dbe8)

~~~diff
- 0048dba8 ["INT_ADD", "register:40f0:8", ["const:48dba8:8", "const:4:8"]]
- 0048dba8 ["CALL", null, ["callee:00597978:8"]]
+ 0048dbb8 ["INT_ADD", "register:40f0:8", ["const:48dbb8:8", "const:4:8"]]
+ 0048dbb8 ["CALL", null, ["callee:00597978:8"]]
- 0048dba8 bytes 70270494
+ 0048dbb8 bytes 70270494
- 0048dbc4 ["INT_ADD", "register:40f0:8", ["const:48dbc4:8", "const:4:8"]]
- 0048dbc4 ["CALL", null, ["callee:0055f408:8"]]
+ 0048dbd4 ["INT_ADD", "register:40f0:8", ["const:48dbd4:8", "const:4:8"]]
+ 0048dbd4 ["CALL", null, ["callee:0055f408:8"]]
- 0048dbc4 bytes 0d460394
+ 0048dbd4 bytes 0d460394
- 0048dbd8 ["INT_ADD", "register:40f0:8", ["const:48dbd8:8", "const:4:8"]]
- 0048dbd8 ["CALL", null, ["callee:00c55020:8"]]
+ 0048dbe8 ["INT_ADD", "register:40f0:8", ["const:48dbe8:8", "const:4:8"]]
+ 0048dbe8 ["CALL", null, ["callee:00c55020:8"]]
- 0048dbd8 bytes 6e1c1f94
+ 0048dbe8 bytes 0e1d1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8afc0999250c754bdca0fd68044464fa"></a>

### [`0048dfc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048dfc8.md) → [`0048dfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dfd8.md) FUN_0048dfd8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00495168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495168.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00495178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495178.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048dfe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048dfc8.md#insn-0048dfe4) · [`0048e004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048d/0048dfc8.md#insn-0048e004)
- 新版 [`0048dff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dfd8.md#insn-0048dff4) · [`0048e014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048d/0048dfd8.md#insn-0048e014)

~~~diff
- 0048dfe4 ["INT_ADD", "register:40f0:8", ["const:48dfe4:8", "const:4:8"]]
- 0048dfe4 ["CALL", null, ["callee:00c55020:8"]]
+ 0048dff4 ["INT_ADD", "register:40f0:8", ["const:48dff4:8", "const:4:8"]]
+ 0048dff4 ["CALL", null, ["callee:00c55020:8"]]
- 0048dfe4 bytes 6b1b1f94
+ 0048dff4 bytes 0b1c1f94
- 0048e004 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048e004 ["INT_ADD", "register:40f0:8", ["const:48e004:8", "const:4:8"]]
- 0048e004 ["CALLIND", null, ["register:0:8"]]
+ 0048e014 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048e014 ["INT_ADD", "register:40f0:8", ["const:48e014:8", "const:4:8"]]
+ 0048e014 ["CALLIND", null, ["register:0:8"]]
- 0048e004 bytes 00013fd6
+ 0048e014 bytes 00013fd6
~~~


<a id="compare-6bd51f66219c13f66ed4409597425eb4"></a>

### [`0048e418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md) → [`0048e428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md) FUN_0048e428

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 23件 [`0048e0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e0a0.md) [`0048ec60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048ec60.md) [`0048f250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f250.md) [`004904d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004904d4.md) [`004909fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00490/004909fc.md) · 呼出先 2件 [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 23件 [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`0048ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048ec70.md) [`0048f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f260.md) [`004904e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/004904e4.md) [`00490a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00490/00490a0c.md) · 呼出先 2件 [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048e4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md#insn-0048e4c4) · [`0048e4d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e418.md#insn-0048e4d8)
- 新版 [`0048e4d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md#insn-0048e4d4) · [`0048e4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e428.md#insn-0048e4e8)

~~~diff
- 0048e4c4 ["INT_ADD", "register:40f0:8", ["const:48e4c4:8", "const:4:8"]]
- 0048e4c4 ["CALL", null, ["callee:00c59300:8"]]
+ 0048e4d4 ["INT_ADD", "register:40f0:8", ["const:48e4d4:8", "const:4:8"]]
+ 0048e4d4 ["CALL", null, ["callee:00c59300:8"]]
- 0048e4c4 bytes eb2a1f94
+ 0048e4d4 bytes 8b2b1f94
- 0048e4d8 ["INT_ADD", "register:40f0:8", ["const:48e4d8:8", "const:4:8"]]
- 0048e4d8 ["CALL", null, ["callee:00c59380:8"]]
+ 0048e4e8 ["INT_ADD", "register:40f0:8", ["const:48e4e8:8", "const:4:8"]]
+ 0048e4e8 ["CALL", null, ["callee:00c59380:8"]]
- 0048e4d8 bytes 062b1f94
+ 0048e4e8 bytes a62b1f94
~~~


<a id="compare-b1b5986c5a85638e7ebbfcf43fbddf47"></a>

### [`0048e4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e4f4.md) → [`0048e504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md) FUN_0048e504

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`0048e0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e0a0.md) [`00865914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00865/00865914.md) [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) [`009a5eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009a5/009a5eb4.md) · 呼出先 10件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`004859d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00485/004859d8.md) [`00494fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494fdc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 6件 [`0048e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e0b0.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`009a621c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009a6/009a621c.md) · 呼出先 10件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`004859e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00485/004859e8.md) [`00494fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048e53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e4f4.md#insn-0048e53c) · [`0048e5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e4f4.md#insn-0048e5c0) · [`0048e5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e4f4.md#insn-0048e5e0)
- 新版 [`0048e54c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md#insn-0048e54c) · [`0048e5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md#insn-0048e5d0) · [`0048e5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md#insn-0048e5f0)

~~~diff
- 0048e53c ["INT_ADD", "register:40f0:8", ["const:48e53c:8", "const:4:8"]]
- 0048e53c ["CALL", null, ["callee:00c59900:8"]]
+ 0048e54c ["INT_ADD", "register:40f0:8", ["const:48e54c:8", "const:4:8"]]
+ 0048e54c ["CALL", null, ["callee:00c59900:8"]]
- 0048e53c bytes 4d2c1f94
+ 0048e54c bytes ed2c1f94
- 0048e5c0 ["INT_ADD", "register:40f0:8", ["const:48e5c0:8", "const:4:8"]]
- 0048e5c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0048e5d0 ["INT_ADD", "register:40f0:8", ["const:48e5d0:8", "const:4:8"]]
+ 0048e5d0 ["CALL", null, ["callee:00c591c0:8"]]
- 0048e5c0 bytes 5c2a1f94
+ 0048e5d0 bytes fc2a1f94
- 0048e5e0 ["INT_ADD", "register:40f0:8", ["const:48e5e0:8", "const:4:8"]]
- 0048e5e0 ["CALL", null, ["callee:00c59270:8"]]
+ 0048e5f0 ["INT_ADD", "register:40f0:8", ["const:48e5f0:8", "const:4:8"]]
+ 0048e5f0 ["CALL", null, ["callee:00c59270:8"]]
- 0048e5e0 bytes 802a1f94
+ 0048e5f0 bytes 202b1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-767883164711f5f70397715cc7786619"></a>

### [`0048eb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048eb40.md) → [`0048eb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md) FUN_0048eb50

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 44件 [`005b5c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5c04.md) [`005b5ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b5/005b5ed0.md) [`0061ea98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0061e/0061ea98.md) [`00626e24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00626/00626e24.md) [`007836a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00783/007836a8.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 43件 [`005b5c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5c14.md) [`005b5ee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b5/005b5ee0.md) [`0061eaa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0061e/0061eaa8.md) [`00626e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00626/00626e34.md) [`007836b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00783/007836b4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048eb84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048eb40.md#insn-0048eb84) · [`0048eb9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048eb40.md#insn-0048eb9c) · [`0048ebb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048eb40.md#insn-0048ebb0)
- 新版 [`0048eb94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md#insn-0048eb94) · [`0048ebac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md#insn-0048ebac) · [`0048ebc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048eb50.md#insn-0048ebc0)

~~~diff
- 0048eb84 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048eb84 ["INT_ADD", "register:40f0:8", ["const:48eb84:8", "const:4:8"]]
- 0048eb84 ["CALLIND", null, ["register:0:8"]]
+ 0048eb94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048eb94 ["INT_ADD", "register:40f0:8", ["const:48eb94:8", "const:4:8"]]
+ 0048eb94 ["CALLIND", null, ["register:0:8"]]
- 0048eb84 bytes 00013fd6
+ 0048eb94 bytes 00013fd6
- 0048eb9c ["INT_ADD", "register:40f0:8", ["const:48eb9c:8", "const:4:8"]]
- 0048eb9c ["CALL", null, ["callee:00c55020:8"]]
+ 0048ebac ["INT_ADD", "register:40f0:8", ["const:48ebac:8", "const:4:8"]]
+ 0048ebac ["CALL", null, ["callee:00c55020:8"]]
- 0048eb9c bytes 7d181f94
+ 0048ebac bytes 1d191f94
- 0048ebb0 ["COPY", "register:0:8", ["register:4040:8"]]
- 0048ebb0 ["INT_ADD", "register:40f0:8", ["const:48ebb0:8", "const:4:8"]]
- 0048ebb0 ["CALLIND", null, ["register:0:8"]]
+ 0048ebc0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048ebc0 ["INT_ADD", "register:40f0:8", ["const:48ebc0:8", "const:4:8"]]
+ 0048ebc0 ["CALLIND", null, ["register:0:8"]]
- 0048ebb0 bytes 00013fd6
+ 0048ebc0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1696d75a0d80fdf2cfb18685f3b09cb9"></a>

### [`0048f770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f770.md) → [`0048f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f780.md) FUN_0048f780

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0048f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f770.md#insn-0048f78c) · [`0048f7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048f/0048f770.md#insn-0048f7ac)
- 新版 [`0048f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f780.md#insn-0048f79c) · [`0048f7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048f/0048f780.md#insn-0048f7bc)

~~~diff
- 0048f78c ["INT_ADD", "register:40f0:8", ["const:48f78c:8", "const:4:8"]]
- 0048f78c ["CALL", null, ["callee:00c55020:8"]]
+ 0048f79c ["INT_ADD", "register:40f0:8", ["const:48f79c:8", "const:4:8"]]
+ 0048f79c ["CALL", null, ["callee:00c55020:8"]]
- 0048f78c bytes 81151f94
+ 0048f79c bytes 21161f94
- 0048f7ac ["COPY", "register:0:8", ["register:4040:8"]]
- 0048f7ac ["INT_ADD", "register:40f0:8", ["const:48f7ac:8", "const:4:8"]]
- 0048f7ac ["CALLIND", null, ["register:0:8"]]
+ 0048f7bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 0048f7bc ["INT_ADD", "register:40f0:8", ["const:48f7bc:8", "const:4:8"]]
+ 0048f7bc ["CALLIND", null, ["register:0:8"]]
- 0048f7ac bytes 00013fd6
+ 0048f7bc bytes 00013fd6
~~~


<a id="compare-9db210799bd92f59106907fc8707ec07"></a>

### [`00492b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492b24.md) → [`00492b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492b34.md) FUN_00492b34

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00492b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492b24.md#insn-00492b70) · [`00492b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492b24.md#insn-00492b84) · [`00492b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492b24.md#insn-00492b8c)
- 新版 [`00492b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492b34.md#insn-00492b80) · [`00492b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492b34.md#insn-00492b94) · [`00492b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492b34.md#insn-00492b9c)

~~~diff
- 00492b70 ["INT_ADD", "register:40f0:8", ["const:492b70:8", "const:4:8"]]
- 00492b70 ["CALL", null, ["callee:00c55020:8"]]
+ 00492b80 ["INT_ADD", "register:40f0:8", ["const:492b80:8", "const:4:8"]]
+ 00492b80 ["CALL", null, ["callee:00c55020:8"]]
- 00492b70 bytes 88081f94
+ 00492b80 bytes 28091f94
- 00492b84 ["COPY", "register:0:8", ["register:4040:8"]]
- 00492b84 ["INT_ADD", "register:40f0:8", ["const:492b84:8", "const:4:8"]]
- 00492b84 ["CALLIND", null, ["register:0:8"]]
+ 00492b94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00492b94 ["INT_ADD", "register:40f0:8", ["const:492b94:8", "const:4:8"]]
+ 00492b94 ["CALLIND", null, ["register:0:8"]]
- 00492b84 bytes 00013fd6
+ 00492b94 bytes 00013fd6
- 00492b8c ["INT_ADD", "register:40f0:8", ["const:492b8c:8", "const:4:8"]]
- 00492b8c ["CALL", null, ["callee:00c591b0:8"]]
+ 00492b9c ["INT_ADD", "register:40f0:8", ["const:492b9c:8", "const:4:8"]]
+ 00492b9c ["CALL", null, ["callee:00c591b0:8"]]
- 00492b8c bytes e5181f94
+ 00492b9c bytes 85191f94
~~~


<a id="compare-bee0a3a547bc59cfb0de689bf76cdeea"></a>

### [`00492bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492bbc.md) → [`00492bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492bcc.md) FUN_00492bcc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00492bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492bbc.md#insn-00492bd8) · [`00492bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00492/00492bbc.md#insn-00492bf8)
- 新版 [`00492be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492bcc.md#insn-00492be8) · [`00492c08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00492/00492bcc.md#insn-00492c08)

~~~diff
- 00492bd8 ["INT_ADD", "register:40f0:8", ["const:492bd8:8", "const:4:8"]]
- 00492bd8 ["CALL", null, ["callee:00c55020:8"]]
+ 00492be8 ["INT_ADD", "register:40f0:8", ["const:492be8:8", "const:4:8"]]
+ 00492be8 ["CALL", null, ["callee:00c55020:8"]]
- 00492bd8 bytes 6e081f94
+ 00492be8 bytes 0e091f94
- 00492bf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00492bf8 ["INT_ADD", "register:40f0:8", ["const:492bf8:8", "const:4:8"]]
- 00492bf8 ["CALLIND", null, ["register:0:8"]]
+ 00492c08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00492c08 ["INT_ADD", "register:40f0:8", ["const:492c08:8", "const:4:8"]]
+ 00492c08 ["CALLIND", null, ["register:0:8"]]
- 00492bf8 bytes 00013fd6
+ 00492c08 bytes 00013fd6
~~~


<a id="compare-ca3c09df9fbd722b6f2c05666c71f163"></a>

### [`00493064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493064.md) → [`00493074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md) FUN_00493074

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 27件 [`00852a10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/00852a10.md) [`00857e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00857/00857e30.md) [`00866114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00866/00866114.md) [`00873024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00873/00873024.md) [`00873254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00873/00873254.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00493168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493168.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 27件 [`00852b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852b68.md) [`00857f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00857/00857f88.md) [`0086647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00866/0086647c.md) [`0087338c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/0087338c.md) [`008735bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00873/008735bc.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00493178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004930cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493064.md#insn-004930cc) · [`004930dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493064.md#insn-004930dc) · [`004930ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493064.md#insn-004930ec)
- 新版 [`004930dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md#insn-004930dc) · [`004930ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md#insn-004930ec) · [`004930fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md#insn-004930fc)

~~~diff
- 004930cc ["INT_ADD", "register:40f0:8", ["const:4930cc:8", "const:4:8"]]
- 004930cc ["CALL", null, ["callee:0043be90:8"]]
+ 004930dc ["INT_ADD", "register:40f0:8", ["const:4930dc:8", "const:4:8"]]
+ 004930dc ["CALL", null, ["callee:0043be90:8"]]
- 004930cc bytes 6da3fe97
+ 004930dc bytes 6da3fe97
- 004930dc ["INT_ADD", "register:40f0:8", ["const:4930dc:8", "const:4:8"]]
- 004930dc ["CALL", null, ["callee:00493178:8"]]
+ 004930ec ["INT_ADD", "register:40f0:8", ["const:4930ec:8", "const:4:8"]]
+ 004930ec ["CALL", null, ["callee:00493178:8"]]
- 004930dc bytes 23000094
+ 004930ec bytes 23000094
- 004930ec ["INT_ADD", "register:40f0:8", ["const:4930ec:8", "const:4:8"]]
- 004930ec ["CALL", null, ["callee:00c591e0:8"]]
+ 004930fc ["INT_ADD", "register:40f0:8", ["const:4930fc:8", "const:4:8"]]
+ 004930fc ["CALL", null, ["callee:00c591e0:8"]]
- 004930ec bytes 99171f94
+ 004930fc bytes 39181f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-943fcf3790aecd37016dec13d01e2042"></a>

### [`00493168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493168.md) → [`00493178`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md) FUN_00493178

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 96件 [`00493064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493064.md) [`005b9f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b9/005b9f44.md) [`005c92ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c9/005c92ec.md) [`005da33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005da/005da33c.md) [`005e1fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e1/005e1fa8.md) · 呼出先 4件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00442274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442274.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 96件 [`00493074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493074.md) [`005b9f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b9/005b9f54.md) [`005c92fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c9/005c92fc.md) [`005da34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005da/005da34c.md) [`005e1fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e1/005e1fb8.md) · 呼出先 4件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00442284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442284.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004931b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493168.md#insn-004931b8) · [`004931cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493168.md#insn-004931cc) · [`004931f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493168.md#insn-004931f8)
- 新版 [`004931c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md#insn-004931c8) · [`004931dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md#insn-004931dc) · [`00493208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493178.md#insn-00493208)

~~~diff
- 004931b8 ["INT_ADD", "register:40f0:8", ["const:4931b8:8", "const:4:8"]]
- 004931b8 ["CALL", null, ["callee:0043be90:8"]]
+ 004931c8 ["INT_ADD", "register:40f0:8", ["const:4931c8:8", "const:4:8"]]
+ 004931c8 ["CALL", null, ["callee:0043be90:8"]]
- 004931b8 bytes 32a3fe97
+ 004931c8 bytes 32a3fe97
- 004931cc ["INT_ADD", "register:40f0:8", ["const:4931cc:8", "const:4:8"]]
- 004931cc ["CALL", null, ["callee:0043be90:8"]]
+ 004931dc ["INT_ADD", "register:40f0:8", ["const:4931dc:8", "const:4:8"]]
+ 004931dc ["CALL", null, ["callee:0043be90:8"]]
- 004931cc bytes 2da3fe97
+ 004931dc bytes 2da3fe97
- 004931f8 ["INT_ADD", "register:40f0:8", ["const:4931f8:8", "const:4:8"]]
- 004931f8 ["CALL", null, ["callee:00442284:8"]]
+ 00493208 ["INT_ADD", "register:40f0:8", ["const:493208:8", "const:4:8"]]
+ 00493208 ["CALL", null, ["callee:00442284:8"]]
- 004931f8 bytes 1fbcfe97
+ 00493208 bytes 1fbcfe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c6e158c4cdd77658840c7d120886b2d9"></a>

### [`00493288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493288.md) → [`00493298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md) FUN_00493298

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 25件 [`00482e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00482/00482e6c.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`007af1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007af1d4.md) [`007af78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007af78c.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 5件 [`00493368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493368.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 24件 [`00482e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00482/00482e7c.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`007af314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af314.md) [`007af8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af8cc.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 5件 [`00493378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493378.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004932c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493288.md#insn-004932c8) · [`004932dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493288.md#insn-004932dc) · [`004932f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493288.md#insn-004932f0)
- 新版 [`004932d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md#insn-004932d8) · [`004932ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md#insn-004932ec) · [`00493300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493298.md#insn-00493300)

~~~diff
- 004932c8 ["INT_ADD", "register:40f0:8", ["const:4932c8:8", "const:4:8"]]
- 004932c8 ["CALL", null, ["callee:00493378:8"]]
+ 004932d8 ["INT_ADD", "register:40f0:8", ["const:4932d8:8", "const:4:8"]]
+ 004932d8 ["CALL", null, ["callee:00493378:8"]]
- 004932c8 bytes 28000094
+ 004932d8 bytes 28000094
- 004932dc ["INT_ADD", "register:40f0:8", ["const:4932dc:8", "const:4:8"]]
- 004932dc ["CALL", null, ["callee:00c55020:8"]]
+ 004932ec ["INT_ADD", "register:40f0:8", ["const:4932ec:8", "const:4:8"]]
+ 004932ec ["CALL", null, ["callee:00c55020:8"]]
- 004932dc bytes ad061f94
+ 004932ec bytes 4d071f94
- 004932f0 ["INT_ADD", "register:40f0:8", ["const:4932f0:8", "const:4:8"]]
- 004932f0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00493300 ["INT_ADD", "register:40f0:8", ["const:493300:8", "const:4:8"]]
+ 00493300 ["CALL", null, ["callee:00c591e0:8"]]
- 004932f0 bytes 18171f94
+ 00493300 bytes b8171f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3065cecba24ba0b4e9f074ff0005c9bf"></a>

### [`004939f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/004939f0.md) → [`00493a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md) FUN_00493a00

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 16件 [`005b1ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1ba8.md) [`005b1f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005b1/005b1f74.md) [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0061343c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00613/0061343c.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) · 呼出先 5件 [`00550d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00550/00550d70.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 16件 [`005b1bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1bb8.md) [`005b1f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005b1/005b1f84.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061344c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00613/0061344c.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) · 呼出先 5件 [`00550d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00550/00550d80.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00493a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/004939f0.md#insn-00493a34) · [`00493a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/004939f0.md#insn-00493a60) · [`00493a70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/004939f0.md#insn-00493a70)
- 新版 [`00493a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md#insn-00493a44) · [`00493a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md#insn-00493a70) · [`00493a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493a00.md#insn-00493a80)

~~~diff
- 00493a34 ["INT_ADD", "register:40f0:8", ["const:493a34:8", "const:4:8"]]
- 00493a34 ["CALL", null, ["callee:00550d80:8"]]
+ 00493a44 ["INT_ADD", "register:40f0:8", ["const:493a44:8", "const:4:8"]]
+ 00493a44 ["CALL", null, ["callee:00550d80:8"]]
- 00493a34 bytes cff40294
+ 00493a44 bytes cff40294
- 00493a60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00493a60 ["INT_ADD", "register:40f0:8", ["const:493a60:8", "const:4:8"]]
- 00493a60 ["CALLIND", null, ["register:0:8"]]
+ 00493a70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00493a70 ["INT_ADD", "register:40f0:8", ["const:493a70:8", "const:4:8"]]
+ 00493a70 ["CALLIND", null, ["register:0:8"]]
- 00493a60 bytes 00013fd6
+ 00493a70 bytes 00013fd6
- 00493a70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00493a70 ["INT_ADD", "register:40f0:8", ["const:493a70:8", "const:4:8"]]
- 00493a70 ["CALLIND", null, ["register:0:8"]]
+ 00493a80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00493a80 ["INT_ADD", "register:40f0:8", ["const:493a80:8", "const:4:8"]]
+ 00493a80 ["CALLIND", null, ["register:0:8"]]
- 00493a70 bytes 00013fd6
+ 00493a80 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a14b83b74342d4642ea2288f207b342"></a>

### [`00493c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493c34.md) → [`00493c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md) FUN_00493c44

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 8件 [`0047a34c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047a/0047a34c.md) [`007adcc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ad/007adcc4.md) [`007ade00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ad/007ade00.md) [`007af090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007af/007af090.md) [`0088036c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00880/0088036c.md) · 呼出先 3件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 8件 [`0047a35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047a/0047a35c.md) [`007ade04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007ade04.md) [`007adf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ad/007adf40.md) [`007af1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007af/007af1d0.md) [`008806d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00880/008806d4.md) · 呼出先 3件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00493c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493c34.md#insn-00493c60) · [`00493c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493c34.md#insn-00493c78) · [`00493c8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493c34.md#insn-00493c8c)
- 新版 [`00493c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md#insn-00493c70) · [`00493c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md#insn-00493c88) · [`00493c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493c44.md#insn-00493c9c)

~~~diff
- 00493c60 ["COPY", "register:0:8", ["register:4048:8"]]
- 00493c60 ["INT_ADD", "register:40f0:8", ["const:493c60:8", "const:4:8"]]
- 00493c60 ["CALLIND", null, ["register:0:8"]]
+ 00493c70 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00493c70 ["INT_ADD", "register:40f0:8", ["const:493c70:8", "const:4:8"]]
+ 00493c70 ["CALLIND", null, ["register:0:8"]]
- 00493c60 bytes 20013fd6
+ 00493c70 bytes 20013fd6
- 00493c78 ["INT_ADD", "register:40f0:8", ["const:493c78:8", "const:4:8"]]
- 00493c78 ["CALL", null, ["callee:00c55020:8"]]
+ 00493c88 ["INT_ADD", "register:40f0:8", ["const:493c88:8", "const:4:8"]]
+ 00493c88 ["CALL", null, ["callee:00c55020:8"]]
- 00493c78 bytes 46041f94
+ 00493c88 bytes e6041f94
- 00493c8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00493c8c ["INT_ADD", "register:40f0:8", ["const:493c8c:8", "const:4:8"]]
- 00493c8c ["CALLIND", null, ["register:0:8"]]
+ 00493c9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00493c9c ["INT_ADD", "register:40f0:8", ["const:493c9c:8", "const:4:8"]]
+ 00493c9c ["CALLIND", null, ["register:0:8"]]
- 00493c8c bytes 00013fd6
+ 00493c9c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-527fa7e65847b0c6b533aec67357ff05"></a>

### [`00493cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493cf8.md) → [`00493d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493d08.md) FUN_00493d08

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 50件 [`0043dadc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043d/0043dadc.md) [`005f4a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005f4/005f4a9c.md) [`006126d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/006126d4.md) [`0062f0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062f/0062f0ec.md) [`00645684`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00645/00645684.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 50件 [`0043daec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043d/0043daec.md) [`005f4aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005f4/005f4aac.md) [`006126e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/006126e4.md) [`0062f0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062f/0062f0fc.md) [`00645694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00645/00645694.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00493d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493cf8.md#insn-00493d64)
- 新版 [`00493d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493d08.md#insn-00493d74)

~~~diff
- 00493d64 ["INT_ADD", "register:40f0:8", ["const:493d64:8", "const:4:8"]]
- 00493d64 ["CALL", null, ["callee:00c59380:8"]]
+ 00493d74 ["INT_ADD", "register:40f0:8", ["const:493d74:8", "const:4:8"]]
+ 00493d74 ["CALL", null, ["callee:00c59380:8"]]
- 00493d64 bytes e3141f94
+ 00493d74 bytes 83151f94
~~~


<a id="compare-7cc0c2ed0295ee4b0943383dbd3c0766"></a>

### [`00493da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493da8.md) → [`00493db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493db8.md) FUN_00493db8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00865914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00865/00865914.md) [`008969d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00896/008969d4.md) [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) [`00b2d4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b2d/00b2d4e0.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00442c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c7c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 4件 [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`00896d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00896/00896d3c.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) [`00b2d764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2d/00b2d764.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00442c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442c8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00493e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493da8.md#insn-00493e34) · [`00493e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493da8.md#insn-00493e54) · [`00493e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493da8.md#insn-00493e74)
- 新版 [`00493e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493db8.md#insn-00493e44) · [`00493e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493db8.md#insn-00493e64) · [`00493e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493db8.md#insn-00493e84)

~~~diff
- 00493e34 ["INT_ADD", "register:40f0:8", ["const:493e34:8", "const:4:8"]]
- 00493e34 ["CALL", null, ["callee:00c591c0:8"]]
+ 00493e44 ["INT_ADD", "register:40f0:8", ["const:493e44:8", "const:4:8"]]
+ 00493e44 ["CALL", null, ["callee:00c591c0:8"]]
- 00493e34 bytes 3f141f94
+ 00493e44 bytes df141f94
- 00493e54 ["INT_ADD", "register:40f0:8", ["const:493e54:8", "const:4:8"]]
- 00493e54 ["CALL", null, ["callee:00c59270:8"]]
+ 00493e64 ["INT_ADD", "register:40f0:8", ["const:493e64:8", "const:4:8"]]
+ 00493e64 ["CALL", null, ["callee:00c59270:8"]]
- 00493e54 bytes 63141f94
+ 00493e64 bytes 03151f94
- 00493e74 ["INT_ADD", "register:40f0:8", ["const:493e74:8", "const:4:8"]]
- 00493e74 ["CALL", null, ["callee:00442c8c:8"]]
+ 00493e84 ["INT_ADD", "register:40f0:8", ["const:493e84:8", "const:4:8"]]
+ 00493e84 ["CALL", null, ["callee:00442c8c:8"]]
- 00493e74 bytes 82bbfe97
+ 00493e84 bytes 82bbfe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1fbd3e096359f1f380055b0865cb5ea4"></a>

### [`00493fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493fe0.md) → [`00493ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493ff0.md) FUN_00493ff0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`007ac83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ac/007ac83c.md) [`00865914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00865/00865914.md) [`00894dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00894/00894dc0.md) [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00494128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494128.md)
- 新版 呼出元 7件 [`007ac97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00493ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493fe0.md#insn-00493ff4)
- 新版 [`00494004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493ff0.md#insn-00494004)

~~~diff
- 00493ff4 ["INT_ADD", "register:40f0:8", ["const:493ff4:8", "const:4:8"]]
- 00493ff4 ["CALL", null, ["callee:00494138:8"]]
+ 00494004 ["INT_ADD", "register:40f0:8", ["const:494004:8", "const:4:8"]]
+ 00494004 ["CALL", null, ["callee:00494138:8"]]
- 00493ff4 bytes 4d000094
+ 00494004 bytes 4d000094
~~~


<a id="compare-4cb60981077ea1d46c1c41b59c6ec661"></a>

### [`00494048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494048.md) → [`00494058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494058.md) FUN_00494058

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`007ac83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ac/007ac83c.md) [`00865914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00865/00865914.md) [`00894dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00894/00894dc0.md) [`0089cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089c/0089cc90.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 7件 [`007ac97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ac/007ac97c.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) [`00895128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00895/00895128.md) [`0089cff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089c/0089cff8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004940b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494048.md#insn-004940b8) · [`004940e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494048.md#insn-004940e0)
- 新版 [`004940c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494058.md#insn-004940c8) · [`004940f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494058.md#insn-004940f0)

~~~diff
- 004940b8 ["INT_ADD", "register:40f0:8", ["const:4940b8:8", "const:4:8"]]
- 004940b8 ["CALL", null, ["callee:00c59380:8"]]
+ 004940c8 ["INT_ADD", "register:40f0:8", ["const:4940c8:8", "const:4:8"]]
+ 004940c8 ["CALL", null, ["callee:00c59380:8"]]
- 004940b8 bytes 0e141f94
+ 004940c8 bytes ae141f94
- 004940e0 ["INT_ADD", "register:40f0:8", ["const:4940e0:8", "const:4:8"]]
- 004940e0 ["CALL", null, ["callee:00c59380:8"]]
+ 004940f0 ["INT_ADD", "register:40f0:8", ["const:4940f0:8", "const:4:8"]]
+ 004940f0 ["CALL", null, ["callee:00c59380:8"]]
- 004940e0 bytes 04141f94
+ 004940f0 bytes a4141f94
~~~


<a id="compare-1ac11913b6a49531a16688a00a596278"></a>

### [`00494128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494128.md) → [`00494138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md) FUN_00494138

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`00493fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493fe0.md) [`00563fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00563/00563fc0.md) [`005cd4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cd4e0.md) [`0087e2a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087e/0087e2a4.md) [`00b5ad34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b5a/00b5ad34.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 7件 [`00493ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493ff0.md) [`00563fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00563/00563fd0.md) [`005cd4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd4f0.md) [`0087e60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087e/0087e60c.md) [`00b5afb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b5a/00b5afb8.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00494194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494128.md#insn-00494194) · [`004941f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494128.md#insn-004941f0)
- 新版 [`004941a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md#insn-004941a4) · [`00494200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494138.md#insn-00494200)

~~~diff
- 00494194 ["INT_ADD", "register:40f0:8", ["const:494194:8", "const:4:8"]]
- 00494194 ["CALL", null, ["callee:00c59380:8"]]
+ 004941a4 ["INT_ADD", "register:40f0:8", ["const:4941a4:8", "const:4:8"]]
+ 004941a4 ["CALL", null, ["callee:00c59380:8"]]
- 00494194 bytes d7131f94
+ 004941a4 bytes 77141f94
- 004941f0 ["INT_ADD", "register:40f0:8", ["const:4941f0:8", "const:4:8"]]
- 004941f0 ["CALL", null, ["callee:00c59380:8"]]
+ 00494200 ["INT_ADD", "register:40f0:8", ["const:494200:8", "const:4:8"]]
+ 00494200 ["CALL", null, ["callee:00c59380:8"]]
- 004941f0 bytes c0131f94
+ 00494200 bytes 60141f94
~~~


<a id="compare-ba457e45b5db7677177fb561e1715ec8"></a>

### [`00494668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494668.md) → [`00494678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494678.md) FUN_00494678

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004946d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494668.md#insn-004946d8) · [`004946ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494668.md#insn-004946ec) · [`004946f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494668.md#insn-004946f4)
- 新版 [`004946e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494678.md#insn-004946e8) · [`004946fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494678.md#insn-004946fc) · [`00494704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494678.md#insn-00494704)

~~~diff
- 004946d8 ["INT_ADD", "register:40f0:8", ["const:4946d8:8", "const:4:8"]]
- 004946d8 ["CALL", null, ["callee:00c55020:8"]]
+ 004946e8 ["INT_ADD", "register:40f0:8", ["const:4946e8:8", "const:4:8"]]
+ 004946e8 ["CALL", null, ["callee:00c55020:8"]]
- 004946d8 bytes ae011f94
+ 004946e8 bytes 4e021f94
- 004946ec ["COPY", "register:0:8", ["register:4040:8"]]
- 004946ec ["INT_ADD", "register:40f0:8", ["const:4946ec:8", "const:4:8"]]
- 004946ec ["CALLIND", null, ["register:0:8"]]
+ 004946fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004946fc ["INT_ADD", "register:40f0:8", ["const:4946fc:8", "const:4:8"]]
+ 004946fc ["CALLIND", null, ["register:0:8"]]
- 004946ec bytes 00013fd6
+ 004946fc bytes 00013fd6
- 004946f4 ["INT_ADD", "register:40f0:8", ["const:4946f4:8", "const:4:8"]]
- 004946f4 ["CALL", null, ["callee:00c591b0:8"]]
+ 00494704 ["INT_ADD", "register:40f0:8", ["const:494704:8", "const:4:8"]]
+ 00494704 ["CALL", null, ["callee:00c591b0:8"]]
- 004946f4 bytes 0b121f94
+ 00494704 bytes ab121f94
~~~


<a id="compare-2ad7c06370008919450c9a6dda37171e"></a>

### [`0049471c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049471c.md) → [`0049472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md) FUN_0049472c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00493634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/00493634.md) [`0049471c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049471c.md) · 呼出先 4件 [`0049471c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049471c.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`00493644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/00493644.md) [`0049472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md) · 呼出先 4件 [`0049472c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00494738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049471c.md#insn-00494738) · [`00494744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049471c.md#insn-00494744) · [`00494758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/0049471c.md#insn-00494758)
- 新版 [`00494748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md#insn-00494748) · [`00494754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md#insn-00494754) · [`00494768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/0049472c.md#insn-00494768)

~~~diff
- 00494738 ["INT_ADD", "register:40f0:8", ["const:494738:8", "const:4:8"]]
- 00494738 ["CALL", null, ["local:b0:8"]]
+ 00494748 ["INT_ADD", "register:40f0:8", ["const:494748:8", "const:4:8"]]
+ 00494748 ["CALL", null, ["local:b0:8"]]
- 00494738 bytes f9ffff97
+ 00494748 bytes f9ffff97
- 00494744 ["INT_ADD", "register:40f0:8", ["const:494744:8", "const:4:8"]]
- 00494744 ["CALL", null, ["local:b0:8"]]
+ 00494754 ["INT_ADD", "register:40f0:8", ["const:494754:8", "const:4:8"]]
+ 00494754 ["CALL", null, ["local:b0:8"]]
- 00494744 bytes f6ffff97
+ 00494754 bytes f6ffff97
- 00494758 ["INT_ADD", "register:40f0:8", ["const:494758:8", "const:4:8"]]
- 00494758 ["CALL", null, ["callee:00c55020:8"]]
+ 00494768 ["INT_ADD", "register:40f0:8", ["const:494768:8", "const:4:8"]]
+ 00494768 ["CALL", null, ["callee:00c55020:8"]]
- 00494758 bytes 8e011f94
+ 00494768 bytes 2e021f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c3b25e71a16c0fc71bbf92e462134b01"></a>

### [`00494874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494874.md) → [`00494884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md) FUN_00494884

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`004947ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/004947ec.md) [`00494f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494f2c.md) · 呼出先 4件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`004947fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/004947fc.md) [`00494f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494f3c.md) · 呼出先 4件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00494924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494874.md#insn-00494924) · [`00494938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494874.md#insn-00494938) · [`0049494c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494874.md#insn-0049494c)
- 新版 [`00494934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md#insn-00494934) · [`00494948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md#insn-00494948) · [`0049495c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494884.md#insn-0049495c)

~~~diff
- 00494924 ["INT_ADD", "register:40f0:8", ["const:494924:8", "const:4:8"]]
- 00494924 ["CALL", null, ["callee:00494980:8"]]
+ 00494934 ["INT_ADD", "register:40f0:8", ["const:494934:8", "const:4:8"]]
+ 00494934 ["CALL", null, ["callee:00494980:8"]]
- 00494924 bytes 13000094
+ 00494934 bytes 13000094
- 00494938 ["INT_ADD", "register:40f0:8", ["const:494938:8", "const:4:8"]]
- 00494938 ["CALL", null, ["callee:00c55020:8"]]
+ 00494948 ["INT_ADD", "register:40f0:8", ["const:494948:8", "const:4:8"]]
+ 00494948 ["CALL", null, ["callee:00c55020:8"]]
- 00494938 bytes 16011f94
+ 00494948 bytes b6011f94
- 0049494c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049494c ["INT_ADD", "register:40f0:8", ["const:49494c:8", "const:4:8"]]
- 0049494c ["CALLIND", null, ["register:0:8"]]
+ 0049495c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049495c ["INT_ADD", "register:40f0:8", ["const:49495c:8", "const:4:8"]]
+ 0049495c ["CALLIND", null, ["register:0:8"]]
- 0049494c bytes 00013fd6
+ 0049495c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7c4f522325584a0cce6a58f02bf306d"></a>

### [`00494edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494edc.md) → [`00494eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494eec.md) FUN_00494eec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0049363c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00493/0049363c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0049364c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00493/0049364c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00494f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494edc.md#insn-00494f18)
- 新版 [`00494f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494eec.md#insn-00494f28)

~~~diff
- 00494f18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00494f18 ["INT_ADD", "register:40f0:8", ["const:494f18:8", "const:4:8"]]
- 00494f18 ["CALLIND", null, ["register:0:8"]]
+ 00494f28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00494f28 ["INT_ADD", "register:40f0:8", ["const:494f28:8", "const:4:8"]]
+ 00494f28 ["CALLIND", null, ["register:0:8"]]
- 00494f18 bytes 00013fd6
+ 00494f28 bytes 00013fd6
~~~


<a id="compare-0c2536546f7e633d1eb1c627658a7b5f"></a>

### [`00494fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494fdc.md) → [`00494fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md) FUN_00494fec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`0048e4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048e/0048e4f4.md) [`004fe788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fe/004fe788.md) [`00797400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00797/00797400.md) [`007aae5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007aa/007aae5c.md) [`00865914`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00865/00865914.md) · 呼出先 5件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0046d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d908.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 8件 [`0048e504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048e/0048e504.md) [`004fe798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fe/004fe798.md) [`0079740c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00797/0079740c.md) [`007aaf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007aa/007aaf9c.md) [`00865c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00865/00865c7c.md) · 呼出先 5件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0046d918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d918.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00495010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494fdc.md#insn-00495010) · [`00495030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494fdc.md#insn-00495030) · [`0049506c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494fdc.md#insn-0049506c)
- 新版 [`00495020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md#insn-00495020) · [`00495040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md#insn-00495040) · [`0049507c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494fec.md#insn-0049507c)

~~~diff
- 00495010 ["INT_ADD", "register:40f0:8", ["const:495010:8", "const:4:8"]]
- 00495010 ["CALL", null, ["callee:0046d918:8"]]
+ 00495020 ["INT_ADD", "register:40f0:8", ["const:495020:8", "const:4:8"]]
+ 00495020 ["CALL", null, ["callee:0046d918:8"]]
- 00495010 bytes 3e62ff97
+ 00495020 bytes 3e62ff97
- 00495030 ["INT_ADD", "register:40f0:8", ["const:495030:8", "const:4:8"]]
- 00495030 ["CALL", null, ["callee:00c591c0:8"]]
+ 00495040 ["INT_ADD", "register:40f0:8", ["const:495040:8", "const:4:8"]]
+ 00495040 ["CALL", null, ["callee:00c591c0:8"]]
- 00495030 bytes c00f1f94
+ 00495040 bytes 60101f94
- 0049506c ["INT_ADD", "register:40f0:8", ["const:49506c:8", "const:4:8"]]
- 0049506c ["CALL", null, ["callee:0043be90:8"]]
+ 0049507c ["INT_ADD", "register:40f0:8", ["const:49507c:8", "const:4:8"]]
+ 0049507c ["CALL", null, ["callee:0043be90:8"]]
- 0049506c bytes 859bfe97
+ 0049507c bytes 859bfe97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff38b1de01467236fb165c81a8bac672"></a>

### [`0049510c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/0049510c.md) → [`0049511c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/0049511c.md) FUN_0049511c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00495138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/0049510c.md#insn-00495138) · [`00495148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/0049510c.md#insn-00495148)
- 新版 [`00495148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/0049511c.md#insn-00495148) · [`00495158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/0049511c.md#insn-00495158)

~~~diff
- 00495138 ["INT_ADD", "register:40f0:8", ["const:495138:8", "const:4:8"]]
- 00495138 ["CALL", null, ["callee:00c591e0:8"]]
+ 00495148 ["INT_ADD", "register:40f0:8", ["const:495148:8", "const:4:8"]]
+ 00495148 ["CALL", null, ["callee:00c591e0:8"]]
- 00495138 bytes 860f1f94
+ 00495148 bytes 26101f94
- 00495148 ["INT_ADD", "register:40f0:8", ["const:495148:8", "const:4:8"]]
- 00495148 ["CALL", null, ["callee:00c591e0:8"]]
+ 00495158 ["INT_ADD", "register:40f0:8", ["const:495158:8", "const:4:8"]]
+ 00495158 ["CALL", null, ["callee:00c591e0:8"]]
- 00495148 bytes 820f1f94
+ 00495158 bytes 22101f94
~~~


<a id="compare-50720e98e83c49a69bab5765c90bbaa5"></a>

### [`00495ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495ec4.md) → [`00495ed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495ed4.md) FUN_00495ed4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00495ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495ec4.md#insn-00495ee0) · [`00495f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495ec4.md#insn-00495f00)
- 新版 [`00495ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495ed4.md#insn-00495ef0) · [`00495f10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495ed4.md#insn-00495f10)

~~~diff
- 00495ee0 ["INT_ADD", "register:40f0:8", ["const:495ee0:8", "const:4:8"]]
- 00495ee0 ["CALL", null, ["callee:00c55020:8"]]
+ 00495ef0 ["INT_ADD", "register:40f0:8", ["const:495ef0:8", "const:4:8"]]
+ 00495ef0 ["CALL", null, ["callee:00c55020:8"]]
- 00495ee0 bytes acfb1e94
+ 00495ef0 bytes 4cfc1e94
- 00495f00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00495f00 ["INT_ADD", "register:40f0:8", ["const:495f00:8", "const:4:8"]]
- 00495f00 ["CALLIND", null, ["register:0:8"]]
+ 00495f10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00495f10 ["INT_ADD", "register:40f0:8", ["const:495f10:8", "const:4:8"]]
+ 00495f10 ["CALLIND", null, ["register:0:8"]]
- 00495f00 bytes 00013fd6
+ 00495f10 bytes 00013fd6
~~~


<a id="compare-374212468df2b736a3a81321ad4b4e6e"></a>

### [`00495f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495f14.md) → [`00495f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495f24.md) FUN_00495f24

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004955dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/004955dc.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004955ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/004955ec.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00495f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495f14.md#insn-00495f90) · [`00495fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495f14.md#insn-00495fa4) · [`00495fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495f14.md#insn-00495fac)
- 新版 [`00495fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495f24.md#insn-00495fa0) · [`00495fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495f24.md#insn-00495fb4) · [`00495fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495f24.md#insn-00495fbc)

~~~diff
- 00495f90 ["INT_ADD", "register:40f0:8", ["const:495f90:8", "const:4:8"]]
- 00495f90 ["CALL", null, ["callee:00c55020:8"]]
+ 00495fa0 ["INT_ADD", "register:40f0:8", ["const:495fa0:8", "const:4:8"]]
+ 00495fa0 ["CALL", null, ["callee:00c55020:8"]]
- 00495f90 bytes 80fb1e94
+ 00495fa0 bytes 20fc1e94
- 00495fa4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00495fa4 ["INT_ADD", "register:40f0:8", ["const:495fa4:8", "const:4:8"]]
- 00495fa4 ["CALLIND", null, ["register:0:8"]]
+ 00495fb4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00495fb4 ["INT_ADD", "register:40f0:8", ["const:495fb4:8", "const:4:8"]]
+ 00495fb4 ["CALLIND", null, ["register:0:8"]]
- 00495fa4 bytes 00013fd6
+ 00495fb4 bytes 00013fd6
- 00495fac ["INT_ADD", "register:40f0:8", ["const:495fac:8", "const:4:8"]]
- 00495fac ["CALL", null, ["callee:00c591b0:8"]]
+ 00495fbc ["INT_ADD", "register:40f0:8", ["const:495fbc:8", "const:4:8"]]
+ 00495fbc ["CALL", null, ["callee:00c591b0:8"]]
- 00495fac bytes dd0b1f94
+ 00495fbc bytes 7d0c1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ddeee26e647313273536273d692d7ab"></a>

### [`004960a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004960a4.md) → [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) FUN_004960b4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00495734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00495/00495734.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00496564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496564.md) [`004966ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004966ec.md) [`00496878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496878.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00495744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00495/00495744.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00496574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md) [`004966fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md) [`00496888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049613c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004960a4.md#insn-0049613c) · [`00496180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004960a4.md#insn-00496180) · [`00496190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004960a4.md#insn-00496190)
- 新版 [`0049614c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md#insn-0049614c) · [`00496190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md#insn-00496190) · [`004961a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md#insn-004961a0)

~~~diff
- 0049613c ["INT_ADD", "register:40f0:8", ["const:49613c:8", "const:4:8"]]
- 0049613c ["CALL", null, ["callee:00c59270:8"]]
+ 0049614c ["INT_ADD", "register:40f0:8", ["const:49614c:8", "const:4:8"]]
+ 0049614c ["CALL", null, ["callee:00c59270:8"]]
- 0049613c bytes a90b1f94
+ 0049614c bytes 490c1f94
- 00496180 ["INT_ADD", "register:40f0:8", ["const:496180:8", "const:4:8"]]
- 00496180 ["CALL", null, ["callee:00c591c0:8"]]
+ 00496190 ["INT_ADD", "register:40f0:8", ["const:496190:8", "const:4:8"]]
+ 00496190 ["CALL", null, ["callee:00c591c0:8"]]
- 00496180 bytes 6c0b1f94
+ 00496190 bytes 0c0c1f94
- 00496190 ["INT_ADD", "register:40f0:8", ["const:496190:8", "const:4:8"]]
- 00496190 ["CALL", null, ["callee:00496574:8"]]
+ 004961a0 ["INT_ADD", "register:40f0:8", ["const:4961a0:8", "const:4:8"]]
+ 004961a0 ["CALL", null, ["callee:00496574:8"]]
- 00496190 bytes f5000094
+ 004961a0 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd3e1de231ab644c9beb5175d54356db"></a>

### [`00496564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496564.md) → [`00496574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md) FUN_00496574

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004960a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004960a4.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004965cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496564.md#insn-004965cc) · [`00496604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496564.md#insn-00496604) · [`004966b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496564.md#insn-004966b4)
- 新版 [`004965dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md#insn-004965dc) · [`00496614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md#insn-00496614) · [`004966c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496574.md#insn-004966c4)

~~~diff
- 004965cc ["INT_ADD", "register:40f0:8", ["const:4965cc:8", "const:4:8"]]
- 004965cc ["CALL", null, ["callee:00c59270:8"]]
+ 004965dc ["INT_ADD", "register:40f0:8", ["const:4965dc:8", "const:4:8"]]
+ 004965dc ["CALL", null, ["callee:00c59270:8"]]
- 004965cc bytes 850a1f94
+ 004965dc bytes 250b1f94
- 00496604 ["INT_ADD", "register:40f0:8", ["const:496604:8", "const:4:8"]]
- 00496604 ["CALL", null, ["callee:00c591c0:8"]]
+ 00496614 ["INT_ADD", "register:40f0:8", ["const:496614:8", "const:4:8"]]
+ 00496614 ["CALL", null, ["callee:00c591c0:8"]]
- 00496604 bytes 4b0a1f94
+ 00496614 bytes eb0a1f94
- 004966b4 ["INT_ADD", "register:40f0:8", ["const:4966b4:8", "const:4:8"]]
- 004966b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 004966c4 ["INT_ADD", "register:40f0:8", ["const:4966c4:8", "const:4:8"]]
+ 004966c4 ["CALL", null, ["callee:00c591e0:8"]]
- 004966b4 bytes 270a1f94
+ 004966c4 bytes c70a1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b605641e3fcca5a7aa8e84650605842"></a>

### [`004966ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004966ec.md) → [`004966fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md) FUN_004966fc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004960a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004960a4.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049675c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004966ec.md#insn-0049675c) · [`00496794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004966ec.md#insn-00496794) · [`00496844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004966ec.md#insn-00496844)
- 新版 [`0049676c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md#insn-0049676c) · [`004967a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md#insn-004967a4) · [`00496854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004966fc.md#insn-00496854)

~~~diff
- 0049675c ["INT_ADD", "register:40f0:8", ["const:49675c:8", "const:4:8"]]
- 0049675c ["CALL", null, ["callee:00c59270:8"]]
+ 0049676c ["INT_ADD", "register:40f0:8", ["const:49676c:8", "const:4:8"]]
+ 0049676c ["CALL", null, ["callee:00c59270:8"]]
- 0049675c bytes 210a1f94
+ 0049676c bytes c10a1f94
- 00496794 ["INT_ADD", "register:40f0:8", ["const:496794:8", "const:4:8"]]
- 00496794 ["CALL", null, ["callee:00c591c0:8"]]
+ 004967a4 ["INT_ADD", "register:40f0:8", ["const:4967a4:8", "const:4:8"]]
+ 004967a4 ["CALL", null, ["callee:00c591c0:8"]]
- 00496794 bytes e7091f94
+ 004967a4 bytes 870a1f94
- 00496844 ["INT_ADD", "register:40f0:8", ["const:496844:8", "const:4:8"]]
- 00496844 ["CALL", null, ["callee:00c591e0:8"]]
+ 00496854 ["INT_ADD", "register:40f0:8", ["const:496854:8", "const:4:8"]]
+ 00496854 ["CALL", null, ["callee:00c591e0:8"]]
- 00496844 bytes c3091f94
+ 00496854 bytes 630a1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5944a841d57d4fd6a16c775f8aa2ac50"></a>

### [`00496878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496878.md) → [`00496888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md) FUN_00496888

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004960a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/004960a4.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`004960b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/004960b4.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004968e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496878.md#insn-004968e8) · [`00496920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496878.md#insn-00496920) · [`004969d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00496/00496878.md#insn-004969d0)
- 新版 [`004968f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md#insn-004968f8) · [`00496930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md#insn-00496930) · [`004969e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00496/00496888.md#insn-004969e0)

~~~diff
- 004968e8 ["INT_ADD", "register:40f0:8", ["const:4968e8:8", "const:4:8"]]
- 004968e8 ["CALL", null, ["callee:00c59270:8"]]
+ 004968f8 ["INT_ADD", "register:40f0:8", ["const:4968f8:8", "const:4:8"]]
+ 004968f8 ["CALL", null, ["callee:00c59270:8"]]
- 004968e8 bytes be091f94
+ 004968f8 bytes 5e0a1f94
- 00496920 ["INT_ADD", "register:40f0:8", ["const:496920:8", "const:4:8"]]
- 00496920 ["CALL", null, ["callee:00c591c0:8"]]
+ 00496930 ["INT_ADD", "register:40f0:8", ["const:496930:8", "const:4:8"]]
+ 00496930 ["CALL", null, ["callee:00c591c0:8"]]
- 00496920 bytes 84091f94
+ 00496930 bytes 240a1f94
- 004969d0 ["INT_ADD", "register:40f0:8", ["const:4969d0:8", "const:4:8"]]
- 004969d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 004969e0 ["INT_ADD", "register:40f0:8", ["const:4969e0:8", "const:4:8"]]
+ 004969e0 ["CALL", null, ["callee:00c591e0:8"]]
- 004969d0 bytes 60091f94
+ 004969e0 bytes 000a1f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ccfbbf5d59a19bb2ec1df54e1eb2f07d"></a>

### [`004971d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/004971d4.md) → [`004971e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004971e4.md) FUN_004971e4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00497858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497858.md) [`0049795c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049795c.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00497868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497868.md) [`0049796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004971e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/004971d4.md#insn-004971e8)
- 新版 [`004971f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004971e4.md#insn-004971f8)

~~~diff
- 004971e8 ["INT_ADD", "register:40f0:8", ["const:4971e8:8", "const:4:8"]]
- 004971e8 ["CALL", null, ["callee:00497868:8"]]
+ 004971f8 ["INT_ADD", "register:40f0:8", ["const:4971f8:8", "const:4:8"]]
+ 004971f8 ["CALL", null, ["callee:00497868:8"]]
- 004971e8 bytes 9c010094
+ 004971f8 bytes 9c010094
~~~


<a id="compare-7b61dfb86a9a0f7145a67e2f0e1fd244"></a>

### [`00497218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497218.md) → [`00497228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497228.md) FUN_00497228

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049722c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497218.md#insn-0049722c)
- 新版 [`0049723c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497228.md#insn-0049723c)

~~~diff
- 0049722c ["INT_ADD", "register:40f0:8", ["const:49722c:8", "const:4:8"]]
- 0049722c ["CALL", null, ["callee:004413fc:8"]]
+ 0049723c ["INT_ADD", "register:40f0:8", ["const:49723c:8", "const:4:8"]]
+ 0049723c ["CALL", null, ["callee:004413fc:8"]]
- 0049722c bytes 70a8fe97
+ 0049723c bytes 70a8fe97
~~~


<a id="compare-0030d00d446107d3b81abb66c271c295"></a>

### [`00497264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497264.md) → [`00497274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497274.md) FUN_00497274

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497264.md#insn-00497278)
- 新版 [`00497288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497274.md#insn-00497288)

~~~diff
- 00497278 ["INT_ADD", "register:40f0:8", ["const:497278:8", "const:4:8"]]
- 00497278 ["CALL", null, ["callee:004413fc:8"]]
+ 00497288 ["INT_ADD", "register:40f0:8", ["const:497288:8", "const:4:8"]]
+ 00497288 ["CALL", null, ["callee:004413fc:8"]]
- 00497278 bytes 5da8fe97
+ 00497288 bytes 5da8fe97
~~~


<a id="compare-48f72cc36c6479cc798a127d5921310b"></a>

### [`004972b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/004972b0.md) → [`004972c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004972c0.md) FUN_004972c0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004972c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/004972b0.md#insn-004972c4)
- 新版 [`004972d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004972c0.md#insn-004972d4)

~~~diff
- 004972c4 ["INT_ADD", "register:40f0:8", ["const:4972c4:8", "const:4:8"]]
- 004972c4 ["CALL", null, ["callee:004413fc:8"]]
+ 004972d4 ["INT_ADD", "register:40f0:8", ["const:4972d4:8", "const:4:8"]]
+ 004972d4 ["CALL", null, ["callee:004413fc:8"]]
- 004972c4 bytes 4aa8fe97
+ 004972d4 bytes 4aa8fe97
~~~


<a id="compare-f22a23d8301e7d55ef2b0e6fd54ab594"></a>

### [`004972fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/004972fc.md) → [`0049730c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049730c.md) FUN_0049730c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/004972fc.md#insn-00497310) · [`0049732c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/004972fc.md#insn-0049732c)
- 新版 [`00497320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049730c.md#insn-00497320) · [`0049733c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049730c.md#insn-0049733c)

~~~diff
- 00497310 ["INT_ADD", "register:40f0:8", ["const:497310:8", "const:4:8"]]
- 00497310 ["CALL", null, ["callee:004413fc:8"]]
+ 00497320 ["INT_ADD", "register:40f0:8", ["const:497320:8", "const:4:8"]]
+ 00497320 ["CALL", null, ["callee:004413fc:8"]]
- 00497310 bytes 37a8fe97
+ 00497320 bytes 37a8fe97
- 0049732c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049732c ["INT_ADD", "register:40f0:8", ["const:49732c:8", "const:4:8"]]
- 0049732c ["CALLIND", null, ["register:0:8"]]
+ 0049733c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049733c ["INT_ADD", "register:40f0:8", ["const:49733c:8", "const:4:8"]]
+ 0049733c ["CALLIND", null, ["register:0:8"]]
- 0049732c bytes 00013fd6
+ 0049733c bytes 00013fd6
~~~


<a id="compare-044f6503f27d2460ec934eb0da69d9b3"></a>

### [`00497344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497344.md) → [`00497354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497354.md) FUN_00497354

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md)
- 新版 呼出元 0件  · 呼出先 1件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049735c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497344.md#insn-0049735c)
- 新版 [`0049736c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497354.md#insn-0049736c)

~~~diff
- 0049735c ["INT_ADD", "register:40f0:8", ["const:49735c:8", "const:4:8"]]
- 0049735c ["CALL", null, ["callee:004413fc:8"]]
+ 0049736c ["INT_ADD", "register:40f0:8", ["const:49736c:8", "const:4:8"]]
+ 0049736c ["CALL", null, ["callee:004413fc:8"]]
- 0049735c bytes 24a8fe97
+ 0049736c bytes 24a8fe97
~~~


<a id="compare-13b66343d63d56af1583638782302d9a"></a>

### [`00497858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497858.md) → [`00497868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497868.md) FUN_00497868

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004971d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/004971d4.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`004971e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004971e4.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004978c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497858.md#insn-004978c4) · [`00497920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497858.md#insn-00497920)
- 新版 [`004978d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497868.md#insn-004978d4) · [`00497930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497868.md#insn-00497930)

~~~diff
- 004978c4 ["INT_ADD", "register:40f0:8", ["const:4978c4:8", "const:4:8"]]
- 004978c4 ["CALL", null, ["callee:00c59380:8"]]
+ 004978d4 ["INT_ADD", "register:40f0:8", ["const:4978d4:8", "const:4:8"]]
+ 004978d4 ["CALL", null, ["callee:00c59380:8"]]
- 004978c4 bytes 0b061f94
+ 004978d4 bytes ab061f94
- 00497920 ["INT_ADD", "register:40f0:8", ["const:497920:8", "const:4:8"]]
- 00497920 ["CALL", null, ["callee:00c59380:8"]]
+ 00497930 ["INT_ADD", "register:40f0:8", ["const:497930:8", "const:4:8"]]
+ 00497930 ["CALL", null, ["callee:00c59380:8"]]
- 00497920 bytes f4051f94
+ 00497930 bytes 94061f94
~~~


<a id="compare-f6de89d384810bbcea2d2c17140b319b"></a>

### [`0049795c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049795c.md) → [`0049796c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md) FUN_0049796c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004971d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/004971d4.md) · 呼出先 2件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004971e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/004971e4.md) · 呼出先 2件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004979c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049795c.md#insn-004979c0) · [`004979d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049795c.md#insn-004979d8) · [`004979e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/0049795c.md#insn-004979e8)
- 新版 [`004979d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md#insn-004979d0) · [`004979e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md#insn-004979e8) · [`004979f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/0049796c.md#insn-004979f8)

~~~diff
- 004979c0 ["INT_ADD", "register:40f0:8", ["const:4979c0:8", "const:4:8"]]
- 004979c0 ["CALL", null, ["callee:00494980:8"]]
+ 004979d0 ["INT_ADD", "register:40f0:8", ["const:4979d0:8", "const:4:8"]]
+ 004979d0 ["CALL", null, ["callee:00494980:8"]]
- 004979c0 bytes ecf3ff97
+ 004979d0 bytes ecf3ff97
- 004979d8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004979d8 ["INT_ADD", "register:40f0:8", ["const:4979d8:8", "const:4:8"]]
- 004979d8 ["CALLIND", null, ["register:0:8"]]
+ 004979e8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004979e8 ["INT_ADD", "register:40f0:8", ["const:4979e8:8", "const:4:8"]]
+ 004979e8 ["CALLIND", null, ["register:0:8"]]
- 004979d8 bytes 00013fd6
+ 004979e8 bytes 00013fd6
- 004979e8 ["INT_ADD", "register:40f0:8", ["const:4979e8:8", "const:4:8"]]
- 004979e8 ["CALL", null, ["callee:00c591e0:8"]]
+ 004979f8 ["INT_ADD", "register:40f0:8", ["const:4979f8:8", "const:4:8"]]
+ 004979f8 ["CALL", null, ["callee:00c591e0:8"]]
- 004979e8 bytes 5a051f94
+ 004979f8 bytes fa051f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-06fcc307321fd03ad0da8dec5932c15d"></a>

### [`00497b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md) → [`00497ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md) FUN_00497ba4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 135件 [`00497a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497a04.md) [`00578c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00578/00578c70.md) [`0057e83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057e83c.md) [`0057eb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057e/0057eb94.md) [`0057f98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0057f/0057f98c.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 135件 [`00497a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497a14.md) [`00578c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00578/00578c80.md) [`0057e84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057e84c.md) [`0057eba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057e/0057eba4.md) [`0057f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0057f/0057f99c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md#insn-00497c08) · [`00497c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497b94.md#insn-00497c2c)
- 新版 [`00497c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md#insn-00497c18) · [`00497c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497ba4.md#insn-00497c3c)

~~~diff
- 00497c08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00497c08 ["INT_ADD", "register:40f0:8", ["const:497c08:8", "const:4:8"]]
- 00497c08 ["CALLIND", null, ["register:0:8"]]
+ 00497c18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00497c18 ["INT_ADD", "register:40f0:8", ["const:497c18:8", "const:4:8"]]
+ 00497c18 ["CALLIND", null, ["register:0:8"]]
- 00497c08 bytes 00013fd6
+ 00497c18 bytes 00013fd6
- 00497c2c ["INT_ADD", "register:40f0:8", ["const:497c2c:8", "const:4:8"]]
- 00497c2c ["CALL", null, ["callee:00c59210:8"]]
+ 00497c3c ["INT_ADD", "register:40f0:8", ["const:497c3c:8", "const:4:8"]]
+ 00497c3c ["CALL", null, ["callee:00c59210:8"]]
- 00497c2c bytes d5041f94
+ 00497c3c bytes 75051f94
~~~


<a id="compare-32b7a9b61cc97ed9d4a84a89be1aa7b2"></a>

### [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) → [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) FUN_00497db8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 46件 [`00497c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497c30.md) [`0049b51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md) [`00571b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571b60.md) [`00571ccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00571/00571ccc.md) [`00572d44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00572/00572d44.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 46件 [`00497c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497c40.md) [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) [`00571b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571b70.md) [`00571cdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00571/00571cdc.md) [`00572d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00572/00572d54.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497e1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md#insn-00497e1c) · [`00497e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md#insn-00497e40)
- 新版 [`00497e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md#insn-00497e2c) · [`00497e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md#insn-00497e50)

~~~diff
- 00497e1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00497e1c ["INT_ADD", "register:40f0:8", ["const:497e1c:8", "const:4:8"]]
- 00497e1c ["CALLIND", null, ["register:0:8"]]
+ 00497e2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00497e2c ["INT_ADD", "register:40f0:8", ["const:497e2c:8", "const:4:8"]]
+ 00497e2c ["CALLIND", null, ["register:0:8"]]
- 00497e1c bytes 00013fd6
+ 00497e2c bytes 00013fd6
- 00497e40 ["INT_ADD", "register:40f0:8", ["const:497e40:8", "const:4:8"]]
- 00497e40 ["CALL", null, ["callee:00c59210:8"]]
+ 00497e50 ["INT_ADD", "register:40f0:8", ["const:497e50:8", "const:4:8"]]
+ 00497e50 ["CALL", null, ["callee:00c59210:8"]]
- 00497e40 bytes 50041f94
+ 00497e50 bytes f0041f94
~~~


<a id="compare-36ba9116e2d386b8bf41ace7cc5a1e32"></a>

### [`00497f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497f3c.md) → [`00497f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f4c.md) FUN_00497f4c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497f3c.md#insn-00497f58) · [`00497f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497f3c.md#insn-00497f78)
- 新版 [`00497f68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f4c.md#insn-00497f68) · [`00497f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f4c.md#insn-00497f88)

~~~diff
- 00497f58 ["INT_ADD", "register:40f0:8", ["const:497f58:8", "const:4:8"]]
- 00497f58 ["CALL", null, ["callee:00c55020:8"]]
+ 00497f68 ["INT_ADD", "register:40f0:8", ["const:497f68:8", "const:4:8"]]
+ 00497f68 ["CALL", null, ["callee:00c55020:8"]]
- 00497f58 bytes 8ef31e94
+ 00497f68 bytes 2ef41e94
- 00497f78 ["COPY", "register:0:8", ["register:4040:8"]]
- 00497f78 ["INT_ADD", "register:40f0:8", ["const:497f78:8", "const:4:8"]]
- 00497f78 ["CALLIND", null, ["register:0:8"]]
+ 00497f88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00497f88 ["INT_ADD", "register:40f0:8", ["const:497f88:8", "const:4:8"]]
+ 00497f88 ["CALLIND", null, ["register:0:8"]]
- 00497f78 bytes 00013fd6
+ 00497f88 bytes 00013fd6
~~~


<a id="compare-653bed4023adb3a5041efebfc3171a01"></a>

### [`00497f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497f8c.md) → [`00497f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f9c.md) FUN_00497f9c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00497fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497f8c.md#insn-00497fa8) · [`00497fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497f8c.md#insn-00497fc8)
- 新版 [`00497fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f9c.md#insn-00497fb8) · [`00497fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497f9c.md#insn-00497fd8)

~~~diff
- 00497fa8 ["INT_ADD", "register:40f0:8", ["const:497fa8:8", "const:4:8"]]
- 00497fa8 ["CALL", null, ["callee:00c55020:8"]]
+ 00497fb8 ["INT_ADD", "register:40f0:8", ["const:497fb8:8", "const:4:8"]]
+ 00497fb8 ["CALL", null, ["callee:00c55020:8"]]
- 00497fa8 bytes 7af31e94
+ 00497fb8 bytes 1af41e94
- 00497fc8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00497fc8 ["INT_ADD", "register:40f0:8", ["const:497fc8:8", "const:4:8"]]
- 00497fc8 ["CALLIND", null, ["register:0:8"]]
+ 00497fd8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00497fd8 ["INT_ADD", "register:40f0:8", ["const:497fd8:8", "const:4:8"]]
+ 00497fd8 ["CALLIND", null, ["register:0:8"]]
- 00497fc8 bytes 00013fd6
+ 00497fd8 bytes 00013fd6
~~~


<a id="compare-f95ce011aab7e5aa10d41ae90ad64ead"></a>

### [`00498434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498434.md) → [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) FUN_00498444

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`00497fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497fdc.md) [`00498154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498154.md) [`004986a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/004986a8.md) · 呼出先 4件 [`00499afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499afc.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md)
- 新版 呼出元 3件 [`00497fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497fec.md) [`00498164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498164.md) [`004986b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md) · 呼出先 4件 [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498434.md#insn-00498450) · [`00498488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498434.md#insn-00498488) · [`004984d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498434.md#insn-004984d4)
- 新版 [`00498460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md#insn-00498460) · [`00498498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md#insn-00498498) · [`004984e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md#insn-004984e4)

~~~diff
- 00498450 ["INT_ADD", "register:40f0:8", ["const:498450:8", "const:4:8"]]
- 00498450 ["CALL", null, ["callee:00c59410:8"]]
+ 00498460 ["INT_ADD", "register:40f0:8", ["const:498460:8", "const:4:8"]]
+ 00498460 ["CALL", null, ["callee:00c59410:8"]]
- 00498450 bytes 4c031f94
+ 00498460 bytes ec031f94
- 00498488 ["INT_ADD", "register:40f0:8", ["const:498488:8", "const:4:8"]]
- 00498488 ["CALL", null, ["callee:00499b0c:8"]]
+ 00498498 ["INT_ADD", "register:40f0:8", ["const:498498:8", "const:4:8"]]
+ 00498498 ["CALL", null, ["callee:00499b0c:8"]]
- 00498488 bytes 9d050094
+ 00498498 bytes 9d050094
- 004984d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004984d4 ["INT_ADD", "register:40f0:8", ["const:4984d4:8", "const:4:8"]]
- 004984d4 ["CALLIND", null, ["register:0:8"]]
+ 004984e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004984e4 ["INT_ADD", "register:40f0:8", ["const:4984e4:8", "const:4:8"]]
+ 004984e4 ["CALLIND", null, ["register:0:8"]]
- 004984d4 bytes 00013fd6
+ 004984e4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-69ed1ddfd1ad51957e040348a7a29a79"></a>

### [`004986a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/004986a8.md) → [`004986b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md) FUN_004986b8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`00498a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498a44.md) [`00633764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00633/00633764.md) [`00633bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00633/00633bd4.md) [`008546a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00854/008546a4.md) · 呼出先 4件 [`00498434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498434.md) [`00498940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498940.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c596c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596c0.md)
- 新版 呼出元 4件 [`00498a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md) [`00633774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633774.md) [`00633be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00633/00633be4.md) [`008547fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00854/008547fc.md) · 呼出先 4件 [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) [`00498950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004986d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/004986a8.md#insn-004986d0) · [`00498710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/004986a8.md#insn-00498710) · [`00498750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/004986a8.md#insn-00498750)
- 新版 [`004986e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md#insn-004986e0) · [`00498720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md#insn-00498720) · [`00498760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md#insn-00498760)

~~~diff
- 004986d0 ["INT_ADD", "register:40f0:8", ["const:4986d0:8", "const:4:8"]]
- 004986d0 ["CALL", null, ["callee:00c59950:8"]]
+ 004986e0 ["INT_ADD", "register:40f0:8", ["const:4986e0:8", "const:4:8"]]
+ 004986e0 ["CALL", null, ["callee:00c59950:8"]]
- 004986d0 bytes fc031f94
+ 004986e0 bytes 9c041f94
- 00498710 ["COPY", "register:0:8", ["register:4040:8"]]
- 00498710 ["INT_ADD", "register:40f0:8", ["const:498710:8", "const:4:8"]]
- 00498710 ["CALLIND", null, ["register:0:8"]]
+ 00498720 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00498720 ["INT_ADD", "register:40f0:8", ["const:498720:8", "const:4:8"]]
+ 00498720 ["CALLIND", null, ["register:0:8"]]
- 00498710 bytes 00013fd6
+ 00498720 bytes 00013fd6
- 00498750 ["COPY", "register:0:8", ["register:4040:8"]]
- 00498750 ["INT_ADD", "register:40f0:8", ["const:498750:8", "const:4:8"]]
- 00498750 ["CALLIND", null, ["register:0:8"]]
+ 00498760 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00498760 ["INT_ADD", "register:40f0:8", ["const:498760:8", "const:4:8"]]
+ 00498760 ["CALLIND", null, ["register:0:8"]]
- 00498750 bytes 00013fd6
+ 00498760 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02cdc47da0ed69bd8325d822fbd34686"></a>

### [`00498940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498940.md) → [`00498950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md) FUN_00498950

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`004986a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/004986a8.md) · 呼出先 4件 [`0049a604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a604.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md)
- 新版 呼出元 1件 [`004986b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/004986b8.md) · 呼出先 4件 [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049895c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498940.md#insn-0049895c) · [`00498994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498940.md#insn-00498994) · [`004989e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498940.md#insn-004989e4)
- 新版 [`0049896c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md#insn-0049896c) · [`004989a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md#insn-004989a4) · [`004989f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md#insn-004989f4)

~~~diff
- 0049895c ["INT_ADD", "register:40f0:8", ["const:49895c:8", "const:4:8"]]
- 0049895c ["CALL", null, ["callee:00c59410:8"]]
+ 0049896c ["INT_ADD", "register:40f0:8", ["const:49896c:8", "const:4:8"]]
+ 0049896c ["CALL", null, ["callee:00c59410:8"]]
- 0049895c bytes 09021f94
+ 0049896c bytes a9021f94
- 00498994 ["INT_ADD", "register:40f0:8", ["const:498994:8", "const:4:8"]]
- 00498994 ["CALL", null, ["callee:0049a614:8"]]
+ 004989a4 ["INT_ADD", "register:40f0:8", ["const:4989a4:8", "const:4:8"]]
+ 004989a4 ["CALL", null, ["callee:0049a614:8"]]
- 00498994 bytes 1c070094
+ 004989a4 bytes 1c070094
- 004989e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004989e4 ["INT_ADD", "register:40f0:8", ["const:4989e4:8", "const:4:8"]]
- 004989e4 ["CALLIND", null, ["register:0:8"]]
+ 004989f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004989f4 ["INT_ADD", "register:40f0:8", ["const:4989f4:8", "const:4:8"]]
+ 004989f4 ["CALLIND", null, ["register:0:8"]]
- 004989e4 bytes 00013fd6
+ 004989f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c9cf61b666b670be62f04d14bba94e3"></a>

### [`00498b64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498b64.md) → [`00498b74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498b74.md) FUN_00498b74

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 22件 [`0068019c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00680/0068019c.md) [`006811f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00681/006811f8.md) [`006b3fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b3/006b3fac.md) [`006b580c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006b5/006b580c.md) [`006bc0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bc/006bc0a0.md) · 呼出先 2件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 22件 [`006801ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00680/006801ac.md) [`00681208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00681/00681208.md) [`006b3fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b3/006b3fbc.md) [`006b581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006b5/006b581c.md) [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498b64.md#insn-00498b90) · [`00498b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498b64.md#insn-00498b9c) · [`00498bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498b64.md#insn-00498bb4)
- 新版 [`00498ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498b74.md#insn-00498ba0) · [`00498bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498b74.md#insn-00498bac) · [`00498bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498b74.md#insn-00498bc4)

~~~diff
- 00498b90 ["INT_ADD", "register:40f0:8", ["const:498b90:8", "const:4:8"]]
- 00498b90 ["CALL", null, ["callee:00c59410:8"]]
+ 00498ba0 ["INT_ADD", "register:40f0:8", ["const:498ba0:8", "const:4:8"]]
+ 00498ba0 ["CALL", null, ["callee:00c59410:8"]]
- 00498b90 bytes 7c011f94
+ 00498ba0 bytes 1c021f94
- 00498b9c ["INT_ADD", "register:40f0:8", ["const:498b9c:8", "const:4:8"]]
- 00498b9c ["CALL", null, ["callee:00c59420:8"]]
+ 00498bac ["INT_ADD", "register:40f0:8", ["const:498bac:8", "const:4:8"]]
+ 00498bac ["CALL", null, ["callee:00c59420:8"]]
- 00498b9c bytes 7d011f94
+ 00498bac bytes 1d021f94
- 00498bb4 ["INT_ADD", "register:40f0:8", ["const:498bb4:8", "const:4:8"]]
- 00498bb4 ["CALL", null, ["callee:00c59410:8"]]
+ 00498bc4 ["INT_ADD", "register:40f0:8", ["const:498bc4:8", "const:4:8"]]
+ 00498bc4 ["CALL", null, ["callee:00c59410:8"]]
- 00498bb4 bytes 73011f94
+ 00498bc4 bytes 13021f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cf606d39803a390e2c17a7a9a73fde7c"></a>

### [`00498bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498bdc.md) → [`00498bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498bec.md) FUN_00498bec

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0086c358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086c/0086c358.md) [`0086c570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086c/0086c570.md) · 呼出先 2件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 2件 [`0086c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c6c0.md) [`0086c8d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086c/0086c8d8.md) · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498bfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498bdc.md#insn-00498bfc) · [`00498c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498bdc.md#insn-00498c08) · [`00498c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498bdc.md#insn-00498c18)
- 新版 [`00498c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498bec.md#insn-00498c0c) · [`00498c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498bec.md#insn-00498c18) · [`00498c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498bec.md#insn-00498c28)

~~~diff
- 00498bfc ["INT_ADD", "register:40f0:8", ["const:498bfc:8", "const:4:8"]]
- 00498bfc ["CALL", null, ["callee:00c59410:8"]]
+ 00498c0c ["INT_ADD", "register:40f0:8", ["const:498c0c:8", "const:4:8"]]
+ 00498c0c ["CALL", null, ["callee:00c59410:8"]]
- 00498bfc bytes 61011f94
+ 00498c0c bytes 01021f94
- 00498c08 ["INT_ADD", "register:40f0:8", ["const:498c08:8", "const:4:8"]]
- 00498c08 ["CALL", null, ["callee:00c59420:8"]]
+ 00498c18 ["INT_ADD", "register:40f0:8", ["const:498c18:8", "const:4:8"]]
+ 00498c18 ["CALL", null, ["callee:00c59420:8"]]
- 00498c08 bytes 62011f94
+ 00498c18 bytes 02021f94
- 00498c18 ["INT_ADD", "register:40f0:8", ["const:498c18:8", "const:4:8"]]
- 00498c18 ["CALL", null, ["callee:00c59410:8"]]
+ 00498c28 ["INT_ADD", "register:40f0:8", ["const:498c28:8", "const:4:8"]]
+ 00498c28 ["CALL", null, ["callee:00c59410:8"]]
- 00498c18 bytes 5a011f94
+ 00498c28 bytes fa011f94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3609a8c5c1f9ceaef5164d66f36dc476"></a>

### [`00498c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498c7c.md) → [`00498c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c8c.md) FUN_00498c8c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00498cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498cb0.md) [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00498cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498c7c.md#insn-00498c90) · [`00498c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498c7c.md#insn-00498c98)
- 新版 [`00498ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c8c.md#insn-00498ca0) · [`00498ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c8c.md#insn-00498ca8)

~~~diff
- 00498c90 ["INT_ADD", "register:40f0:8", ["const:498c90:8", "const:4:8"]]
- 00498c90 ["CALL", null, ["callee:00c59400:8"]]
+ 00498ca0 ["INT_ADD", "register:40f0:8", ["const:498ca0:8", "const:4:8"]]
+ 00498ca0 ["CALL", null, ["callee:00c59400:8"]]
- 00498c90 bytes 38011f94
+ 00498ca0 bytes d8011f94
- 00498c98 ["INT_ADD", "register:40f0:8", ["const:498c98:8", "const:4:8"]]
- 00498c98 ["CALL", null, ["callee:00c59190:8"]]
+ 00498ca8 ["INT_ADD", "register:40f0:8", ["const:498ca8:8", "const:4:8"]]
+ 00498ca8 ["CALL", null, ["callee:00c59190:8"]]
- 00498c98 bytes 9a001f94
+ 00498ca8 bytes 3a011f94
~~~


<a id="compare-2764037d9a1e124d88d3b4f9c5c01745"></a>

### [`00498cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498cb0.md) → [`00498cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md) FUN_00498cc0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00498c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498c7c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00498c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498c8c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498cb0.md#insn-00498d50) · [`00498d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498cb0.md#insn-00498d9c) · [`00498de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498cb0.md#insn-00498de8)
- 新版 [`00498d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md#insn-00498d60) · [`00498dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md#insn-00498dac) · [`00498df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498cc0.md#insn-00498df8)

~~~diff
- 00498d50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00498d50 ["INT_ADD", "register:40f0:8", ["const:498d50:8", "const:4:8"]]
- 00498d50 ["CALLIND", null, ["register:0:8"]]
+ 00498d60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00498d60 ["INT_ADD", "register:40f0:8", ["const:498d60:8", "const:4:8"]]
+ 00498d60 ["CALLIND", null, ["register:0:8"]]
- 00498d50 bytes 00013fd6
+ 00498d60 bytes 00013fd6
- 00498d9c ["INT_ADD", "register:40f0:8", ["const:498d9c:8", "const:4:8"]]
- 00498d9c ["CALL", null, ["callee:00c591e0:8"]]
+ 00498dac ["INT_ADD", "register:40f0:8", ["const:498dac:8", "const:4:8"]]
+ 00498dac ["CALL", null, ["callee:00c591e0:8"]]
- 00498d9c bytes 6d001f94
+ 00498dac bytes 0d011f94
- 00498de8 ["INT_ADD", "register:40f0:8", ["const:498de8:8", "const:4:8"]]
- 00498de8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00498df8 ["INT_ADD", "register:40f0:8", ["const:498df8:8", "const:4:8"]]
+ 00498df8 ["CALL", null, ["callee:00c591e0:8"]]
- 00498de8 bytes 5a001f94
+ 00498df8 bytes fa001f94
~~~


<a id="compare-15079fb2eab745ebdf2cf7ad8fa8ebec"></a>

### [`00498e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498e8c.md) → [`00498e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e9c.md) FUN_00498e9c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00498ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498ec0.md) [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00498ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498e8c.md#insn-00498ea0) · [`00498ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498e8c.md#insn-00498ea8)
- 新版 [`00498eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e9c.md#insn-00498eb0) · [`00498eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e9c.md#insn-00498eb8)

~~~diff
- 00498ea0 ["INT_ADD", "register:40f0:8", ["const:498ea0:8", "const:4:8"]]
- 00498ea0 ["CALL", null, ["callee:00c59400:8"]]
+ 00498eb0 ["INT_ADD", "register:40f0:8", ["const:498eb0:8", "const:4:8"]]
+ 00498eb0 ["CALL", null, ["callee:00c59400:8"]]
- 00498ea0 bytes b4001f94
+ 00498eb0 bytes 54011f94
- 00498ea8 ["INT_ADD", "register:40f0:8", ["const:498ea8:8", "const:4:8"]]
- 00498ea8 ["CALL", null, ["callee:00c59190:8"]]
+ 00498eb8 ["INT_ADD", "register:40f0:8", ["const:498eb8:8", "const:4:8"]]
+ 00498eb8 ["CALL", null, ["callee:00c59190:8"]]
- 00498ea8 bytes 16001f94
+ 00498eb8 bytes b6001f94
~~~


<a id="compare-712ae67a191f7aa2ce836794e24dbb58"></a>

### [`00498ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498ec0.md) → [`00498ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md) FUN_00498ed0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00498e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498e8c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00498e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498e9c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00498f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498ec0.md#insn-00498f60) · [`00498fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498ec0.md#insn-00498fac) · [`00498ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498ec0.md#insn-00498ff8)
- 新版 [`00498f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md#insn-00498f70) · [`00498fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md#insn-00498fbc) · [`00499008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498ed0.md#insn-00499008)

~~~diff
- 00498f60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00498f60 ["INT_ADD", "register:40f0:8", ["const:498f60:8", "const:4:8"]]
- 00498f60 ["CALLIND", null, ["register:0:8"]]
+ 00498f70 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00498f70 ["INT_ADD", "register:40f0:8", ["const:498f70:8", "const:4:8"]]
+ 00498f70 ["CALLIND", null, ["register:0:8"]]
- 00498f60 bytes 00013fd6
+ 00498f70 bytes 00013fd6
- 00498fac ["INT_ADD", "register:40f0:8", ["const:498fac:8", "const:4:8"]]
- 00498fac ["CALL", null, ["callee:00c591e0:8"]]
+ 00498fbc ["INT_ADD", "register:40f0:8", ["const:498fbc:8", "const:4:8"]]
+ 00498fbc ["CALL", null, ["callee:00c591e0:8"]]
- 00498fac bytes e9ff1e94
+ 00498fbc bytes 89001f94
- 00498ff8 ["INT_ADD", "register:40f0:8", ["const:498ff8:8", "const:4:8"]]
- 00498ff8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00499008 ["INT_ADD", "register:40f0:8", ["const:499008:8", "const:4:8"]]
+ 00499008 ["CALL", null, ["callee:00c591e0:8"]]
- 00498ff8 bytes d6ff1e94
+ 00499008 bytes 76001f94
~~~


<a id="compare-42829e1726ae91a089d778b57758e229"></a>

### [`00499574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499574.md) → [`00499584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499584.md) FUN_00499584

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004995c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499574.md#insn-004995c4) · [`004995d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499574.md#insn-004995d8) · [`004995e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499574.md#insn-004995e0)
- 新版 [`004995d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499584.md#insn-004995d4) · [`004995e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499584.md#insn-004995e8) · [`004995f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499584.md#insn-004995f0)

~~~diff
- 004995c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 004995c4 ["INT_ADD", "register:40f0:8", ["const:4995c4:8", "const:4:8"]]
- 004995c4 ["CALLIND", null, ["register:0:8"]]
+ 004995d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004995d4 ["INT_ADD", "register:40f0:8", ["const:4995d4:8", "const:4:8"]]
+ 004995d4 ["CALLIND", null, ["register:0:8"]]
- 004995c4 bytes 00013fd6
+ 004995d4 bytes 00013fd6
- 004995d8 ["INT_ADD", "register:40f0:8", ["const:4995d8:8", "const:4:8"]]
- 004995d8 ["CALL", null, ["callee:00c59480:8"]]
+ 004995e8 ["INT_ADD", "register:40f0:8", ["const:4995e8:8", "const:4:8"]]
+ 004995e8 ["CALL", null, ["callee:00c59480:8"]]
- 004995d8 bytes 06ff1e94
+ 004995e8 bytes a6ff1e94
- 004995e0 ["INT_ADD", "register:40f0:8", ["const:4995e0:8", "const:4:8"]]
- 004995e0 ["CALL", null, ["callee:00c591e0:8"]]
+ 004995f0 ["INT_ADD", "register:40f0:8", ["const:4995f0:8", "const:4:8"]]
+ 004995f0 ["CALL", null, ["callee:00c591e0:8"]]
- 004995e0 bytes 5cfe1e94
+ 004995f0 bytes fcfe1e94
~~~


<a id="compare-02aba6b02b335d9ec7069d8530fa2771"></a>

### [`004995f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004995f4.md) → [`00499604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499604.md) FUN_00499604

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00499610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004995f4.md#insn-00499610)
- 新版 [`00499620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499604.md#insn-00499620)

~~~diff
- 00499610 ["INT_ADD", "register:40f0:8", ["const:499610:8", "const:4:8"]]
- 00499610 ["CALL", null, ["callee:00c59480:8"]]
+ 00499620 ["INT_ADD", "register:40f0:8", ["const:499620:8", "const:4:8"]]
+ 00499620 ["CALL", null, ["callee:00c59480:8"]]
- 00499610 bytes f8fe1e94
+ 00499620 bytes 98ff1e94
~~~


<a id="compare-f7fb21e45787aaadd007d320c0a4b9eb"></a>

### [`00499630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499630.md) → [`00499640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md) FUN_00499640

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0049905c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049905c.md) · 呼出先 4件 [`004997d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004997d0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md)
- 新版 呼出元 1件 [`0049906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md) · 呼出先 4件 [`004997e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004996a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499630.md#insn-004996a4) · [`004996cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499630.md#insn-004996cc) · [`004996dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499630.md#insn-004996dc)
- 新版 [`004996b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md#insn-004996b4) · [`004996dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md#insn-004996dc) · [`004996ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md#insn-004996ec)

~~~diff
- 004996a4 ["COPY", "register:0:8", ["register:4048:8"]]
- 004996a4 ["INT_ADD", "register:40f0:8", ["const:4996a4:8", "const:4:8"]]
- 004996a4 ["CALLIND", null, ["register:0:8"]]
+ 004996b4 ["COPY", "register:0:8", ["register:4048:8"]]
+ 004996b4 ["INT_ADD", "register:40f0:8", ["const:4996b4:8", "const:4:8"]]
+ 004996b4 ["CALLIND", null, ["register:0:8"]]
- 004996a4 bytes 20013fd6
+ 004996b4 bytes 20013fd6
- 004996cc ["COPY", "register:0:8", ["register:4040:8"]]
- 004996cc ["INT_ADD", "register:40f0:8", ["const:4996cc:8", "const:4:8"]]
- 004996cc ["CALLIND", null, ["register:0:8"]]
+ 004996dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 004996dc ["INT_ADD", "register:40f0:8", ["const:4996dc:8", "const:4:8"]]
+ 004996dc ["CALLIND", null, ["register:0:8"]]
- 004996cc bytes 00013fd6
+ 004996dc bytes 00013fd6
- 004996dc ["INT_ADD", "register:40f0:8", ["const:4996dc:8", "const:4:8"]]
- 004996dc ["CALL", null, ["callee:004997e0:8"]]
+ 004996ec ["INT_ADD", "register:40f0:8", ["const:4996ec:8", "const:4:8"]]
+ 004996ec ["CALL", null, ["callee:004997e0:8"]]
- 004996dc bytes 3d000094
+ 004996ec bytes 3d000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d2864bf8b322a3f055444481e36f5344"></a>

### [`004997d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004997d0.md) → [`004997e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md) FUN_004997e0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 3件 [`0049905c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/0049905c.md) [`00499630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499630.md) [`0049a45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a45c.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`0049906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/0049906c.md) [`00499640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499640.md) [`0049a46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049983c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004997d0.md#insn-0049983c) · [`0049984c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004997d0.md#insn-0049984c) · [`0049986c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004997d0.md#insn-0049986c)
- 新版 [`0049984c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md#insn-0049984c) · [`0049985c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md#insn-0049985c) · [`0049987c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md#insn-0049987c)

~~~diff
- 0049983c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049983c ["INT_ADD", "register:40f0:8", ["const:49983c:8", "const:4:8"]]
- 0049983c ["CALLIND", null, ["register:0:8"]]
+ 0049984c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049984c ["INT_ADD", "register:40f0:8", ["const:49984c:8", "const:4:8"]]
+ 0049984c ["CALLIND", null, ["register:0:8"]]
- 0049983c bytes 00013fd6
+ 0049984c bytes 00013fd6
- 0049984c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049984c ["INT_ADD", "register:40f0:8", ["const:49984c:8", "const:4:8"]]
- 0049984c ["CALLIND", null, ["register:0:8"]]
+ 0049985c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049985c ["INT_ADD", "register:40f0:8", ["const:49985c:8", "const:4:8"]]
+ 0049985c ["CALLIND", null, ["register:0:8"]]
- 0049984c bytes 00013fd6
+ 0049985c bytes 00013fd6
- 0049986c ["COPY", "register:0:8", ["register:4040:8"]]
- 0049986c ["INT_ADD", "register:40f0:8", ["const:49986c:8", "const:4:8"]]
- 0049986c ["CALLIND", null, ["register:0:8"]]
+ 0049987c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049987c ["INT_ADD", "register:40f0:8", ["const:49987c:8", "const:4:8"]]
+ 0049987c ["CALLIND", null, ["register:0:8"]]
- 0049986c bytes 00013fd6
+ 0049987c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ab16cd1b2c0303c8df807c2eb545fe11"></a>

### [`004999a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004999a4.md) → [`004999b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004999b4.md) FUN_004999b4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`004999e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004999a4.md#insn-004999e8) · [`00499a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004999a4.md#insn-00499a1c) · [`00499a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004999a4.md#insn-00499a20)
- 新版 [`004999f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004999b4.md#insn-004999f8) · [`00499a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004999b4.md#insn-00499a2c) · [`00499a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004999b4.md#insn-00499a30)

~~~diff
- 004999e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 004999e8 ["INT_ADD", "register:40f0:8", ["const:4999e8:8", "const:4:8"]]
- 004999e8 ["CALLIND", null, ["register:0:8"]]
+ 004999f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 004999f8 ["INT_ADD", "register:40f0:8", ["const:4999f8:8", "const:4:8"]]
+ 004999f8 ["CALLIND", null, ["register:0:8"]]
- 004999e8 bytes 00013fd6
+ 004999f8 bytes 00013fd6
- 00499a1c ["INT_ADD", "register:40f0:8", ["const:499a1c:8", "const:4:8"]]
- 00499a1c ["CALL", null, ["callee:0045a0e4:8"]]
+ 00499a2c ["INT_ADD", "register:40f0:8", ["const:499a2c:8", "const:4:8"]]
+ 00499a2c ["CALL", null, ["callee:0045a0e4:8"]]
- 00499a1c bytes ae01ff97
+ 00499a2c bytes ae01ff97
- 00499a20 ["INT_ADD", "register:40f0:8", ["const:499a20:8", "const:4:8"]]
- 00499a20 ["CALL", null, ["callee:00c59210:8"]]
+ 00499a30 ["INT_ADD", "register:40f0:8", ["const:499a30:8", "const:4:8"]]
+ 00499a30 ["CALL", null, ["callee:00c59210:8"]]
- 00499a20 bytes 58fd1e94
+ 00499a30 bytes f8fd1e94
~~~


<a id="compare-68100a78c8432e094dfa9654ec9086d3"></a>

### [`00499aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499aa8.md) → [`00499ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499ab8.md) FUN_00499ab8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00499ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499aa8.md#insn-00499ad0)
- 新版 [`00499ae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499ab8.md#insn-00499ae0)

~~~diff
- 00499ad0 ["INT_ADD", "register:40f0:8", ["const:499ad0:8", "const:4:8"]]
- 00499ad0 ["CALL", null, ["callee:0045a0e4:8"]]
+ 00499ae0 ["INT_ADD", "register:40f0:8", ["const:499ae0:8", "const:4:8"]]
+ 00499ae0 ["CALL", null, ["callee:0045a0e4:8"]]
- 00499ad0 bytes 8101ff97
+ 00499ae0 bytes 8101ff97
~~~


<a id="compare-b565c12d4c9570c9c012e6489570e4d1"></a>

### [`00499afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499afc.md) → [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) FUN_00499b0c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00498434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498434.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00499fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499fbc.md) [`0049a144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a144.md) [`0049a2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a2d0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00498444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498444.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00499fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md) [`0049a154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md) [`0049a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00499b94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499afc.md#insn-00499b94) · [`00499bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499afc.md#insn-00499bd8) · [`00499be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499afc.md#insn-00499be8)
- 新版 [`00499ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md#insn-00499ba4) · [`00499be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md#insn-00499be8) · [`00499bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md#insn-00499bf8)

~~~diff
- 00499b94 ["INT_ADD", "register:40f0:8", ["const:499b94:8", "const:4:8"]]
- 00499b94 ["CALL", null, ["callee:00c59270:8"]]
+ 00499ba4 ["INT_ADD", "register:40f0:8", ["const:499ba4:8", "const:4:8"]]
+ 00499ba4 ["CALL", null, ["callee:00c59270:8"]]
- 00499b94 bytes 13fd1e94
+ 00499ba4 bytes b3fd1e94
- 00499bd8 ["INT_ADD", "register:40f0:8", ["const:499bd8:8", "const:4:8"]]
- 00499bd8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00499be8 ["INT_ADD", "register:40f0:8", ["const:499be8:8", "const:4:8"]]
+ 00499be8 ["CALL", null, ["callee:00c591c0:8"]]
- 00499bd8 bytes d6fc1e94
+ 00499be8 bytes 76fd1e94
- 00499be8 ["INT_ADD", "register:40f0:8", ["const:499be8:8", "const:4:8"]]
- 00499be8 ["CALL", null, ["callee:00499fcc:8"]]
+ 00499bf8 ["INT_ADD", "register:40f0:8", ["const:499bf8:8", "const:4:8"]]
+ 00499bf8 ["CALL", null, ["callee:00499fcc:8"]]
- 00499be8 bytes f5000094
+ 00499bf8 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9acbaa0abe0f2d9a32aebf235a5d51ca"></a>

### [`00499fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499fbc.md) → [`00499fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md) FUN_00499fcc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00499afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499afc.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499fbc.md#insn-0049a024) · [`0049a05c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499fbc.md#insn-0049a05c) · [`0049a10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499fbc.md#insn-0049a10c)
- 新版 [`0049a034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md#insn-0049a034) · [`0049a06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md#insn-0049a06c) · [`0049a11c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499fcc.md#insn-0049a11c)

~~~diff
- 0049a024 ["INT_ADD", "register:40f0:8", ["const:49a024:8", "const:4:8"]]
- 0049a024 ["CALL", null, ["callee:00c59270:8"]]
+ 0049a034 ["INT_ADD", "register:40f0:8", ["const:49a034:8", "const:4:8"]]
+ 0049a034 ["CALL", null, ["callee:00c59270:8"]]
- 0049a024 bytes effb1e94
+ 0049a034 bytes 8ffc1e94
- 0049a05c ["INT_ADD", "register:40f0:8", ["const:49a05c:8", "const:4:8"]]
- 0049a05c ["CALL", null, ["callee:00c591c0:8"]]
+ 0049a06c ["INT_ADD", "register:40f0:8", ["const:49a06c:8", "const:4:8"]]
+ 0049a06c ["CALL", null, ["callee:00c591c0:8"]]
- 0049a05c bytes b5fb1e94
+ 0049a06c bytes 55fc1e94
- 0049a10c ["INT_ADD", "register:40f0:8", ["const:49a10c:8", "const:4:8"]]
- 0049a10c ["CALL", null, ["callee:00c591e0:8"]]
+ 0049a11c ["INT_ADD", "register:40f0:8", ["const:49a11c:8", "const:4:8"]]
+ 0049a11c ["CALL", null, ["callee:00c591e0:8"]]
- 0049a10c bytes 91fb1e94
+ 0049a11c bytes 31fc1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11c5ad498b197a3eac4262b78e05c775"></a>

### [`0049a144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a144.md) → [`0049a154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md) FUN_0049a154

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00499afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499afc.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a144.md#insn-0049a1b4) · [`0049a1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a144.md#insn-0049a1ec) · [`0049a29c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a144.md#insn-0049a29c)
- 新版 [`0049a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md#insn-0049a1c4) · [`0049a1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md#insn-0049a1fc) · [`0049a2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a154.md#insn-0049a2ac)

~~~diff
- 0049a1b4 ["INT_ADD", "register:40f0:8", ["const:49a1b4:8", "const:4:8"]]
- 0049a1b4 ["CALL", null, ["callee:00c59270:8"]]
+ 0049a1c4 ["INT_ADD", "register:40f0:8", ["const:49a1c4:8", "const:4:8"]]
+ 0049a1c4 ["CALL", null, ["callee:00c59270:8"]]
- 0049a1b4 bytes 8bfb1e94
+ 0049a1c4 bytes 2bfc1e94
- 0049a1ec ["INT_ADD", "register:40f0:8", ["const:49a1ec:8", "const:4:8"]]
- 0049a1ec ["CALL", null, ["callee:00c591c0:8"]]
+ 0049a1fc ["INT_ADD", "register:40f0:8", ["const:49a1fc:8", "const:4:8"]]
+ 0049a1fc ["CALL", null, ["callee:00c591c0:8"]]
- 0049a1ec bytes 51fb1e94
+ 0049a1fc bytes f1fb1e94
- 0049a29c ["INT_ADD", "register:40f0:8", ["const:49a29c:8", "const:4:8"]]
- 0049a29c ["CALL", null, ["callee:00c591e0:8"]]
+ 0049a2ac ["INT_ADD", "register:40f0:8", ["const:49a2ac:8", "const:4:8"]]
+ 0049a2ac ["CALL", null, ["callee:00c591e0:8"]]
- 0049a29c bytes 2dfb1e94
+ 0049a2ac bytes cdfb1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-543836f939e87c3ce712f83255cd810d"></a>

### [`0049a2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a2d0.md) → [`0049a2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md) FUN_0049a2e0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00499afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/00499afc.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00499b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/00499b0c.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a2d0.md#insn-0049a340) · [`0049a378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a2d0.md#insn-0049a378) · [`0049a428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a2d0.md#insn-0049a428)
- 新版 [`0049a350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md#insn-0049a350) · [`0049a388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md#insn-0049a388) · [`0049a438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a2e0.md#insn-0049a438)

~~~diff
- 0049a340 ["INT_ADD", "register:40f0:8", ["const:49a340:8", "const:4:8"]]
- 0049a340 ["CALL", null, ["callee:00c59270:8"]]
+ 0049a350 ["INT_ADD", "register:40f0:8", ["const:49a350:8", "const:4:8"]]
+ 0049a350 ["CALL", null, ["callee:00c59270:8"]]
- 0049a340 bytes 28fb1e94
+ 0049a350 bytes c8fb1e94
- 0049a378 ["INT_ADD", "register:40f0:8", ["const:49a378:8", "const:4:8"]]
- 0049a378 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049a388 ["INT_ADD", "register:40f0:8", ["const:49a388:8", "const:4:8"]]
+ 0049a388 ["CALL", null, ["callee:00c591c0:8"]]
- 0049a378 bytes eefa1e94
+ 0049a388 bytes 8efb1e94
- 0049a428 ["INT_ADD", "register:40f0:8", ["const:49a428:8", "const:4:8"]]
- 0049a428 ["CALL", null, ["callee:00c591e0:8"]]
+ 0049a438 ["INT_ADD", "register:40f0:8", ["const:49a438:8", "const:4:8"]]
+ 0049a438 ["CALL", null, ["callee:00c591e0:8"]]
- 0049a428 bytes cafa1e94
+ 0049a438 bytes 6afb1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41347d442d0ccb149b80b49bb82eeb0b"></a>

### [`0049a45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a45c.md) → [`0049a46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md) FUN_0049a46c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00498530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498530.md) · 呼出先 4件 [`004997d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00499/004997d0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md)
- 新版 呼出元 1件 [`00498540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498540.md) · 呼出先 4件 [`004997e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00499/004997e0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a4d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a45c.md#insn-0049a4d8) · [`0049a500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a45c.md#insn-0049a500) · [`0049a510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a45c.md#insn-0049a510)
- 新版 [`0049a4e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md#insn-0049a4e8) · [`0049a510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md#insn-0049a510) · [`0049a520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a46c.md#insn-0049a520)

~~~diff
- 0049a4d8 ["COPY", "register:0:8", ["register:4048:8"]]
- 0049a4d8 ["INT_ADD", "register:40f0:8", ["const:49a4d8:8", "const:4:8"]]
- 0049a4d8 ["CALLIND", null, ["register:0:8"]]
+ 0049a4e8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 0049a4e8 ["INT_ADD", "register:40f0:8", ["const:49a4e8:8", "const:4:8"]]
+ 0049a4e8 ["CALLIND", null, ["register:0:8"]]
- 0049a4d8 bytes 20013fd6
+ 0049a4e8 bytes 20013fd6
- 0049a500 ["COPY", "register:0:8", ["register:4040:8"]]
- 0049a500 ["INT_ADD", "register:40f0:8", ["const:49a500:8", "const:4:8"]]
- 0049a500 ["CALLIND", null, ["register:0:8"]]
+ 0049a510 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0049a510 ["INT_ADD", "register:40f0:8", ["const:49a510:8", "const:4:8"]]
+ 0049a510 ["CALLIND", null, ["register:0:8"]]
- 0049a500 bytes 00013fd6
+ 0049a510 bytes 00013fd6
- 0049a510 ["INT_ADD", "register:40f0:8", ["const:49a510:8", "const:4:8"]]
- 0049a510 ["CALL", null, ["callee:004997e0:8"]]
+ 0049a520 ["INT_ADD", "register:40f0:8", ["const:49a520:8", "const:4:8"]]
+ 0049a520 ["CALL", null, ["callee:004997e0:8"]]
- 0049a510 bytes b0fcff97
+ 0049a520 bytes b0fcff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7759982307ff430f689aa599032dce80"></a>

### [`0049a604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a604.md) → [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) FUN_0049a614

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00498940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498940.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0049aac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049aac4.md) [`0049ac4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049ac4c.md) [`0049add8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049add8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00498950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498950.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0049aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md) [`0049ac5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md) [`0049ade8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049a69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a604.md#insn-0049a69c) · [`0049a6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a604.md#insn-0049a6e0) · [`0049a6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a604.md#insn-0049a6f0)
- 新版 [`0049a6ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md#insn-0049a6ac) · [`0049a6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md#insn-0049a6f0) · [`0049a700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md#insn-0049a700)

~~~diff
- 0049a69c ["INT_ADD", "register:40f0:8", ["const:49a69c:8", "const:4:8"]]
- 0049a69c ["CALL", null, ["callee:00c59270:8"]]
+ 0049a6ac ["INT_ADD", "register:40f0:8", ["const:49a6ac:8", "const:4:8"]]
+ 0049a6ac ["CALL", null, ["callee:00c59270:8"]]
- 0049a69c bytes 51fa1e94
+ 0049a6ac bytes f1fa1e94
- 0049a6e0 ["INT_ADD", "register:40f0:8", ["const:49a6e0:8", "const:4:8"]]
- 0049a6e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049a6f0 ["INT_ADD", "register:40f0:8", ["const:49a6f0:8", "const:4:8"]]
+ 0049a6f0 ["CALL", null, ["callee:00c591c0:8"]]
- 0049a6e0 bytes 14fa1e94
+ 0049a6f0 bytes b4fa1e94
- 0049a6f0 ["INT_ADD", "register:40f0:8", ["const:49a6f0:8", "const:4:8"]]
- 0049a6f0 ["CALL", null, ["callee:0049aad4:8"]]
+ 0049a700 ["INT_ADD", "register:40f0:8", ["const:49a700:8", "const:4:8"]]
+ 0049a700 ["CALL", null, ["callee:0049aad4:8"]]
- 0049a6f0 bytes f5000094
+ 0049a700 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eb6f6925ad409b21ff06f23cb84c1c2b"></a>

### [`0049aac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049aac4.md) → [`0049aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md) FUN_0049aad4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049a604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a604.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049ab2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049aac4.md#insn-0049ab2c) · [`0049ab64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049aac4.md#insn-0049ab64) · [`0049ac14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049aac4.md#insn-0049ac14)
- 新版 [`0049ab3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md#insn-0049ab3c) · [`0049ab74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md#insn-0049ab74) · [`0049ac24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049aad4.md#insn-0049ac24)

~~~diff
- 0049ab2c ["INT_ADD", "register:40f0:8", ["const:49ab2c:8", "const:4:8"]]
- 0049ab2c ["CALL", null, ["callee:00c59270:8"]]
+ 0049ab3c ["INT_ADD", "register:40f0:8", ["const:49ab3c:8", "const:4:8"]]
+ 0049ab3c ["CALL", null, ["callee:00c59270:8"]]
- 0049ab2c bytes 2df91e94
+ 0049ab3c bytes cdf91e94
- 0049ab64 ["INT_ADD", "register:40f0:8", ["const:49ab64:8", "const:4:8"]]
- 0049ab64 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049ab74 ["INT_ADD", "register:40f0:8", ["const:49ab74:8", "const:4:8"]]
+ 0049ab74 ["CALL", null, ["callee:00c591c0:8"]]
- 0049ab64 bytes f3f81e94
+ 0049ab74 bytes 93f91e94
- 0049ac14 ["INT_ADD", "register:40f0:8", ["const:49ac14:8", "const:4:8"]]
- 0049ac14 ["CALL", null, ["callee:00c591e0:8"]]
+ 0049ac24 ["INT_ADD", "register:40f0:8", ["const:49ac24:8", "const:4:8"]]
+ 0049ac24 ["CALL", null, ["callee:00c591e0:8"]]
- 0049ac14 bytes cff81e94
+ 0049ac24 bytes 6ff91e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2a712b1a91ba31c6fc5907f3f640378"></a>

### [`0049ac4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049ac4c.md) → [`0049ac5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md) FUN_0049ac5c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049a604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a604.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049acbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049ac4c.md#insn-0049acbc) · [`0049acf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049ac4c.md#insn-0049acf4) · [`0049ada4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049ac4c.md#insn-0049ada4)
- 新版 [`0049accc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md#insn-0049accc) · [`0049ad04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md#insn-0049ad04) · [`0049adb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ac5c.md#insn-0049adb4)

~~~diff
- 0049acbc ["INT_ADD", "register:40f0:8", ["const:49acbc:8", "const:4:8"]]
- 0049acbc ["CALL", null, ["callee:00c59270:8"]]
+ 0049accc ["INT_ADD", "register:40f0:8", ["const:49accc:8", "const:4:8"]]
+ 0049accc ["CALL", null, ["callee:00c59270:8"]]
- 0049acbc bytes c9f81e94
+ 0049accc bytes 69f91e94
- 0049acf4 ["INT_ADD", "register:40f0:8", ["const:49acf4:8", "const:4:8"]]
- 0049acf4 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049ad04 ["INT_ADD", "register:40f0:8", ["const:49ad04:8", "const:4:8"]]
+ 0049ad04 ["CALL", null, ["callee:00c591c0:8"]]
- 0049acf4 bytes 8ff81e94
+ 0049ad04 bytes 2ff91e94
- 0049ada4 ["INT_ADD", "register:40f0:8", ["const:49ada4:8", "const:4:8"]]
- 0049ada4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0049adb4 ["INT_ADD", "register:40f0:8", ["const:49adb4:8", "const:4:8"]]
+ 0049adb4 ["CALL", null, ["callee:00c591e0:8"]]
- 0049ada4 bytes 6bf81e94
+ 0049adb4 bytes 0bf91e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9c6ec8607da5060aea056a0c86312010"></a>

### [`0049add8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049add8.md) → [`0049ade8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md) FUN_0049ade8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049a604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049a604.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`0049a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049a614.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049ae48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049add8.md#insn-0049ae48) · [`0049ae80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049add8.md#insn-0049ae80) · [`0049af30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049a/0049add8.md#insn-0049af30)
- 新版 [`0049ae58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md#insn-0049ae58) · [`0049ae90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md#insn-0049ae90) · [`0049af40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049a/0049ade8.md#insn-0049af40)

~~~diff
- 0049ae48 ["INT_ADD", "register:40f0:8", ["const:49ae48:8", "const:4:8"]]
- 0049ae48 ["CALL", null, ["callee:00c59270:8"]]
+ 0049ae58 ["INT_ADD", "register:40f0:8", ["const:49ae58:8", "const:4:8"]]
+ 0049ae58 ["CALL", null, ["callee:00c59270:8"]]
- 0049ae48 bytes 66f81e94
+ 0049ae58 bytes 06f91e94
- 0049ae80 ["INT_ADD", "register:40f0:8", ["const:49ae80:8", "const:4:8"]]
- 0049ae80 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049ae90 ["INT_ADD", "register:40f0:8", ["const:49ae90:8", "const:4:8"]]
+ 0049ae90 ["CALL", null, ["callee:00c591c0:8"]]
- 0049ae80 bytes 2cf81e94
+ 0049ae90 bytes ccf81e94
- 0049af30 ["INT_ADD", "register:40f0:8", ["const:49af30:8", "const:4:8"]]
- 0049af30 ["CALL", null, ["callee:00c591e0:8"]]
+ 0049af40 ["INT_ADD", "register:40f0:8", ["const:49af40:8", "const:4:8"]]
+ 0049af40 ["CALL", null, ["callee:00c591e0:8"]]
- 0049af30 bytes 08f81e94
+ 0049af40 bytes a8f81e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-070e83d7fbe8e93cd8ab16f33b9449cf"></a>

### [`0049b054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b054.md) → [`0049b064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b064.md) FUN_0049b064

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00498a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00498/00498a44.md) · 呼出先 2件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00498a54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00498/00498a54.md) · 呼出先 2件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049b070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b054.md#insn-0049b070)
- 新版 [`0049b080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b064.md#insn-0049b080)

~~~diff
- 0049b070 ["INT_ADD", "register:40f0:8", ["const:49b070:8", "const:4:8"]]
- 0049b070 ["CALL", null, ["callee:00c591b0:8"]]
+ 0049b080 ["INT_ADD", "register:40f0:8", ["const:49b080:8", "const:4:8"]]
+ 0049b080 ["CALL", null, ["callee:00c591b0:8"]]
- 0049b070 bytes acf71e94
+ 0049b080 bytes 4cf81e94
~~~


<a id="compare-93dae9f22a8b6ccdb0c075b1117a9c21"></a>

### [`0049b084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b084.md) → [`0049b094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b094.md) FUN_0049b094

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 5件 [`00489808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00489/00489808.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59590.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00489818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00489/00489818.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59820.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049b0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b084.md#insn-0049b0b0) · [`0049b0cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b084.md#insn-0049b0cc) · [`0049b0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b084.md#insn-0049b0d8)
- 新版 [`0049b0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b094.md#insn-0049b0c0) · [`0049b0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b094.md#insn-0049b0dc) · [`0049b0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b094.md#insn-0049b0e8)

~~~diff
- 0049b0b0 ["INT_ADD", "register:40f0:8", ["const:49b0b0:8", "const:4:8"]]
- 0049b0b0 ["CALL", null, ["callee:00c59820:8"]]
+ 0049b0c0 ["INT_ADD", "register:40f0:8", ["const:49b0c0:8", "const:4:8"]]
+ 0049b0c0 ["CALL", null, ["callee:00c59820:8"]]
- 0049b0b0 bytes 38f91e94
+ 0049b0c0 bytes d8f91e94
- 0049b0cc ["INT_ADD", "register:40f0:8", ["const:49b0cc:8", "const:4:8"]]
- 0049b0cc ["CALL", null, ["callee:00489818:8"]]
+ 0049b0dc ["INT_ADD", "register:40f0:8", ["const:49b0dc:8", "const:4:8"]]
+ 0049b0dc ["CALL", null, ["callee:00489818:8"]]
- 0049b0cc bytes cfb9ff97
+ 0049b0dc bytes cfb9ff97
- 0049b0d8 ["INT_ADD", "register:40f0:8", ["const:49b0d8:8", "const:4:8"]]
- 0049b0d8 ["CALL", null, ["callee:00c55020:8"]]
+ 0049b0e8 ["INT_ADD", "register:40f0:8", ["const:49b0e8:8", "const:4:8"]]
+ 0049b0e8 ["CALL", null, ["callee:00c55020:8"]]
- 0049b0d8 bytes 2ee71e94
+ 0049b0e8 bytes cee71e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ba584a9986b83a8f98897be4d19f1a8"></a>

### [`0049b51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md) → [`0049b52c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md) FUN_0049b52c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00446a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00446/00446a5c.md) · 呼出先 11件 [`00497da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00497/00497da8.md) [`005891cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005891cc.md) [`005894bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/005894bc.md) [`00589680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589680.md) [`00589bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00589/00589bb0.md)
- 新版 呼出元 1件 [`00446a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00446/00446a6c.md) · 呼出先 11件 [`00497db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00497/00497db8.md) [`005891dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005891dc.md) [`005894cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/005894cc.md) [`00589690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589690.md) [`00589bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00589/00589bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049b548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md#insn-0049b548) · [`0049b550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md#insn-0049b550) · [`0049b578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b51c.md#insn-0049b578)
- 新版 [`0049b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md#insn-0049b558) · [`0049b560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md#insn-0049b560) · [`0049b588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b52c.md#insn-0049b588)

~~~diff
- 0049b548 ["INT_ADD", "register:40f0:8", ["const:49b548:8", "const:4:8"]]
- 0049b548 ["CALL", null, ["callee:005891dc:8"]]
+ 0049b558 ["INT_ADD", "register:40f0:8", ["const:49b558:8", "const:4:8"]]
+ 0049b558 ["CALL", null, ["callee:005891dc:8"]]
- 0049b548 bytes 21b70394
+ 0049b558 bytes 21b70394
- 0049b550 ["INT_ADD", "register:40f0:8", ["const:49b550:8", "const:4:8"]]
- 0049b550 ["CALL", null, ["callee:005894cc:8"]]
+ 0049b560 ["INT_ADD", "register:40f0:8", ["const:49b560:8", "const:4:8"]]
+ 0049b560 ["CALL", null, ["callee:005894cc:8"]]
- 0049b550 bytes dbb70394
+ 0049b560 bytes dbb70394
- 0049b578 ["INT_ADD", "register:40f0:8", ["const:49b578:8", "const:4:8"]]
- 0049b578 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049b588 ["INT_ADD", "register:40f0:8", ["const:49b588:8", "const:4:8"]]
+ 0049b588 ["CALL", null, ["callee:00c591c0:8"]]
- 0049b578 bytes 6ef61e94
+ 0049b588 bytes 0ef71e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de368d88592f2ad45701bf605b03e17c"></a>

### [`0049b734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b734.md) → [`0049b744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b744.md) FUN_0049b744

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049b9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md) · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049b770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b734.md#insn-0049b770) · [`0049b78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b734.md#insn-0049b78c)
- 新版 [`0049b780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b744.md#insn-0049b780) · [`0049b79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b744.md#insn-0049b79c)

~~~diff
- 0049b770 ["INT_ADD", "register:40f0:8", ["const:49b770:8", "const:4:8"]]
- 0049b770 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049b780 ["INT_ADD", "register:40f0:8", ["const:49b780:8", "const:4:8"]]
+ 0049b780 ["CALL", null, ["callee:00c591c0:8"]]
- 0049b770 bytes f0f51e94
+ 0049b780 bytes 90f61e94
- 0049b78c ["INT_ADD", "register:40f0:8", ["const:49b78c:8", "const:4:8"]]
- 0049b78c ["CALL", null, ["callee:00c593c0:8"]]
+ 0049b79c ["INT_ADD", "register:40f0:8", ["const:49b79c:8", "const:4:8"]]
+ 0049b79c ["CALL", null, ["callee:00c593c0:8"]]
- 0049b78c bytes 69f61e94
+ 0049b79c bytes 09f71e94
~~~


<a id="compare-e4d2c220629b41bf0ab4e181a66a08f2"></a>

### [`0049b90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b90c.md) → [`0049b91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md) FUN_0049b91c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a9a508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a9a/00a9a508.md) · 呼出先 4件 [`0049b9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b9ec.md) [`004a02b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004a0/004a02b0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00a9a78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a78c.md) · 呼出先 4件 [`0049b9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b9fc.md) [`004a02c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004a0/004a02c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049b938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b90c.md#insn-0049b938) · [`0049b958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b90c.md#insn-0049b958) · [`0049b98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049b90c.md#insn-0049b98c)
- 新版 [`0049b948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md#insn-0049b948) · [`0049b968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md#insn-0049b968) · [`0049b99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049b91c.md#insn-0049b99c)

~~~diff
- 0049b938 ["INT_ADD", "register:40f0:8", ["const:49b938:8", "const:4:8"]]
- 0049b938 ["CALL", null, ["callee:004a02c0:8"]]
+ 0049b948 ["INT_ADD", "register:40f0:8", ["const:49b948:8", "const:4:8"]]
+ 0049b948 ["CALL", null, ["callee:004a02c0:8"]]
- 0049b938 bytes 5e120094
+ 0049b948 bytes 5e120094
- 0049b958 ["INT_ADD", "register:40f0:8", ["const:49b958:8", "const:4:8"]]
- 0049b958 ["CALL", null, ["callee:0049b9fc:8"]]
+ 0049b968 ["INT_ADD", "register:40f0:8", ["const:49b968:8", "const:4:8"]]
+ 0049b968 ["CALL", null, ["callee:0049b9fc:8"]]
- 0049b958 bytes 25000094
+ 0049b968 bytes 25000094
- 0049b98c ["INT_ADD", "register:40f0:8", ["const:49b98c:8", "const:4:8"]]
- 0049b98c ["CALL", null, ["callee:00c591e0:8"]]
+ 0049b99c ["INT_ADD", "register:40f0:8", ["const:49b99c:8", "const:4:8"]]
+ 0049b99c ["CALL", null, ["callee:00c591e0:8"]]
- 0049b98c bytes 71f51e94
+ 0049b99c bytes 11f61e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5657c12e953b8930423439cafc7ea5c1"></a>

### [`0049bf48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bf48.md) → [`0049bf58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bf58.md) FUN_0049bf58

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049bf8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bf48.md#insn-0049bf8c)
- 新版 [`0049bf9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bf58.md#insn-0049bf9c)

~~~diff
- 0049bf8c ["INT_ADD", "register:40f0:8", ["const:49bf8c:8", "const:4:8"]]
- 0049bf8c ["CALL", null, ["callee:00c591e0:8"]]
+ 0049bf9c ["INT_ADD", "register:40f0:8", ["const:49bf9c:8", "const:4:8"]]
+ 0049bf9c ["CALL", null, ["callee:00c591e0:8"]]
- 0049bf8c bytes f1f31e94
+ 0049bf9c bytes 91f41e94
~~~


<a id="compare-25917d6ac518bd81e4900f379b6472ed"></a>

### [`0049c384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md) → [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) FUN_0049c394

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049bfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md) · 呼出先 8件 [`0049d4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md) [`0049d5d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d5d4.md) [`0049d758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d758.md) [`0049d824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d824.md) [`0049dc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dc18.md)
- 新版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 8件 [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) [`0049d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d5e4.md) [`0049d768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md) [`0049d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md) [`0049dc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049c3d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md#insn-0049c3d8) · [`0049c3ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md#insn-0049c3ec) · [`0049c478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md#insn-0049c478)
- 新版 [`0049c3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md#insn-0049c3e8) · [`0049c3fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md#insn-0049c3fc) · [`0049c488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md#insn-0049c488)

~~~diff
- 0049c3d8 ["INT_ADD", "register:40f0:8", ["const:49c3d8:8", "const:4:8"]]
- 0049c3d8 ["CALL", null, ["callee:0049d508:8"]]
+ 0049c3e8 ["INT_ADD", "register:40f0:8", ["const:49c3e8:8", "const:4:8"]]
+ 0049c3e8 ["CALL", null, ["callee:0049d508:8"]]
- 0049c3d8 bytes 48040094
+ 0049c3e8 bytes 48040094
- 0049c3ec ["INT_ADD", "register:40f0:8", ["const:49c3ec:8", "const:4:8"]]
- 0049c3ec ["CALL", null, ["callee:0049d508:8"]]
+ 0049c3fc ["INT_ADD", "register:40f0:8", ["const:49c3fc:8", "const:4:8"]]
+ 0049c3fc ["CALL", null, ["callee:0049d508:8"]]
- 0049c3ec bytes 43040094
+ 0049c3fc bytes 43040094
- 0049c478 ["INT_ADD", "register:40f0:8", ["const:49c478:8", "const:4:8"]]
- 0049c478 ["CALL", null, ["callee:0049d508:8"]]
+ 0049c488 ["INT_ADD", "register:40f0:8", ["const:49c488:8", "const:4:8"]]
+ 0049c488 ["CALL", null, ["callee:0049d508:8"]]
- 0049c478 bytes 20040094
+ 0049c488 bytes 20040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-49c84a93a27a13241bd4b7150672baae"></a>

### [`0049d3e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d3e8.md) → [`0049d3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d3f8.md) FUN_0049d3f8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049bfbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049b/0049bfbc.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0049bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049b/0049bfcc.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049d428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d3e8.md#insn-0049d428)
- 新版 [`0049d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d3f8.md#insn-0049d438)

~~~diff
- 0049d428 ["INT_ADD", "register:40f0:8", ["const:49d428:8", "const:4:8"]]
- 0049d428 ["CALL", null, ["callee:00c591e0:8"]]
+ 0049d438 ["INT_ADD", "register:40f0:8", ["const:49d438:8", "const:4:8"]]
+ 0049d438 ["CALL", null, ["callee:00c591e0:8"]]
- 0049d428 bytes caee1e94
+ 0049d438 bytes 6aef1e94
~~~


<a id="compare-072ce5527f8e74124534c987b457f89e"></a>

### [`0049d460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d460.md) → [`0049d470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md) FUN_0049d470

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a9a508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a9a/00a9a508.md) · 呼出先 2件 [`0049f764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f764.md) [`0049f778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f778.md)
- 新版 呼出元 1件 [`00a9a78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a9a/00a9a78c.md) · 呼出先 2件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049d4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d460.md#insn-0049d4f0) · [`0049d4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d460.md#insn-0049d4f4)
- 新版 [`0049d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md#insn-0049d500) · [`0049d504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d470.md#insn-0049d504)

~~~diff
- 0049d4f0 ["INT_ADD", "register:40f0:8", ["const:49d4f0:8", "const:4:8"]]
- 0049d4f0 ["CALL", null, ["callee:0049f774:8"]]
+ 0049d500 ["INT_ADD", "register:40f0:8", ["const:49d500:8", "const:4:8"]]
+ 0049d500 ["CALL", null, ["callee:0049f774:8"]]
- 0049d4f0 bytes 9d080094
+ 0049d500 bytes 9d080094
- 0049d4f4 ["INT_ADD", "register:40f0:8", ["const:49d4f4:8", "const:4:8"]]
- 0049d4f4 ["CALL", null, ["callee:0049f788:8"]]
+ 0049d504 ["INT_ADD", "register:40f0:8", ["const:49d504:8", "const:4:8"]]
+ 0049d504 ["CALL", null, ["callee:0049f788:8"]]
- 0049d4f4 bytes a1080094
+ 0049d504 bytes a1080094
~~~


<a id="compare-e9a71473b238bbc643efcbe67cfc4204"></a>

### [`0049d4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md) → [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md) FUN_0049d508

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0049c384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md) [`0049d758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d758.md) [`0049d824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d824.md) [`0049dc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dc18.md) · 呼出先 2件 [`0049f764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f764.md) [`0049f778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f778.md)
- 新版 呼出元 4件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) [`0049d768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md) [`0049d834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d834.md) [`0049dc28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dc28.md) · 呼出先 2件 [`0049f774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f774.md) [`0049f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f788.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049d5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md#insn-0049d5c0) · [`0049d5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md#insn-0049d5c8) · [`0049d5cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md#insn-0049d5cc)
- 新版 [`0049d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md#insn-0049d5d0) · [`0049d5d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md#insn-0049d5d8) · [`0049d5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md#insn-0049d5dc)

~~~diff
- 0049d5c0 ["INT_ADD", "register:40f0:8", ["const:49d5c0:8", "const:4:8"]]
- 0049d5c0 ["CALL", null, ["callee:0049f774:8"]]
+ 0049d5d0 ["INT_ADD", "register:40f0:8", ["const:49d5d0:8", "const:4:8"]]
+ 0049d5d0 ["CALL", null, ["callee:0049f774:8"]]
- 0049d5c0 bytes 69080094
+ 0049d5d0 bytes 69080094
- 0049d5c8 ["INT_ADD", "register:40f0:8", ["const:49d5c8:8", "const:4:8"]]
- 0049d5c8 ["CALL", null, ["callee:0049f788:8"]]
+ 0049d5d8 ["INT_ADD", "register:40f0:8", ["const:49d5d8:8", "const:4:8"]]
+ 0049d5d8 ["CALL", null, ["callee:0049f788:8"]]
- 0049d5c8 bytes 6c080094
+ 0049d5d8 bytes 6c080094
- 0049d5cc ["INT_ADD", "register:40f0:8", ["const:49d5cc:8", "const:4:8"]]
- 0049d5cc ["CALL", null, ["callee:0049f774:8"]]
+ 0049d5dc ["INT_ADD", "register:40f0:8", ["const:49d5dc:8", "const:4:8"]]
+ 0049d5dc ["CALL", null, ["callee:0049f774:8"]]
- 0049d5cc bytes 66080094
+ 0049d5dc bytes 66080094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15d834fdceb478b2fc26f09b6442c9df"></a>

### [`0049d758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d758.md) → [`0049d768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md) FUN_0049d768

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049c384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c384.md) · 呼出先 1件 [`0049d4f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d4f8.md)
- 新版 呼出元 1件 [`0049c394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c394.md) · 呼出先 1件 [`0049d508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d508.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049d7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d758.md#insn-0049d7a0) · [`0049d7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d758.md#insn-0049d7c0) · [`0049d7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049d758.md#insn-0049d7d4)
- 新版 [`0049d7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md#insn-0049d7b0) · [`0049d7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md#insn-0049d7d0) · [`0049d7e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049d768.md#insn-0049d7e4)

~~~diff
- 0049d7a0 ["INT_ADD", "register:40f0:8", ["const:49d7a0:8", "const:4:8"]]
- 0049d7a0 ["CALL", null, ["callee:0049d508:8"]]
+ 0049d7b0 ["INT_ADD", "register:40f0:8", ["const:49d7b0:8", "const:4:8"]]
+ 0049d7b0 ["CALL", null, ["callee:0049d508:8"]]
- 0049d7a0 bytes 56ffff97
+ 0049d7b0 bytes 56ffff97
- 0049d7c0 ["INT_ADD", "register:40f0:8", ["const:49d7c0:8", "const:4:8"]]
- 0049d7c0 ["CALL", null, ["callee:0049d508:8"]]
+ 0049d7d0 ["INT_ADD", "register:40f0:8", ["const:49d7d0:8", "const:4:8"]]
+ 0049d7d0 ["CALL", null, ["callee:0049d508:8"]]
- 0049d7c0 bytes 4effff97
+ 0049d7d0 bytes 4effff97
- 0049d7d4 ["INT_ADD", "register:40f0:8", ["const:49d7d4:8", "const:4:8"]]
- 0049d7d4 ["CALL", null, ["callee:0049d508:8"]]
+ 0049d7e4 ["INT_ADD", "register:40f0:8", ["const:49d7e4:8", "const:4:8"]]
+ 0049d7e4 ["CALL", null, ["callee:0049d508:8"]]
- 0049d7d4 bytes 49ffff97
+ 0049d7e4 bytes 49ffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4b3fc24db3a1faeb188336a01a413fcc"></a>

### [`0049dd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dd80.md) → [`0049dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md) FUN_0049dd90

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0049c6d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049c/0049c6d8.md) · 呼出先 8件 [`0049ee0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049e/0049ee0c.md) [`0049f78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f78c.md) [`0049fc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049fc40.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0049c6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049c/0049c6e8.md) · 呼出先 8件 [`0049ee1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049e/0049ee1c.md) [`0049f79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f79c.md) [`0049fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049fc50.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0049ddc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dd80.md#insn-0049ddc8) · [`0049dde4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dd80.md#insn-0049dde4) · [`0049de3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049d/0049dd80.md#insn-0049de3c)
- 新版 [`0049ddd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md#insn-0049ddd8) · [`0049ddf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md#insn-0049ddf4) · [`0049de4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049d/0049dd90.md#insn-0049de4c)

~~~diff
- 0049ddc8 ["INT_ADD", "register:40f0:8", ["const:49ddc8:8", "const:4:8"]]
- 0049ddc8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0049ddd8 ["INT_ADD", "register:40f0:8", ["const:49ddd8:8", "const:4:8"]]
+ 0049ddd8 ["CALL", null, ["callee:00c591c0:8"]]
- 0049ddc8 bytes 5aec1e94
+ 0049ddd8 bytes faec1e94
- 0049dde4 ["INT_ADD", "register:40f0:8", ["const:49dde4:8", "const:4:8"]]
- 0049dde4 ["CALL", null, ["callee:00c593c0:8"]]
+ 0049ddf4 ["INT_ADD", "register:40f0:8", ["const:49ddf4:8", "const:4:8"]]
+ 0049ddf4 ["CALL", null, ["callee:00c593c0:8"]]
- 0049dde4 bytes d3ec1e94
+ 0049ddf4 bytes 73ed1e94
- 0049de3c ["INT_ADD", "register:40f0:8", ["const:49de3c:8", "const:4:8"]]
- 0049de3c ["CALL", null, ["callee:00c59270:8"]]
+ 0049de4c ["INT_ADD", "register:40f0:8", ["const:49de4c:8", "const:4:8"]]
+ 0049de4c ["CALL", null, ["callee:00c59270:8"]]
- 0049de3c bytes 69ec1e94
+ 0049de4c bytes 09ed1e94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

