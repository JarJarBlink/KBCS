# v16.0.3 → v16.0.4 · 要調査の変更候補 (10)

[一覧の目次](README.md)

<a id="compare-8f46d6a44811ea28258bbe5aeb1ba8fb"></a>

### [`0052d5e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d5e4.md) → [`0052d5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d5f4.md) _ZNK5Botan22Path_Validation_Result14trusted_hashesEv

採用 · 移動量 `+0x10` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0054a974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054a974.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052d658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d5e4.md#insn-0052d658) · [`0052d668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d5e4.md#insn-0052d668) · [`0052d688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d5e4.md#insn-0052d688)
- 新版 [`0052d668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d5f4.md#insn-0052d668) · [`0052d678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d5f4.md#insn-0052d678) · [`0052d698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d5f4.md#insn-0052d698)

~~~diff
- 0052d658 ["INT_ADD", "register:40f0:8", ["const:52d658:8", "const:4:8"]]
- 0052d658 ["CALL", null, ["callee:00c5b1c0:8"]]
+ 0052d668 ["INT_ADD", "register:40f0:8", ["const:52d668:8", "const:4:8"]]
+ 0052d668 ["CALL", null, ["callee:00c5b1c0:8"]]
- 0052d658 bytes 36b61c94
+ 0052d668 bytes d6b61c94
- 0052d668 ["INT_ADD", "register:40f0:8", ["const:52d668:8", "const:4:8"]]
- 0052d668 ["CALL", null, ["callee:0054a984:8"]]
+ 0052d678 ["INT_ADD", "register:40f0:8", ["const:52d678:8", "const:4:8"]]
+ 0052d678 ["CALL", null, ["callee:0054a984:8"]]
- 0052d668 bytes c3740094
+ 0052d678 bytes c3740094
- 0052d688 ["INT_ADD", "register:40f0:8", ["const:52d688:8", "const:4:8"]]
- 0052d688 ["CALL", null, ["callee:00c591c0:8"]]
+ 0052d698 ["INT_ADD", "register:40f0:8", ["const:52d698:8", "const:4:8"]]
+ 0052d698 ["CALL", null, ["callee:00c591c0:8"]]
- 0052d688 bytes 2aae1c94
+ 0052d698 bytes caae1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db6f5c90fd3a0d123dc99f7e63d60e59"></a>

### [`0052df6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052df6c.md) → [`0052df7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052df7c.md) FUN_0052df7c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0052d870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d870.md) [`0052e694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e694.md) · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 2件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052df90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052df6c.md#insn-0052df90) · [`0052dfd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052df6c.md#insn-0052dfd8) · [`0052dff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052df6c.md#insn-0052dff8)
- 新版 [`0052dfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052df7c.md#insn-0052dfa0) · [`0052dfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052df7c.md#insn-0052dfe8) · [`0052e008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052df7c.md#insn-0052e008)

~~~diff
- 0052df90 ["INT_ADD", "register:40f0:8", ["const:52df90:8", "const:4:8"]]
- 0052df90 ["CALL", null, ["callee:00c59310:8"]]
+ 0052dfa0 ["INT_ADD", "register:40f0:8", ["const:52dfa0:8", "const:4:8"]]
+ 0052dfa0 ["CALL", null, ["callee:00c59310:8"]]
- 0052df90 bytes 3cac1c94
+ 0052dfa0 bytes dcac1c94
- 0052dfd8 ["INT_ADD", "register:40f0:8", ["const:52dfd8:8", "const:4:8"]]
- 0052dfd8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0052dfe8 ["INT_ADD", "register:40f0:8", ["const:52dfe8:8", "const:4:8"]]
+ 0052dfe8 ["CALL", null, ["callee:00c591c0:8"]]
- 0052dfd8 bytes d6ab1c94
+ 0052dfe8 bytes 76ac1c94
- 0052dff8 ["INT_ADD", "register:40f0:8", ["const:52dff8:8", "const:4:8"]]
- 0052dff8 ["CALL", null, ["callee:00c59270:8"]]
+ 0052e008 ["INT_ADD", "register:40f0:8", ["const:52e008:8", "const:4:8"]]
+ 0052e008 ["CALL", null, ["callee:00c59270:8"]]
- 0052dff8 bytes faab1c94
+ 0052e008 bytes 9aac1c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6e0927c01206a2af76817567defbac16"></a>

### [`0052e060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e060.md) → [`0052e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md) FUN_0052e070

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 62件 [`0052d870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d870.md) [`0052e694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e694.md) [`005cd0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005cd/005cd0f4.md) [`005db878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005db/005db878.md) [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0053c010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053c/0053c010.md) [`0054f4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054f/0054f4f4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 62件 [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) [`005cd104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005cd/005cd104.md) [`005db888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005db/005db888.md) [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053c020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md) [`0054f504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054f/0054f504.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052e0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e060.md#insn-0052e0b0) · [`0052e0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e060.md#insn-0052e0e0) · [`0052e0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e060.md#insn-0052e0fc)
- 新版 [`0052e0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md#insn-0052e0c0) · [`0052e0f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md#insn-0052e0f0) · [`0052e10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e070.md#insn-0052e10c)

~~~diff
- 0052e0b0 ["INT_ADD", "register:40f0:8", ["const:52e0b0:8", "const:4:8"]]
- 0052e0b0 ["CALL", null, ["callee:0043bf14:8"]]
+ 0052e0c0 ["INT_ADD", "register:40f0:8", ["const:52e0c0:8", "const:4:8"]]
+ 0052e0c0 ["CALL", null, ["callee:0043bf14:8"]]
- 0052e0b0 bytes 9537fc97
+ 0052e0c0 bytes 9537fc97
- 0052e0e0 ["INT_ADD", "register:40f0:8", ["const:52e0e0:8", "const:4:8"]]
- 0052e0e0 ["CALL", null, ["callee:0054f504:8"]]
+ 0052e0f0 ["INT_ADD", "register:40f0:8", ["const:52e0f0:8", "const:4:8"]]
+ 0052e0f0 ["CALL", null, ["callee:0054f504:8"]]
- 0052e0e0 bytes 05850094
+ 0052e0f0 bytes 05850094
- 0052e0fc ["INT_ADD", "register:40f0:8", ["const:52e0fc:8", "const:4:8"]]
- 0052e0fc ["CALL", null, ["callee:0053c020:8"]]
+ 0052e10c ["INT_ADD", "register:40f0:8", ["const:52e10c:8", "const:4:8"]]
+ 0052e10c ["CALL", null, ["callee:0053c020:8"]]
- 0052e0fc bytes c5370094
+ 0052e10c bytes c5370094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-222c883b51e11356e993d35016a13b89"></a>

### [`0052f2dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f2dc.md) → [`0052f2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f2ec.md) FUN_0052f2ec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052f2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f2dc.md#insn-0052f2f8)
- 新版 [`0052f308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f2ec.md#insn-0052f308)

~~~diff
- 0052f2f8 ["INT_ADD", "register:40f0:8", ["const:52f2f8:8", "const:4:8"]]
- 0052f2f8 ["CALL", null, ["callee:00c591e0:8"]]
+ 0052f308 ["INT_ADD", "register:40f0:8", ["const:52f308:8", "const:4:8"]]
+ 0052f308 ["CALL", null, ["callee:00c591e0:8"]]
- 0052f2f8 bytes 16a71c94
+ 0052f308 bytes b6a71c94
~~~


<a id="compare-1791cd9f2043523860a4e8e14d1ec053"></a>

### [`0052f414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f414.md) → [`0052f424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f424.md) FUN_0052f424

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052f320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f320.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0052f330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f330.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052f424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f414.md#insn-0052f424)
- 新版 [`0052f434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f424.md#insn-0052f434)

~~~diff
- 0052f424 ["INT_ADD", "register:40f0:8", ["const:52f424:8", "const:4:8"]]
- 0052f424 ["CALL", null, ["callee:0052f330:8"]]
+ 0052f434 ["INT_ADD", "register:40f0:8", ["const:52f434:8", "const:4:8"]]
+ 0052f434 ["CALL", null, ["callee:0052f330:8"]]
- 0052f424 bytes bfffff97
+ 0052f434 bytes bfffff97
~~~


<a id="compare-f9d18744e38b93e6b68577f1f6637257"></a>

### [`0052f700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f700.md) → [`0052f710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f710.md) FUN_0052f710

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052f60c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f60c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0052f61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f61c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052f710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f700.md#insn-0052f710)
- 新版 [`0052f720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f710.md#insn-0052f720)

~~~diff
- 0052f710 ["INT_ADD", "register:40f0:8", ["const:52f710:8", "const:4:8"]]
- 0052f710 ["CALL", null, ["callee:0052f61c:8"]]
+ 0052f720 ["INT_ADD", "register:40f0:8", ["const:52f720:8", "const:4:8"]]
+ 0052f720 ["CALL", null, ["callee:0052f61c:8"]]
- 0052f710 bytes bfffff97
+ 0052f720 bytes bfffff97
~~~


<a id="compare-de2fd22df5662ca5cf3dc3de862a472f"></a>

### [`0052f9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f9ec.md) → [`0052f9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f9fc.md) FUN_0052f9fc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0052f8f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f8f8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0052f908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f908.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0052f9fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052f/0052f9ec.md#insn-0052f9fc)
- 新版 [`0052fa0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052f/0052f9fc.md#insn-0052fa0c)

~~~diff
- 0052f9fc ["INT_ADD", "register:40f0:8", ["const:52f9fc:8", "const:4:8"]]
- 0052f9fc ["CALL", null, ["callee:0052f908:8"]]
+ 0052fa0c ["INT_ADD", "register:40f0:8", ["const:52fa0c:8", "const:4:8"]]
+ 0052fa0c ["CALL", null, ["callee:0052f908:8"]]
- 0052f9fc bytes bfffff97
+ 0052fa0c bytes bfffff97
~~~


<a id="compare-8cb1c2efe6de691dab4ef1e18e1635fa"></a>

### [`005300dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/005300dc.md) → [`005300ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005300ec.md) FUN_005300ec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005300f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/005300dc.md#insn-005300f8) · [`00530108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/005300dc.md#insn-00530108)
- 新版 [`00530108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005300ec.md#insn-00530108) · [`00530118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005300ec.md#insn-00530118)

~~~diff
- 005300f8 ["INT_ADD", "register:40f0:8", ["const:5300f8:8", "const:4:8"]]
- 005300f8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00530108 ["INT_ADD", "register:40f0:8", ["const:530108:8", "const:4:8"]]
+ 00530108 ["CALL", null, ["callee:00c591e0:8"]]
- 005300f8 bytes 96a31c94
+ 00530108 bytes 36a41c94
- 00530108 ["INT_ADD", "register:40f0:8", ["const:530108:8", "const:4:8"]]
- 00530108 ["CALL", null, ["callee:00c591e0:8"]]
+ 00530118 ["INT_ADD", "register:40f0:8", ["const:530118:8", "const:4:8"]]
+ 00530118 ["CALL", null, ["callee:00c591e0:8"]]
- 00530108 bytes 92a31c94
+ 00530118 bytes 32a41c94
~~~


<a id="compare-edb8068b1682bc47d8de1799ee62f9be"></a>

### [`0053011c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/0053011c.md) → [`0053012c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053012c.md) FUN_0053012c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053013c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/0053011c.md#insn-0053013c)
- 新版 [`0053014c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053012c.md#insn-0053014c)

~~~diff
- 0053013c ["INT_ADD", "register:40f0:8", ["const:53013c:8", "const:4:8"]]
- 0053013c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053014c ["INT_ADD", "register:40f0:8", ["const:53014c:8", "const:4:8"]]
+ 0053014c ["CALL", null, ["callee:00c591e0:8"]]
- 0053013c bytes 85a31c94
+ 0053014c bytes 25a41c94
~~~


<a id="compare-680707455d72b4a9938022b2db9f1a2e"></a>

### [`00530150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530150.md) → [`00530160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530160.md) FUN_00530160

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053016c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530150.md#insn-0053016c) · [`0053017c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530150.md#insn-0053017c)
- 新版 [`0053017c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530160.md#insn-0053017c) · [`0053018c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530160.md#insn-0053018c)

~~~diff
- 0053016c ["INT_ADD", "register:40f0:8", ["const:53016c:8", "const:4:8"]]
- 0053016c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053017c ["INT_ADD", "register:40f0:8", ["const:53017c:8", "const:4:8"]]
+ 0053017c ["CALL", null, ["callee:00c591e0:8"]]
- 0053016c bytes 79a31c94
+ 0053017c bytes 19a41c94
- 0053017c ["INT_ADD", "register:40f0:8", ["const:53017c:8", "const:4:8"]]
- 0053017c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053018c ["INT_ADD", "register:40f0:8", ["const:53018c:8", "const:4:8"]]
+ 0053018c ["CALL", null, ["callee:00c591e0:8"]]
- 0053017c bytes 75a31c94
+ 0053018c bytes 15a41c94
~~~


<a id="compare-81647df49bc80ad712b4128b14aa465e"></a>

### [`00530190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530190.md) → [`005301a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301a0.md) FUN_005301a0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005301ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530190.md#insn-005301ac) · [`005301bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530190.md#insn-005301bc)
- 新版 [`005301bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301a0.md#insn-005301bc) · [`005301cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005301a0.md#insn-005301cc)

~~~diff
- 005301ac ["INT_ADD", "register:40f0:8", ["const:5301ac:8", "const:4:8"]]
- 005301ac ["CALL", null, ["callee:00c591e0:8"]]
+ 005301bc ["INT_ADD", "register:40f0:8", ["const:5301bc:8", "const:4:8"]]
+ 005301bc ["CALL", null, ["callee:00c591e0:8"]]
- 005301ac bytes 69a31c94
+ 005301bc bytes 09a41c94
- 005301bc ["INT_ADD", "register:40f0:8", ["const:5301bc:8", "const:4:8"]]
- 005301bc ["CALL", null, ["callee:00c591e0:8"]]
+ 005301cc ["INT_ADD", "register:40f0:8", ["const:5301cc:8", "const:4:8"]]
+ 005301cc ["CALL", null, ["callee:00c591e0:8"]]
- 005301bc bytes 65a31c94
+ 005301cc bytes 05a41c94
~~~


<a id="compare-0715c4fd5c8e80b85148beda768b5d10"></a>

### [`0053071c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/0053071c.md) → [`0053072c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053072c.md) FUN_0053072c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530648.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00530658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530658.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053072c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/0053071c.md#insn-0053072c)
- 新版 [`0053073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/0053072c.md#insn-0053073c)

~~~diff
- 0053072c ["INT_ADD", "register:40f0:8", ["const:53072c:8", "const:4:8"]]
- 0053072c ["CALL", null, ["callee:00530658:8"]]
+ 0053073c ["INT_ADD", "register:40f0:8", ["const:53073c:8", "const:4:8"]]
+ 0053073c ["CALL", null, ["callee:00530658:8"]]
- 0053072c bytes c7ffff97
+ 0053073c bytes c7ffff97
~~~


<a id="compare-80035212d6bcf2c24a78e2844d39f128"></a>

### [`00530740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530740.md) → [`00530750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530750.md) FUN_00530750

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004cbfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbfb0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004cbfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbfc0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530740.md#insn-00530750) · [`00530758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530740.md#insn-00530758)
- 新版 [`00530760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530750.md#insn-00530760) · [`00530768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530750.md#insn-00530768)

~~~diff
- 00530750 ["INT_ADD", "register:40f0:8", ["const:530750:8", "const:4:8"]]
- 00530750 ["CALL", null, ["callee:00c591c0:8"]]
+ 00530760 ["INT_ADD", "register:40f0:8", ["const:530760:8", "const:4:8"]]
+ 00530760 ["CALL", null, ["callee:00c591c0:8"]]
- 00530750 bytes f8a11c94
+ 00530760 bytes 98a21c94
- 00530758 ["INT_ADD", "register:40f0:8", ["const:530758:8", "const:4:8"]]
- 00530758 ["CALL", null, ["callee:004cbfc0:8"]]
+ 00530768 ["INT_ADD", "register:40f0:8", ["const:530768:8", "const:4:8"]]
+ 00530768 ["CALL", null, ["callee:004cbfc0:8"]]
- 00530758 bytes 166efe97
+ 00530768 bytes 166efe97
~~~


<a id="compare-6b75c6412872c71f09a3a13845a2b248"></a>

### [`0053079c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/0053079c.md) → [`005307ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307ac.md) FUN_005307ac

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005307b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/0053079c.md#insn-005307b8) · [`005307c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/0053079c.md#insn-005307c4)
- 新版 [`005307c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307ac.md#insn-005307c8) · [`005307d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/005307ac.md#insn-005307d4)

~~~diff
- 005307b8 ["INT_ADD", "register:40f0:8", ["const:5307b8:8", "const:4:8"]]
- 005307b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005307c8 ["INT_ADD", "register:40f0:8", ["const:5307c8:8", "const:4:8"]]
+ 005307c8 ["CALL", null, ["callee:00c591e0:8"]]
- 005307b8 bytes e6a11c94
+ 005307c8 bytes 86a21c94
- 005307c4 ["INT_ADD", "register:40f0:8", ["const:5307c4:8", "const:4:8"]]
- 005307c4 ["CALL", null, ["callee:0053b300:8"]]
+ 005307d4 ["INT_ADD", "register:40f0:8", ["const:5307d4:8", "const:4:8"]]
+ 005307d4 ["CALL", null, ["callee:0053b300:8"]]
- 005307c4 bytes cb2a0094
+ 005307d4 bytes cb2a0094
~~~


<a id="compare-51f5b52dc2901776b022b1b87d1786bb"></a>

### [`00530970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530970.md) → [`00530980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530980.md) FUN_00530980

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530970.md#insn-00530998)
- 新版 [`005309a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530980.md#insn-005309a8)

~~~diff
- 00530998 ["COPY", "register:0:8", ["register:4048:8"]]
- 00530998 ["INT_ADD", "register:40f0:8", ["const:530998:8", "const:4:8"]]
- 00530998 ["CALLIND", null, ["register:0:8"]]
+ 005309a8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 005309a8 ["INT_ADD", "register:40f0:8", ["const:5309a8:8", "const:4:8"]]
+ 005309a8 ["CALLIND", null, ["register:0:8"]]
- 00530998 bytes 20013fd6
+ 005309a8 bytes 20013fd6
~~~


<a id="compare-edb8c188b76bea548a1293fd6046d24c"></a>

### [`00530c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530c18.md) → [`00530c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530c28.md) FUN_00530c28

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530b2c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530c18.md#insn-00530c28)
- 新版 [`00530c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530c28.md#insn-00530c38)

~~~diff
- 00530c28 ["INT_ADD", "register:40f0:8", ["const:530c28:8", "const:4:8"]]
- 00530c28 ["CALL", null, ["callee:00530b3c:8"]]
+ 00530c38 ["INT_ADD", "register:40f0:8", ["const:530c38:8", "const:4:8"]]
+ 00530c38 ["CALL", null, ["callee:00530b3c:8"]]
- 00530c28 bytes c1ffff97
+ 00530c38 bytes c1ffff97
~~~


<a id="compare-7f46b8473d593ed742f13af95b14b457"></a>

### [`00530cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530cac.md) → [`00530cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530cbc.md) FUN_00530cbc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530b2c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00530b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530b3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530cac.md#insn-00530cc0)
- 新版 [`00530cd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530cbc.md#insn-00530cd0)

~~~diff
- 00530cc0 ["INT_ADD", "register:40f0:8", ["const:530cc0:8", "const:4:8"]]
- 00530cc0 ["CALL", null, ["callee:00530b3c:8"]]
+ 00530cd0 ["INT_ADD", "register:40f0:8", ["const:530cd0:8", "const:4:8"]]
+ 00530cd0 ["CALL", null, ["callee:00530b3c:8"]]
- 00530cc0 bytes 9bffff97
+ 00530cd0 bytes 9bffff97
~~~


<a id="compare-8b81015885e2fd3758149b8e92645467"></a>

### [`00530da8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530da8.md) → [`00530db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530db8.md) FUN_00530db8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00530cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530cd4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00530ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ce4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530db8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530da8.md#insn-00530db8)
- 新版 [`00530dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530db8.md#insn-00530dc8)

~~~diff
- 00530db8 ["INT_ADD", "register:40f0:8", ["const:530db8:8", "const:4:8"]]
- 00530db8 ["CALL", null, ["callee:00530ce4:8"]]
+ 00530dc8 ["INT_ADD", "register:40f0:8", ["const:530dc8:8", "const:4:8"]]
+ 00530dc8 ["CALL", null, ["callee:00530ce4:8"]]
- 00530db8 bytes c7ffff97
+ 00530dc8 bytes c7ffff97
~~~


<a id="compare-cb2b85feb26aac150893fd3649ab85c6"></a>

### [`00530dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530dcc.md) → [`00530ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ddc.md) FUN_00530ddc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004cba8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cba8c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004cba9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cba9c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530dcc.md#insn-00530ddc) · [`00530de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530dcc.md#insn-00530de4)
- 新版 [`00530dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ddc.md#insn-00530dec) · [`00530df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530ddc.md#insn-00530df4)

~~~diff
- 00530ddc ["INT_ADD", "register:40f0:8", ["const:530ddc:8", "const:4:8"]]
- 00530ddc ["CALL", null, ["callee:00c591c0:8"]]
+ 00530dec ["INT_ADD", "register:40f0:8", ["const:530dec:8", "const:4:8"]]
+ 00530dec ["CALL", null, ["callee:00c591c0:8"]]
- 00530ddc bytes 55a01c94
+ 00530dec bytes f5a01c94
- 00530de4 ["INT_ADD", "register:40f0:8", ["const:530de4:8", "const:4:8"]]
- 00530de4 ["CALL", null, ["callee:004cba9c:8"]]
+ 00530df4 ["INT_ADD", "register:40f0:8", ["const:530df4:8", "const:4:8"]]
+ 00530df4 ["CALL", null, ["callee:004cba9c:8"]]
- 00530de4 bytes 2a6bfe97
+ 00530df4 bytes 2a6bfe97
~~~


<a id="compare-517796189b5860a570f4533a5c90397a"></a>

### [`00530f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530f74.md) → [`00530f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530f84.md) FUN_00530f84

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004cbc48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbc48.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004cbc58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbc58.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00530f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530f74.md#insn-00530f84) · [`00530f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00530/00530f74.md#insn-00530f8c)
- 新版 [`00530f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530f84.md#insn-00530f94) · [`00530f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00530/00530f84.md#insn-00530f9c)

~~~diff
- 00530f84 ["INT_ADD", "register:40f0:8", ["const:530f84:8", "const:4:8"]]
- 00530f84 ["CALL", null, ["callee:00c591c0:8"]]
+ 00530f94 ["INT_ADD", "register:40f0:8", ["const:530f94:8", "const:4:8"]]
+ 00530f94 ["CALL", null, ["callee:00c591c0:8"]]
- 00530f84 bytes eb9f1c94
+ 00530f94 bytes 8ba01c94
- 00530f8c ["INT_ADD", "register:40f0:8", ["const:530f8c:8", "const:4:8"]]
- 00530f8c ["CALL", null, ["callee:004cbc58:8"]]
+ 00530f9c ["INT_ADD", "register:40f0:8", ["const:530f9c:8", "const:4:8"]]
+ 00530f9c ["CALL", null, ["callee:004cbc58:8"]]
- 00530f8c bytes 2f6bfe97
+ 00530f9c bytes 2f6bfe97
~~~


<a id="compare-9750867226925d2a17d2c21e129d387f"></a>

### [`0053111c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/0053111c.md) → [`0053112c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053112c.md) FUN_0053112c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`004cbdfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004cb/004cbdfc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`004cbe0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004cb/004cbe0c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053112c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/0053111c.md#insn-0053112c) · [`00531134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/0053111c.md#insn-00531134)
- 新版 [`0053113c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053112c.md#insn-0053113c) · [`00531144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053112c.md#insn-00531144)

~~~diff
- 0053112c ["INT_ADD", "register:40f0:8", ["const:53112c:8", "const:4:8"]]
- 0053112c ["CALL", null, ["callee:00c591c0:8"]]
+ 0053113c ["INT_ADD", "register:40f0:8", ["const:53113c:8", "const:4:8"]]
+ 0053113c ["CALL", null, ["callee:00c591c0:8"]]
- 0053112c bytes 819f1c94
+ 0053113c bytes 21a01c94
- 00531134 ["INT_ADD", "register:40f0:8", ["const:531134:8", "const:4:8"]]
- 00531134 ["CALL", null, ["callee:004cbe0c:8"]]
+ 00531144 ["INT_ADD", "register:40f0:8", ["const:531144:8", "const:4:8"]]
+ 00531144 ["CALL", null, ["callee:004cbe0c:8"]]
- 00531134 bytes 326bfe97
+ 00531144 bytes 326bfe97
~~~


<a id="compare-a7fddc42af40ef78b08244a8c766bca7"></a>

### [`00531184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531184.md) → [`00531194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531194.md) FUN_00531194

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0053b784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b784.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005311a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531184.md#insn-005311a0) · [`005311d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531184.md#insn-005311d8) · [`005311e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531184.md#insn-005311e8)
- 新版 [`005311b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531194.md#insn-005311b0) · [`005311e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531194.md#insn-005311e8) · [`005311f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531194.md#insn-005311f8)

~~~diff
- 005311a0 ["INT_ADD", "register:40f0:8", ["const:5311a0:8", "const:4:8"]]
- 005311a0 ["CALL", null, ["callee:0053b794:8"]]
+ 005311b0 ["INT_ADD", "register:40f0:8", ["const:5311b0:8", "const:4:8"]]
+ 005311b0 ["CALL", null, ["callee:0053b794:8"]]
- 005311a0 bytes 79290094
+ 005311b0 bytes 79290094
- 005311d8 ["INT_ADD", "register:40f0:8", ["const:5311d8:8", "const:4:8"]]
- 005311d8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005311e8 ["INT_ADD", "register:40f0:8", ["const:5311e8:8", "const:4:8"]]
+ 005311e8 ["CALL", null, ["callee:00c591e0:8"]]
- 005311d8 bytes 5e9f1c94
+ 005311e8 bytes fe9f1c94
- 005311e8 ["INT_ADD", "register:40f0:8", ["const:5311e8:8", "const:4:8"]]
- 005311e8 ["CALL", null, ["callee:00c591e0:8"]]
+ 005311f8 ["INT_ADD", "register:40f0:8", ["const:5311f8:8", "const:4:8"]]
+ 005311f8 ["CALL", null, ["callee:00c591e0:8"]]
- 005311e8 bytes 5a9f1c94
+ 005311f8 bytes fa9f1c94
~~~


<a id="compare-177fea7b355dc6c412d150ceceee97d9"></a>

### [`005312b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/005312b4.md) → [`005312c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005312c4.md) FUN_005312c4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005312c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/005312b4.md#insn-005312c8)
- 新版 [`005312d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/005312c4.md#insn-005312d8)

~~~diff
- 005312c8 ["INT_ADD", "register:40f0:8", ["const:5312c8:8", "const:4:8"]]
- 005312c8 ["CALL", null, ["callee:00c591c0:8"]]
+ 005312d8 ["INT_ADD", "register:40f0:8", ["const:5312d8:8", "const:4:8"]]
+ 005312d8 ["CALL", null, ["callee:00c591c0:8"]]
- 005312c8 bytes 1a9f1c94
+ 005312d8 bytes ba9f1c94
~~~


<a id="compare-04fbed8085ce05422609ac8fd2825b4d"></a>

### [`00531630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531630.md) → [`00531640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531640.md) FUN_00531640

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531630.md#insn-00531650)
- 新版 [`00531660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531640.md#insn-00531660)

~~~diff
- 00531650 ["INT_ADD", "register:40f0:8", ["const:531650:8", "const:4:8"]]
- 00531650 ["CALL", null, ["callee:00c591e0:8"]]
+ 00531660 ["INT_ADD", "register:40f0:8", ["const:531660:8", "const:4:8"]]
+ 00531660 ["CALL", null, ["callee:00c591e0:8"]]
- 00531650 bytes 409e1c94
+ 00531660 bytes e09e1c94
~~~


<a id="compare-2999498951ef6865f7603d82e246a5fb"></a>

### [`00531838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531838.md) → [`00531848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531848.md) FUN_00531848

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531838.md#insn-00531858)
- 新版 [`00531868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531848.md#insn-00531868)

~~~diff
- 00531858 ["INT_ADD", "register:40f0:8", ["const:531858:8", "const:4:8"]]
- 00531858 ["CALL", null, ["callee:00c591e0:8"]]
+ 00531868 ["INT_ADD", "register:40f0:8", ["const:531868:8", "const:4:8"]]
+ 00531868 ["CALL", null, ["callee:00c591e0:8"]]
- 00531858 bytes be9d1c94
+ 00531868 bytes 5e9e1c94
~~~


<a id="compare-7e8017a71b075b188ff869fe2c684beb"></a>

### [`0053187c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/0053187c.md) → [`0053188c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053188c.md) FUN_0053188c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/0053187c.md#insn-00531894) · [`005318a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/0053187c.md#insn-005318a0)
- 新版 [`005318a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053188c.md#insn-005318a4) · [`005318b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/0053188c.md#insn-005318b0)

~~~diff
- 00531894 ["INT_ADD", "register:40f0:8", ["const:531894:8", "const:4:8"]]
- 00531894 ["CALL", null, ["callee:0053b300:8"]]
+ 005318a4 ["INT_ADD", "register:40f0:8", ["const:5318a4:8", "const:4:8"]]
+ 005318a4 ["CALL", null, ["callee:0053b300:8"]]
- 00531894 bytes 97260094
+ 005318a4 bytes 97260094
- 005318a0 ["INT_ADD", "register:40f0:8", ["const:5318a0:8", "const:4:8"]]
- 005318a0 ["CALL", null, ["callee:0046d800:8"]]
+ 005318b0 ["INT_ADD", "register:40f0:8", ["const:5318b0:8", "const:4:8"]]
+ 005318b0 ["CALL", null, ["callee:0046d800:8"]]
- 005318a0 bytes d4effc97
+ 005318b0 bytes d4effc97
~~~


<a id="compare-f4a24616d0ed73c826b0794929a4128c"></a>

### [`00531a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531a04.md) → [`00531a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a14.md) FUN_00531a14

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531a04.md#insn-00531a1c)
- 新版 [`00531a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a14.md#insn-00531a2c)

~~~diff
- 00531a1c ["INT_ADD", "register:40f0:8", ["const:531a1c:8", "const:4:8"]]
- 00531a1c ["CALL", null, ["callee:0053b300:8"]]
+ 00531a2c ["INT_ADD", "register:40f0:8", ["const:531a2c:8", "const:4:8"]]
+ 00531a2c ["CALL", null, ["callee:0053b300:8"]]
- 00531a1c bytes 35260094
+ 00531a2c bytes 35260094
~~~


<a id="compare-00ed9dfeca752f8220ac986254de5b7b"></a>

### [`00531a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531a34.md) → [`00531a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a44.md) FUN_00531a44

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531a34.md#insn-00531a4c) · [`00531a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531a34.md#insn-00531a58)
- 新版 [`00531a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a44.md#insn-00531a5c) · [`00531a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a44.md#insn-00531a68)

~~~diff
- 00531a4c ["INT_ADD", "register:40f0:8", ["const:531a4c:8", "const:4:8"]]
- 00531a4c ["CALL", null, ["callee:0053b300:8"]]
+ 00531a5c ["INT_ADD", "register:40f0:8", ["const:531a5c:8", "const:4:8"]]
+ 00531a5c ["CALL", null, ["callee:0053b300:8"]]
- 00531a4c bytes 29260094
+ 00531a5c bytes 29260094
- 00531a58 ["INT_ADD", "register:40f0:8", ["const:531a58:8", "const:4:8"]]
- 00531a58 ["CALL", null, ["callee:0046d800:8"]]
+ 00531a68 ["INT_ADD", "register:40f0:8", ["const:531a68:8", "const:4:8"]]
+ 00531a68 ["CALL", null, ["callee:0046d800:8"]]
- 00531a58 bytes 66effc97
+ 00531a68 bytes 66effc97
~~~


<a id="compare-ea8bc26d5cad62a2bda953d63cdeaf2a"></a>

### [`00531a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531a84.md) → [`00531a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a94.md) FUN_00531a94

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59730.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531a84.md#insn-00531ac8) · [`00531ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531a84.md#insn-00531ad8) · [`00531b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531a84.md#insn-00531b28)
- 新版 [`00531ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a94.md#insn-00531ad8) · [`00531ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a94.md#insn-00531ae8) · [`00531b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531a94.md#insn-00531b38)

~~~diff
- 00531ac8 ["INT_ADD", "register:40f0:8", ["const:531ac8:8", "const:4:8"]]
- 00531ac8 ["CALL", null, ["callee:00c599c0:8"]]
+ 00531ad8 ["INT_ADD", "register:40f0:8", ["const:531ad8:8", "const:4:8"]]
+ 00531ad8 ["CALL", null, ["callee:00c599c0:8"]]
- 00531ac8 bytes 1a9f1c94
+ 00531ad8 bytes ba9f1c94
- 00531ad8 ["INT_ADD", "register:40f0:8", ["const:531ad8:8", "const:4:8"]]
- 00531ad8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00531ae8 ["INT_ADD", "register:40f0:8", ["const:531ae8:8", "const:4:8"]]
+ 00531ae8 ["CALL", null, ["callee:00c591e0:8"]]
- 00531ad8 bytes 1e9d1c94
+ 00531ae8 bytes be9d1c94
- 00531b28 ["INT_ADD", "register:40f0:8", ["const:531b28:8", "const:4:8"]]
- 00531b28 ["CALL", null, ["callee:00c59210:8"]]
+ 00531b38 ["INT_ADD", "register:40f0:8", ["const:531b38:8", "const:4:8"]]
+ 00531b38 ["CALL", null, ["callee:00c59210:8"]]
- 00531b28 bytes 169d1c94
+ 00531b38 bytes b69d1c94
~~~


<a id="compare-a4b2998d5a4ecb29eb7c03abe9355411"></a>

### [`00531bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531bd4.md) → [`00531be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531be4.md) FUN_00531be4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531bec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531bd4.md#insn-00531bec)
- 新版 [`00531bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531be4.md#insn-00531bfc)

~~~diff
- 00531bec ["INT_ADD", "register:40f0:8", ["const:531bec:8", "const:4:8"]]
- 00531bec ["CALL", null, ["callee:0053b300:8"]]
+ 00531bfc ["INT_ADD", "register:40f0:8", ["const:531bfc:8", "const:4:8"]]
+ 00531bfc ["CALL", null, ["callee:0053b300:8"]]
- 00531bec bytes c1250094
+ 00531bfc bytes c1250094
~~~


<a id="compare-a815fa65f826219c2e8da6b026165ad6"></a>

### [`00531c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531c04.md) → [`00531c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c14.md) FUN_00531c14

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531c04.md#insn-00531c1c) · [`00531c28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531c04.md#insn-00531c28)
- 新版 [`00531c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c14.md#insn-00531c2c) · [`00531c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531c14.md#insn-00531c38)

~~~diff
- 00531c1c ["INT_ADD", "register:40f0:8", ["const:531c1c:8", "const:4:8"]]
- 00531c1c ["CALL", null, ["callee:0053b300:8"]]
+ 00531c2c ["INT_ADD", "register:40f0:8", ["const:531c2c:8", "const:4:8"]]
+ 00531c2c ["CALL", null, ["callee:0053b300:8"]]
- 00531c1c bytes b5250094
+ 00531c2c bytes b5250094
- 00531c28 ["INT_ADD", "register:40f0:8", ["const:531c28:8", "const:4:8"]]
- 00531c28 ["CALL", null, ["callee:0046d800:8"]]
+ 00531c38 ["INT_ADD", "register:40f0:8", ["const:531c38:8", "const:4:8"]]
+ 00531c38 ["CALL", null, ["callee:0046d800:8"]]
- 00531c28 bytes f2eefc97
+ 00531c38 bytes f2eefc97
~~~


<a id="compare-d8913f67298f7cb39abcffa282d0befb"></a>

### [`00531e6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531e6c.md) → [`00531e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531e7c.md) FUN_00531e7c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531e6c.md#insn-00531eb4)
- 新版 [`00531ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531e7c.md#insn-00531ec4)

~~~diff
- 00531eb4 ["INT_ADD", "register:40f0:8", ["const:531eb4:8", "const:4:8"]]
- 00531eb4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00531ec4 ["INT_ADD", "register:40f0:8", ["const:531ec4:8", "const:4:8"]]
+ 00531ec4 ["CALL", null, ["callee:00c591e0:8"]]
- 00531eb4 bytes 279c1c94
+ 00531ec4 bytes c79c1c94
~~~


<a id="compare-9b067f311aea86a542c10ab7d3fd0574"></a>

### [`00531ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531ee4.md) → [`00531ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531ef4.md) FUN_00531ef4

採用 · 移動量 `+0x10` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0050f74c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050f/0050f74c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0050f75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050f/0050f75c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531ee4.md#insn-00531f2c) · [`00531f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531ee4.md#insn-00531f3c)
- 新版 [`00531f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531ef4.md#insn-00531f3c) · [`00531f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531ef4.md#insn-00531f4c)

~~~diff
- 00531f2c ["INT_ADD", "register:40f0:8", ["const:531f2c:8", "const:4:8"]]
- 00531f2c ["CALL", null, ["callee:00c591e0:8"]]
+ 00531f3c ["INT_ADD", "register:40f0:8", ["const:531f3c:8", "const:4:8"]]
+ 00531f3c ["CALL", null, ["callee:00c591e0:8"]]
- 00531f2c bytes 099c1c94
+ 00531f3c bytes a99c1c94
- 00531f3c ["INT_ADD", "register:40f0:8", ["const:531f3c:8", "const:4:8"]]
- 00531f3c ["CALL", null, ["callee:00c591e0:8"]]
+ 00531f4c ["INT_ADD", "register:40f0:8", ["const:531f4c:8", "const:4:8"]]
+ 00531f4c ["CALL", null, ["callee:00c591e0:8"]]
- 00531f3c bytes 059c1c94
+ 00531f4c bytes a59c1c94
~~~


<a id="compare-9aa4e6b202db93c4ba288178ad177c0b"></a>

### [`00531f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531f64.md) → [`00531f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531f74.md) FUN_00531f74

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59730.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00531fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531f64.md#insn-00531fa8) · [`00531fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531f64.md#insn-00531fb8) · [`00532008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00531/00531f64.md#insn-00532008)
- 新版 [`00531fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531f74.md#insn-00531fb8) · [`00531fc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531f74.md#insn-00531fc8) · [`00532018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00531/00531f74.md#insn-00532018)

~~~diff
- 00531fa8 ["INT_ADD", "register:40f0:8", ["const:531fa8:8", "const:4:8"]]
- 00531fa8 ["CALL", null, ["callee:00c599c0:8"]]
+ 00531fb8 ["INT_ADD", "register:40f0:8", ["const:531fb8:8", "const:4:8"]]
+ 00531fb8 ["CALL", null, ["callee:00c599c0:8"]]
- 00531fa8 bytes e29d1c94
+ 00531fb8 bytes 829e1c94
- 00531fb8 ["INT_ADD", "register:40f0:8", ["const:531fb8:8", "const:4:8"]]
- 00531fb8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00531fc8 ["INT_ADD", "register:40f0:8", ["const:531fc8:8", "const:4:8"]]
+ 00531fc8 ["CALL", null, ["callee:00c591e0:8"]]
- 00531fb8 bytes e69b1c94
+ 00531fc8 bytes 869c1c94
- 00532008 ["INT_ADD", "register:40f0:8", ["const:532008:8", "const:4:8"]]
- 00532008 ["CALL", null, ["callee:00c59210:8"]]
+ 00532018 ["INT_ADD", "register:40f0:8", ["const:532018:8", "const:4:8"]]
+ 00532018 ["CALL", null, ["callee:00c59210:8"]]
- 00532008 bytes de9b1c94
+ 00532018 bytes 7e9c1c94
~~~


<a id="compare-cf1023082c9a742029821d0c5cc92038"></a>

### [`00532094`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532094.md) → [`005320a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320a4.md) FUN_005320a4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0051b024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051b/0051b024.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0051b034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051b/0051b034.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005320a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532094.md#insn-005320a8)
- 新版 [`005320b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005320a4.md#insn-005320b8)

~~~diff
- 005320a8 ["INT_ADD", "register:40f0:8", ["const:5320a8:8", "const:4:8"]]
- 005320a8 ["CALL", null, ["callee:0051b034:8"]]
+ 005320b8 ["INT_ADD", "register:40f0:8", ["const:5320b8:8", "const:4:8"]]
+ 005320b8 ["CALL", null, ["callee:0051b034:8"]]
- 005320a8 bytes dfa3ff97
+ 005320b8 bytes dfa3ff97
~~~


<a id="compare-01d2d402165d5df88814578a054c7929"></a>

### [`005322dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/005322dc.md) → [`005322ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005322ec.md) FUN_005322ec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/005322dc.md#insn-00532324)
- 新版 [`00532334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005322ec.md#insn-00532334)

~~~diff
- 00532324 ["INT_ADD", "register:40f0:8", ["const:532324:8", "const:4:8"]]
- 00532324 ["CALL", null, ["callee:00c591e0:8"]]
+ 00532334 ["INT_ADD", "register:40f0:8", ["const:532334:8", "const:4:8"]]
+ 00532334 ["CALL", null, ["callee:00c591e0:8"]]
- 00532324 bytes 0b9b1c94
+ 00532334 bytes ab9b1c94
~~~


<a id="compare-f5fced9a4ed2c38c25ec73ad17e95ddf"></a>

### [`00532354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532354.md) → [`00532364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532364.md) FUN_00532364

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053239c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532354.md#insn-0053239c) · [`005323ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532354.md#insn-005323ac)
- 新版 [`005323ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532364.md#insn-005323ac) · [`005323bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532364.md#insn-005323bc)

~~~diff
- 0053239c ["INT_ADD", "register:40f0:8", ["const:53239c:8", "const:4:8"]]
- 0053239c ["CALL", null, ["callee:00c591e0:8"]]
+ 005323ac ["INT_ADD", "register:40f0:8", ["const:5323ac:8", "const:4:8"]]
+ 005323ac ["CALL", null, ["callee:00c591e0:8"]]
- 0053239c bytes ed9a1c94
+ 005323ac bytes 8d9b1c94
- 005323ac ["INT_ADD", "register:40f0:8", ["const:5323ac:8", "const:4:8"]]
- 005323ac ["CALL", null, ["callee:00c591e0:8"]]
+ 005323bc ["INT_ADD", "register:40f0:8", ["const:5323bc:8", "const:4:8"]]
+ 005323bc ["CALL", null, ["callee:00c591e0:8"]]
- 005323ac bytes e99a1c94
+ 005323bc bytes 899b1c94
~~~


<a id="compare-fadc4e6f0233d316071b7e8cd5c54948"></a>

### [`0053247c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/0053247c.md) → [`0053248c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053248c.md) FUN_0053248c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/0053247c.md#insn-00532490)
- 新版 [`005324a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/0053248c.md#insn-005324a0)

~~~diff
- 00532490 ["INT_ADD", "register:40f0:8", ["const:532490:8", "const:4:8"]]
- 00532490 ["CALL", null, ["callee:00c591c0:8"]]
+ 005324a0 ["INT_ADD", "register:40f0:8", ["const:5324a0:8", "const:4:8"]]
+ 005324a0 ["CALL", null, ["callee:00c591c0:8"]]
- 00532490 bytes a89a1c94
+ 005324a0 bytes 489b1c94
~~~


<a id="compare-3432877c0035f38dd277673960206e46"></a>

### [`00532594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532594.md) → [`005325a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005325a4.md) FUN_005325a4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005325e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532594.md#insn-005325e0) · [`005325f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532594.md#insn-005325f0)
- 新版 [`005325f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005325a4.md#insn-005325f0) · [`00532600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005325a4.md#insn-00532600)

~~~diff
- 005325e0 ["INT_ADD", "register:40f0:8", ["const:5325e0:8", "const:4:8"]]
- 005325e0 ["CALL", null, ["callee:00c591e0:8"]]
+ 005325f0 ["INT_ADD", "register:40f0:8", ["const:5325f0:8", "const:4:8"]]
+ 005325f0 ["CALL", null, ["callee:00c591e0:8"]]
- 005325e0 bytes 5c9a1c94
+ 005325f0 bytes fc9a1c94
- 005325f0 ["INT_ADD", "register:40f0:8", ["const:5325f0:8", "const:4:8"]]
- 005325f0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00532600 ["INT_ADD", "register:40f0:8", ["const:532600:8", "const:4:8"]]
+ 00532600 ["CALL", null, ["callee:00c591e0:8"]]
- 005325f0 bytes 589a1c94
+ 00532600 bytes f89a1c94
~~~


<a id="compare-2c22c5b182362158916720a321dc8d37"></a>

### [`00532620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532620.md) → [`00532630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532630.md) FUN_00532630

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053266c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532620.md#insn-0053266c) · [`0053267c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532620.md#insn-0053267c) · [`0053268c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532620.md#insn-0053268c)
- 新版 [`0053267c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532630.md#insn-0053267c) · [`0053268c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532630.md#insn-0053268c) · [`0053269c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532630.md#insn-0053269c)

~~~diff
- 0053266c ["INT_ADD", "register:40f0:8", ["const:53266c:8", "const:4:8"]]
- 0053266c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053267c ["INT_ADD", "register:40f0:8", ["const:53267c:8", "const:4:8"]]
+ 0053267c ["CALL", null, ["callee:00c591e0:8"]]
- 0053266c bytes 399a1c94
+ 0053267c bytes d99a1c94
- 0053267c ["INT_ADD", "register:40f0:8", ["const:53267c:8", "const:4:8"]]
- 0053267c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053268c ["INT_ADD", "register:40f0:8", ["const:53268c:8", "const:4:8"]]
+ 0053268c ["CALL", null, ["callee:00c591e0:8"]]
- 0053267c bytes 359a1c94
+ 0053268c bytes d59a1c94
- 0053268c ["INT_ADD", "register:40f0:8", ["const:53268c:8", "const:4:8"]]
- 0053268c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053269c ["INT_ADD", "register:40f0:8", ["const:53269c:8", "const:4:8"]]
+ 0053269c ["CALL", null, ["callee:00c591e0:8"]]
- 0053268c bytes 319a1c94
+ 0053269c bytes d19a1c94
~~~


<a id="compare-8787305df9e1ac127e391eb07a9d965a"></a>

### [`005326c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/005326c4.md) → [`005326d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005326d4.md) FUN_005326d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59730.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c599c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c599c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/005326c4.md#insn-00532708) · [`00532718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/005326c4.md#insn-00532718) · [`00532768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/005326c4.md#insn-00532768)
- 新版 [`00532718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005326d4.md#insn-00532718) · [`00532728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005326d4.md#insn-00532728) · [`00532778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/005326d4.md#insn-00532778)

~~~diff
- 00532708 ["INT_ADD", "register:40f0:8", ["const:532708:8", "const:4:8"]]
- 00532708 ["CALL", null, ["callee:00c599c0:8"]]
+ 00532718 ["INT_ADD", "register:40f0:8", ["const:532718:8", "const:4:8"]]
+ 00532718 ["CALL", null, ["callee:00c599c0:8"]]
- 00532708 bytes 0a9c1c94
+ 00532718 bytes aa9c1c94
- 00532718 ["INT_ADD", "register:40f0:8", ["const:532718:8", "const:4:8"]]
- 00532718 ["CALL", null, ["callee:00c591e0:8"]]
+ 00532728 ["INT_ADD", "register:40f0:8", ["const:532728:8", "const:4:8"]]
+ 00532728 ["CALL", null, ["callee:00c591e0:8"]]
- 00532718 bytes 0e9a1c94
+ 00532728 bytes ae9a1c94
- 00532768 ["INT_ADD", "register:40f0:8", ["const:532768:8", "const:4:8"]]
- 00532768 ["CALL", null, ["callee:00c59210:8"]]
+ 00532778 ["INT_ADD", "register:40f0:8", ["const:532778:8", "const:4:8"]]
+ 00532778 ["CALL", null, ["callee:00c59210:8"]]
- 00532768 bytes 069a1c94
+ 00532778 bytes a69a1c94
~~~


<a id="compare-73bff282a5e097707cb85d2fb1913ad8"></a>

### [`00532a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532a20.md) → [`00532a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532a30.md) FUN_00532a30

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532a20.md#insn-00532a6c) · [`00532a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532a20.md#insn-00532a7c) · [`00532aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532a20.md#insn-00532aa4)
- 新版 [`00532a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532a30.md#insn-00532a7c) · [`00532a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532a30.md#insn-00532a8c) · [`00532ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532a30.md#insn-00532ab4)

~~~diff
- 00532a6c ["INT_ADD", "register:40f0:8", ["const:532a6c:8", "const:4:8"]]
- 00532a6c ["CALL", null, ["callee:00c591e0:8"]]
+ 00532a7c ["INT_ADD", "register:40f0:8", ["const:532a7c:8", "const:4:8"]]
+ 00532a7c ["CALL", null, ["callee:00c591e0:8"]]
- 00532a6c bytes 39991c94
+ 00532a7c bytes d9991c94
- 00532a7c ["INT_ADD", "register:40f0:8", ["const:532a7c:8", "const:4:8"]]
- 00532a7c ["CALL", null, ["callee:00c591e0:8"]]
+ 00532a8c ["INT_ADD", "register:40f0:8", ["const:532a8c:8", "const:4:8"]]
+ 00532a8c ["CALL", null, ["callee:00c591e0:8"]]
- 00532a7c bytes 35991c94
+ 00532a8c bytes d5991c94
- 00532aa4 ["INT_ADD", "register:40f0:8", ["const:532aa4:8", "const:4:8"]]
- 00532aa4 ["CALL", null, ["callee:0053b300:8"]]
+ 00532ab4 ["INT_ADD", "register:40f0:8", ["const:532ab4:8", "const:4:8"]]
+ 00532ab4 ["CALL", null, ["callee:0053b300:8"]]
- 00532aa4 bytes 13220094
+ 00532ab4 bytes 13220094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-164c4da063c4ca6f6141a6377fdca2ca"></a>

### [`00532aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532aec.md) → [`00532afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532afc.md) FUN_00532afc

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532aec.md#insn-00532b38) · [`00532b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532aec.md#insn-00532b48) · [`00532b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532aec.md#insn-00532b70)
- 新版 [`00532b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532afc.md#insn-00532b48) · [`00532b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532afc.md#insn-00532b58) · [`00532b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532afc.md#insn-00532b80)

~~~diff
- 00532b38 ["INT_ADD", "register:40f0:8", ["const:532b38:8", "const:4:8"]]
- 00532b38 ["CALL", null, ["callee:00c591e0:8"]]
+ 00532b48 ["INT_ADD", "register:40f0:8", ["const:532b48:8", "const:4:8"]]
+ 00532b48 ["CALL", null, ["callee:00c591e0:8"]]
- 00532b38 bytes 06991c94
+ 00532b48 bytes a6991c94
- 00532b48 ["INT_ADD", "register:40f0:8", ["const:532b48:8", "const:4:8"]]
- 00532b48 ["CALL", null, ["callee:00c591e0:8"]]
+ 00532b58 ["INT_ADD", "register:40f0:8", ["const:532b58:8", "const:4:8"]]
+ 00532b58 ["CALL", null, ["callee:00c591e0:8"]]
- 00532b48 bytes 02991c94
+ 00532b58 bytes a2991c94
- 00532b70 ["INT_ADD", "register:40f0:8", ["const:532b70:8", "const:4:8"]]
- 00532b70 ["CALL", null, ["callee:0053b300:8"]]
+ 00532b80 ["INT_ADD", "register:40f0:8", ["const:532b80:8", "const:4:8"]]
+ 00532b80 ["CALL", null, ["callee:0053b300:8"]]
- 00532b70 bytes e0210094
+ 00532b80 bytes e0210094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b67aac38d5cc9a19cdfa7f19c09f74a"></a>

### [`00532bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532bc0.md) → [`00532bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532bd0.md) FUN_00532bd0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532bc0.md#insn-00532bd8)
- 新版 [`00532be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532bd0.md#insn-00532be8)

~~~diff
- 00532bd8 ["INT_ADD", "register:40f0:8", ["const:532bd8:8", "const:4:8"]]
- 00532bd8 ["CALL", null, ["callee:0053b300:8"]]
+ 00532be8 ["INT_ADD", "register:40f0:8", ["const:532be8:8", "const:4:8"]]
+ 00532be8 ["CALL", null, ["callee:0053b300:8"]]
- 00532bd8 bytes c6210094
+ 00532be8 bytes c6210094
~~~


<a id="compare-7d62421e9f273a86e4fdf84d886dcc61"></a>

### [`00532bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532bf0.md) → [`00532c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c00.md) FUN_00532c00

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532bf0.md#insn-00532c08) · [`00532c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532bf0.md#insn-00532c14)
- 新版 [`00532c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c00.md#insn-00532c18) · [`00532c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532c00.md#insn-00532c24)

~~~diff
- 00532c08 ["INT_ADD", "register:40f0:8", ["const:532c08:8", "const:4:8"]]
- 00532c08 ["CALL", null, ["callee:0053b300:8"]]
+ 00532c18 ["INT_ADD", "register:40f0:8", ["const:532c18:8", "const:4:8"]]
+ 00532c18 ["CALL", null, ["callee:0053b300:8"]]
- 00532c08 bytes ba210094
+ 00532c18 bytes ba210094
- 00532c14 ["INT_ADD", "register:40f0:8", ["const:532c14:8", "const:4:8"]]
- 00532c14 ["CALL", null, ["callee:0046d800:8"]]
+ 00532c24 ["INT_ADD", "register:40f0:8", ["const:532c24:8", "const:4:8"]]
+ 00532c24 ["CALL", null, ["callee:0046d800:8"]]
- 00532c14 bytes f7eafc97
+ 00532c24 bytes f7eafc97
~~~


<a id="compare-bfe474dd6fa8a255e49e42cbfcf8ea9c"></a>

### [`00532cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532cd0.md) → [`00532ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532ce0.md) FUN_00532ce0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532cd0.md#insn-00532ce4)
- 新版 [`00532cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532ce0.md#insn-00532cf4)

~~~diff
- 00532ce4 ["INT_ADD", "register:40f0:8", ["const:532ce4:8", "const:4:8"]]
- 00532ce4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00532cf4 ["INT_ADD", "register:40f0:8", ["const:532cf4:8", "const:4:8"]]
+ 00532cf4 ["CALL", null, ["callee:00c591c0:8"]]
- 00532ce4 bytes 93981c94
+ 00532cf4 bytes 33991c94
~~~


<a id="compare-7b12dbf47ebaa997a50bbeb3173b7b1f"></a>

### [`00532d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532d80.md) → [`00532d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532d90.md) FUN_00532d90

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532d98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532d80.md#insn-00532d98)
- 新版 [`00532da8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532d90.md#insn-00532da8)

~~~diff
- 00532d98 ["INT_ADD", "register:40f0:8", ["const:532d98:8", "const:4:8"]]
- 00532d98 ["CALL", null, ["callee:0053b300:8"]]
+ 00532da8 ["INT_ADD", "register:40f0:8", ["const:532da8:8", "const:4:8"]]
+ 00532da8 ["CALL", null, ["callee:0053b300:8"]]
- 00532d98 bytes 56210094
+ 00532da8 bytes 56210094
~~~


<a id="compare-17cc85ba37ec086811578fad56e7aeb4"></a>

### [`00532db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532db0.md) → [`00532dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532dc0.md) FUN_00532dc0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532db0.md#insn-00532dc8) · [`00532dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532db0.md#insn-00532dd4)
- 新版 [`00532dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532dc0.md#insn-00532dd8) · [`00532de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532dc0.md#insn-00532de4)

~~~diff
- 00532dc8 ["INT_ADD", "register:40f0:8", ["const:532dc8:8", "const:4:8"]]
- 00532dc8 ["CALL", null, ["callee:0053b300:8"]]
+ 00532dd8 ["INT_ADD", "register:40f0:8", ["const:532dd8:8", "const:4:8"]]
+ 00532dd8 ["CALL", null, ["callee:0053b300:8"]]
- 00532dc8 bytes 4a210094
+ 00532dd8 bytes 4a210094
- 00532dd4 ["INT_ADD", "register:40f0:8", ["const:532dd4:8", "const:4:8"]]
- 00532dd4 ["CALL", null, ["callee:0046d800:8"]]
+ 00532de4 ["INT_ADD", "register:40f0:8", ["const:532de4:8", "const:4:8"]]
+ 00532de4 ["CALL", null, ["callee:0046d800:8"]]
- 00532dd4 bytes 87eafc97
+ 00532de4 bytes 87eafc97
~~~


<a id="compare-4760d8ea60b616ab78ddbab112bfc5f5"></a>

### [`00532f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532f6c.md) → [`00532f7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532f7c.md) FUN_00532f7c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00540c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540c1c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00540c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540c2c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00532ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532f6c.md#insn-00532ff4) · [`0053302c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532f6c.md#insn-0053302c) · [`00533050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00532/00532f6c.md#insn-00533050)
- 新版 [`00533004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532f7c.md#insn-00533004) · [`0053303c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532f7c.md#insn-0053303c) · [`00533060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00532/00532f7c.md#insn-00533060)

~~~diff
- 00532ff4 ["INT_ADD", "register:40f0:8", ["const:532ff4:8", "const:4:8"]]
- 00532ff4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00533004 ["INT_ADD", "register:40f0:8", ["const:533004:8", "const:4:8"]]
+ 00533004 ["CALL", null, ["callee:00c591c0:8"]]
- 00532ff4 bytes cf971c94
+ 00533004 bytes 6f981c94
- 0053302c ["INT_ADD", "register:40f0:8", ["const:53302c:8", "const:4:8"]]
- 0053302c ["CALL", null, ["callee:0043bf14:8"]]
+ 0053303c ["INT_ADD", "register:40f0:8", ["const:53303c:8", "const:4:8"]]
+ 0053303c ["CALL", null, ["callee:0043bf14:8"]]
- 0053302c bytes b623fc97
+ 0053303c bytes b623fc97
- 00533050 ["INT_ADD", "register:40f0:8", ["const:533050:8", "const:4:8"]]
- 00533050 ["CALL", null, ["callee:00540c2c:8"]]
+ 00533060 ["INT_ADD", "register:40f0:8", ["const:533060:8", "const:4:8"]]
+ 00533060 ["CALL", null, ["callee:00540c2c:8"]]
- 00533050 bytes f3360094
+ 00533060 bytes f3360094
~~~


<a id="compare-35bbf77050f98178a4e787642415c559"></a>

### [`00533054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533054.md) → [`00533064`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533064.md) FUN_00533064

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533054.md#insn-00533070)
- 新版 [`00533080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533064.md#insn-00533080)

~~~diff
- 00533070 ["INT_ADD", "register:40f0:8", ["const:533070:8", "const:4:8"]]
- 00533070 ["CALL", null, ["callee:00c591e0:8"]]
+ 00533080 ["INT_ADD", "register:40f0:8", ["const:533080:8", "const:4:8"]]
+ 00533080 ["CALL", null, ["callee:00c591e0:8"]]
- 00533070 bytes b8971c94
+ 00533080 bytes 58981c94
~~~


<a id="compare-292c798a82f8f7422db595ab4f35888a"></a>

### [`00533098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533098.md) → [`005330a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330a8.md) FUN_005330a8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005330b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533098.md#insn-005330b4) · [`005330c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533098.md#insn-005330c4)
- 新版 [`005330c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330a8.md#insn-005330c4) · [`005330d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005330a8.md#insn-005330d4)

~~~diff
- 005330b4 ["INT_ADD", "register:40f0:8", ["const:5330b4:8", "const:4:8"]]
- 005330b4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005330c4 ["INT_ADD", "register:40f0:8", ["const:5330c4:8", "const:4:8"]]
+ 005330c4 ["CALL", null, ["callee:00c591e0:8"]]
- 005330b4 bytes a7971c94
+ 005330c4 bytes 47981c94
- 005330c4 ["INT_ADD", "register:40f0:8", ["const:5330c4:8", "const:4:8"]]
- 005330c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 005330d4 ["INT_ADD", "register:40f0:8", ["const:5330d4:8", "const:4:8"]]
+ 005330d4 ["CALL", null, ["callee:00c591e0:8"]]
- 005330c4 bytes a3971c94
+ 005330d4 bytes 43981c94
~~~


<a id="compare-a96f68f299c40012cc0d97fc59b29cb3"></a>

### [`005332ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005332ac.md) → [`005332bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332bc.md) FUN_005332bc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005331dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005331dc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005331ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005331ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005332bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005332ac.md#insn-005332bc)
- 新版 [`005332cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332bc.md#insn-005332cc)

~~~diff
- 005332bc ["INT_ADD", "register:40f0:8", ["const:5332bc:8", "const:4:8"]]
- 005332bc ["CALL", null, ["callee:005331ec:8"]]
+ 005332cc ["INT_ADD", "register:40f0:8", ["const:5332cc:8", "const:4:8"]]
+ 005332cc ["CALL", null, ["callee:005331ec:8"]]
- 005332bc bytes c8ffff97
+ 005332cc bytes c8ffff97
~~~


<a id="compare-dff4bc5ed15f71f068dfc5424dca3f6f"></a>

### [`005332d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005332d0.md) → [`005332e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332e0.md) FUN_005332e0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00540300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00540/00540300.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00540310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00540/00540310.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005332e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005332d0.md#insn-005332e4) · [`005332f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005332d0.md#insn-005332f0)
- 新版 [`005332f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332e0.md#insn-005332f4) · [`00533300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005332e0.md#insn-00533300)

~~~diff
- 005332e4 ["INT_ADD", "register:40f0:8", ["const:5332e4:8", "const:4:8"]]
- 005332e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 005332f4 ["INT_ADD", "register:40f0:8", ["const:5332f4:8", "const:4:8"]]
+ 005332f4 ["CALL", null, ["callee:00c591c0:8"]]
- 005332e4 bytes 13971c94
+ 005332f4 bytes b3971c94
- 005332f0 ["INT_ADD", "register:40f0:8", ["const:5332f0:8", "const:4:8"]]
- 005332f0 ["CALL", null, ["callee:00540310:8"]]
+ 00533300 ["INT_ADD", "register:40f0:8", ["const:533300:8", "const:4:8"]]
+ 00533300 ["CALL", null, ["callee:00540310:8"]]
- 005332f0 bytes 04340094
+ 00533300 bytes 04340094
~~~


<a id="compare-cf5f5dd761001c65ba9ff82dce5b3302"></a>

### [`0053348c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/0053348c.md) → [`0053349c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053349c.md) FUN_0053349c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00533318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533318.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00533328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533328.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053349c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/0053348c.md#insn-0053349c)
- 新版 [`005334ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053349c.md#insn-005334ac)

~~~diff
- 0053349c ["INT_ADD", "register:40f0:8", ["const:53349c:8", "const:4:8"]]
- 0053349c ["CALL", null, ["callee:00533328:8"]]
+ 005334ac ["INT_ADD", "register:40f0:8", ["const:5334ac:8", "const:4:8"]]
+ 005334ac ["CALL", null, ["callee:00533328:8"]]
- 0053349c bytes 9fffff97
+ 005334ac bytes 9fffff97
~~~


<a id="compare-25cd742437bba4cfd5e457b278a42830"></a>

### [`005334b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005334b0.md) → [`005334c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005334c0.md) FUN_005334c0

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005334cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005334b0.md#insn-005334cc) · [`005334dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005334b0.md#insn-005334dc)
- 新版 [`005334dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005334c0.md#insn-005334dc) · [`005334ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005334c0.md#insn-005334ec)

~~~diff
- 005334cc ["INT_ADD", "register:40f0:8", ["const:5334cc:8", "const:4:8"]]
- 005334cc ["CALL", null, ["callee:00c591e0:8"]]
+ 005334dc ["INT_ADD", "register:40f0:8", ["const:5334dc:8", "const:4:8"]]
+ 005334dc ["CALL", null, ["callee:00c591e0:8"]]
- 005334cc bytes a1961c94
+ 005334dc bytes 41971c94
- 005334dc ["INT_ADD", "register:40f0:8", ["const:5334dc:8", "const:4:8"]]
- 005334dc ["CALL", null, ["callee:00c591e0:8"]]
+ 005334ec ["INT_ADD", "register:40f0:8", ["const:5334ec:8", "const:4:8"]]
+ 005334ec ["CALL", null, ["callee:00c591e0:8"]]
- 005334dc bytes 9d961c94
+ 005334ec bytes 3d971c94
~~~


<a id="compare-a1bac0e229824c727866832ebc016d70"></a>

### [`005334f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005334f0.md) → [`00533500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533500.md) FUN_00533500

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053350c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005334f0.md#insn-0053350c) · [`0053351c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005334f0.md#insn-0053351c)
- 新版 [`0053351c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533500.md#insn-0053351c) · [`0053352c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533500.md#insn-0053352c)

~~~diff
- 0053350c ["INT_ADD", "register:40f0:8", ["const:53350c:8", "const:4:8"]]
- 0053350c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053351c ["INT_ADD", "register:40f0:8", ["const:53351c:8", "const:4:8"]]
+ 0053351c ["CALL", null, ["callee:00c591e0:8"]]
- 0053350c bytes 91961c94
+ 0053351c bytes 31971c94
- 0053351c ["INT_ADD", "register:40f0:8", ["const:53351c:8", "const:4:8"]]
- 0053351c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053352c ["INT_ADD", "register:40f0:8", ["const:53352c:8", "const:4:8"]]
+ 0053352c ["CALL", null, ["callee:00c591e0:8"]]
- 0053351c bytes 8d961c94
+ 0053352c bytes 2d971c94
~~~


<a id="compare-516b21a288a4ca2ad0a882ea9f3dcf16"></a>

### [`00533530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533530.md) → [`00533540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533540.md) FUN_00533540

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053354c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533530.md#insn-0053354c)
- 新版 [`0053355c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533540.md#insn-0053355c)

~~~diff
- 0053354c ["INT_ADD", "register:40f0:8", ["const:53354c:8", "const:4:8"]]
- 0053354c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053355c ["INT_ADD", "register:40f0:8", ["const:53355c:8", "const:4:8"]]
+ 0053355c ["CALL", null, ["callee:00c591e0:8"]]
- 0053354c bytes 81961c94
+ 0053355c bytes 21971c94
~~~


<a id="compare-8f985c122e1023adf1f7d13a0cc391d8"></a>

### [`0053357c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/0053357c.md) → [`0053358c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053358c.md) FUN_0053358c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/0053357c.md#insn-00533598) · [`005335b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/0053357c.md#insn-005335b0)
- 新版 [`005335a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053358c.md#insn-005335a8) · [`005335c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/0053358c.md#insn-005335c0)

~~~diff
- 00533598 ["INT_ADD", "register:40f0:8", ["const:533598:8", "const:4:8"]]
- 00533598 ["CALL", null, ["callee:00c591e0:8"]]
+ 005335a8 ["INT_ADD", "register:40f0:8", ["const:5335a8:8", "const:4:8"]]
+ 005335a8 ["CALL", null, ["callee:00c591e0:8"]]
- 00533598 bytes 6e961c94
+ 005335a8 bytes 0e971c94
- 005335b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005335b0 ["INT_ADD", "register:40f0:8", ["const:5335b0:8", "const:4:8"]]
- 005335b0 ["CALLIND", null, ["register:0:8"]]
+ 005335c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005335c0 ["INT_ADD", "register:40f0:8", ["const:5335c0:8", "const:4:8"]]
+ 005335c0 ["CALLIND", null, ["register:0:8"]]
- 005335b0 bytes 00013fd6
+ 005335c0 bytes 00013fd6
~~~


<a id="compare-4374ed0ae9086bab4611bac8062fcd39"></a>

### [`005335c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005335c4.md) → [`005335d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005335d4.md) FUN_005335d4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5a5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a5b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a840.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005335d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005335c4.md#insn-005335d8) · [`005335f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005335c4.md#insn-005335f0) · [`005335fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005335c4.md#insn-005335fc)
- 新版 [`005335e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005335d4.md#insn-005335e8) · [`00533600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005335d4.md#insn-00533600) · [`0053360c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005335d4.md#insn-0053360c)

~~~diff
- 005335d8 ["INT_ADD", "register:40f0:8", ["const:5335d8:8", "const:4:8"]]
- 005335d8 ["CALL", null, ["callee:00c591c0:8"]]
+ 005335e8 ["INT_ADD", "register:40f0:8", ["const:5335e8:8", "const:4:8"]]
+ 005335e8 ["CALL", null, ["callee:00c591c0:8"]]
- 005335d8 bytes 56961c94
+ 005335e8 bytes f6961c94
- 005335f0 ["COPY", "register:0:8", ["register:4048:8"]]
- 005335f0 ["INT_ADD", "register:40f0:8", ["const:5335f0:8", "const:4:8"]]
- 005335f0 ["CALLIND", null, ["register:0:8"]]
+ 00533600 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00533600 ["INT_ADD", "register:40f0:8", ["const:533600:8", "const:4:8"]]
+ 00533600 ["CALLIND", null, ["register:0:8"]]
- 005335f0 bytes 20013fd6
+ 00533600 bytes 20013fd6
- 005335fc ["INT_ADD", "register:40f0:8", ["const:5335fc:8", "const:4:8"]]
- 005335fc ["CALL", null, ["callee:00c5a840:8"]]
+ 0053360c ["INT_ADD", "register:40f0:8", ["const:53360c:8", "const:4:8"]]
+ 0053360c ["CALL", null, ["callee:00c5a840:8"]]
- 005335fc bytes ed9b1c94
+ 0053360c bytes 8d9c1c94
~~~


<a id="compare-3584270871179b25b05265bfd30abd6f"></a>

### [`00533718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533718.md) → [`00533728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533728.md) FUN_00533728

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5a5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a5a0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5a830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a830.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053373c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533718.md#insn-0053373c) · [`0053374c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533718.md#insn-0053374c) · [`0053375c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533718.md#insn-0053375c)
- 新版 [`0053374c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533728.md#insn-0053374c) · [`0053375c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533728.md#insn-0053375c) · [`0053376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533728.md#insn-0053376c)

~~~diff
- 0053373c ["INT_ADD", "register:40f0:8", ["const:53373c:8", "const:4:8"]]
- 0053373c ["CALL", null, ["callee:00c591c0:8"]]
+ 0053374c ["INT_ADD", "register:40f0:8", ["const:53374c:8", "const:4:8"]]
+ 0053374c ["CALL", null, ["callee:00c591c0:8"]]
- 0053373c bytes fd951c94
+ 0053374c bytes 9d961c94
- 0053374c ["INT_ADD", "register:40f0:8", ["const:53374c:8", "const:4:8"]]
- 0053374c ["CALL", null, ["callee:00c5a830:8"]]
+ 0053375c ["INT_ADD", "register:40f0:8", ["const:53375c:8", "const:4:8"]]
+ 0053375c ["CALL", null, ["callee:00c5a830:8"]]
- 0053374c bytes 959b1c94
+ 0053375c bytes 359c1c94
- 0053375c ["INT_ADD", "register:40f0:8", ["const:53375c:8", "const:4:8"]]
- 0053375c ["CALL", null, ["callee:00c591e0:8"]]
+ 0053376c ["INT_ADD", "register:40f0:8", ["const:53376c:8", "const:4:8"]]
+ 0053376c ["CALL", null, ["callee:00c591e0:8"]]
- 0053375c bytes fd951c94
+ 0053376c bytes 9d961c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4b7d2587951256d8e193341d469547f"></a>

### [`005338dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005338dc.md) → [`005338ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005338ec.md) FUN_005338ec

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/005338dc.md#insn-00533904)
- 新版 [`00533914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/005338ec.md#insn-00533914)

~~~diff
- 00533904 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533904 ["INT_ADD", "register:40f0:8", ["const:533904:8", "const:4:8"]]
- 00533904 ["CALLIND", null, ["register:0:8"]]
+ 00533914 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00533914 ["INT_ADD", "register:40f0:8", ["const:533914:8", "const:4:8"]]
+ 00533914 ["CALLIND", null, ["register:0:8"]]
- 00533904 bytes 20013fd6
+ 00533914 bytes 20013fd6
~~~


<a id="compare-486d20313eb129392be7dd2040ffbec1"></a>

### [`00533918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533918.md) → [`00533928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533928.md) FUN_00533928

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5a5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a5c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a850.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053392c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533918.md#insn-0053392c) · [`00533944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533918.md#insn-00533944) · [`00533954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533918.md#insn-00533954)
- 新版 [`0053393c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533928.md#insn-0053393c) · [`00533954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533928.md#insn-00533954) · [`00533964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533928.md#insn-00533964)

~~~diff
- 0053392c ["INT_ADD", "register:40f0:8", ["const:53392c:8", "const:4:8"]]
- 0053392c ["CALL", null, ["callee:00c591c0:8"]]
+ 0053393c ["INT_ADD", "register:40f0:8", ["const:53393c:8", "const:4:8"]]
+ 0053393c ["CALL", null, ["callee:00c591c0:8"]]
- 0053392c bytes 81951c94
+ 0053393c bytes 21961c94
- 00533944 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533944 ["INT_ADD", "register:40f0:8", ["const:533944:8", "const:4:8"]]
- 00533944 ["CALLIND", null, ["register:0:8"]]
+ 00533954 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00533954 ["INT_ADD", "register:40f0:8", ["const:533954:8", "const:4:8"]]
+ 00533954 ["CALLIND", null, ["register:0:8"]]
- 00533944 bytes 20013fd6
+ 00533954 bytes 20013fd6
- 00533954 ["INT_ADD", "register:40f0:8", ["const:533954:8", "const:4:8"]]
- 00533954 ["CALL", null, ["callee:00c5a850:8"]]
+ 00533964 ["INT_ADD", "register:40f0:8", ["const:533964:8", "const:4:8"]]
+ 00533964 ["CALL", null, ["callee:00c5a850:8"]]
- 00533954 bytes 1b9b1c94
+ 00533964 bytes bb9b1c94
~~~


<a id="compare-bad1bed84c926baae3ce78e0bb1ef3ab"></a>

### [`00533a58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533a58.md) → [`00533a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533a68.md) FUN_00533a68

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5a5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a5d0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5a860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a860.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533a58.md#insn-00533a6c) · [`00533a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533a58.md#insn-00533a84) · [`00533a94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533a58.md#insn-00533a94)
- 新版 [`00533a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533a68.md#insn-00533a7c) · [`00533a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533a68.md#insn-00533a94) · [`00533aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533a68.md#insn-00533aa4)

~~~diff
- 00533a6c ["INT_ADD", "register:40f0:8", ["const:533a6c:8", "const:4:8"]]
- 00533a6c ["CALL", null, ["callee:00c591c0:8"]]
+ 00533a7c ["INT_ADD", "register:40f0:8", ["const:533a7c:8", "const:4:8"]]
+ 00533a7c ["CALL", null, ["callee:00c591c0:8"]]
- 00533a6c bytes 31951c94
+ 00533a7c bytes d1951c94
- 00533a84 ["COPY", "register:0:8", ["register:4048:8"]]
- 00533a84 ["INT_ADD", "register:40f0:8", ["const:533a84:8", "const:4:8"]]
- 00533a84 ["CALLIND", null, ["register:0:8"]]
+ 00533a94 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00533a94 ["INT_ADD", "register:40f0:8", ["const:533a94:8", "const:4:8"]]
+ 00533a94 ["CALLIND", null, ["register:0:8"]]
- 00533a84 bytes 20013fd6
+ 00533a94 bytes 20013fd6
- 00533a94 ["INT_ADD", "register:40f0:8", ["const:533a94:8", "const:4:8"]]
- 00533a94 ["CALL", null, ["callee:00c5a860:8"]]
+ 00533aa4 ["INT_ADD", "register:40f0:8", ["const:533aa4:8", "const:4:8"]]
+ 00533aa4 ["CALL", null, ["callee:00c5a860:8"]]
- 00533a94 bytes cf9a1c94
+ 00533aa4 bytes 6f9b1c94
~~~


<a id="compare-3dc80a6ddbc01521a83de4c7916797e9"></a>

### [`00533b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533b98.md) → [`00533ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533ba8.md) FUN_00533ba8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00533acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533acc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00533adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533adc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533b98.md#insn-00533ba8)
- 新版 [`00533bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533ba8.md#insn-00533bb8)

~~~diff
- 00533ba8 ["INT_ADD", "register:40f0:8", ["const:533ba8:8", "const:4:8"]]
- 00533ba8 ["CALL", null, ["callee:00533adc:8"]]
+ 00533bb8 ["INT_ADD", "register:40f0:8", ["const:533bb8:8", "const:4:8"]]
+ 00533bb8 ["CALL", null, ["callee:00533adc:8"]]
- 00533ba8 bytes c9ffff97
+ 00533bb8 bytes c9ffff97
~~~


<a id="compare-8a52300d25f2a9f1c29aa54b5dcec098"></a>

### [`00533e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533e20.md) → [`00533e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e30.md) FUN_00533e30

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00533d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533d04.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00533d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533d14.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533e20.md#insn-00533e30)
- 新版 [`00533e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e30.md#insn-00533e40)

~~~diff
- 00533e30 ["INT_ADD", "register:40f0:8", ["const:533e30:8", "const:4:8"]]
- 00533e30 ["CALL", null, ["callee:00533d14:8"]]
+ 00533e40 ["INT_ADD", "register:40f0:8", ["const:533e40:8", "const:4:8"]]
+ 00533e40 ["CALL", null, ["callee:00533d14:8"]]
- 00533e30 bytes b5ffff97
+ 00533e40 bytes b5ffff97
~~~


<a id="compare-b332d59092adf71c6e07fdf93e351dc6"></a>

### [`00533e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533e4c.md) → [`00533e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e5c.md) FUN_00533e5c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00533d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533d04.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00533d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533d14.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00533e60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00533/00533e4c.md#insn-00533e60)
- 新版 [`00533e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00533/00533e5c.md#insn-00533e70)

~~~diff
- 00533e60 ["INT_ADD", "register:40f0:8", ["const:533e60:8", "const:4:8"]]
- 00533e60 ["CALL", null, ["callee:00533d14:8"]]
+ 00533e70 ["INT_ADD", "register:40f0:8", ["const:533e70:8", "const:4:8"]]
+ 00533e70 ["CALL", null, ["callee:00533d14:8"]]
- 00533e60 bytes a9ffff97
+ 00533e70 bytes a9ffff97
~~~


<a id="compare-b7de13c134c9630359cd3880d5bd60cc"></a>

### [`005349d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/005349d4.md) → [`005349e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349e4.md) FUN_005349e4

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00534a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/005349d4.md#insn-00534a20) · [`00534a34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/005349d4.md#insn-00534a34) · [`00534a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/005349d4.md#insn-00534a3c)
- 新版 [`00534a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349e4.md#insn-00534a30) · [`00534a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349e4.md#insn-00534a44) · [`00534a4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/005349e4.md#insn-00534a4c)

~~~diff
- 00534a20 ["INT_ADD", "register:40f0:8", ["const:534a20:8", "const:4:8"]]
- 00534a20 ["CALL", null, ["callee:00c55020:8"]]
+ 00534a30 ["INT_ADD", "register:40f0:8", ["const:534a30:8", "const:4:8"]]
+ 00534a30 ["CALL", null, ["callee:00c55020:8"]]
- 00534a20 bytes dc801c94
+ 00534a30 bytes 7c811c94
- 00534a34 ["COPY", "register:0:8", ["register:4040:8"]]
- 00534a34 ["INT_ADD", "register:40f0:8", ["const:534a34:8", "const:4:8"]]
- 00534a34 ["CALLIND", null, ["register:0:8"]]
+ 00534a44 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00534a44 ["INT_ADD", "register:40f0:8", ["const:534a44:8", "const:4:8"]]
+ 00534a44 ["CALLIND", null, ["register:0:8"]]
- 00534a34 bytes 00013fd6
+ 00534a44 bytes 00013fd6
- 00534a3c ["INT_ADD", "register:40f0:8", ["const:534a3c:8", "const:4:8"]]
- 00534a3c ["CALL", null, ["callee:00c591b0:8"]]
+ 00534a4c ["INT_ADD", "register:40f0:8", ["const:534a4c:8", "const:4:8"]]
+ 00534a4c ["CALL", null, ["callee:00c591b0:8"]]
- 00534a3c bytes 39911c94
+ 00534a4c bytes d9911c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7be16cd6b213684c7f2626a02ae78eb7"></a>

### [`00534acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/00534acc.md) → [`00534adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534adc.md) FUN_00534adc

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00534ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/00534acc.md#insn-00534ae8) · [`00534b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/00534acc.md#insn-00534b08)
- 新版 [`00534af8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534adc.md#insn-00534af8) · [`00534b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534adc.md#insn-00534b18)

~~~diff
- 00534ae8 ["INT_ADD", "register:40f0:8", ["const:534ae8:8", "const:4:8"]]
- 00534ae8 ["CALL", null, ["callee:00c55020:8"]]
+ 00534af8 ["INT_ADD", "register:40f0:8", ["const:534af8:8", "const:4:8"]]
+ 00534af8 ["CALL", null, ["callee:00c55020:8"]]
- 00534ae8 bytes aa801c94
+ 00534af8 bytes 4a811c94
- 00534b08 ["COPY", "register:0:8", ["register:4040:8"]]
- 00534b08 ["INT_ADD", "register:40f0:8", ["const:534b08:8", "const:4:8"]]
- 00534b08 ["CALLIND", null, ["register:0:8"]]
+ 00534b18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00534b18 ["INT_ADD", "register:40f0:8", ["const:534b18:8", "const:4:8"]]
+ 00534b18 ["CALLIND", null, ["register:0:8"]]
- 00534b08 bytes 00013fd6
+ 00534b18 bytes 00013fd6
~~~


<a id="compare-4998f13974e31229c888e0ddccd20b5f"></a>

### [`00534b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/00534b1c.md) → [`00534b2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b2c.md) FUN_00534b2c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00534b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/00534b1c.md#insn-00534b3c) · [`00534b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/00534b1c.md#insn-00534b50) · [`00534b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00534/00534b1c.md#insn-00534b58)
- 新版 [`00534b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b2c.md#insn-00534b4c) · [`00534b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b2c.md#insn-00534b60) · [`00534b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00534/00534b2c.md#insn-00534b68)

~~~diff
- 00534b3c ["INT_ADD", "register:40f0:8", ["const:534b3c:8", "const:4:8"]]
- 00534b3c ["CALL", null, ["callee:00c55020:8"]]
+ 00534b4c ["INT_ADD", "register:40f0:8", ["const:534b4c:8", "const:4:8"]]
+ 00534b4c ["CALL", null, ["callee:00c55020:8"]]
- 00534b3c bytes 95801c94
+ 00534b4c bytes 35811c94
- 00534b50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00534b50 ["INT_ADD", "register:40f0:8", ["const:534b50:8", "const:4:8"]]
- 00534b50 ["CALLIND", null, ["register:0:8"]]
+ 00534b60 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00534b60 ["INT_ADD", "register:40f0:8", ["const:534b60:8", "const:4:8"]]
+ 00534b60 ["CALLIND", null, ["register:0:8"]]
- 00534b50 bytes 00013fd6
+ 00534b60 bytes 00013fd6
- 00534b58 ["INT_ADD", "register:40f0:8", ["const:534b58:8", "const:4:8"]]
- 00534b58 ["CALL", null, ["callee:00c591b0:8"]]
+ 00534b68 ["INT_ADD", "register:40f0:8", ["const:534b68:8", "const:4:8"]]
+ 00534b68 ["CALL", null, ["callee:00c591b0:8"]]
- 00534b58 bytes f2901c94
+ 00534b68 bytes 92911c94
~~~


<a id="compare-6af355b10a99c60ed2212eb63a8e2693"></a>

### [`00535408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535408.md) → [`00535418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535418.md) FUN_00535418

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053542c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535408.md#insn-0053542c)
- 新版 [`0053543c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535418.md#insn-0053543c)

~~~diff
- 0053542c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053542c ["INT_ADD", "register:40f0:8", ["const:53542c:8", "const:4:8"]]
- 0053542c ["CALLIND", null, ["register:0:8"]]
+ 0053543c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053543c ["INT_ADD", "register:40f0:8", ["const:53543c:8", "const:4:8"]]
+ 0053543c ["CALLIND", null, ["register:0:8"]]
- 0053542c bytes 00013fd6
+ 0053543c bytes 00013fd6
~~~


<a id="compare-ff67d5cffa993626e56e7abcf5ecadca"></a>

### [`00535440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535440.md) → [`00535450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535450.md) FUN_00535450

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00535464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535440.md#insn-00535464) · [`0053546c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535440.md#insn-0053546c)
- 新版 [`00535474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535450.md#insn-00535474) · [`0053547c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535450.md#insn-0053547c)

~~~diff
- 00535464 ["COPY", "register:0:8", ["register:4040:8"]]
- 00535464 ["INT_ADD", "register:40f0:8", ["const:535464:8", "const:4:8"]]
- 00535464 ["CALLIND", null, ["register:0:8"]]
+ 00535474 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00535474 ["INT_ADD", "register:40f0:8", ["const:535474:8", "const:4:8"]]
+ 00535474 ["CALLIND", null, ["register:0:8"]]
- 00535464 bytes 00013fd6
+ 00535474 bytes 00013fd6
- 0053546c ["INT_ADD", "register:40f0:8", ["const:53546c:8", "const:4:8"]]
- 0053546c ["CALL", null, ["callee:00c59190:8"]]
+ 0053547c ["INT_ADD", "register:40f0:8", ["const:53547c:8", "const:4:8"]]
+ 0053547c ["CALL", null, ["callee:00c59190:8"]]
- 0053546c bytes a58e1c94
+ 0053547c bytes 458f1c94
~~~


<a id="compare-e61f40440e90203854ac8d2f8214163d"></a>

### [`00535480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535480.md) → [`00535490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535490.md) FUN_00535490

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005354a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535480.md#insn-005354a0) · [`005354b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535480.md#insn-005354b8)
- 新版 [`005354b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535490.md#insn-005354b0) · [`005354c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535490.md#insn-005354c8)

~~~diff
- 005354a0 ["INT_ADD", "register:40f0:8", ["const:5354a0:8", "const:4:8"]]
- 005354a0 ["CALL", null, ["callee:00c59410:8"]]
+ 005354b0 ["INT_ADD", "register:40f0:8", ["const:5354b0:8", "const:4:8"]]
+ 005354b0 ["CALL", null, ["callee:00c59410:8"]]
- 005354a0 bytes 388f1c94
+ 005354b0 bytes d88f1c94
- 005354b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 005354b8 ["INT_ADD", "register:40f0:8", ["const:5354b8:8", "const:4:8"]]
- 005354b8 ["CALLIND", null, ["register:0:8"]]
+ 005354c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005354c8 ["INT_ADD", "register:40f0:8", ["const:5354c8:8", "const:4:8"]]
+ 005354c8 ["CALLIND", null, ["register:0:8"]]
- 005354b8 bytes 00013fd6
+ 005354c8 bytes 00013fd6
~~~


<a id="compare-c5f2549fc40b85322f587b07ba5f4974"></a>

### [`005354e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/005354e4.md) → [`005354f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005354f4.md) FUN_005354f4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00535504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/005354e4.md#insn-00535504) · [`0053551c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/005354e4.md#insn-0053551c)
- 新版 [`00535514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005354f4.md#insn-00535514) · [`0053552c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005354f4.md#insn-0053552c)

~~~diff
- 00535504 ["INT_ADD", "register:40f0:8", ["const:535504:8", "const:4:8"]]
- 00535504 ["CALL", null, ["callee:00c59410:8"]]
+ 00535514 ["INT_ADD", "register:40f0:8", ["const:535514:8", "const:4:8"]]
+ 00535514 ["CALL", null, ["callee:00c59410:8"]]
- 00535504 bytes 1f8f1c94
+ 00535514 bytes bf8f1c94
- 0053551c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053551c ["INT_ADD", "register:40f0:8", ["const:53551c:8", "const:4:8"]]
- 0053551c ["CALLIND", null, ["register:0:8"]]
+ 0053552c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053552c ["INT_ADD", "register:40f0:8", ["const:53552c:8", "const:4:8"]]
+ 0053552c ["CALLIND", null, ["register:0:8"]]
- 0053551c bytes 00013fd6
+ 0053552c bytes 00013fd6
~~~


<a id="compare-5e077fb5956b1196f39ba2f2dcf7195a"></a>

### [`00535548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535548.md) → [`00535558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535558.md) FUN_00535558

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00535560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535548.md#insn-00535560) · [`00535574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535548.md#insn-00535574)
- 新版 [`00535570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535558.md#insn-00535570) · [`00535584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535558.md#insn-00535584)

~~~diff
- 00535560 ["INT_ADD", "register:40f0:8", ["const:535560:8", "const:4:8"]]
- 00535560 ["CALL", null, ["callee:00c59410:8"]]
+ 00535570 ["INT_ADD", "register:40f0:8", ["const:535570:8", "const:4:8"]]
+ 00535570 ["CALL", null, ["callee:00c59410:8"]]
- 00535560 bytes 088f1c94
+ 00535570 bytes a88f1c94
- 00535574 ["COPY", "register:0:8", ["register:4048:8"]]
- 00535574 ["INT_ADD", "register:40f0:8", ["const:535574:8", "const:4:8"]]
- 00535574 ["CALLIND", null, ["register:0:8"]]
+ 00535584 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00535584 ["INT_ADD", "register:40f0:8", ["const:535584:8", "const:4:8"]]
+ 00535584 ["CALLIND", null, ["register:0:8"]]
- 00535574 bytes 20013fd6
+ 00535584 bytes 20013fd6
~~~


<a id="compare-10aa06ba1c12ebb20df2db9babda20c9"></a>

### [`0053559c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/0053559c.md) → [`005355ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355ac.md) FUN_005355ac

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005355b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/0053559c.md#insn-005355b0) · [`005355c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/0053559c.md#insn-005355c0)
- 新版 [`005355c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355ac.md#insn-005355c0) · [`005355d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355ac.md#insn-005355d0)

~~~diff
- 005355b0 ["INT_ADD", "register:40f0:8", ["const:5355b0:8", "const:4:8"]]
- 005355b0 ["CALL", null, ["callee:00c59410:8"]]
+ 005355c0 ["INT_ADD", "register:40f0:8", ["const:5355c0:8", "const:4:8"]]
+ 005355c0 ["CALL", null, ["callee:00c59410:8"]]
- 005355b0 bytes f48e1c94
+ 005355c0 bytes 948f1c94
- 005355c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 005355c0 ["INT_ADD", "register:40f0:8", ["const:5355c0:8", "const:4:8"]]
- 005355c0 ["CALLIND", null, ["register:0:8"]]
+ 005355d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 005355d0 ["INT_ADD", "register:40f0:8", ["const:5355d0:8", "const:4:8"]]
+ 005355d0 ["CALLIND", null, ["register:0:8"]]
- 005355c0 bytes 00013fd6
+ 005355d0 bytes 00013fd6
~~~


<a id="compare-b7c55006d5d1abaf8627a14424505612"></a>

### [`005355e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/005355e8.md) → [`005355f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355f8.md) FUN_005355f8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005355fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/005355e8.md#insn-005355fc) · [`0053560c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/005355e8.md#insn-0053560c) · [`00535618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/005355e8.md#insn-00535618)
- 新版 [`0053560c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355f8.md#insn-0053560c) · [`0053561c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355f8.md#insn-0053561c) · [`00535628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/005355f8.md#insn-00535628)

~~~diff
- 005355fc ["INT_ADD", "register:40f0:8", ["const:5355fc:8", "const:4:8"]]
- 005355fc ["CALL", null, ["callee:00c59410:8"]]
+ 0053560c ["INT_ADD", "register:40f0:8", ["const:53560c:8", "const:4:8"]]
+ 0053560c ["CALL", null, ["callee:00c59410:8"]]
- 005355fc bytes e18e1c94
+ 0053560c bytes 818f1c94
- 0053560c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053560c ["INT_ADD", "register:40f0:8", ["const:53560c:8", "const:4:8"]]
- 0053560c ["CALLIND", null, ["register:0:8"]]
+ 0053561c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053561c ["INT_ADD", "register:40f0:8", ["const:53561c:8", "const:4:8"]]
+ 0053561c ["CALLIND", null, ["register:0:8"]]
- 0053560c bytes 00013fd6
+ 0053561c bytes 00013fd6
- 00535618 ["INT_ADD", "register:40f0:8", ["const:535618:8", "const:4:8"]]
- 00535618 ["CALL", null, ["callee:00c59420:8"]]
+ 00535628 ["INT_ADD", "register:40f0:8", ["const:535628:8", "const:4:8"]]
+ 00535628 ["CALL", null, ["callee:00c59420:8"]]
- 00535618 bytes de8e1c94
+ 00535628 bytes 7e8f1c94
~~~


<a id="compare-df4e1f231d178736dc08de1aa13ce46b"></a>

### [`00535640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535640.md) → [`00535650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535650.md) FUN_00535650

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00535664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535640.md#insn-00535664) · [`00535680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535640.md#insn-00535680) · [`0053568c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00535/00535640.md#insn-0053568c)
- 新版 [`00535674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535650.md#insn-00535674) · [`00535690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535650.md#insn-00535690) · [`0053569c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00535/00535650.md#insn-0053569c)

~~~diff
- 00535664 ["INT_ADD", "register:40f0:8", ["const:535664:8", "const:4:8"]]
- 00535664 ["CALL", null, ["callee:00c59410:8"]]
+ 00535674 ["INT_ADD", "register:40f0:8", ["const:535674:8", "const:4:8"]]
+ 00535674 ["CALL", null, ["callee:00c59410:8"]]
- 00535664 bytes c78e1c94
+ 00535674 bytes 678f1c94
- 00535680 ["COPY", "register:0:8", ["register:4040:8"]]
- 00535680 ["INT_ADD", "register:40f0:8", ["const:535680:8", "const:4:8"]]
- 00535680 ["CALLIND", null, ["register:0:8"]]
+ 00535690 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00535690 ["INT_ADD", "register:40f0:8", ["const:535690:8", "const:4:8"]]
+ 00535690 ["CALLIND", null, ["register:0:8"]]
- 00535680 bytes 00013fd6
+ 00535690 bytes 00013fd6
- 0053568c ["INT_ADD", "register:40f0:8", ["const:53568c:8", "const:4:8"]]
- 0053568c ["CALL", null, ["callee:00c59420:8"]]
+ 0053569c ["INT_ADD", "register:40f0:8", ["const:53569c:8", "const:4:8"]]
+ 0053569c ["CALL", null, ["callee:00c59420:8"]]
- 0053568c bytes c18e1c94
+ 0053569c bytes 618f1c94
~~~


<a id="compare-4602f3f99386d69444dfe274b54b0e98"></a>

### [`00536704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/00536704.md) → [`00536714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536714.md) FUN_00536714

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053672c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/00536704.md#insn-0053672c)
- 新版 [`0053673c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536714.md#insn-0053673c)

~~~diff
- 0053672c ["COPY", "register:0:8", ["register:4048:8"]]
- 0053672c ["INT_ADD", "register:40f0:8", ["const:53672c:8", "const:4:8"]]
- 0053672c ["CALLIND", null, ["register:0:8"]]
+ 0053673c ["COPY", "register:0:8", ["register:4048:8"]]
+ 0053673c ["INT_ADD", "register:40f0:8", ["const:53673c:8", "const:4:8"]]
+ 0053673c ["CALLIND", null, ["register:0:8"]]
- 0053672c bytes 20013fd6
+ 0053673c bytes 20013fd6
~~~


<a id="compare-731eccf51305a2995c665f5ff6d7d45b"></a>

### [`00536c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/00536c3c.md) → [`00536c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536c4c.md) FUN_00536c4c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004ebfcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004eb/004ebfcc.md) · 呼出先 4件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md)
- 新版 呼出元 1件 [`004ebfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004eb/004ebfdc.md) · 呼出先 4件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00536c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/00536c3c.md#insn-00536c60) · [`00536ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/00536c3c.md#insn-00536ca8) · [`00536cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00536/00536c3c.md#insn-00536cc8)
- 新版 [`00536c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536c4c.md#insn-00536c70) · [`00536cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536c4c.md#insn-00536cb8) · [`00536cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00536/00536c4c.md#insn-00536cd8)

~~~diff
- 00536c60 ["INT_ADD", "register:40f0:8", ["const:536c60:8", "const:4:8"]]
- 00536c60 ["CALL", null, ["callee:00c59310:8"]]
+ 00536c70 ["INT_ADD", "register:40f0:8", ["const:536c70:8", "const:4:8"]]
+ 00536c70 ["CALL", null, ["callee:00c59310:8"]]
- 00536c60 bytes 08891c94
+ 00536c70 bytes a8891c94
- 00536ca8 ["INT_ADD", "register:40f0:8", ["const:536ca8:8", "const:4:8"]]
- 00536ca8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00536cb8 ["INT_ADD", "register:40f0:8", ["const:536cb8:8", "const:4:8"]]
+ 00536cb8 ["CALL", null, ["callee:00c591c0:8"]]
- 00536ca8 bytes a2881c94
+ 00536cb8 bytes 42891c94
- 00536cc8 ["INT_ADD", "register:40f0:8", ["const:536cc8:8", "const:4:8"]]
- 00536cc8 ["CALL", null, ["callee:00c59270:8"]]
+ 00536cd8 ["INT_ADD", "register:40f0:8", ["const:536cd8:8", "const:4:8"]]
+ 00536cd8 ["CALL", null, ["callee:00c59270:8"]]
- 00536cc8 bytes c6881c94
+ 00536cd8 bytes 66891c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-666ce84482f704161f35cdc9fc873f55"></a>

### [`00537d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00537/00537d20.md) → [`00537d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537d30.md) FUN_00537d30

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5a390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a390.md) [`00c5a3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a3a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5a620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a620.md) [`00c5a630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a630.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00537d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00537/00537d20.md#insn-00537d38)
- 新版 [`00537d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537d30.md#insn-00537d48)

~~~diff
- 00537d38 ["INT_ADD", "register:40f0:8", ["const:537d38:8", "const:4:8"]]
- 00537d38 ["CALL", null, ["callee:00c5a620:8"]]
+ 00537d48 ["INT_ADD", "register:40f0:8", ["const:537d48:8", "const:4:8"]]
+ 00537d48 ["CALL", null, ["callee:00c5a620:8"]]
- 00537d38 bytes 96891c94
+ 00537d48 bytes 368a1c94
~~~


<a id="compare-ba393d88c1d68f0cba98a3835ff62a79"></a>

### [`00538f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00538/00538f60.md) → [`00538f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538f70.md) FUN_00538f70

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00538dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00538/00538dec.md) [`005392fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/005392fc.md) · 呼出先 6件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 2件 [`00538dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538dfc.md) [`0053930c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053930c.md) · 呼出先 6件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00538f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00538/00538f60.md#insn-00538f8c) · [`00538fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00538/00538f60.md#insn-00538fa4) · [`00539008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00538/00538f60.md#insn-00539008)
- 新版 [`00538f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538f70.md#insn-00538f9c) · [`00538fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538f70.md#insn-00538fb4) · [`00539018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538f70.md#insn-00539018)

~~~diff
- 00538f8c ["INT_ADD", "register:40f0:8", ["const:538f8c:8", "const:4:8"]]
- 00538f8c ["CALL", null, ["callee:00c59410:8"]]
+ 00538f9c ["INT_ADD", "register:40f0:8", ["const:538f9c:8", "const:4:8"]]
+ 00538f9c ["CALL", null, ["callee:00c59410:8"]]
- 00538f8c bytes 7d801c94
+ 00538f9c bytes 1d811c94
- 00538fa4 ["INT_ADD", "register:40f0:8", ["const:538fa4:8", "const:4:8"]]
- 00538fa4 ["CALL", null, ["callee:00c59620:8"]]
+ 00538fb4 ["INT_ADD", "register:40f0:8", ["const:538fb4:8", "const:4:8"]]
+ 00538fb4 ["CALL", null, ["callee:00c59620:8"]]
- 00538fa4 bytes fb801c94
+ 00538fb4 bytes 9b811c94
- 00539008 ["INT_ADD", "register:40f0:8", ["const:539008:8", "const:4:8"]]
- 00539008 ["CALL", null, ["callee:00c596b0:8"]]
+ 00539018 ["INT_ADD", "register:40f0:8", ["const:539018:8", "const:4:8"]]
+ 00539018 ["CALL", null, ["callee:00c596b0:8"]]
- 00539008 bytes 06811c94
+ 00539018 bytes a6811c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2ea7ed1aab4a0d6b6dbc4b709d5ce928"></a>

### [`00539078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539078.md) → [`00539088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539088.md) FUN_00539088

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00538b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00538/00538b0c.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c591d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 1件 [`00538b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00538/00538b1c.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`005390a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539078.md#insn-005390a0) · [`005390b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539078.md#insn-005390b0) · [`005390cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539078.md#insn-005390cc)
- 新版 [`005390b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539088.md#insn-005390b0) · [`005390c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539088.md#insn-005390c0) · [`005390dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539088.md#insn-005390dc)

~~~diff
- 005390a0 ["INT_ADD", "register:40f0:8", ["const:5390a0:8", "const:4:8"]]
- 005390a0 ["CALL", null, ["callee:00c59460:8"]]
+ 005390b0 ["INT_ADD", "register:40f0:8", ["const:5390b0:8", "const:4:8"]]
+ 005390b0 ["CALL", null, ["callee:00c59460:8"]]
- 005390a0 bytes 4c801c94
+ 005390b0 bytes ec801c94
- 005390b0 ["INT_ADD", "register:40f0:8", ["const:5390b0:8", "const:4:8"]]
- 005390b0 ["CALL", null, ["callee:00c59470:8"]]
+ 005390c0 ["INT_ADD", "register:40f0:8", ["const:5390c0:8", "const:4:8"]]
+ 005390c0 ["CALL", null, ["callee:00c59470:8"]]
- 005390b0 bytes 4c801c94
+ 005390c0 bytes ec801c94
- 005390cc ["COPY", "register:0:8", ["register:4040:8"]]
- 005390cc ["INT_ADD", "register:40f0:8", ["const:5390cc:8", "const:4:8"]]
- 005390cc ["CALLIND", null, ["register:0:8"]]
+ 005390dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 005390dc ["INT_ADD", "register:40f0:8", ["const:5390dc:8", "const:4:8"]]
+ 005390dc ["CALLIND", null, ["register:0:8"]]
- 005390cc bytes 00013fd6
+ 005390dc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d4c9ae1703282885a98fa2f130b9c10"></a>

### [`00539144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539144.md) → [`00539154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539154.md) FUN_00539154

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053916c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539144.md#insn-0053916c) · [`00539174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539144.md#insn-00539174)
- 新版 [`0053917c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539154.md#insn-0053917c) · [`00539184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539154.md#insn-00539184)

~~~diff
- 0053916c ["INT_ADD", "register:40f0:8", ["const:53916c:8", "const:4:8"]]
- 0053916c ["CALL", null, ["callee:00c59480:8"]]
+ 0053917c ["INT_ADD", "register:40f0:8", ["const:53917c:8", "const:4:8"]]
+ 0053917c ["CALL", null, ["callee:00c59480:8"]]
- 0053916c bytes 21801c94
+ 0053917c bytes c1801c94
- 00539174 ["INT_ADD", "register:40f0:8", ["const:539174:8", "const:4:8"]]
- 00539174 ["CALL", null, ["callee:00c591e0:8"]]
+ 00539184 ["INT_ADD", "register:40f0:8", ["const:539184:8", "const:4:8"]]
+ 00539184 ["CALL", null, ["callee:00c591e0:8"]]
- 00539174 bytes 777f1c94
+ 00539184 bytes 17801c94
~~~


<a id="compare-9346455b344fe11175851aa342340461"></a>

### [`0053940c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/0053940c.md) → [`0053941c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053941c.md) FUN_0053941c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00537ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00537/00537ef8.md) · 呼出先 8件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 1件 [`00537f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00537/00537f08.md) · 呼出先 8件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00539448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/0053940c.md#insn-00539448) · [`00539454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/0053940c.md#insn-00539454) · [`00539468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/0053940c.md#insn-00539468)
- 新版 [`00539458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053941c.md#insn-00539458) · [`00539464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053941c.md#insn-00539464) · [`00539478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/0053941c.md#insn-00539478)

~~~diff
- 00539448 ["INT_ADD", "register:40f0:8", ["const:539448:8", "const:4:8"]]
- 00539448 ["CALL", null, ["callee:00c59410:8"]]
+ 00539458 ["INT_ADD", "register:40f0:8", ["const:539458:8", "const:4:8"]]
+ 00539458 ["CALL", null, ["callee:00c59410:8"]]
- 00539448 bytes 4e7f1c94
+ 00539458 bytes ee7f1c94
- 00539454 ["INT_ADD", "register:40f0:8", ["const:539454:8", "const:4:8"]]
- 00539454 ["CALL", null, ["callee:00c597d0:8"]]
+ 00539464 ["INT_ADD", "register:40f0:8", ["const:539464:8", "const:4:8"]]
+ 00539464 ["CALL", null, ["callee:00c597d0:8"]]
- 00539454 bytes 3b801c94
+ 00539464 bytes db801c94
- 00539468 ["INT_ADD", "register:40f0:8", ["const:539468:8", "const:4:8"]]
- 00539468 ["CALL", null, ["callee:00c59620:8"]]
+ 00539478 ["INT_ADD", "register:40f0:8", ["const:539478:8", "const:4:8"]]
+ 00539478 ["CALL", null, ["callee:00c59620:8"]]
- 00539468 bytes ca7f1c94
+ 00539478 bytes 6a801c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3abb10b36346b8c173672dbf4c9eadd7"></a>

### [`00539d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539d74.md) → [`00539d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539d84.md) FUN_00539d84

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5a870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a870.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00539d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00539/00539d74.md#insn-00539d88)
- 新版 [`00539d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00539/00539d84.md#insn-00539d98)

~~~diff
- 00539d88 ["INT_ADD", "register:40f0:8", ["const:539d88:8", "const:4:8"]]
- 00539d88 ["CALL", null, ["callee:00c5ab00:8"]]
+ 00539d98 ["INT_ADD", "register:40f0:8", ["const:539d98:8", "const:4:8"]]
+ 00539d98 ["CALL", null, ["callee:00c5ab00:8"]]
- 00539d88 bytes ba821c94
+ 00539d98 bytes 5a831c94
~~~


<a id="compare-e6d2c372226a72115d8d98f261ec0f8c"></a>

### [`0053a1c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a1c8.md) → [`0053a1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a1d8.md) FUN_0053a1d8

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053a20c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a1c8.md#insn-0053a20c) · [`0053a23c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a1c8.md#insn-0053a23c) · [`0053a270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a1c8.md#insn-0053a270)
- 新版 [`0053a21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a1d8.md#insn-0053a21c) · [`0053a24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a1d8.md#insn-0053a24c) · [`0053a280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a1d8.md#insn-0053a280)

~~~diff
- 0053a20c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053a20c ["INT_ADD", "register:40f0:8", ["const:53a20c:8", "const:4:8"]]
- 0053a20c ["CALLIND", null, ["register:0:8"]]
+ 0053a21c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053a21c ["INT_ADD", "register:40f0:8", ["const:53a21c:8", "const:4:8"]]
+ 0053a21c ["CALLIND", null, ["register:0:8"]]
- 0053a20c bytes 00013fd6
+ 0053a21c bytes 00013fd6
- 0053a23c ["COPY", "register:0:8", ["register:4040:8"]]
- 0053a23c ["INT_ADD", "register:40f0:8", ["const:53a23c:8", "const:4:8"]]
- 0053a23c ["CALLIND", null, ["register:0:8"]]
+ 0053a24c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053a24c ["INT_ADD", "register:40f0:8", ["const:53a24c:8", "const:4:8"]]
+ 0053a24c ["CALLIND", null, ["register:0:8"]]
- 0053a23c bytes 00013fd6
+ 0053a24c bytes 00013fd6
- 0053a270 ["INT_ADD", "register:40f0:8", ["const:53a270:8", "const:4:8"]]
- 0053a270 ["CALL", null, ["callee:0045a0e4:8"]]
+ 0053a280 ["INT_ADD", "register:40f0:8", ["const:53a280:8", "const:4:8"]]
+ 0053a280 ["CALL", null, ["callee:0045a0e4:8"]]
- 0053a270 bytes 997ffc97
+ 0053a280 bytes 997ffc97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7eec988fdff9c6483fefd1105f2c5e23"></a>

### [`0053a27c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a27c.md) → [`0053a28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md) FUN_0053a28c

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004fc25c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc25c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`004fc26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053a318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a27c.md#insn-0053a318) · [`0053a364`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a27c.md#insn-0053a364) · [`0053a3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a27c.md#insn-0053a3b0)
- 新版 [`0053a328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md#insn-0053a328) · [`0053a374`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md#insn-0053a374) · [`0053a3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a28c.md#insn-0053a3c0)

~~~diff
- 0053a318 ["INT_ADD", "register:40f0:8", ["const:53a318:8", "const:4:8"]]
- 0053a318 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053a328 ["INT_ADD", "register:40f0:8", ["const:53a328:8", "const:4:8"]]
+ 0053a328 ["CALL", null, ["callee:00c591e0:8"]]
- 0053a318 bytes 0e7b1c94
+ 0053a328 bytes ae7b1c94
- 0053a364 ["INT_ADD", "register:40f0:8", ["const:53a364:8", "const:4:8"]]
- 0053a364 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053a374 ["INT_ADD", "register:40f0:8", ["const:53a374:8", "const:4:8"]]
+ 0053a374 ["CALL", null, ["callee:00c591e0:8"]]
- 0053a364 bytes fb7a1c94
+ 0053a374 bytes 9b7b1c94
- 0053a3b0 ["INT_ADD", "register:40f0:8", ["const:53a3b0:8", "const:4:8"]]
- 0053a3b0 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053a3c0 ["INT_ADD", "register:40f0:8", ["const:53a3c0:8", "const:4:8"]]
+ 0053a3c0 ["CALL", null, ["callee:00c591e0:8"]]
- 0053a3b0 bytes e87a1c94
+ 0053a3c0 bytes 887b1c94
~~~


<a id="compare-f140e2dfcd41a4fda9e333a2ed4d967c"></a>

### [`0053a414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a414.md) → [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md) FUN_0053a424

採用 · 移動量 `+0x10` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`004fc25c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004fc/004fc25c.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`0053a8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a8d4.md) [`0053aa5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053aa5c.md) [`0053abe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053abe8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`004fc26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004fc/004fc26c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`0053a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md) [`0053aa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md) [`0053abf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053a4ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a414.md#insn-0053a4ac) · [`0053a4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a414.md#insn-0053a4f0) · [`0053a500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a414.md#insn-0053a500)
- 新版 [`0053a4bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md#insn-0053a4bc) · [`0053a500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md#insn-0053a500) · [`0053a510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md#insn-0053a510)

~~~diff
- 0053a4ac ["INT_ADD", "register:40f0:8", ["const:53a4ac:8", "const:4:8"]]
- 0053a4ac ["CALL", null, ["callee:00c59270:8"]]
+ 0053a4bc ["INT_ADD", "register:40f0:8", ["const:53a4bc:8", "const:4:8"]]
+ 0053a4bc ["CALL", null, ["callee:00c59270:8"]]
- 0053a4ac bytes cd7a1c94
+ 0053a4bc bytes 6d7b1c94
- 0053a4f0 ["INT_ADD", "register:40f0:8", ["const:53a4f0:8", "const:4:8"]]
- 0053a4f0 ["CALL", null, ["callee:00c591c0:8"]]
+ 0053a500 ["INT_ADD", "register:40f0:8", ["const:53a500:8", "const:4:8"]]
+ 0053a500 ["CALL", null, ["callee:00c591c0:8"]]
- 0053a4f0 bytes 907a1c94
+ 0053a500 bytes 307b1c94
- 0053a500 ["INT_ADD", "register:40f0:8", ["const:53a500:8", "const:4:8"]]
- 0053a500 ["CALL", null, ["callee:0053a8e4:8"]]
+ 0053a510 ["INT_ADD", "register:40f0:8", ["const:53a510:8", "const:4:8"]]
+ 0053a510 ["CALL", null, ["callee:0053a8e4:8"]]
- 0053a500 bytes f5000094
+ 0053a510 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8aeab2b6a2db310d6aea0b226f9ad3ef"></a>

### [`0053a8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a8d4.md) → [`0053a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md) FUN_0053a8e4

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053a414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a414.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053a93c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a8d4.md#insn-0053a93c) · [`0053a974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a8d4.md#insn-0053a974) · [`0053aa24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a8d4.md#insn-0053aa24)
- 新版 [`0053a94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md#insn-0053a94c) · [`0053a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md#insn-0053a984) · [`0053aa34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a8e4.md#insn-0053aa34)

~~~diff
- 0053a93c ["INT_ADD", "register:40f0:8", ["const:53a93c:8", "const:4:8"]]
- 0053a93c ["CALL", null, ["callee:00c59270:8"]]
+ 0053a94c ["INT_ADD", "register:40f0:8", ["const:53a94c:8", "const:4:8"]]
+ 0053a94c ["CALL", null, ["callee:00c59270:8"]]
- 0053a93c bytes a9791c94
+ 0053a94c bytes 497a1c94
- 0053a974 ["INT_ADD", "register:40f0:8", ["const:53a974:8", "const:4:8"]]
- 0053a974 ["CALL", null, ["callee:00c591c0:8"]]
+ 0053a984 ["INT_ADD", "register:40f0:8", ["const:53a984:8", "const:4:8"]]
+ 0053a984 ["CALL", null, ["callee:00c591c0:8"]]
- 0053a974 bytes 6f791c94
+ 0053a984 bytes 0f7a1c94
- 0053aa24 ["INT_ADD", "register:40f0:8", ["const:53aa24:8", "const:4:8"]]
- 0053aa24 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053aa34 ["INT_ADD", "register:40f0:8", ["const:53aa34:8", "const:4:8"]]
+ 0053aa34 ["CALL", null, ["callee:00c591e0:8"]]
- 0053aa24 bytes 4b791c94
+ 0053aa34 bytes eb791c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3c43be1c5b9bd194d921164d6b7d4a6"></a>

### [`0053aa5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053aa5c.md) → [`0053aa6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md) FUN_0053aa6c

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053a414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a414.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053aacc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053aa5c.md#insn-0053aacc) · [`0053ab04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053aa5c.md#insn-0053ab04) · [`0053abb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053aa5c.md#insn-0053abb4)
- 新版 [`0053aadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md#insn-0053aadc) · [`0053ab14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md#insn-0053ab14) · [`0053abc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053aa6c.md#insn-0053abc4)

~~~diff
- 0053aacc ["INT_ADD", "register:40f0:8", ["const:53aacc:8", "const:4:8"]]
- 0053aacc ["CALL", null, ["callee:00c59270:8"]]
+ 0053aadc ["INT_ADD", "register:40f0:8", ["const:53aadc:8", "const:4:8"]]
+ 0053aadc ["CALL", null, ["callee:00c59270:8"]]
- 0053aacc bytes 45791c94
+ 0053aadc bytes e5791c94
- 0053ab04 ["INT_ADD", "register:40f0:8", ["const:53ab04:8", "const:4:8"]]
- 0053ab04 ["CALL", null, ["callee:00c591c0:8"]]
+ 0053ab14 ["INT_ADD", "register:40f0:8", ["const:53ab14:8", "const:4:8"]]
+ 0053ab14 ["CALL", null, ["callee:00c591c0:8"]]
- 0053ab04 bytes 0b791c94
+ 0053ab14 bytes ab791c94
- 0053abb4 ["INT_ADD", "register:40f0:8", ["const:53abb4:8", "const:4:8"]]
- 0053abb4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053abc4 ["INT_ADD", "register:40f0:8", ["const:53abc4:8", "const:4:8"]]
+ 0053abc4 ["CALL", null, ["callee:00c591e0:8"]]
- 0053abb4 bytes e7781c94
+ 0053abc4 bytes 87791c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-439b60f49197a0738a50db67e7905c41"></a>

### [`0053abe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053abe8.md) → [`0053abf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md) FUN_0053abf8

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053a414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053a414.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`0053a424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053a424.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053ac58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053abe8.md#insn-0053ac58) · [`0053ac90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053abe8.md#insn-0053ac90) · [`0053ad40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053abe8.md#insn-0053ad40)
- 新版 [`0053ac68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md#insn-0053ac68) · [`0053aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md#insn-0053aca0) · [`0053ad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053abf8.md#insn-0053ad50)

~~~diff
- 0053ac58 ["INT_ADD", "register:40f0:8", ["const:53ac58:8", "const:4:8"]]
- 0053ac58 ["CALL", null, ["callee:00c59270:8"]]
+ 0053ac68 ["INT_ADD", "register:40f0:8", ["const:53ac68:8", "const:4:8"]]
+ 0053ac68 ["CALL", null, ["callee:00c59270:8"]]
- 0053ac58 bytes e2781c94
+ 0053ac68 bytes 82791c94
- 0053ac90 ["INT_ADD", "register:40f0:8", ["const:53ac90:8", "const:4:8"]]
- 0053ac90 ["CALL", null, ["callee:00c591c0:8"]]
+ 0053aca0 ["INT_ADD", "register:40f0:8", ["const:53aca0:8", "const:4:8"]]
+ 0053aca0 ["CALL", null, ["callee:00c591c0:8"]]
- 0053ac90 bytes a8781c94
+ 0053aca0 bytes 48791c94
- 0053ad40 ["INT_ADD", "register:40f0:8", ["const:53ad40:8", "const:4:8"]]
- 0053ad40 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053ad50 ["INT_ADD", "register:40f0:8", ["const:53ad50:8", "const:4:8"]]
+ 0053ad50 ["CALL", null, ["callee:00c591e0:8"]]
- 0053ad40 bytes 84781c94
+ 0053ad50 bytes 24791c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ea96fc013ff0bd2778d3bd0cb36316b"></a>

### [`0053ae04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053ae04.md) → [`0053ae14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md) FUN_0053ae14

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`00502b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/00502b58.md) [`00515a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00515/00515a24.md) [`0051e6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051e/0051e6f8.md) [`0052d870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052d/0052d870.md) [`0052e694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0052e/0052e694.md) · 呼出先 5件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0053af04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053af04.md) [`0053b184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b184.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 6件 [`00502b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/00502b68.md) [`00515a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00515/00515a34.md) [`0051e708`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051e708.md) [`0052d880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052d/0052d880.md) [`0052e6a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0052e/0052e6a4.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053af14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053af14.md) [`0053b194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b194.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053ae3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053ae04.md#insn-0053ae3c) · [`0053ae54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053ae04.md#insn-0053ae54) · [`0053ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053a/0053ae04.md#insn-0053ae70)
- 新版 [`0053ae4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md#insn-0053ae4c) · [`0053ae64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md#insn-0053ae64) · [`0053ae80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053a/0053ae14.md#insn-0053ae80)

~~~diff
- 0053ae3c ["INT_ADD", "register:40f0:8", ["const:53ae3c:8", "const:4:8"]]
- 0053ae3c ["CALL", null, ["callee:00c591c0:8"]]
+ 0053ae4c ["INT_ADD", "register:40f0:8", ["const:53ae4c:8", "const:4:8"]]
+ 0053ae4c ["CALL", null, ["callee:00c591c0:8"]]
- 0053ae3c bytes 3d781c94
+ 0053ae4c bytes dd781c94
- 0053ae54 ["INT_ADD", "register:40f0:8", ["const:53ae54:8", "const:4:8"]]
- 0053ae54 ["CALL", null, ["callee:0053b194:8"]]
+ 0053ae64 ["INT_ADD", "register:40f0:8", ["const:53ae64:8", "const:4:8"]]
+ 0053ae64 ["CALL", null, ["callee:0053b194:8"]]
- 0053ae54 bytes cc000094
+ 0053ae64 bytes cc000094
- 0053ae70 ["INT_ADD", "register:40f0:8", ["const:53ae70:8", "const:4:8"]]
- 0053ae70 ["CALL", null, ["callee:0053af14:8"]]
+ 0053ae80 ["INT_ADD", "register:40f0:8", ["const:53ae80:8", "const:4:8"]]
+ 0053ae80 ["CALL", null, ["callee:0053af14:8"]]
- 0053ae70 bytes 25000094
+ 0053ae80 bytes 25000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eff71045be77ce4ca90991606775c3dc"></a>

### [`0053b118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b118.md) → [`0053b128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b128.md) FUN_0053b128

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053b144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b118.md#insn-0053b144) · [`0053b154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b118.md#insn-0053b154) · [`0053b164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b118.md#insn-0053b164)
- 新版 [`0053b154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b128.md#insn-0053b154) · [`0053b164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b128.md#insn-0053b164) · [`0053b174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b128.md#insn-0053b174)

~~~diff
- 0053b144 ["INT_ADD", "register:40f0:8", ["const:53b144:8", "const:4:8"]]
- 0053b144 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053b154 ["INT_ADD", "register:40f0:8", ["const:53b154:8", "const:4:8"]]
+ 0053b154 ["CALL", null, ["callee:00c591e0:8"]]
- 0053b144 bytes 83771c94
+ 0053b154 bytes 23781c94
- 0053b154 ["INT_ADD", "register:40f0:8", ["const:53b154:8", "const:4:8"]]
- 0053b154 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053b164 ["INT_ADD", "register:40f0:8", ["const:53b164:8", "const:4:8"]]
+ 0053b164 ["CALL", null, ["callee:00c591e0:8"]]
- 0053b154 bytes 7f771c94
+ 0053b164 bytes 1f781c94
- 0053b164 ["INT_ADD", "register:40f0:8", ["const:53b164:8", "const:4:8"]]
- 0053b164 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053b174 ["INT_ADD", "register:40f0:8", ["const:53b174:8", "const:4:8"]]
+ 0053b174 ["CALL", null, ["callee:00c591e0:8"]]
- 0053b164 bytes 7b771c94
+ 0053b174 bytes 1b781c94
~~~


<a id="compare-848b420268189ab4c7653abf63332af6"></a>

### [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) → [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) FUN_0053b300

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 43件 [`004ffe0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/004ff/004ffe0c.md) [`00500180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00500/00500180.md) [`0050126c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/0050126c.md) [`00501b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00501/00501b58.md) [`0050295c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00502/0050295c.md) · 呼出先 2件 [`0053b2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 43件 [`004ffe1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/004ff/004ffe1c.md) [`00500190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00500/00500190.md) [`0050127c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/0050127c.md) [`00501b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00501/00501b68.md) [`0050296c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00502/0050296c.md) · 呼出先 2件 [`0053b300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053b30c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md#insn-0053b30c) · [`0053b318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md#insn-0053b318) · [`0053b328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b2f0.md#insn-0053b328)
- 新版 [`0053b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md#insn-0053b31c) · [`0053b328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md#insn-0053b328) · [`0053b338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b300.md#insn-0053b338)

~~~diff
- 0053b30c ["INT_ADD", "register:40f0:8", ["const:53b30c:8", "const:4:8"]]
- 0053b30c ["CALL", null, ["local:b0:8"]]
+ 0053b31c ["INT_ADD", "register:40f0:8", ["const:53b31c:8", "const:4:8"]]
+ 0053b31c ["CALL", null, ["local:b0:8"]]
- 0053b30c bytes f9ffff97
+ 0053b31c bytes f9ffff97
- 0053b318 ["INT_ADD", "register:40f0:8", ["const:53b318:8", "const:4:8"]]
- 0053b318 ["CALL", null, ["local:b0:8"]]
+ 0053b328 ["INT_ADD", "register:40f0:8", ["const:53b328:8", "const:4:8"]]
+ 0053b328 ["CALL", null, ["local:b0:8"]]
- 0053b318 bytes f6ffff97
+ 0053b328 bytes f6ffff97
- 0053b328 ["INT_ADD", "register:40f0:8", ["const:53b328:8", "const:4:8"]]
- 0053b328 ["CALL", null, ["callee:00c591e0:8"]]
+ 0053b338 ["INT_ADD", "register:40f0:8", ["const:53b338:8", "const:4:8"]]
+ 0053b338 ["CALL", null, ["callee:00c591e0:8"]]
- 0053b328 bytes 0a771c94
+ 0053b338 bytes aa771c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90be95b2f6859cca87a2f4bb651afeda"></a>

### [`0053b718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b718.md) → [`0053b728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b728.md) FUN_0053b728

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053b740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b718.md#insn-0053b740)
- 新版 [`0053b750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b728.md#insn-0053b750)

~~~diff
- 0053b740 ["COPY", "register:0:8", ["register:4040:8"]]
- 0053b740 ["INT_ADD", "register:40f0:8", ["const:53b740:8", "const:4:8"]]
- 0053b740 ["CALLIND", null, ["register:0:8"]]
+ 0053b750 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0053b750 ["INT_ADD", "register:40f0:8", ["const:53b750:8", "const:4:8"]]
+ 0053b750 ["CALLIND", null, ["register:0:8"]]
- 0053b740 bytes 00013fd6
+ 0053b750 bytes 00013fd6
~~~


<a id="compare-afa93dd0da1373f7007b8bfa50f270e5"></a>

### [`0053b784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b784.md) → [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) FUN_0053b794

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 17件 [`00509f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00509/00509f74.md) [`0050b6bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050b/0050b6bc.md) [`0050d214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050d/0050d214.md) [`005110b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00511/005110b8.md) [`0051243c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00512/0051243c.md) · 呼出先 4件 [`0053b784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b784.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 17件 [`00509f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00509/00509f84.md) [`0050b6cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050b/0050b6cc.md) [`0050d224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050d/0050d224.md) [`005110c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00511/005110c8.md) [`0051244c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00512/0051244c.md) · 呼出先 4件 [`0053b794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053b7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b784.md#insn-0053b7a0) · [`0053b7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b784.md#insn-0053b7ac) · [`0053b7bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053b784.md#insn-0053b7bc)
- 新版 [`0053b7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md#insn-0053b7b0) · [`0053b7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md#insn-0053b7bc) · [`0053b7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053b794.md#insn-0053b7cc)

~~~diff
- 0053b7a0 ["INT_ADD", "register:40f0:8", ["const:53b7a0:8", "const:4:8"]]
- 0053b7a0 ["CALL", null, ["local:b0:8"]]
+ 0053b7b0 ["INT_ADD", "register:40f0:8", ["const:53b7b0:8", "const:4:8"]]
+ 0053b7b0 ["CALL", null, ["local:b0:8"]]
- 0053b7a0 bytes f9ffff97
+ 0053b7b0 bytes f9ffff97
- 0053b7ac ["INT_ADD", "register:40f0:8", ["const:53b7ac:8", "const:4:8"]]
- 0053b7ac ["CALL", null, ["local:b0:8"]]
+ 0053b7bc ["INT_ADD", "register:40f0:8", ["const:53b7bc:8", "const:4:8"]]
+ 0053b7bc ["CALL", null, ["local:b0:8"]]
- 0053b7ac bytes f6ffff97
+ 0053b7bc bytes f6ffff97
- 0053b7bc ["INT_ADD", "register:40f0:8", ["const:53b7bc:8", "const:4:8"]]
- 0053b7bc ["CALL", null, ["callee:00c591e0:8"]]
+ 0053b7cc ["INT_ADD", "register:40f0:8", ["const:53b7cc:8", "const:4:8"]]
+ 0053b7cc ["CALL", null, ["callee:00c591e0:8"]]
- 0053b7bc bytes e5751c94
+ 0053b7cc bytes 85761c94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f03ffe5336b94ec01e03251e4cbe817c"></a>

### [`0053badc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053badc.md) → [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) FUN_0053baec

採用 · 移動量 `+0x10` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 7件 [`0050e3a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0050e/0050e3a4.md) [`0051ee20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0051e/0051ee20.md) [`00521210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00521/00521210.md) [`0075db64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075d/0075db64.md) [`00bb8ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8ce0.md) · 呼出先 5件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`0053bd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bd70.md) [`0053bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bed0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c594d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594d0.md)
- 新版 呼出元 7件 [`0050e3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0050e/0050e3b4.md) [`0051ee30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0051e/0051ee30.md) [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) [`0075db70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075d/0075db70.md) [`00bb8f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8f64.md) · 呼出先 5件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`0053bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bd80.md) [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59760.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053bbc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053badc.md#insn-0053bbc4) · [`0053bbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053badc.md#insn-0053bbd0) · [`0053bbdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053badc.md#insn-0053bbdc)
- 新版 [`0053bbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md#insn-0053bbd4) · [`0053bbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md#insn-0053bbe0) · [`0053bbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md#insn-0053bbec)

~~~diff
- 0053bbc4 ["INT_ADD", "register:40f0:8", ["const:53bbc4:8", "const:4:8"]]
- 0053bbc4 ["CALL", null, ["callee:00c59760:8"]]
+ 0053bbd4 ["INT_ADD", "register:40f0:8", ["const:53bbd4:8", "const:4:8"]]
+ 0053bbd4 ["CALL", null, ["callee:00c59760:8"]]
- 0053bbc4 bytes 43761c94
+ 0053bbd4 bytes e3761c94
- 0053bbd0 ["INT_ADD", "register:40f0:8", ["const:53bbd0:8", "const:4:8"]]
- 0053bbd0 ["CALL", null, ["callee:00c59760:8"]]
+ 0053bbe0 ["INT_ADD", "register:40f0:8", ["const:53bbe0:8", "const:4:8"]]
+ 0053bbe0 ["CALL", null, ["callee:00c59760:8"]]
- 0053bbd0 bytes 40761c94
+ 0053bbe0 bytes e0761c94
- 0053bbdc ["INT_ADD", "register:40f0:8", ["const:53bbdc:8", "const:4:8"]]
- 0053bbdc ["CALL", null, ["callee:0053bd80:8"]]
+ 0053bbec ["INT_ADD", "register:40f0:8", ["const:53bbec:8", "const:4:8"]]
+ 0053bbec ["CALL", null, ["callee:0053bd80:8"]]
- 0053bbdc bytes 65000094
+ 0053bbec bytes 65000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5f1bf3295853c9670bedfce4acf8578"></a>

### [`0053bd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bd70.md) → [`0053bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bd80.md) FUN_0053bd80

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0053badc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053badc.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053bdec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bd70.md#insn-0053bdec) · [`0053be50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bd70.md#insn-0053be50)
- 新版 [`0053bdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bd80.md#insn-0053bdfc) · [`0053be60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bd80.md#insn-0053be60)

~~~diff
- 0053bdec ["INT_ADD", "register:40f0:8", ["const:53bdec:8", "const:4:8"]]
- 0053bdec ["CALL", null, ["callee:00c59380:8"]]
+ 0053bdfc ["INT_ADD", "register:40f0:8", ["const:53bdfc:8", "const:4:8"]]
+ 0053bdfc ["CALL", null, ["callee:00c59380:8"]]
- 0053bdec bytes c1741c94
+ 0053bdfc bytes 61751c94
- 0053be50 ["INT_ADD", "register:40f0:8", ["const:53be50:8", "const:4:8"]]
- 0053be50 ["CALL", null, ["callee:0043bf14:8"]]
+ 0053be60 ["INT_ADD", "register:40f0:8", ["const:53be60:8", "const:4:8"]]
+ 0053be60 ["CALL", null, ["callee:0043bf14:8"]]
- 0053be50 bytes 2d00fc97
+ 0053be60 bytes 2d00fc97
~~~


<a id="compare-22029f9eeb9f754db43192b54155273b"></a>

### [`0053be78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053be78.md) → [`0053be88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053be88.md) FUN_0053be88

採用 · 移動量 `+0x10` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053be90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053be78.md#insn-0053be90)
- 新版 [`0053bea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053be88.md#insn-0053bea0)

~~~diff
- 0053be90 ["INT_ADD", "register:40f0:8", ["const:53be90:8", "const:4:8"]]
- 0053be90 ["CALL", null, ["callee:0046d800:8"]]
+ 0053bea0 ["INT_ADD", "register:40f0:8", ["const:53bea0:8", "const:4:8"]]
+ 0053bea0 ["CALL", null, ["callee:0046d800:8"]]
- 0053be90 bytes 58c6fc97
+ 0053bea0 bytes 58c6fc97
~~~


<a id="compare-f5f2aa82dca6df15d8278c4c9630adde"></a>

### [`0053bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bed0.md) → [`0053bee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md) FUN_0053bee0

採用 · 移動量 `+0x10` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`005050f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00505/005050f0.md) [`00519d5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519d5c.md) [`00519e44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00519/00519e44.md) [`00521210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00521/00521210.md) [`0053badc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053badc.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0053c010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053c/0053c010.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 5件 [`00505100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00505/00505100.md) [`00519d6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519d6c.md) [`00519e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00519/00519e54.md) [`00521220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00521/00521220.md) [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0053c020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053c/0053c020.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0053bf00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bed0.md#insn-0053bf00) · [`0053bf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bed0.md#insn-0053bf68) · [`0053bfcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053bed0.md#insn-0053bfcc)
- 新版 [`0053bf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md#insn-0053bf10) · [`0053bf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md#insn-0053bf78) · [`0053bfdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053bee0.md#insn-0053bfdc)

~~~diff
- 0053bf00 ["INT_ADD", "register:40f0:8", ["const:53bf00:8", "const:4:8"]]
- 0053bf00 ["CALL", null, ["callee:0053c020:8"]]
+ 0053bf10 ["INT_ADD", "register:40f0:8", ["const:53bf10:8", "const:4:8"]]
+ 0053bf10 ["CALL", null, ["callee:0053c020:8"]]
- 0053bf00 bytes 44000094
+ 0053bf10 bytes 44000094
- 0053bf68 ["INT_ADD", "register:40f0:8", ["const:53bf68:8", "const:4:8"]]
- 0053bf68 ["CALL", null, ["callee:00c59380:8"]]
+ 0053bf78 ["INT_ADD", "register:40f0:8", ["const:53bf78:8", "const:4:8"]]
+ 0053bf78 ["CALL", null, ["callee:00c59380:8"]]
- 0053bf68 bytes 62741c94
+ 0053bf78 bytes 02751c94
- 0053bfcc ["INT_ADD", "register:40f0:8", ["const:53bfcc:8", "const:4:8"]]
- 0053bfcc ["CALL", null, ["callee:0043bf14:8"]]
+ 0053bfdc ["INT_ADD", "register:40f0:8", ["const:53bfdc:8", "const:4:8"]]
+ 0053bfdc ["CALL", null, ["callee:0043bf14:8"]]
- 0053bfcc bytes cefffb97
+ 0053bfdc bytes cefffb97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

