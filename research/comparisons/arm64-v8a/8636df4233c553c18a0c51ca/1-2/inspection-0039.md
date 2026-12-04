# v16.0.3 → v16.0.4 · 要調査の変更候補 (39)

[一覧の目次](README.md)

<a id="compare-cfafce59329f2a1ff1959f40ab39ed08"></a>

### [`00b9c8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c8a8.md) → [`00b9cb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cb2c.md) _ZNSt6__ndk16__treeINS_4pairImmEEN11flexbuffers7Builder19StringOffsetCompareENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS1

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e060.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md)
- 新版 呼出元 1件 [`00c5e2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2f0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9c90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c8a8.md#insn-00b9c90c) · [`00b9c948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c8a8.md#insn-00b9c948) · [`00b9c998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c8a8.md#insn-00b9c998)
- 新版 [`00b9cb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cb2c.md#insn-00b9cb90) · [`00b9cbcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cb2c.md#insn-00b9cbcc) · [`00b9cc1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cb2c.md#insn-00b9cc1c)

~~~diff
- 00b9c90c ["INT_ADD", "register:40f0:8", ["const:b9c90c:8", "const:4:8"]]
- 00b9c90c ["CALL", null, ["callee:00c59380:8"]]
+ 00b9cb90 ["INT_ADD", "register:40f0:8", ["const:b9cb90:8", "const:4:8"]]
+ 00b9cb90 ["CALL", null, ["callee:00c59380:8"]]
- 00b9c90c bytes f9f10294
+ 00b9cb90 bytes fcf10294
- 00b9c948 ["INT_ADD", "register:40f0:8", ["const:b9c948:8", "const:4:8"]]
- 00b9c948 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9cbcc ["INT_ADD", "register:40f0:8", ["const:b9cbcc:8", "const:4:8"]]
+ 00b9cbcc ["CALL", null, ["callee:00c59380:8"]]
- 00b9c948 bytes eaf10294
+ 00b9cbcc bytes edf10294
- 00b9c998 ["INT_ADD", "register:40f0:8", ["const:b9c998:8", "const:4:8"]]
- 00b9c998 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b9cc1c ["INT_ADD", "register:40f0:8", ["const:b9cc1c:8", "const:4:8"]]
+ 00b9cc1c ["CALL", null, ["callee:00c591c0:8"]]
- 00b9c998 bytes 66f10294
+ 00b9cc1c bytes 69f10294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82386a371fa1fe8fa705833d3c1f34b0"></a>

### [`00b9ca08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9ca08.md) → [`00b9cc8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cc8c.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetINS_6StringEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d4a0.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d730.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9ca68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9ca08.md#insn-00b9ca68) · [`00b9cac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9ca08.md#insn-00b9cac4) · [`00b9cae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9ca08.md#insn-00b9cae8)
- 新版 [`00b9ccec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cc8c.md#insn-00b9ccec) · [`00b9cd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cc8c.md#insn-00b9cd48) · [`00b9cd6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cc8c.md#insn-00b9cd6c)

~~~diff
- 00b9ca68 ["INT_ADD", "register:40f0:8", ["const:b9ca68:8", "const:4:8"]]
- 00b9ca68 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9ccec ["INT_ADD", "register:40f0:8", ["const:b9ccec:8", "const:4:8"]]
+ 00b9ccec ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9ca68 bytes f6010394
+ 00b9ccec bytes f9010394
- 00b9cac4 ["INT_ADD", "register:40f0:8", ["const:b9cac4:8", "const:4:8"]]
- 00b9cac4 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9cd48 ["INT_ADD", "register:40f0:8", ["const:b9cd48:8", "const:4:8"]]
+ 00b9cd48 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9cac4 bytes 0b020394
+ 00b9cd48 bytes 0e020394
- 00b9cae8 ["INT_ADD", "register:40f0:8", ["const:b9cae8:8", "const:4:8"]]
- 00b9cae8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9cd6c ["INT_ADD", "register:40f0:8", ["const:b9cd6c:8", "const:4:8"]]
+ 00b9cd6c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9cae8 bytes d6010394
+ 00b9cd6c bytes d9010394
~~~


<a id="compare-02ccfafbfec92e8866978f1462ae09d0"></a>

### [`00b9cb38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cb38.md) → [`00b9cdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cdbc.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6StringEEEvtNS_6OffsetIT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d410.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6a0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9cb98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cb38.md#insn-00b9cb98) · [`00b9cbf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cb38.md#insn-00b9cbf4) · [`00b9cc18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cb38.md#insn-00b9cc18)
- 新版 [`00b9ce1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cdbc.md#insn-00b9ce1c) · [`00b9ce78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cdbc.md#insn-00b9ce78) · [`00b9ce9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9cdbc.md#insn-00b9ce9c)

~~~diff
- 00b9cb98 ["INT_ADD", "register:40f0:8", ["const:b9cb98:8", "const:4:8"]]
- 00b9cb98 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9ce1c ["INT_ADD", "register:40f0:8", ["const:b9ce1c:8", "const:4:8"]]
+ 00b9ce1c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9cb98 bytes aa010394
+ 00b9ce1c bytes ad010394
- 00b9cbf4 ["INT_ADD", "register:40f0:8", ["const:b9cbf4:8", "const:4:8"]]
- 00b9cbf4 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9ce78 ["INT_ADD", "register:40f0:8", ["const:b9ce78:8", "const:4:8"]]
+ 00b9ce78 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9cbf4 bytes bf010394
+ 00b9ce78 bytes c2010394
- 00b9cc18 ["INT_ADD", "register:40f0:8", ["const:b9cc18:8", "const:4:8"]]
- 00b9cc18 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9ce9c ["INT_ADD", "register:40f0:8", ["const:b9ce9c:8", "const:4:8"]]
+ 00b9ce9c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9cc18 bytes 8a010394
+ 00b9ce9c bytes 8d010394
~~~


<a id="compare-b15f271a12061bee9ab4b23a4643077e"></a>

### [`00b9cc68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cc68.md) → [`00b9ceec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ceec.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection10SchemaFileEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d420.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6b0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9ccc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cc68.md#insn-00b9ccc8) · [`00b9cd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cc68.md#insn-00b9cd24) · [`00b9cd48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cc68.md#insn-00b9cd48)
- 新版 [`00b9cf4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ceec.md#insn-00b9cf4c) · [`00b9cfa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ceec.md#insn-00b9cfa8) · [`00b9cfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ceec.md#insn-00b9cfcc)

~~~diff
- 00b9ccc8 ["INT_ADD", "register:40f0:8", ["const:b9ccc8:8", "const:4:8"]]
- 00b9ccc8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9cf4c ["INT_ADD", "register:40f0:8", ["const:b9cf4c:8", "const:4:8"]]
+ 00b9cf4c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9ccc8 bytes 5e010394
+ 00b9cf4c bytes 61010394
- 00b9cd24 ["INT_ADD", "register:40f0:8", ["const:b9cd24:8", "const:4:8"]]
- 00b9cd24 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9cfa8 ["INT_ADD", "register:40f0:8", ["const:b9cfa8:8", "const:4:8"]]
+ 00b9cfa8 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9cd24 bytes 73010394
+ 00b9cfa8 bytes 76010394
- 00b9cd48 ["INT_ADD", "register:40f0:8", ["const:b9cd48:8", "const:4:8"]]
- 00b9cd48 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9cfcc ["INT_ADD", "register:40f0:8", ["const:b9cfcc:8", "const:4:8"]]
+ 00b9cfcc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9cd48 bytes 3e010394
+ 00b9cfcc bytes 41010394
~~~


<a id="compare-7f5755e654ded67ba2007dd124874f95"></a>

### [`00b9cd98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cd98.md) → [`00b9d01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d01c.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection7ServiceEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d480.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d710.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9cdf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cd98.md#insn-00b9cdf8) · [`00b9ce54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cd98.md#insn-00b9ce54) · [`00b9ce78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cd98.md#insn-00b9ce78)
- 新版 [`00b9d07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d01c.md#insn-00b9d07c) · [`00b9d0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d01c.md#insn-00b9d0d8) · [`00b9d0fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d01c.md#insn-00b9d0fc)

~~~diff
- 00b9cdf8 ["INT_ADD", "register:40f0:8", ["const:b9cdf8:8", "const:4:8"]]
- 00b9cdf8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d07c ["INT_ADD", "register:40f0:8", ["const:b9d07c:8", "const:4:8"]]
+ 00b9d07c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9cdf8 bytes 12010394
+ 00b9d07c bytes 15010394
- 00b9ce54 ["INT_ADD", "register:40f0:8", ["const:b9ce54:8", "const:4:8"]]
- 00b9ce54 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9d0d8 ["INT_ADD", "register:40f0:8", ["const:b9d0d8:8", "const:4:8"]]
+ 00b9d0d8 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9ce54 bytes 27010394
+ 00b9d0d8 bytes 2a010394
- 00b9ce78 ["INT_ADD", "register:40f0:8", ["const:b9ce78:8", "const:4:8"]]
- 00b9ce78 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d0fc ["INT_ADD", "register:40f0:8", ["const:b9d0fc:8", "const:4:8"]]
+ 00b9d0fc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9ce78 bytes f2000394
+ 00b9d0fc bytes f5000394
~~~


<a id="compare-818c23d50a52b32d3b799955da7d5c30"></a>

### [`00b9cec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cec8.md) → [`00b9d14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d14c.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetIN10reflection6ObjectEEEvtNS_6OffsetIT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d400.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d690.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9cf28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cec8.md#insn-00b9cf28) · [`00b9cf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cec8.md#insn-00b9cf84) · [`00b9cfa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cec8.md#insn-00b9cfa8)
- 新版 [`00b9d1ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d14c.md#insn-00b9d1ac) · [`00b9d208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d14c.md#insn-00b9d208) · [`00b9d22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d14c.md#insn-00b9d22c)

~~~diff
- 00b9cf28 ["INT_ADD", "register:40f0:8", ["const:b9cf28:8", "const:4:8"]]
- 00b9cf28 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d1ac ["INT_ADD", "register:40f0:8", ["const:b9d1ac:8", "const:4:8"]]
+ 00b9d1ac ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9cf28 bytes c6000394
+ 00b9d1ac bytes c9000394
- 00b9cf84 ["INT_ADD", "register:40f0:8", ["const:b9cf84:8", "const:4:8"]]
- 00b9cf84 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9d208 ["INT_ADD", "register:40f0:8", ["const:b9d208:8", "const:4:8"]]
+ 00b9d208 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9cf84 bytes db000394
+ 00b9d208 bytes de000394
- 00b9cfa8 ["INT_ADD", "register:40f0:8", ["const:b9cfa8:8", "const:4:8"]]
- 00b9cfa8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d22c ["INT_ADD", "register:40f0:8", ["const:b9d22c:8", "const:4:8"]]
+ 00b9d22c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9cfa8 bytes a6000394
+ 00b9d22c bytes a9000394
~~~


<a id="compare-6c535f7f2549e8db0ea0c352fac8f075"></a>

### [`00b9cff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cff8.md) → [`00b9d27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d27c.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection4EnumEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d430.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6c0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9d058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cff8.md#insn-00b9d058) · [`00b9d0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cff8.md#insn-00b9d0b4) · [`00b9d0d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9cff8.md#insn-00b9d0d8)
- 新版 [`00b9d2dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d27c.md#insn-00b9d2dc) · [`00b9d338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d27c.md#insn-00b9d338) · [`00b9d35c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d27c.md#insn-00b9d35c)

~~~diff
- 00b9d058 ["INT_ADD", "register:40f0:8", ["const:b9d058:8", "const:4:8"]]
- 00b9d058 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d2dc ["INT_ADD", "register:40f0:8", ["const:b9d2dc:8", "const:4:8"]]
+ 00b9d2dc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d058 bytes 7a000394
+ 00b9d2dc bytes 7d000394
- 00b9d0b4 ["INT_ADD", "register:40f0:8", ["const:b9d0b4:8", "const:4:8"]]
- 00b9d0b4 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9d338 ["INT_ADD", "register:40f0:8", ["const:b9d338:8", "const:4:8"]]
+ 00b9d338 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9d0b4 bytes 8f000394
+ 00b9d338 bytes 92000394
- 00b9d0d8 ["INT_ADD", "register:40f0:8", ["const:b9d0d8:8", "const:4:8"]]
- 00b9d0d8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d35c ["INT_ADD", "register:40f0:8", ["const:b9d35c:8", "const:4:8"]]
+ 00b9d35c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d0d8 bytes 5a000394
+ 00b9d35c bytes 5d000394
~~~


<a id="compare-1dd0516759a6f1d7662c6f698e079c7c"></a>

### [`00b9d128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d128.md) → [`00b9d3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d3ac.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection6ObjectEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d450.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6e0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9d188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d128.md#insn-00b9d188) · [`00b9d1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d128.md#insn-00b9d1e4) · [`00b9d208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d128.md#insn-00b9d208)
- 新版 [`00b9d40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d3ac.md#insn-00b9d40c) · [`00b9d468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d3ac.md#insn-00b9d468) · [`00b9d48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d3ac.md#insn-00b9d48c)

~~~diff
- 00b9d188 ["INT_ADD", "register:40f0:8", ["const:b9d188:8", "const:4:8"]]
- 00b9d188 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d40c ["INT_ADD", "register:40f0:8", ["const:b9d40c:8", "const:4:8"]]
+ 00b9d40c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d188 bytes 2e000394
+ 00b9d40c bytes 31000394
- 00b9d1e4 ["INT_ADD", "register:40f0:8", ["const:b9d1e4:8", "const:4:8"]]
- 00b9d1e4 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9d468 ["INT_ADD", "register:40f0:8", ["const:b9d468:8", "const:4:8"]]
+ 00b9d468 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9d1e4 bytes 43000394
+ 00b9d468 bytes 46000394
- 00b9d208 ["INT_ADD", "register:40f0:8", ["const:b9d208:8", "const:4:8"]]
- 00b9d208 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d48c ["INT_ADD", "register:40f0:8", ["const:b9d48c:8", "const:4:8"]]
+ 00b9d48c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d208 bytes 0e000394
+ 00b9d48c bytes 11000394
~~~


<a id="compare-4fd6a3894c310b98e4bda58246255676"></a>

### [`00b9d258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d258.md) → [`00b9d4dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d4dc.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection8KeyValueEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d490.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d720.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9d2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d258.md#insn-00b9d2b8) · [`00b9d314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d258.md#insn-00b9d314) · [`00b9d338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d258.md#insn-00b9d338)
- 新版 [`00b9d53c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d4dc.md#insn-00b9d53c) · [`00b9d598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d4dc.md#insn-00b9d598) · [`00b9d5bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d4dc.md#insn-00b9d5bc)

~~~diff
- 00b9d2b8 ["INT_ADD", "register:40f0:8", ["const:b9d2b8:8", "const:4:8"]]
- 00b9d2b8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d53c ["INT_ADD", "register:40f0:8", ["const:b9d53c:8", "const:4:8"]]
+ 00b9d53c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d2b8 bytes e2ff0294
+ 00b9d53c bytes e5ff0294
- 00b9d314 ["INT_ADD", "register:40f0:8", ["const:b9d314:8", "const:4:8"]]
- 00b9d314 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9d598 ["INT_ADD", "register:40f0:8", ["const:b9d598:8", "const:4:8"]]
+ 00b9d598 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9d314 bytes f7ff0294
+ 00b9d598 bytes faff0294
- 00b9d338 ["INT_ADD", "register:40f0:8", ["const:b9d338:8", "const:4:8"]]
- 00b9d338 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d5bc ["INT_ADD", "register:40f0:8", ["const:b9d5bc:8", "const:4:8"]]
+ 00b9d5bc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d338 bytes c2ff0294
+ 00b9d5bc bytes c5ff0294
~~~


<a id="compare-e1cbac5c7d50cf47685a3fad80e4b53c"></a>

### [`00b9d388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d388.md) → [`00b9d60c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d60c.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection5FieldEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d440.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d6d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6d0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9d3e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d388.md#insn-00b9d3e8) · [`00b9d444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d388.md#insn-00b9d444) · [`00b9d468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d388.md#insn-00b9d468)
- 新版 [`00b9d66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d60c.md#insn-00b9d66c) · [`00b9d6c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d60c.md#insn-00b9d6c8) · [`00b9d6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d60c.md#insn-00b9d6ec)

~~~diff
- 00b9d3e8 ["INT_ADD", "register:40f0:8", ["const:b9d3e8:8", "const:4:8"]]
- 00b9d3e8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d66c ["INT_ADD", "register:40f0:8", ["const:b9d66c:8", "const:4:8"]]
+ 00b9d66c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d3e8 bytes 96ff0294
+ 00b9d66c bytes 99ff0294
- 00b9d444 ["INT_ADD", "register:40f0:8", ["const:b9d444:8", "const:4:8"]]
- 00b9d444 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9d6c8 ["INT_ADD", "register:40f0:8", ["const:b9d6c8:8", "const:4:8"]]
+ 00b9d6c8 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9d444 bytes abff0294
+ 00b9d6c8 bytes aeff0294
- 00b9d468 ["INT_ADD", "register:40f0:8", ["const:b9d468:8", "const:4:8"]]
- 00b9d468 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d6ec ["INT_ADD", "register:40f0:8", ["const:b9d6ec:8", "const:4:8"]]
+ 00b9d6ec ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d468 bytes 76ff0294
+ 00b9d6ec bytes 79ff0294
~~~


<a id="compare-c1b74454826ea21ce8db70bb09cef710"></a>

### [`00b9d4b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d4b8.md) → [`00b9d73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d73c.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetIN10reflection4TypeEEEvtNS_6OffsetIT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d3f0.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d680.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9d518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d4b8.md#insn-00b9d518) · [`00b9d574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d4b8.md#insn-00b9d574) · [`00b9d598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d4b8.md#insn-00b9d598)
- 新版 [`00b9d79c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d73c.md#insn-00b9d79c) · [`00b9d7f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d73c.md#insn-00b9d7f8) · [`00b9d81c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d73c.md#insn-00b9d81c)

~~~diff
- 00b9d518 ["INT_ADD", "register:40f0:8", ["const:b9d518:8", "const:4:8"]]
- 00b9d518 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d79c ["INT_ADD", "register:40f0:8", ["const:b9d79c:8", "const:4:8"]]
+ 00b9d79c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d518 bytes 4aff0294
+ 00b9d79c bytes 4dff0294
- 00b9d574 ["INT_ADD", "register:40f0:8", ["const:b9d574:8", "const:4:8"]]
- 00b9d574 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9d7f8 ["INT_ADD", "register:40f0:8", ["const:b9d7f8:8", "const:4:8"]]
+ 00b9d7f8 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9d574 bytes 5fff0294
+ 00b9d7f8 bytes 62ff0294
- 00b9d598 ["INT_ADD", "register:40f0:8", ["const:b9d598:8", "const:4:8"]]
- 00b9d598 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d81c ["INT_ADD", "register:40f0:8", ["const:b9d81c:8", "const:4:8"]]
+ 00b9d81c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d598 bytes 2aff0294
+ 00b9d81c bytes 2dff0294
~~~


<a id="compare-9d0d01f2a6ea5f24cb56d09ea6b31a27"></a>

### [`00b9d5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d5e8.md) → [`00b9d86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d86c.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection7RPCCallEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d470.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d700.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9d648`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d5e8.md#insn-00b9d648) · [`00b9d6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d5e8.md#insn-00b9d6a4) · [`00b9d6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d5e8.md#insn-00b9d6c8)
- 新版 [`00b9d8cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d86c.md#insn-00b9d8cc) · [`00b9d928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d86c.md#insn-00b9d928) · [`00b9d94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d86c.md#insn-00b9d94c)

~~~diff
- 00b9d648 ["INT_ADD", "register:40f0:8", ["const:b9d648:8", "const:4:8"]]
- 00b9d648 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d8cc ["INT_ADD", "register:40f0:8", ["const:b9d8cc:8", "const:4:8"]]
+ 00b9d8cc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d648 bytes fefe0294
+ 00b9d8cc bytes 01ff0294
- 00b9d6a4 ["INT_ADD", "register:40f0:8", ["const:b9d6a4:8", "const:4:8"]]
- 00b9d6a4 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9d928 ["INT_ADD", "register:40f0:8", ["const:b9d928:8", "const:4:8"]]
+ 00b9d928 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9d6a4 bytes 13ff0294
+ 00b9d928 bytes 16ff0294
- 00b9d6c8 ["INT_ADD", "register:40f0:8", ["const:b9d6c8:8", "const:4:8"]]
- 00b9d6c8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d94c ["INT_ADD", "register:40f0:8", ["const:b9d94c:8", "const:4:8"]]
+ 00b9d94c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d6c8 bytes defe0294
+ 00b9d94c bytes e1fe0294
~~~


<a id="compare-6b347cc81688dc1782ab48370e3aa9bc"></a>

### [`00b9d718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d718.md) → [`00b9d99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d99c.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetINS_6VectorINS_6OffsetIN10reflection7EnumValEEEjEEEEvtNS4_IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d460.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6f0.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9d778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d718.md#insn-00b9d778) · [`00b9d7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d718.md#insn-00b9d7d4) · [`00b9d7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9d718.md#insn-00b9d7f8)
- 新版 [`00b9d9fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d99c.md#insn-00b9d9fc) · [`00b9da58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d99c.md#insn-00b9da58) · [`00b9da7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9d99c.md#insn-00b9da7c)

~~~diff
- 00b9d778 ["INT_ADD", "register:40f0:8", ["const:b9d778:8", "const:4:8"]]
- 00b9d778 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9d9fc ["INT_ADD", "register:40f0:8", ["const:b9d9fc:8", "const:4:8"]]
+ 00b9d9fc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d778 bytes b2fe0294
+ 00b9d9fc bytes b5fe0294
- 00b9d7d4 ["INT_ADD", "register:40f0:8", ["const:b9d7d4:8", "const:4:8"]]
- 00b9d7d4 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b9da58 ["INT_ADD", "register:40f0:8", ["const:b9da58:8", "const:4:8"]]
+ 00b9da58 ["CALL", null, ["callee:00c5d580:8"]]
- 00b9d7d4 bytes c7fe0294
+ 00b9da58 bytes cafe0294
- 00b9d7f8 ["INT_ADD", "register:40f0:8", ["const:b9d7f8:8", "const:4:8"]]
- 00b9d7f8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b9da7c ["INT_ADD", "register:40f0:8", ["const:b9da7c:8", "const:4:8"]]
+ 00b9da7c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b9d7f8 bytes 92fe0294
+ 00b9da7c bytes 95fe0294
~~~


<a id="compare-cd3c60b249f26a0d8a65064bb40b99a9"></a>

### [`00b9da20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9da20.md) → [`00b9dca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9dca4.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEbEENS_19__map_value_compareIS7_S8_NS_4lessI

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db60.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5ddf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ddf0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9dab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9da20.md#insn-00b9dab8) · [`00b9db00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9da20.md#insn-00b9db00)
- 新版 [`00b9dd3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9dca4.md#insn-00b9dd3c) · [`00b9dd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9dca4.md#insn-00b9dd84)

~~~diff
- 00b9dab8 ["INT_ADD", "register:40f0:8", ["const:b9dab8:8", "const:4:8"]]
- 00b9dab8 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9dd3c ["INT_ADD", "register:40f0:8", ["const:b9dd3c:8", "const:4:8"]]
+ 00b9dd3c ["CALL", null, ["callee:00c59380:8"]]
- 00b9dab8 bytes 8eed0294
+ 00b9dd3c bytes 91ed0294
- 00b9db00 ["INT_ADD", "register:40f0:8", ["const:b9db00:8", "const:4:8"]]
- 00b9db00 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9dd84 ["INT_ADD", "register:40f0:8", ["const:b9dd84:8", "const:4:8"]]
+ 00b9dd84 ["CALL", null, ["callee:00c59380:8"]]
- 00b9db00 bytes 7ced0294
+ 00b9dd84 bytes 7fed0294
~~~


<a id="compare-249907eb1aac09ab33e68e99cec6c88e"></a>

### [`00b9db34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9db34.md) → [`00b9ddb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9ddb8.md) _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_EEEEvT

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbe0.md) · 呼出先 4件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbe0.md) [`00c5dc70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc70.md) [`00c5dd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd10.md)
- 新版 呼出元 1件 [`00c5de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de70.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de70.md) [`00c5df00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df00.md) [`00c5dfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9dbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9db34.md#insn-00b9dbd0) · [`00b9dcbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9db34.md#insn-00b9dcbc) · [`00b9dd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9d/00b9db34.md#insn-00b9dd24)
- 新版 [`00b9de54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9ddb8.md#insn-00b9de54) · [`00b9df40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9ddb8.md#insn-00b9df40) · [`00b9dfa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9d/00b9ddb8.md#insn-00b9dfa8)

~~~diff
- 00b9dbd0 ["INT_ADD", "register:40f0:8", ["const:b9dbd0:8", "const:4:8"]]
- 00b9dbd0 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9de54 ["INT_ADD", "register:40f0:8", ["const:b9de54:8", "const:4:8"]]
+ 00b9de54 ["CALL", null, ["callee:00c59380:8"]]
- 00b9dbd0 bytes 48ed0294
+ 00b9de54 bytes 4bed0294
- 00b9dcbc ["INT_ADD", "register:40f0:8", ["const:b9dcbc:8", "const:4:8"]]
- 00b9dcbc ["CALL", null, ["callee:00c59380:8"]]
+ 00b9df40 ["INT_ADD", "register:40f0:8", ["const:b9df40:8", "const:4:8"]]
+ 00b9df40 ["CALL", null, ["callee:00c59380:8"]]
- 00b9dcbc bytes 0ded0294
+ 00b9df40 bytes 10ed0294
- 00b9dd24 ["INT_ADD", "register:40f0:8", ["const:b9dd24:8", "const:4:8"]]
- 00b9dd24 ["CALL", null, ["callee:00c5de70:8"]]
+ 00b9dfa8 ["INT_ADD", "register:40f0:8", ["const:b9dfa8:8", "const:4:8"]]
+ 00b9dfa8 ["CALL", null, ["callee:00c5de70:8"]]
- 00b9dd24 bytes afff0294
+ 00b9dfa8 bytes b2ff0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-13822c4eabe1cc631865185feb1d05c5"></a>

### [`00b9e000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e000.md) → [`00b9e284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e284.md) _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd10.md) · 呼出先 3件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbe0.md) [`00c5ddd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5ddd0.md)
- 新版 呼出元 1件 [`00c5dfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfa0.md) · 呼出先 3件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de70.md) [`00c5e060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e060.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9e0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e000.md#insn-00b9e0b4) · [`00b9e168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e000.md#insn-00b9e168) · [`00b9e184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e000.md#insn-00b9e184)
- 新版 [`00b9e338`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e284.md#insn-00b9e338) · [`00b9e3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e284.md#insn-00b9e3ec) · [`00b9e408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e284.md#insn-00b9e408)

~~~diff
- 00b9e0b4 ["INT_ADD", "register:40f0:8", ["const:b9e0b4:8", "const:4:8"]]
- 00b9e0b4 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9e338 ["INT_ADD", "register:40f0:8", ["const:b9e338:8", "const:4:8"]]
+ 00b9e338 ["CALL", null, ["callee:00c59380:8"]]
- 00b9e0b4 bytes 0fec0294
+ 00b9e338 bytes 12ec0294
- 00b9e168 ["INT_ADD", "register:40f0:8", ["const:b9e168:8", "const:4:8"]]
- 00b9e168 ["CALL", null, ["callee:00c5de70:8"]]
+ 00b9e3ec ["INT_ADD", "register:40f0:8", ["const:b9e3ec:8", "const:4:8"]]
+ 00b9e3ec ["CALL", null, ["callee:00c5de70:8"]]
- 00b9e168 bytes 9efe0294
+ 00b9e3ec bytes a1fe0294
- 00b9e184 ["INT_ADD", "register:40f0:8", ["const:b9e184:8", "const:4:8"]]
- 00b9e184 ["CALL", null, ["callee:00c5de70:8"]]
+ 00b9e408 ["INT_ADD", "register:40f0:8", ["const:b9e408:8", "const:4:8"]]
+ 00b9e408 ["CALL", null, ["callee:00c5de70:8"]]
- 00b9e184 bytes 97fe0294
+ 00b9e408 bytes 9afe0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-428e951d818636464f9d4b55737aa46e"></a>

### [`00b9e3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e3ac.md) → [`00b9e630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e630.md) _ZNSt6__ndk115__inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dc70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc70.md) · 呼出先 4件 [`00b9eda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9eda0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dc70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc70.md) [`00c5de30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5de30.md)
- 新版 呼出元 1件 [`00c5df00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df00.md) · 呼出先 4件 [`00b9f024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f024.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5df00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df00.md) [`00c5e0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9e478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e3ac.md#insn-00b9e478) · [`00b9e550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e3ac.md#insn-00b9e550) · [`00b9e63c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e3ac.md#insn-00b9e63c)
- 新版 [`00b9e6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e630.md#insn-00b9e6fc) · [`00b9e7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e630.md#insn-00b9e7d4) · [`00b9e8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e630.md#insn-00b9e8c0)

~~~diff
- 00b9e478 ["INT_ADD", "register:40f0:8", ["const:b9e478:8", "const:4:8"]]
- 00b9e478 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9e6fc ["INT_ADD", "register:40f0:8", ["const:b9e6fc:8", "const:4:8"]]
+ 00b9e6fc ["CALL", null, ["callee:00c59380:8"]]
- 00b9e478 bytes 1eeb0294
+ 00b9e6fc bytes 21eb0294
- 00b9e550 ["INT_ADD", "register:40f0:8", ["const:b9e550:8", "const:4:8"]]
- 00b9e550 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9e7d4 ["INT_ADD", "register:40f0:8", ["const:b9e7d4:8", "const:4:8"]]
+ 00b9e7d4 ["CALL", null, ["callee:00c59380:8"]]
- 00b9e550 bytes e8ea0294
+ 00b9e7d4 bytes ebea0294
- 00b9e63c ["INT_ADD", "register:40f0:8", ["const:b9e63c:8", "const:4:8"]]
- 00b9e63c ["CALL", null, ["callee:00c59380:8"]]
+ 00b9e8c0 ["INT_ADD", "register:40f0:8", ["const:b9e8c0:8", "const:4:8"]]
+ 00b9e8c0 ["CALL", null, ["callee:00c59380:8"]]
- 00b9e63c bytes adea0294
+ 00b9e8c0 bytes b0ea0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9e05789562b46537db9947208b9a70b5"></a>

### [`00b9e7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e7d4.md) → [`00b9ea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ea58.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ddd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5ddd0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e060.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9e884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e7d4.md#insn-00b9e884) · [`00b9e90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e7d4.md#insn-00b9e90c)
- 新版 [`00b9eb08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ea58.md#insn-00b9eb08) · [`00b9eb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ea58.md#insn-00b9eb90)

~~~diff
- 00b9e884 ["INT_ADD", "register:40f0:8", ["const:b9e884:8", "const:4:8"]]
- 00b9e884 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9eb08 ["INT_ADD", "register:40f0:8", ["const:b9eb08:8", "const:4:8"]]
+ 00b9eb08 ["CALL", null, ["callee:00c59380:8"]]
- 00b9e884 bytes 1bea0294
+ 00b9eb08 bytes 1eea0294
- 00b9e90c ["INT_ADD", "register:40f0:8", ["const:b9e90c:8", "const:4:8"]]
- 00b9e90c ["CALL", null, ["callee:00c59380:8"]]
+ 00b9eb90 ["INT_ADD", "register:40f0:8", ["const:b9eb90:8", "const:4:8"]]
+ 00b9eb90 ["CALL", null, ["callee:00c59380:8"]]
- 00b9e90c bytes f9e90294
+ 00b9eb90 bytes fce90294
~~~


<a id="compare-e32ce096e63598f03384330952a2ef08"></a>

### [`00b9e98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e98c.md) → [`00b9ec10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ec10.md) _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6Offse

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5de30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5de30.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd70.md)
- 新版 呼出元 1件 [`00c5e0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0c0.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5e000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e000.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9eb18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e98c.md#insn-00b9eb18) · [`00b9ec08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e98c.md#insn-00b9ec08) · [`00b9ec64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e98c.md#insn-00b9ec64)
- 新版 [`00b9ed9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ec10.md#insn-00b9ed9c) · [`00b9ee8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ec10.md#insn-00b9ee8c) · [`00b9eee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9ec10.md#insn-00b9eee8)

~~~diff
- 00b9eb18 ["INT_ADD", "register:40f0:8", ["const:b9eb18:8", "const:4:8"]]
- 00b9eb18 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9ed9c ["INT_ADD", "register:40f0:8", ["const:b9ed9c:8", "const:4:8"]]
+ 00b9ed9c ["CALL", null, ["callee:00c59380:8"]]
- 00b9eb18 bytes 76e90294
+ 00b9ed9c bytes 79e90294
- 00b9ec08 ["INT_ADD", "register:40f0:8", ["const:b9ec08:8", "const:4:8"]]
- 00b9ec08 ["CALL", null, ["callee:00c5e000:8"]]
+ 00b9ee8c ["INT_ADD", "register:40f0:8", ["const:b9ee8c:8", "const:4:8"]]
+ 00b9ee8c ["CALL", null, ["callee:00c5e000:8"]]
- 00b9ec08 bytes 5afc0294
+ 00b9ee8c bytes 5dfc0294
- 00b9ec64 ["INT_ADD", "register:40f0:8", ["const:b9ec64:8", "const:4:8"]]
- 00b9ec64 ["CALL", null, ["callee:00c59210:8"]]
+ 00b9eee8 ["INT_ADD", "register:40f0:8", ["const:b9eee8:8", "const:4:8"]]
+ 00b9eee8 ["CALL", null, ["callee:00c59210:8"]]
- 00b9ec64 bytes c7e80294
+ 00b9eee8 bytes cae80294
~~~


<a id="compare-dc8a0b7fc9c380236428cdc5020cfb7f"></a>

### [`00b9ec68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9ec68.md) → [`00b9eeec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9eeec.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection8KeyValueEEEPNS1_6OffsetIS6_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd70.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e000.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9ed2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9ec68.md#insn-00b9ed2c)
- 新版 [`00b9efb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9eeec.md#insn-00b9efb0)

~~~diff
- 00b9ed2c ["INT_ADD", "register:40f0:8", ["const:b9ed2c:8", "const:4:8"]]
- 00b9ed2c ["CALL", null, ["callee:00c59380:8"]]
+ 00b9efb0 ["INT_ADD", "register:40f0:8", ["const:b9efb0:8", "const:4:8"]]
+ 00b9efb0 ["CALL", null, ["callee:00c59380:8"]]
- 00b9ed2c bytes f1e80294
+ 00b9efb0 bytes f4e80294
~~~


<a id="compare-b90d0dfc2ff6cb625bb9ac05cf080b95"></a>

### [`00b9eda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9eda0.md) → [`00b9f024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f024.md) FUN_00b9f024

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b9e3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9e3ac.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00b9e630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9e/00b9e630.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9ee60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9eda0.md#insn-00b9ee60) · [`00b9ee8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9eda0.md#insn-00b9ee8c)
- 新版 [`00b9f0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f024.md#insn-00b9f0e4) · [`00b9f110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f024.md#insn-00b9f110)

~~~diff
- 00b9ee60 ["INT_ADD", "register:40f0:8", ["const:b9ee60:8", "const:4:8"]]
- 00b9ee60 ["CALL", null, ["callee:00c59270:8"]]
+ 00b9f0e4 ["INT_ADD", "register:40f0:8", ["const:b9f0e4:8", "const:4:8"]]
+ 00b9f0e4 ["CALL", null, ["callee:00c59270:8"]]
- 00b9ee60 bytes 60e80294
+ 00b9f0e4 bytes 63e80294
- 00b9ee8c ["INT_ADD", "register:40f0:8", ["const:b9ee8c:8", "const:4:8"]]
- 00b9ee8c ["CALL", null, ["callee:00c59270:8"]]
+ 00b9f110 ["INT_ADD", "register:40f0:8", ["const:b9f110:8", "const:4:8"]]
+ 00b9f110 ["CALL", null, ["callee:00c59270:8"]]
- 00b9ee8c bytes 55e80294
+ 00b9f110 bytes 58e80294
~~~


<a id="compare-c77455a6bc8eda54f66879423c993d30"></a>

### [`00b9ef68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9ef68.md) → [`00b9f1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f1ec.md) _ZNK10reflection6Schema6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5da10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da10.md) · 呼出先 4件 [`00c5d9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9c0.md) [`00c5d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9d0.md) [`00c5da00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da00.md) [`00c5da40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da40.md)
- 新版 呼出元 1件 [`00c5dca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dca0.md) · 呼出先 4件 [`00c5dc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc50.md) [`00c5dc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc60.md) [`00c5dc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc90.md) [`00c5dcd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dcd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9f144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9ef68.md#insn-00b9f144) · [`00b9f270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9ef68.md#insn-00b9f270) · [`00b9f504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9e/00b9ef68.md#insn-00b9f504)
- 新版 [`00b9f3c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f1ec.md#insn-00b9f3c8) · [`00b9f4f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f1ec.md#insn-00b9f4f4) · [`00b9f788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9f1ec.md#insn-00b9f788)

~~~diff
- 00b9f144 ["INT_ADD", "register:40f0:8", ["const:b9f144:8", "const:4:8"]]
- 00b9f144 ["CALL", null, ["callee:00c5dc90:8"]]
+ 00b9f3c8 ["INT_ADD", "register:40f0:8", ["const:b9f3c8:8", "const:4:8"]]
+ 00b9f3c8 ["CALL", null, ["callee:00c5dc90:8"]]
- 00b9f144 bytes 2ffa0294
+ 00b9f3c8 bytes 32fa0294
- 00b9f270 ["INT_ADD", "register:40f0:8", ["const:b9f270:8", "const:4:8"]]
- 00b9f270 ["CALL", null, ["callee:00c5dc60:8"]]
+ 00b9f4f4 ["INT_ADD", "register:40f0:8", ["const:b9f4f4:8", "const:4:8"]]
+ 00b9f4f4 ["CALL", null, ["callee:00c5dc60:8"]]
- 00b9f270 bytes d8f90294
+ 00b9f4f4 bytes dbf90294
- 00b9f504 ["INT_ADD", "register:40f0:8", ["const:b9f504:8", "const:4:8"]]
- 00b9f504 ["CALL", null, ["callee:00c5dc90:8"]]
+ 00b9f788 ["INT_ADD", "register:40f0:8", ["const:b9f788:8", "const:4:8"]]
+ 00b9f788 ["CALL", null, ["callee:00c5dc90:8"]]
- 00b9f504 bytes 3ff90294
+ 00b9f788 bytes 42f90294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8cb3e4ce473faf8b0db27d7f3778a922"></a>

### [`00b9f7e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9f/00b9f7e0.md) → [`00b9fa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9fa64.md) _ZNK10reflection6Object6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5da00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da00.md) · 呼出先 2件 [`00c5d9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9f0.md) [`00c5da50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da50.md)
- 新版 呼出元 1件 [`00c5dc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc90.md) · 呼出先 2件 [`00c5dc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc80.md) [`00c5dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9faa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9f/00b9f7e0.md#insn-00b9faa4) · [`00b9fcc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9f/00b9f7e0.md#insn-00b9fcc4)
- 新版 [`00b9fd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9fa64.md#insn-00b9fd28) · [`00b9ff48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9f/00b9fa64.md#insn-00b9ff48)

~~~diff
- 00b9faa4 ["INT_ADD", "register:40f0:8", ["const:b9faa4:8", "const:4:8"]]
- 00b9faa4 ["CALL", null, ["callee:00c5dc80:8"]]
+ 00b9fd28 ["INT_ADD", "register:40f0:8", ["const:b9fd28:8", "const:4:8"]]
+ 00b9fd28 ["CALL", null, ["callee:00c5dc80:8"]]
- 00b9faa4 bytes d3f70294
+ 00b9fd28 bytes d6f70294
- 00b9fcc4 ["INT_ADD", "register:40f0:8", ["const:b9fcc4:8", "const:4:8"]]
- 00b9fcc4 ["CALL", null, ["callee:00c5dce0:8"]]
+ 00b9ff48 ["INT_ADD", "register:40f0:8", ["const:b9ff48:8", "const:4:8"]]
+ 00b9ff48 ["CALL", null, ["callee:00c5dce0:8"]]
- 00b9fcc4 bytes 63f70294
+ 00b9ff48 bytes 66f70294
~~~


<a id="compare-7f3724f3cf332e630bf3270caebb900c"></a>

### [`00b9ffa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9f/00b9ffa4.md) → [`00ba0228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0228.md) _ZNK10reflection5Field6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9f0.md) · 呼出先 2件 [`00c5d9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9e0.md) [`00c5da50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da50.md)
- 新版 呼出元 1件 [`00c5dc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc80.md) · 呼出先 2件 [`00c5dc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc70.md) [`00c5dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba01e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9f/00b9ffa4.md#insn-00ba01e4) · [`00ba0550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9f/00b9ffa4.md#insn-00ba0550)
- 新版 [`00ba0468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0228.md#insn-00ba0468) · [`00ba07d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0228.md#insn-00ba07d4)

~~~diff
- 00ba01e4 ["INT_ADD", "register:40f0:8", ["const:ba01e4:8", "const:4:8"]]
- 00ba01e4 ["CALL", null, ["callee:00c5dc70:8"]]
+ 00ba0468 ["INT_ADD", "register:40f0:8", ["const:ba0468:8", "const:4:8"]]
+ 00ba0468 ["CALL", null, ["callee:00c5dc70:8"]]
- 00ba01e4 bytes fff50294
+ 00ba0468 bytes 02f60294
- 00ba0550 ["INT_ADD", "register:40f0:8", ["const:ba0550:8", "const:4:8"]]
- 00ba0550 ["CALL", null, ["callee:00c5dce0:8"]]
+ 00ba07d4 ["INT_ADD", "register:40f0:8", ["const:ba07d4:8", "const:4:8"]]
+ 00ba07d4 ["CALL", null, ["callee:00c5dce0:8"]]
- 00ba0550 bytes 40f50294
+ 00ba07d4 bytes 43f50294
~~~


<a id="compare-b4f84a287bab1ab968e6add33588eb37"></a>

### [`00ba0c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba0/00ba0c84.md) → [`00ba0f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0f08.md) _ZNK10reflection4Enum6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9d0.md) · 呼出先 3件 [`00c5d9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9e0.md) [`00c5da20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da20.md) [`00c5da50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da50.md)
- 新版 呼出元 1件 [`00c5dc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc60.md) · 呼出先 3件 [`00c5dc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc70.md) [`00c5dcb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dcb0.md) [`00c5dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba0f5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba0/00ba0c84.md#insn-00ba0f5c) · [`00ba106c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba0/00ba0c84.md#insn-00ba106c) · [`00ba11bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba0/00ba0c84.md#insn-00ba11bc)
- 新版 [`00ba11e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0f08.md#insn-00ba11e0) · [`00ba12f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0f08.md#insn-00ba12f0) · [`00ba1440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba0/00ba0f08.md#insn-00ba1440)

~~~diff
- 00ba0f5c ["INT_ADD", "register:40f0:8", ["const:ba0f5c:8", "const:4:8"]]
- 00ba0f5c ["CALL", null, ["callee:00c5dcb0:8"]]
+ 00ba11e0 ["INT_ADD", "register:40f0:8", ["const:ba11e0:8", "const:4:8"]]
+ 00ba11e0 ["CALL", null, ["callee:00c5dcb0:8"]]
- 00ba0f5c bytes b1f20294
+ 00ba11e0 bytes b4f20294
- 00ba106c ["INT_ADD", "register:40f0:8", ["const:ba106c:8", "const:4:8"]]
- 00ba106c ["CALL", null, ["callee:00c5dc70:8"]]
+ 00ba12f0 ["INT_ADD", "register:40f0:8", ["const:ba12f0:8", "const:4:8"]]
+ 00ba12f0 ["CALL", null, ["callee:00c5dc70:8"]]
- 00ba106c bytes 5df20294
+ 00ba12f0 bytes 60f20294
- 00ba11bc ["INT_ADD", "register:40f0:8", ["const:ba11bc:8", "const:4:8"]]
- 00ba11bc ["CALL", null, ["callee:00c5dce0:8"]]
+ 00ba1440 ["INT_ADD", "register:40f0:8", ["const:ba1440:8", "const:4:8"]]
+ 00ba1440 ["CALL", null, ["callee:00c5dce0:8"]]
- 00ba11bc bytes 25f20294
+ 00ba1440 bytes 28f20294
~~~


<a id="compare-1c177e1439091a612e504ff155a2531e"></a>

### [`00ba14d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba1/00ba14d4.md) → [`00ba1758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba1/00ba1758.md) _ZNK10reflection7EnumVal6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5da20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da20.md) · 呼出先 2件 [`00c5d9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9e0.md) [`00c5da50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da50.md)
- 新版 呼出元 1件 [`00c5dcb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dcb0.md) · 呼出先 2件 [`00c5dc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc70.md) [`00c5dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba173c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba1/00ba14d4.md#insn-00ba173c) · [`00ba19f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba1/00ba14d4.md#insn-00ba19f8)
- 新版 [`00ba19c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba1/00ba1758.md#insn-00ba19c0) · [`00ba1c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba1/00ba1758.md#insn-00ba1c7c)

~~~diff
- 00ba173c ["INT_ADD", "register:40f0:8", ["const:ba173c:8", "const:4:8"]]
- 00ba173c ["CALL", null, ["callee:00c5dc70:8"]]
+ 00ba19c0 ["INT_ADD", "register:40f0:8", ["const:ba19c0:8", "const:4:8"]]
+ 00ba19c0 ["CALL", null, ["callee:00c5dc70:8"]]
- 00ba173c bytes a9f00294
+ 00ba19c0 bytes acf00294
- 00ba19f8 ["INT_ADD", "register:40f0:8", ["const:ba19f8:8", "const:4:8"]]
- 00ba19f8 ["CALL", null, ["callee:00c5dce0:8"]]
+ 00ba1c7c ["INT_ADD", "register:40f0:8", ["const:ba1c7c:8", "const:4:8"]]
+ 00ba1c7c ["CALL", null, ["callee:00c5dce0:8"]]
- 00ba19f8 bytes 16f00294
+ 00ba1c7c bytes 19f00294
~~~


<a id="compare-61eb359873a8ad7fdb7a74214a7a4404"></a>

### [`00ba1a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba1/00ba1a28.md) → [`00ba1cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba1/00ba1cac.md) _ZNK10reflection7Service6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5da40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da40.md) · 呼出先 2件 [`00c5da30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da30.md) [`00c5da50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da50.md)
- 新版 呼出元 1件 [`00c5dcd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dcd0.md) · 呼出先 2件 [`00c5dcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dcc0.md) [`00c5dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba1cdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba1/00ba1a28.md#insn-00ba1cdc) · [`00ba1e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba1/00ba1a28.md#insn-00ba1e18)
- 新版 [`00ba1f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba1/00ba1cac.md#insn-00ba1f60) · [`00ba209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba1/00ba1cac.md#insn-00ba209c)

~~~diff
- 00ba1cdc ["INT_ADD", "register:40f0:8", ["const:ba1cdc:8", "const:4:8"]]
- 00ba1cdc ["CALL", null, ["callee:00c5dcc0:8"]]
+ 00ba1f60 ["INT_ADD", "register:40f0:8", ["const:ba1f60:8", "const:4:8"]]
+ 00ba1f60 ["CALL", null, ["callee:00c5dcc0:8"]]
- 00ba1cdc bytes 55ef0294
+ 00ba1f60 bytes 58ef0294
- 00ba1e18 ["INT_ADD", "register:40f0:8", ["const:ba1e18:8", "const:4:8"]]
- 00ba1e18 ["CALL", null, ["callee:00c5dce0:8"]]
+ 00ba209c ["INT_ADD", "register:40f0:8", ["const:ba209c:8", "const:4:8"]]
+ 00ba209c ["CALL", null, ["callee:00c5dce0:8"]]
- 00ba1e18 bytes 0eef0294
+ 00ba209c bytes 11ef0294
~~~


<a id="compare-a211a2ccb981d8b5606c7e2b74269220"></a>

### [`00ba20e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba2/00ba20e0.md) → [`00ba2364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2364.md) _ZNK10reflection7RPCCall6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5da30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da30.md) · 呼出先 2件 [`00c5da00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da00.md) [`00c5da50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da50.md)
- 新版 呼出元 1件 [`00c5dcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dcc0.md) · 呼出先 2件 [`00c5dc90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc90.md) [`00c5dce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba2320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba2/00ba20e0.md#insn-00ba2320) · [`00ba23d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba2/00ba20e0.md#insn-00ba23d4) · [`00ba2524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba2/00ba20e0.md#insn-00ba2524)
- 新版 [`00ba25a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2364.md#insn-00ba25a4) · [`00ba2658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2364.md#insn-00ba2658) · [`00ba27a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2364.md#insn-00ba27a8)

~~~diff
- 00ba2320 ["INT_ADD", "register:40f0:8", ["const:ba2320:8", "const:4:8"]]
- 00ba2320 ["CALL", null, ["callee:00c5dc90:8"]]
+ 00ba25a4 ["INT_ADD", "register:40f0:8", ["const:ba25a4:8", "const:4:8"]]
+ 00ba25a4 ["CALL", null, ["callee:00c5dc90:8"]]
- 00ba2320 bytes b8ed0294
+ 00ba25a4 bytes bbed0294
- 00ba23d4 ["INT_ADD", "register:40f0:8", ["const:ba23d4:8", "const:4:8"]]
- 00ba23d4 ["CALL", null, ["callee:00c5dc90:8"]]
+ 00ba2658 ["INT_ADD", "register:40f0:8", ["const:ba2658:8", "const:4:8"]]
+ 00ba2658 ["CALL", null, ["callee:00c5dc90:8"]]
- 00ba23d4 bytes 8bed0294
+ 00ba2658 bytes 8eed0294
- 00ba2524 ["INT_ADD", "register:40f0:8", ["const:ba2524:8", "const:4:8"]]
- 00ba2524 ["CALL", null, ["callee:00c5dce0:8"]]
+ 00ba27a8 ["INT_ADD", "register:40f0:8", ["const:ba27a8:8", "const:4:8"]]
+ 00ba27a8 ["CALL", null, ["callee:00c5dce0:8"]]
- 00ba2524 bytes 4bed0294
+ 00ba27a8 bytes 4eed0294
~~~


<a id="compare-e41a85f66288d1c9ef5b0794af3243a4"></a>

### [`00ba2a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba2/00ba2a2c.md) → [`00ba2cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2cb0.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9NamespaceEEENS_19__map_value

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e000.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e290.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba2ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba2/00ba2a2c.md#insn-00ba2ac8) · [`00ba2b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba2/00ba2a2c.md#insn-00ba2b08)
- 新版 [`00ba2d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2cb0.md#insn-00ba2d4c) · [`00ba2d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba2/00ba2cb0.md#insn-00ba2d8c)

~~~diff
- 00ba2ac8 ["INT_ADD", "register:40f0:8", ["const:ba2ac8:8", "const:4:8"]]
- 00ba2ac8 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba2d4c ["INT_ADD", "register:40f0:8", ["const:ba2d4c:8", "const:4:8"]]
+ 00ba2d4c ["CALL", null, ["callee:00c59380:8"]]
- 00ba2ac8 bytes 8ad90294
+ 00ba2d4c bytes 8dd90294
- 00ba2b08 ["INT_ADD", "register:40f0:8", ["const:ba2b08:8", "const:4:8"]]
- 00ba2b08 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba2d8c ["INT_ADD", "register:40f0:8", ["const:ba2d8c:8", "const:4:8"]]
+ 00ba2d8c ["CALL", null, ["callee:00c59380:8"]]
- 00ba2b08 bytes 7ad90294
+ 00ba2d8c bytes 7dd90294
~~~


<a id="compare-3232aeb4f9f56a92923fc50253b14176"></a>

### [`00ba323c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba323c.md) → [`00ba34c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba34c0.md) _ZN11flatbuffers15vector_downwardIjE10reallocateEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5cee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cef0.md)
- 新版 呼出元 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5d180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d180.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba32cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba323c.md#insn-00ba32cc) · [`00ba32e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba323c.md#insn-00ba32e4) · [`00ba32f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba323c.md#insn-00ba32f0)
- 新版 [`00ba3550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba34c0.md#insn-00ba3550) · [`00ba3568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba34c0.md#insn-00ba3568) · [`00ba3574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba34c0.md#insn-00ba3574)

~~~diff
- 00ba32cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00ba32cc ["INT_ADD", "register:40f0:8", ["const:ba32cc:8", "const:4:8"]]
- 00ba32cc ["CALLIND", null, ["register:0:8"]]
+ 00ba3550 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00ba3550 ["INT_ADD", "register:40f0:8", ["const:ba3550:8", "const:4:8"]]
+ 00ba3550 ["CALLIND", null, ["register:0:8"]]
- 00ba32cc bytes 00013fd6
+ 00ba3550 bytes 00013fd6
- 00ba32e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00ba32e4 ["INT_ADD", "register:40f0:8", ["const:ba32e4:8", "const:4:8"]]
- 00ba32e4 ["CALLIND", null, ["register:0:8"]]
+ 00ba3568 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00ba3568 ["INT_ADD", "register:40f0:8", ["const:ba3568:8", "const:4:8"]]
+ 00ba3568 ["CALLIND", null, ["register:0:8"]]
- 00ba32e4 bytes 00013fd6
+ 00ba3568 bytes 00013fd6
- 00ba32f0 ["INT_ADD", "register:40f0:8", ["const:ba32f0:8", "const:4:8"]]
- 00ba32f0 ["CALL", null, ["callee:00c5d180:8"]]
+ 00ba3574 ["INT_ADD", "register:40f0:8", ["const:ba3574:8", "const:4:8"]]
+ 00ba3574 ["CALL", null, ["callee:00c5d180:8"]]
- 00ba32f0 bytes 00e70294
+ 00ba3574 bytes 03e70294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4e50e5e282315a2e15cda70bd2bc7ac"></a>

### [`00ba3368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3368.md) → [`00ba35ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba35ec.md) _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection5FieldEEEPNS1_6OffsetIS6_EEEEvT0_S

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbb0.md) · 呼出先 4件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbb0.md) [`00c5dc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc40.md) [`00c5dce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dce0.md)
- 新版 呼出元 1件 [`00c5de40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de40.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de40.md) [`00c5ded0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ded0.md) [`00c5df70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba3404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3368.md#insn-00ba3404) · [`00ba34f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3368.md#insn-00ba34f0) · [`00ba3558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3368.md#insn-00ba3558)
- 新版 [`00ba3688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba35ec.md#insn-00ba3688) · [`00ba3774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba35ec.md#insn-00ba3774) · [`00ba37dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba35ec.md#insn-00ba37dc)

~~~diff
- 00ba3404 ["INT_ADD", "register:40f0:8", ["const:ba3404:8", "const:4:8"]]
- 00ba3404 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba3688 ["INT_ADD", "register:40f0:8", ["const:ba3688:8", "const:4:8"]]
+ 00ba3688 ["CALL", null, ["callee:00c59380:8"]]
- 00ba3404 bytes 3bd70294
+ 00ba3688 bytes 3ed70294
- 00ba34f0 ["INT_ADD", "register:40f0:8", ["const:ba34f0:8", "const:4:8"]]
- 00ba34f0 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba3774 ["INT_ADD", "register:40f0:8", ["const:ba3774:8", "const:4:8"]]
+ 00ba3774 ["CALL", null, ["callee:00c59380:8"]]
- 00ba34f0 bytes 00d70294
+ 00ba3774 bytes 03d70294
- 00ba3558 ["INT_ADD", "register:40f0:8", ["const:ba3558:8", "const:4:8"]]
- 00ba3558 ["CALL", null, ["callee:00c5de40:8"]]
+ 00ba37dc ["INT_ADD", "register:40f0:8", ["const:ba37dc:8", "const:4:8"]]
+ 00ba37dc ["CALL", null, ["callee:00c5de40:8"]]
- 00ba3558 bytes 96e90294
+ 00ba37dc bytes 99e90294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-683458d82b258e15ebf73e6da9e5d994"></a>

### [`00ba3834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3834.md) → [`00ba3ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba3ab8.md) _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection5FieldEEEPNS1_6OffsetIS6_EEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dce0.md) · 呼出先 3件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbb0.md) [`00c5dda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dda0.md)
- 新版 呼出元 1件 [`00c5df70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df70.md) · 呼出先 3件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de40.md) [`00c5e030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e030.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba38e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3834.md#insn-00ba38e8) · [`00ba399c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3834.md#insn-00ba399c) · [`00ba39b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3834.md#insn-00ba39b8)
- 新版 [`00ba3b6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba3ab8.md#insn-00ba3b6c) · [`00ba3c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba3ab8.md#insn-00ba3c20) · [`00ba3c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba3ab8.md#insn-00ba3c3c)

~~~diff
- 00ba38e8 ["INT_ADD", "register:40f0:8", ["const:ba38e8:8", "const:4:8"]]
- 00ba38e8 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba3b6c ["INT_ADD", "register:40f0:8", ["const:ba3b6c:8", "const:4:8"]]
+ 00ba3b6c ["CALL", null, ["callee:00c59380:8"]]
- 00ba38e8 bytes 02d60294
+ 00ba3b6c bytes 05d60294
- 00ba399c ["INT_ADD", "register:40f0:8", ["const:ba399c:8", "const:4:8"]]
- 00ba399c ["CALL", null, ["callee:00c5de40:8"]]
+ 00ba3c20 ["INT_ADD", "register:40f0:8", ["const:ba3c20:8", "const:4:8"]]
+ 00ba3c20 ["CALL", null, ["callee:00c5de40:8"]]
- 00ba399c bytes 85e80294
+ 00ba3c20 bytes 88e80294
- 00ba39b8 ["INT_ADD", "register:40f0:8", ["const:ba39b8:8", "const:4:8"]]
- 00ba39b8 ["CALL", null, ["callee:00c5de40:8"]]
+ 00ba3c3c ["INT_ADD", "register:40f0:8", ["const:ba3c3c:8", "const:4:8"]]
+ 00ba3c3c ["CALL", null, ["callee:00c5de40:8"]]
- 00ba39b8 bytes 7ee80294
+ 00ba3c3c bytes 81e80294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e811115e117ed10b13d5ba75459d9fe"></a>

### [`00ba3be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3be0.md) → [`00ba3e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba3e64.md) _ZNSt6__ndk115__inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection5FieldEEEPNS1_6OffsetIS6_EEEEvT0

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc40.md) · 呼出先 4件 [`00ba45d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba45d4.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc40.md) [`00c5de00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5de00.md)
- 新版 呼出元 1件 [`00c5ded0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ded0.md) · 呼出先 4件 [`00ba4858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4858.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5ded0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ded0.md) [`00c5e090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e090.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba3cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3be0.md#insn-00ba3cac) · [`00ba3d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3be0.md#insn-00ba3d84) · [`00ba3e70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3be0.md#insn-00ba3e70)
- 新版 [`00ba3f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba3e64.md#insn-00ba3f30) · [`00ba4008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba3e64.md#insn-00ba4008) · [`00ba40f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba3e64.md#insn-00ba40f4)

~~~diff
- 00ba3cac ["INT_ADD", "register:40f0:8", ["const:ba3cac:8", "const:4:8"]]
- 00ba3cac ["CALL", null, ["callee:00c59380:8"]]
+ 00ba3f30 ["INT_ADD", "register:40f0:8", ["const:ba3f30:8", "const:4:8"]]
+ 00ba3f30 ["CALL", null, ["callee:00c59380:8"]]
- 00ba3cac bytes 11d50294
+ 00ba3f30 bytes 14d50294
- 00ba3d84 ["INT_ADD", "register:40f0:8", ["const:ba3d84:8", "const:4:8"]]
- 00ba3d84 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba4008 ["INT_ADD", "register:40f0:8", ["const:ba4008:8", "const:4:8"]]
+ 00ba4008 ["CALL", null, ["callee:00c59380:8"]]
- 00ba3d84 bytes dbd40294
+ 00ba4008 bytes ded40294
- 00ba3e70 ["INT_ADD", "register:40f0:8", ["const:ba3e70:8", "const:4:8"]]
- 00ba3e70 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba40f4 ["INT_ADD", "register:40f0:8", ["const:ba40f4:8", "const:4:8"]]
+ 00ba40f4 ["CALL", null, ["callee:00c59380:8"]]
- 00ba3e70 bytes a0d40294
+ 00ba40f4 bytes a3d40294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bbf00ec015869c60abd1602b4f597f9"></a>

### [`00ba4008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba4008.md) → [`00ba428c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba428c.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection5FieldEEEPNS1_6OffsetIS6_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dda0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e030.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba40b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba4008.md#insn-00ba40b8) · [`00ba4140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba4008.md#insn-00ba4140)
- 新版 [`00ba433c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba428c.md#insn-00ba433c) · [`00ba43c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba428c.md#insn-00ba43c4)

~~~diff
- 00ba40b8 ["INT_ADD", "register:40f0:8", ["const:ba40b8:8", "const:4:8"]]
- 00ba40b8 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba433c ["INT_ADD", "register:40f0:8", ["const:ba433c:8", "const:4:8"]]
+ 00ba433c ["CALL", null, ["callee:00c59380:8"]]
- 00ba40b8 bytes 0ed40294
+ 00ba433c bytes 11d40294
- 00ba4140 ["INT_ADD", "register:40f0:8", ["const:ba4140:8", "const:4:8"]]
- 00ba4140 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba43c4 ["INT_ADD", "register:40f0:8", ["const:ba43c4:8", "const:4:8"]]
+ 00ba43c4 ["CALL", null, ["callee:00c59380:8"]]
- 00ba4140 bytes ecd30294
+ 00ba43c4 bytes efd30294
~~~


<a id="compare-844f870db6a34ddc08f74d3d59878b10"></a>

### [`00ba41c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba41c0.md) → [`00ba4444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4444.md) _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection5FieldEEEPNS1_6OffsetIS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5de00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5de00.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd40.md)
- 新版 呼出元 1件 [`00c5e090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e090.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba434c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba41c0.md#insn-00ba434c) · [`00ba443c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba41c0.md#insn-00ba443c) · [`00ba4498`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba41c0.md#insn-00ba4498)
- 新版 [`00ba45d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4444.md#insn-00ba45d0) · [`00ba46c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4444.md#insn-00ba46c0) · [`00ba471c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4444.md#insn-00ba471c)

~~~diff
- 00ba434c ["INT_ADD", "register:40f0:8", ["const:ba434c:8", "const:4:8"]]
- 00ba434c ["CALL", null, ["callee:00c59380:8"]]
+ 00ba45d0 ["INT_ADD", "register:40f0:8", ["const:ba45d0:8", "const:4:8"]]
+ 00ba45d0 ["CALL", null, ["callee:00c59380:8"]]
- 00ba434c bytes 69d30294
+ 00ba45d0 bytes 6cd30294
- 00ba443c ["INT_ADD", "register:40f0:8", ["const:ba443c:8", "const:4:8"]]
- 00ba443c ["CALL", null, ["callee:00c5dfd0:8"]]
+ 00ba46c0 ["INT_ADD", "register:40f0:8", ["const:ba46c0:8", "const:4:8"]]
+ 00ba46c0 ["CALL", null, ["callee:00c5dfd0:8"]]
- 00ba443c bytes 41e60294
+ 00ba46c0 bytes 44e60294
- 00ba4498 ["INT_ADD", "register:40f0:8", ["const:ba4498:8", "const:4:8"]]
- 00ba4498 ["CALL", null, ["callee:00c59210:8"]]
+ 00ba471c ["INT_ADD", "register:40f0:8", ["const:ba471c:8", "const:4:8"]]
+ 00ba471c ["CALL", null, ["callee:00c59210:8"]]
- 00ba4498 bytes bad20294
+ 00ba471c bytes bdd20294
~~~


<a id="compare-1c2b3ac61f7c56d8b72d98e16325e67b"></a>

### [`00ba449c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba449c.md) → [`00ba4720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4720.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection5FieldEEEPNS1_6OffsetIS6_EES

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd40.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5dfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfd0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba4560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba449c.md#insn-00ba4560)
- 新版 [`00ba47e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4720.md#insn-00ba47e4)

~~~diff
- 00ba4560 ["INT_ADD", "register:40f0:8", ["const:ba4560:8", "const:4:8"]]
- 00ba4560 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba47e4 ["INT_ADD", "register:40f0:8", ["const:ba47e4:8", "const:4:8"]]
+ 00ba47e4 ["CALL", null, ["callee:00c59380:8"]]
- 00ba4560 bytes e4d20294
+ 00ba47e4 bytes e7d20294
~~~


<a id="compare-77576cc03cfcd62d16ee0022d368651f"></a>

### [`00ba45d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba45d4.md) → [`00ba4858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4858.md) FUN_00ba4858

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ba3be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba3/00ba3be0.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00ba3e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba3/00ba3e64.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba4694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba45d4.md#insn-00ba4694) · [`00ba46c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba45d4.md#insn-00ba46c0)
- 新版 [`00ba4918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4858.md#insn-00ba4918) · [`00ba4944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4858.md#insn-00ba4944)

~~~diff
- 00ba4694 ["INT_ADD", "register:40f0:8", ["const:ba4694:8", "const:4:8"]]
- 00ba4694 ["CALL", null, ["callee:00c59270:8"]]
+ 00ba4918 ["INT_ADD", "register:40f0:8", ["const:ba4918:8", "const:4:8"]]
+ 00ba4918 ["CALL", null, ["callee:00c59270:8"]]
- 00ba4694 bytes 53d20294
+ 00ba4918 bytes 56d20294
- 00ba46c0 ["INT_ADD", "register:40f0:8", ["const:ba46c0:8", "const:4:8"]]
- 00ba46c0 ["CALL", null, ["callee:00c59270:8"]]
+ 00ba4944 ["INT_ADD", "register:40f0:8", ["const:ba4944:8", "const:4:8"]]
+ 00ba4944 ["CALL", null, ["callee:00c59270:8"]]
- 00ba46c0 bytes 48d20294
+ 00ba4944 bytes 4bd20294
~~~


<a id="compare-240d045ddf563ed2d67021fa2f194adb"></a>

### [`00ba479c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba479c.md) → [`00ba4a20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4a20.md) _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEEEvT0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbc0.md) · 呼出先 4件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbc0.md) [`00c5dc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc50.md) [`00c5dcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dcf0.md)
- 新版 呼出元 1件 [`00c5de50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de50.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de50.md) [`00c5dee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dee0.md) [`00c5df80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba4838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba479c.md#insn-00ba4838) · [`00ba4924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba479c.md#insn-00ba4924) · [`00ba498c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba479c.md#insn-00ba498c)
- 新版 [`00ba4abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4a20.md#insn-00ba4abc) · [`00ba4ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4a20.md#insn-00ba4ba8) · [`00ba4c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4a20.md#insn-00ba4c10)

~~~diff
- 00ba4838 ["INT_ADD", "register:40f0:8", ["const:ba4838:8", "const:4:8"]]
- 00ba4838 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba4abc ["INT_ADD", "register:40f0:8", ["const:ba4abc:8", "const:4:8"]]
+ 00ba4abc ["CALL", null, ["callee:00c59380:8"]]
- 00ba4838 bytes 2ed20294
+ 00ba4abc bytes 31d20294
- 00ba4924 ["INT_ADD", "register:40f0:8", ["const:ba4924:8", "const:4:8"]]
- 00ba4924 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba4ba8 ["INT_ADD", "register:40f0:8", ["const:ba4ba8:8", "const:4:8"]]
+ 00ba4ba8 ["CALL", null, ["callee:00c59380:8"]]
- 00ba4924 bytes f3d10294
+ 00ba4ba8 bytes f6d10294
- 00ba498c ["INT_ADD", "register:40f0:8", ["const:ba498c:8", "const:4:8"]]
- 00ba498c ["CALL", null, ["callee:00c5de50:8"]]
+ 00ba4c10 ["INT_ADD", "register:40f0:8", ["const:ba4c10:8", "const:4:8"]]
+ 00ba4c10 ["CALL", null, ["callee:00c5de50:8"]]
- 00ba498c bytes 8de40294
+ 00ba4c10 bytes 90e40294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e9c76db3e84824a08c296c21e3869c4"></a>

### [`00ba4c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba4c68.md) → [`00ba4eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4eec.md) _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dcf0.md) · 呼出先 3件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbc0.md) [`00c5ddb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5ddb0.md)
- 新版 呼出元 1件 [`00c5df80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df80.md) · 呼出先 3件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de50.md) [`00c5e040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba4d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba4c68.md#insn-00ba4d1c) · [`00ba4dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba4c68.md#insn-00ba4dd0) · [`00ba4dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba4/00ba4c68.md#insn-00ba4dec)
- 新版 [`00ba4fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4eec.md#insn-00ba4fa0) · [`00ba5054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4eec.md#insn-00ba5054) · [`00ba5070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba4/00ba4eec.md#insn-00ba5070)

~~~diff
- 00ba4d1c ["INT_ADD", "register:40f0:8", ["const:ba4d1c:8", "const:4:8"]]
- 00ba4d1c ["CALL", null, ["callee:00c59380:8"]]
+ 00ba4fa0 ["INT_ADD", "register:40f0:8", ["const:ba4fa0:8", "const:4:8"]]
+ 00ba4fa0 ["CALL", null, ["callee:00c59380:8"]]
- 00ba4d1c bytes f5d00294
+ 00ba4fa0 bytes f8d00294
- 00ba4dd0 ["INT_ADD", "register:40f0:8", ["const:ba4dd0:8", "const:4:8"]]
- 00ba4dd0 ["CALL", null, ["callee:00c5de50:8"]]
+ 00ba5054 ["INT_ADD", "register:40f0:8", ["const:ba5054:8", "const:4:8"]]
+ 00ba5054 ["CALL", null, ["callee:00c5de50:8"]]
- 00ba4dd0 bytes 7ce30294
+ 00ba5054 bytes 7fe30294
- 00ba4dec ["INT_ADD", "register:40f0:8", ["const:ba4dec:8", "const:4:8"]]
- 00ba4dec ["CALL", null, ["callee:00c5de50:8"]]
+ 00ba5070 ["INT_ADD", "register:40f0:8", ["const:ba5070:8", "const:4:8"]]
+ 00ba5070 ["CALL", null, ["callee:00c5de50:8"]]
- 00ba4dec bytes 75e30294
+ 00ba5070 bytes 78e30294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9f13a276954541af6b5b616f5eb68e05"></a>

### [`00ba5014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5014.md) → [`00ba5298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5298.md) _ZNSt6__ndk115__inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EEEEvT

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc50.md) · 呼出先 4件 [`00ba5a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5a08.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc50.md) [`00c5de10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5de10.md)
- 新版 呼出元 1件 [`00c5dee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dee0.md) · 呼出先 4件 [`00ba5c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5c8c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dee0.md) [`00c5e0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba50e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5014.md#insn-00ba50e0) · [`00ba51b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5014.md#insn-00ba51b8) · [`00ba52a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5014.md#insn-00ba52a4)
- 新版 [`00ba5364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5298.md#insn-00ba5364) · [`00ba543c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5298.md#insn-00ba543c) · [`00ba5528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5298.md#insn-00ba5528)

~~~diff
- 00ba50e0 ["INT_ADD", "register:40f0:8", ["const:ba50e0:8", "const:4:8"]]
- 00ba50e0 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba5364 ["INT_ADD", "register:40f0:8", ["const:ba5364:8", "const:4:8"]]
+ 00ba5364 ["CALL", null, ["callee:00c59380:8"]]
- 00ba50e0 bytes 04d00294
+ 00ba5364 bytes 07d00294
- 00ba51b8 ["INT_ADD", "register:40f0:8", ["const:ba51b8:8", "const:4:8"]]
- 00ba51b8 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba543c ["INT_ADD", "register:40f0:8", ["const:ba543c:8", "const:4:8"]]
+ 00ba543c ["CALL", null, ["callee:00c59380:8"]]
- 00ba51b8 bytes cecf0294
+ 00ba543c bytes d1cf0294
- 00ba52a4 ["INT_ADD", "register:40f0:8", ["const:ba52a4:8", "const:4:8"]]
- 00ba52a4 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba5528 ["INT_ADD", "register:40f0:8", ["const:ba5528:8", "const:4:8"]]
+ 00ba5528 ["CALL", null, ["callee:00c59380:8"]]
- 00ba52a4 bytes 93cf0294
+ 00ba5528 bytes 96cf0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a966e9f887f96c3f06d31e25aa61ad8f"></a>

### [`00ba543c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba543c.md) → [`00ba56c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba56c0.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ddb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5ddb0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e040.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba54ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba543c.md#insn-00ba54ec) · [`00ba5574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba543c.md#insn-00ba5574)
- 新版 [`00ba5770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba56c0.md#insn-00ba5770) · [`00ba57f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba56c0.md#insn-00ba57f8)

~~~diff
- 00ba54ec ["INT_ADD", "register:40f0:8", ["const:ba54ec:8", "const:4:8"]]
- 00ba54ec ["CALL", null, ["callee:00c59380:8"]]
+ 00ba5770 ["INT_ADD", "register:40f0:8", ["const:ba5770:8", "const:4:8"]]
+ 00ba5770 ["CALL", null, ["callee:00c59380:8"]]
- 00ba54ec bytes 01cf0294
+ 00ba5770 bytes 04cf0294
- 00ba5574 ["INT_ADD", "register:40f0:8", ["const:ba5574:8", "const:4:8"]]
- 00ba5574 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba57f8 ["INT_ADD", "register:40f0:8", ["const:ba57f8:8", "const:4:8"]]
+ 00ba57f8 ["CALL", null, ["callee:00c59380:8"]]
- 00ba5574 bytes dfce0294
+ 00ba57f8 bytes e2ce0294
~~~


<a id="compare-815eb5afbbc158c93e37c86a918963e0"></a>

### [`00ba55f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba55f4.md) → [`00ba5878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5878.md) _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetI

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5de10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5de10.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dd50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd50.md)
- 新版 呼出元 1件 [`00c5e0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0a0.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfe0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba5780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba55f4.md#insn-00ba5780) · [`00ba5870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba55f4.md#insn-00ba5870) · [`00ba58cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba55f4.md#insn-00ba58cc)
- 新版 [`00ba5a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5878.md#insn-00ba5a04) · [`00ba5af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5878.md#insn-00ba5af4) · [`00ba5b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5878.md#insn-00ba5b50)

~~~diff
- 00ba5780 ["INT_ADD", "register:40f0:8", ["const:ba5780:8", "const:4:8"]]
- 00ba5780 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba5a04 ["INT_ADD", "register:40f0:8", ["const:ba5a04:8", "const:4:8"]]
+ 00ba5a04 ["CALL", null, ["callee:00c59380:8"]]
- 00ba5780 bytes 5cce0294
+ 00ba5a04 bytes 5fce0294
- 00ba5870 ["INT_ADD", "register:40f0:8", ["const:ba5870:8", "const:4:8"]]
- 00ba5870 ["CALL", null, ["callee:00c5dfe0:8"]]
+ 00ba5af4 ["INT_ADD", "register:40f0:8", ["const:ba5af4:8", "const:4:8"]]
+ 00ba5af4 ["CALL", null, ["callee:00c5dfe0:8"]]
- 00ba5870 bytes 38e10294
+ 00ba5af4 bytes 3be10294
- 00ba58cc ["INT_ADD", "register:40f0:8", ["const:ba58cc:8", "const:4:8"]]
- 00ba58cc ["CALL", null, ["callee:00c59210:8"]]
+ 00ba5b50 ["INT_ADD", "register:40f0:8", ["const:ba5b50:8", "const:4:8"]]
+ 00ba5b50 ["CALL", null, ["callee:00c59210:8"]]
- 00ba58cc bytes adcd0294
+ 00ba5b50 bytes b0cd0294
~~~


<a id="compare-b915bed032d90463d145ef1351e8a454"></a>

### [`00ba58d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba58d0.md) → [`00ba5b54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5b54.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection6ObjectEEEPNS1_6OffsetIS6_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd50.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5dfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfe0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba5994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba58d0.md#insn-00ba5994)
- 新版 [`00ba5c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5b54.md#insn-00ba5c18)

~~~diff
- 00ba5994 ["INT_ADD", "register:40f0:8", ["const:ba5994:8", "const:4:8"]]
- 00ba5994 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba5c18 ["INT_ADD", "register:40f0:8", ["const:ba5c18:8", "const:4:8"]]
+ 00ba5c18 ["CALL", null, ["callee:00c59380:8"]]
- 00ba5994 bytes d7cd0294
+ 00ba5c18 bytes dacd0294
~~~


<a id="compare-26716c1a15fa3c3f58f0f3aacd78cfe5"></a>

### [`00ba5a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5a08.md) → [`00ba5c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5c8c.md) FUN_00ba5c8c

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ba5014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5014.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00ba5298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5298.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba5ac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5a08.md#insn-00ba5ac8) · [`00ba5af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5a08.md#insn-00ba5af4)
- 新版 [`00ba5d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5c8c.md#insn-00ba5d4c) · [`00ba5d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5c8c.md#insn-00ba5d78)

~~~diff
- 00ba5ac8 ["INT_ADD", "register:40f0:8", ["const:ba5ac8:8", "const:4:8"]]
- 00ba5ac8 ["CALL", null, ["callee:00c59270:8"]]
+ 00ba5d4c ["INT_ADD", "register:40f0:8", ["const:ba5d4c:8", "const:4:8"]]
+ 00ba5d4c ["CALL", null, ["callee:00c59270:8"]]
- 00ba5ac8 bytes 46cd0294
+ 00ba5d4c bytes 49cd0294
- 00ba5af4 ["INT_ADD", "register:40f0:8", ["const:ba5af4:8", "const:4:8"]]
- 00ba5af4 ["CALL", null, ["callee:00c59270:8"]]
+ 00ba5d78 ["INT_ADD", "register:40f0:8", ["const:ba5d78:8", "const:4:8"]]
+ 00ba5d78 ["CALL", null, ["callee:00c59270:8"]]
- 00ba5af4 bytes 3bcd0294
+ 00ba5d78 bytes 3ecd0294
~~~


<a id="compare-54034cc7fd8704040a60f17b68874ea7"></a>

### [`00ba5bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5bd0.md) → [`00ba5e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5e54.md) _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EEEEvT0_SC

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dba0.md) · 呼出先 4件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dba0.md) [`00c5dc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc30.md) [`00c5dcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dcd0.md)
- 新版 呼出元 1件 [`00c5de30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de30.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de30.md) [`00c5dec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dec0.md) [`00c5df60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba5c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5bd0.md#insn-00ba5c6c) · [`00ba5d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5bd0.md#insn-00ba5d58) · [`00ba5dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba5/00ba5bd0.md#insn-00ba5dc0)
- 新版 [`00ba5ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5e54.md#insn-00ba5ef0) · [`00ba5fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5e54.md#insn-00ba5fdc) · [`00ba6044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba5/00ba5e54.md#insn-00ba6044)

~~~diff
- 00ba5c6c ["INT_ADD", "register:40f0:8", ["const:ba5c6c:8", "const:4:8"]]
- 00ba5c6c ["CALL", null, ["callee:00c59380:8"]]
+ 00ba5ef0 ["INT_ADD", "register:40f0:8", ["const:ba5ef0:8", "const:4:8"]]
+ 00ba5ef0 ["CALL", null, ["callee:00c59380:8"]]
- 00ba5c6c bytes 21cd0294
+ 00ba5ef0 bytes 24cd0294
- 00ba5d58 ["INT_ADD", "register:40f0:8", ["const:ba5d58:8", "const:4:8"]]
- 00ba5d58 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba5fdc ["INT_ADD", "register:40f0:8", ["const:ba5fdc:8", "const:4:8"]]
+ 00ba5fdc ["CALL", null, ["callee:00c59380:8"]]
- 00ba5d58 bytes e6cc0294
+ 00ba5fdc bytes e9cc0294
- 00ba5dc0 ["INT_ADD", "register:40f0:8", ["const:ba5dc0:8", "const:4:8"]]
- 00ba5dc0 ["CALL", null, ["callee:00c5de30:8"]]
+ 00ba6044 ["INT_ADD", "register:40f0:8", ["const:ba6044:8", "const:4:8"]]
+ 00ba6044 ["CALL", null, ["callee:00c5de30:8"]]
- 00ba5dc0 bytes 78df0294
+ 00ba6044 bytes 7bdf0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8beaae5e13358bbca421025115f636e1"></a>

### [`00ba609c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba609c.md) → [`00ba6320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6320.md) _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EEEEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dcd0.md) · 呼出先 3件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dba0.md) [`00c5dd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd90.md)
- 新版 呼出元 1件 [`00c5df60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df60.md) · 呼出先 3件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de30.md) [`00c5e020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba6150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba609c.md#insn-00ba6150) · [`00ba6204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba609c.md#insn-00ba6204) · [`00ba6220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba609c.md#insn-00ba6220)
- 新版 [`00ba63d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6320.md#insn-00ba63d4) · [`00ba6488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6320.md#insn-00ba6488) · [`00ba64a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6320.md#insn-00ba64a4)

~~~diff
- 00ba6150 ["INT_ADD", "register:40f0:8", ["const:ba6150:8", "const:4:8"]]
- 00ba6150 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba63d4 ["INT_ADD", "register:40f0:8", ["const:ba63d4:8", "const:4:8"]]
+ 00ba63d4 ["CALL", null, ["callee:00c59380:8"]]
- 00ba6150 bytes e8cb0294
+ 00ba63d4 bytes ebcb0294
- 00ba6204 ["INT_ADD", "register:40f0:8", ["const:ba6204:8", "const:4:8"]]
- 00ba6204 ["CALL", null, ["callee:00c5de30:8"]]
+ 00ba6488 ["INT_ADD", "register:40f0:8", ["const:ba6488:8", "const:4:8"]]
+ 00ba6488 ["CALL", null, ["callee:00c5de30:8"]]
- 00ba6204 bytes 67de0294
+ 00ba6488 bytes 6ade0294
- 00ba6220 ["INT_ADD", "register:40f0:8", ["const:ba6220:8", "const:4:8"]]
- 00ba6220 ["CALL", null, ["callee:00c5de30:8"]]
+ 00ba64a4 ["INT_ADD", "register:40f0:8", ["const:ba64a4:8", "const:4:8"]]
+ 00ba64a4 ["CALL", null, ["callee:00c5de30:8"]]
- 00ba6220 bytes 60de0294
+ 00ba64a4 bytes 63de0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5717f93162f962cca9ab1e9530ec1571"></a>

### [`00ba6448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6448.md) → [`00ba66cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba66cc.md) _ZNSt6__ndk115__inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EEEEvT0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc30.md) · 呼出先 4件 [`00ba6e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6e3c.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc30.md) [`00c5ddf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5ddf0.md)
- 新版 呼出元 1件 [`00c5dec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dec0.md) · 呼出先 4件 [`00ba70c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba70c0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dec0.md) [`00c5e080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e080.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba6514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6448.md#insn-00ba6514) · [`00ba65ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6448.md#insn-00ba65ec) · [`00ba66d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6448.md#insn-00ba66d8)
- 新版 [`00ba6798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba66cc.md#insn-00ba6798) · [`00ba6870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba66cc.md#insn-00ba6870) · [`00ba695c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba66cc.md#insn-00ba695c)

~~~diff
- 00ba6514 ["INT_ADD", "register:40f0:8", ["const:ba6514:8", "const:4:8"]]
- 00ba6514 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba6798 ["INT_ADD", "register:40f0:8", ["const:ba6798:8", "const:4:8"]]
+ 00ba6798 ["CALL", null, ["callee:00c59380:8"]]
- 00ba6514 bytes f7ca0294
+ 00ba6798 bytes faca0294
- 00ba65ec ["INT_ADD", "register:40f0:8", ["const:ba65ec:8", "const:4:8"]]
- 00ba65ec ["CALL", null, ["callee:00c59380:8"]]
+ 00ba6870 ["INT_ADD", "register:40f0:8", ["const:ba6870:8", "const:4:8"]]
+ 00ba6870 ["CALL", null, ["callee:00c59380:8"]]
- 00ba65ec bytes c1ca0294
+ 00ba6870 bytes c4ca0294
- 00ba66d8 ["INT_ADD", "register:40f0:8", ["const:ba66d8:8", "const:4:8"]]
- 00ba66d8 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba695c ["INT_ADD", "register:40f0:8", ["const:ba695c:8", "const:4:8"]]
+ 00ba695c ["CALL", null, ["callee:00c59380:8"]]
- 00ba66d8 bytes 86ca0294
+ 00ba695c bytes 89ca0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fbef295e8fba23cc58336c68b6511735"></a>

### [`00ba6870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6870.md) → [`00ba6af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6af4.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd90.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e020.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba6920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6870.md#insn-00ba6920) · [`00ba69a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6870.md#insn-00ba69a8)
- 新版 [`00ba6ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6af4.md#insn-00ba6ba4) · [`00ba6c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6af4.md#insn-00ba6c2c)

~~~diff
- 00ba6920 ["INT_ADD", "register:40f0:8", ["const:ba6920:8", "const:4:8"]]
- 00ba6920 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba6ba4 ["INT_ADD", "register:40f0:8", ["const:ba6ba4:8", "const:4:8"]]
+ 00ba6ba4 ["CALL", null, ["callee:00c59380:8"]]
- 00ba6920 bytes f4c90294
+ 00ba6ba4 bytes f7c90294
- 00ba69a8 ["INT_ADD", "register:40f0:8", ["const:ba69a8:8", "const:4:8"]]
- 00ba69a8 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba6c2c ["INT_ADD", "register:40f0:8", ["const:ba6c2c:8", "const:4:8"]]
+ 00ba6c2c ["CALL", null, ["callee:00c59380:8"]]
- 00ba69a8 bytes d2c90294
+ 00ba6c2c bytes d5c90294
~~~


<a id="compare-908e91a97413d73a4bb8102505ed70a1"></a>

### [`00ba6a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6a28.md) → [`00ba6cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6cac.md) _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ddf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5ddf0.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dd30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd30.md)
- 新版 呼出元 1件 [`00c5e080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e080.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba6bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6a28.md#insn-00ba6bb4) · [`00ba6ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6a28.md#insn-00ba6ca4) · [`00ba6d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6a28.md#insn-00ba6d00)
- 新版 [`00ba6e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6cac.md#insn-00ba6e38) · [`00ba6f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6cac.md#insn-00ba6f28) · [`00ba6f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6cac.md#insn-00ba6f84)

~~~diff
- 00ba6bb4 ["INT_ADD", "register:40f0:8", ["const:ba6bb4:8", "const:4:8"]]
- 00ba6bb4 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba6e38 ["INT_ADD", "register:40f0:8", ["const:ba6e38:8", "const:4:8"]]
+ 00ba6e38 ["CALL", null, ["callee:00c59380:8"]]
- 00ba6bb4 bytes 4fc90294
+ 00ba6e38 bytes 52c90294
- 00ba6ca4 ["INT_ADD", "register:40f0:8", ["const:ba6ca4:8", "const:4:8"]]
- 00ba6ca4 ["CALL", null, ["callee:00c5dfc0:8"]]
+ 00ba6f28 ["INT_ADD", "register:40f0:8", ["const:ba6f28:8", "const:4:8"]]
+ 00ba6f28 ["CALL", null, ["callee:00c5dfc0:8"]]
- 00ba6ca4 bytes 23dc0294
+ 00ba6f28 bytes 26dc0294
- 00ba6d00 ["INT_ADD", "register:40f0:8", ["const:ba6d00:8", "const:4:8"]]
- 00ba6d00 ["CALL", null, ["callee:00c59210:8"]]
+ 00ba6f84 ["INT_ADD", "register:40f0:8", ["const:ba6f84:8", "const:4:8"]]
+ 00ba6f84 ["CALL", null, ["callee:00c59210:8"]]
- 00ba6d00 bytes a0c80294
+ 00ba6f84 bytes a3c80294
~~~


<a id="compare-91e42afd964412b3c146ad310a2b4137"></a>

### [`00ba6d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6d04.md) → [`00ba6f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6f88.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection4EnumEEEPNS1_6OffsetIS6_EESA

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd30.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5dfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfc0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba6dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6d04.md#insn-00ba6dc8)
- 新版 [`00ba704c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba6f88.md#insn-00ba704c)

~~~diff
- 00ba6dc8 ["INT_ADD", "register:40f0:8", ["const:ba6dc8:8", "const:4:8"]]
- 00ba6dc8 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba704c ["INT_ADD", "register:40f0:8", ["const:ba704c:8", "const:4:8"]]
+ 00ba704c ["CALL", null, ["callee:00c59380:8"]]
- 00ba6dc8 bytes cac80294
+ 00ba704c bytes cdc80294
~~~


<a id="compare-fd107ebc403b677f5cd2bf5661de7289"></a>

### [`00ba6e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6e3c.md) → [`00ba70c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba70c0.md) FUN_00ba70c0

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ba6448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6448.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00ba66cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba6/00ba66cc.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba6efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6e3c.md#insn-00ba6efc) · [`00ba6f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba6/00ba6e3c.md#insn-00ba6f28)
- 新版 [`00ba7180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba70c0.md#insn-00ba7180) · [`00ba71ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba70c0.md#insn-00ba71ac)

~~~diff
- 00ba6efc ["INT_ADD", "register:40f0:8", ["const:ba6efc:8", "const:4:8"]]
- 00ba6efc ["CALL", null, ["callee:00c59270:8"]]
+ 00ba7180 ["INT_ADD", "register:40f0:8", ["const:ba7180:8", "const:4:8"]]
+ 00ba7180 ["CALL", null, ["callee:00c59270:8"]]
- 00ba6efc bytes 39c80294
+ 00ba7180 bytes 3cc80294
- 00ba6f28 ["INT_ADD", "register:40f0:8", ["const:ba6f28:8", "const:4:8"]]
- 00ba6f28 ["CALL", null, ["callee:00c59270:8"]]
+ 00ba71ac ["INT_ADD", "register:40f0:8", ["const:ba71ac:8", "const:4:8"]]
+ 00ba71ac ["CALL", null, ["callee:00c59270:8"]]
- 00ba6f28 bytes 2ec80294
+ 00ba71ac bytes 31c80294
~~~


<a id="compare-d3644766f29f6eaa9e9f94e2eec3f106"></a>

### [`00ba7004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7004.md) → [`00ba7288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7288.md) _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEvT0

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbd0.md) · 呼出先 4件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbd0.md) [`00c5dc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc60.md) [`00c5dd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd00.md)
- 新版 呼出元 1件 [`00c5de60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de60.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de60.md) [`00c5def0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5def0.md) [`00c5df90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba70a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7004.md#insn-00ba70a0) · [`00ba718c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7004.md#insn-00ba718c) · [`00ba71f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7004.md#insn-00ba71f4)
- 新版 [`00ba7324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7288.md#insn-00ba7324) · [`00ba7410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7288.md#insn-00ba7410) · [`00ba7478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7288.md#insn-00ba7478)

~~~diff
- 00ba70a0 ["INT_ADD", "register:40f0:8", ["const:ba70a0:8", "const:4:8"]]
- 00ba70a0 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba7324 ["INT_ADD", "register:40f0:8", ["const:ba7324:8", "const:4:8"]]
+ 00ba7324 ["CALL", null, ["callee:00c59380:8"]]
- 00ba70a0 bytes 14c80294
+ 00ba7324 bytes 17c80294
- 00ba718c ["INT_ADD", "register:40f0:8", ["const:ba718c:8", "const:4:8"]]
- 00ba718c ["CALL", null, ["callee:00c59380:8"]]
+ 00ba7410 ["INT_ADD", "register:40f0:8", ["const:ba7410:8", "const:4:8"]]
+ 00ba7410 ["CALL", null, ["callee:00c59380:8"]]
- 00ba718c bytes d9c70294
+ 00ba7410 bytes dcc70294
- 00ba71f4 ["INT_ADD", "register:40f0:8", ["const:ba71f4:8", "const:4:8"]]
- 00ba71f4 ["CALL", null, ["callee:00c5de60:8"]]
+ 00ba7478 ["INT_ADD", "register:40f0:8", ["const:ba7478:8", "const:4:8"]]
+ 00ba7478 ["CALL", null, ["callee:00c5de60:8"]]
- 00ba71f4 bytes 77da0294
+ 00ba7478 bytes 7ada0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-473a4b7b3fa4e642053ebb55d95d01a8"></a>

### [`00ba74d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba74d0.md) → [`00ba7754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7754.md) _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd00.md) · 呼出先 3件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dbd0.md) [`00c5ddc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5ddc0.md)
- 新版 呼出元 1件 [`00c5df90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df90.md) · 呼出先 3件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de60.md) [`00c5e050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e050.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba7584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba74d0.md#insn-00ba7584) · [`00ba7638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba74d0.md#insn-00ba7638) · [`00ba7654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba74d0.md#insn-00ba7654)
- 新版 [`00ba7808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7754.md#insn-00ba7808) · [`00ba78bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7754.md#insn-00ba78bc) · [`00ba78d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7754.md#insn-00ba78d8)

~~~diff
- 00ba7584 ["INT_ADD", "register:40f0:8", ["const:ba7584:8", "const:4:8"]]
- 00ba7584 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba7808 ["INT_ADD", "register:40f0:8", ["const:ba7808:8", "const:4:8"]]
+ 00ba7808 ["CALL", null, ["callee:00c59380:8"]]
- 00ba7584 bytes dbc60294
+ 00ba7808 bytes dec60294
- 00ba7638 ["INT_ADD", "register:40f0:8", ["const:ba7638:8", "const:4:8"]]
- 00ba7638 ["CALL", null, ["callee:00c5de60:8"]]
+ 00ba78bc ["INT_ADD", "register:40f0:8", ["const:ba78bc:8", "const:4:8"]]
+ 00ba78bc ["CALL", null, ["callee:00c5de60:8"]]
- 00ba7638 bytes 66d90294
+ 00ba78bc bytes 69d90294
- 00ba7654 ["INT_ADD", "register:40f0:8", ["const:ba7654:8", "const:4:8"]]
- 00ba7654 ["CALL", null, ["callee:00c5de60:8"]]
+ 00ba78d8 ["INT_ADD", "register:40f0:8", ["const:ba78d8:8", "const:4:8"]]
+ 00ba78d8 ["CALL", null, ["callee:00c5de60:8"]]
- 00ba7654 bytes 5fd90294
+ 00ba78d8 bytes 62d90294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1834864f6ab40266d455590d26e61166"></a>

### [`00ba787c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba787c.md) → [`00ba7b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7b00.md) _ZNSt6__ndk115__inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_EEEEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc60.md) · 呼出先 4件 [`00ba8270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8270.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc60.md) [`00c5de20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5de20.md)
- 新版 呼出元 1件 [`00c5def0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5def0.md) · 呼出先 4件 [`00ba84f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba84f4.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5def0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5def0.md) [`00c5e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba7948`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba787c.md#insn-00ba7948) · [`00ba7a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba787c.md#insn-00ba7a20) · [`00ba7b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba787c.md#insn-00ba7b0c)
- 新版 [`00ba7bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7b00.md#insn-00ba7bcc) · [`00ba7ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7b00.md#insn-00ba7ca4) · [`00ba7d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7b00.md#insn-00ba7d90)

~~~diff
- 00ba7948 ["INT_ADD", "register:40f0:8", ["const:ba7948:8", "const:4:8"]]
- 00ba7948 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba7bcc ["INT_ADD", "register:40f0:8", ["const:ba7bcc:8", "const:4:8"]]
+ 00ba7bcc ["CALL", null, ["callee:00c59380:8"]]
- 00ba7948 bytes eac50294
+ 00ba7bcc bytes edc50294
- 00ba7a20 ["INT_ADD", "register:40f0:8", ["const:ba7a20:8", "const:4:8"]]
- 00ba7a20 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba7ca4 ["INT_ADD", "register:40f0:8", ["const:ba7ca4:8", "const:4:8"]]
+ 00ba7ca4 ["CALL", null, ["callee:00c59380:8"]]
- 00ba7a20 bytes b4c50294
+ 00ba7ca4 bytes b7c50294
- 00ba7b0c ["INT_ADD", "register:40f0:8", ["const:ba7b0c:8", "const:4:8"]]
- 00ba7b0c ["CALL", null, ["callee:00c59380:8"]]
+ 00ba7d90 ["INT_ADD", "register:40f0:8", ["const:ba7d90:8", "const:4:8"]]
+ 00ba7d90 ["CALL", null, ["callee:00c59380:8"]]
- 00ba7b0c bytes 79c50294
+ 00ba7d90 bytes 7cc50294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2cbae5b07e72fe1db648f342ba12fc0e"></a>

### [`00ba7ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7ca4.md) → [`00ba7f28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7f28.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ddc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5ddc0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e050.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba7d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7ca4.md#insn-00ba7d54) · [`00ba7ddc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7ca4.md#insn-00ba7ddc)
- 新版 [`00ba7fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7f28.md#insn-00ba7fd8) · [`00ba8060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7f28.md#insn-00ba8060)

~~~diff
- 00ba7d54 ["INT_ADD", "register:40f0:8", ["const:ba7d54:8", "const:4:8"]]
- 00ba7d54 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba7fd8 ["INT_ADD", "register:40f0:8", ["const:ba7fd8:8", "const:4:8"]]
+ 00ba7fd8 ["CALL", null, ["callee:00c59380:8"]]
- 00ba7d54 bytes e7c40294
+ 00ba7fd8 bytes eac40294
- 00ba7ddc ["INT_ADD", "register:40f0:8", ["const:ba7ddc:8", "const:4:8"]]
- 00ba7ddc ["CALL", null, ["callee:00c59380:8"]]
+ 00ba8060 ["INT_ADD", "register:40f0:8", ["const:ba8060:8", "const:4:8"]]
+ 00ba8060 ["CALL", null, ["callee:00c59380:8"]]
- 00ba7ddc bytes c5c40294
+ 00ba8060 bytes c8c40294
~~~


<a id="compare-7770c194aa3e8ed8998de8bbaf1a90da"></a>

### [`00ba7e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7e5c.md) → [`00ba80e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba80e0.md) _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6Offset

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5de20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5de20.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd60.md)
- 新版 呼出元 1件 [`00c5e0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e0b0.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba7fe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7e5c.md#insn-00ba7fe8) · [`00ba80d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7e5c.md#insn-00ba80d8) · [`00ba8134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba7e5c.md#insn-00ba8134)
- 新版 [`00ba826c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba80e0.md#insn-00ba826c) · [`00ba835c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba80e0.md#insn-00ba835c) · [`00ba83b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba80e0.md#insn-00ba83b8)

~~~diff
- 00ba7fe8 ["INT_ADD", "register:40f0:8", ["const:ba7fe8:8", "const:4:8"]]
- 00ba7fe8 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba826c ["INT_ADD", "register:40f0:8", ["const:ba826c:8", "const:4:8"]]
+ 00ba826c ["CALL", null, ["callee:00c59380:8"]]
- 00ba7fe8 bytes 42c40294
+ 00ba826c bytes 45c40294
- 00ba80d8 ["INT_ADD", "register:40f0:8", ["const:ba80d8:8", "const:4:8"]]
- 00ba80d8 ["CALL", null, ["callee:00c5dff0:8"]]
+ 00ba835c ["INT_ADD", "register:40f0:8", ["const:ba835c:8", "const:4:8"]]
+ 00ba835c ["CALL", null, ["callee:00c5dff0:8"]]
- 00ba80d8 bytes 22d70294
+ 00ba835c bytes 25d70294
- 00ba8134 ["INT_ADD", "register:40f0:8", ["const:ba8134:8", "const:4:8"]]
- 00ba8134 ["CALL", null, ["callee:00c59210:8"]]
+ 00ba83b8 ["INT_ADD", "register:40f0:8", ["const:ba83b8:8", "const:4:8"]]
+ 00ba83b8 ["CALL", null, ["callee:00c59210:8"]]
- 00ba8134 bytes 93c30294
+ 00ba83b8 bytes 96c30294
~~~


<a id="compare-0f371418659551bff35035e64a032e12"></a>

### [`00ba8138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8138.md) → [`00ba83bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba83bc.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection7ServiceEEEPNS1_6OffsetIS6_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd60.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5dff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dff0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba81fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8138.md#insn-00ba81fc)
- 新版 [`00ba8480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba83bc.md#insn-00ba8480)

~~~diff
- 00ba81fc ["INT_ADD", "register:40f0:8", ["const:ba81fc:8", "const:4:8"]]
- 00ba81fc ["CALL", null, ["callee:00c59380:8"]]
+ 00ba8480 ["INT_ADD", "register:40f0:8", ["const:ba8480:8", "const:4:8"]]
+ 00ba8480 ["CALL", null, ["callee:00c59380:8"]]
- 00ba81fc bytes bdc30294
+ 00ba8480 bytes c0c30294
~~~


<a id="compare-a81832c9cd15f128d4ab12b8cb94904f"></a>

### [`00ba8270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8270.md) → [`00ba84f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba84f4.md) FUN_00ba84f4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ba787c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba7/00ba787c.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00ba7b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba7/00ba7b00.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba8330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8270.md#insn-00ba8330) · [`00ba835c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8270.md#insn-00ba835c)
- 新版 [`00ba85b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba84f4.md#insn-00ba85b4) · [`00ba85e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba84f4.md#insn-00ba85e0)

~~~diff
- 00ba8330 ["INT_ADD", "register:40f0:8", ["const:ba8330:8", "const:4:8"]]
- 00ba8330 ["CALL", null, ["callee:00c59270:8"]]
+ 00ba85b4 ["INT_ADD", "register:40f0:8", ["const:ba85b4:8", "const:4:8"]]
+ 00ba85b4 ["CALL", null, ["callee:00c59270:8"]]
- 00ba8330 bytes 2cc30294
+ 00ba85b4 bytes 2fc30294
- 00ba835c ["INT_ADD", "register:40f0:8", ["const:ba835c:8", "const:4:8"]]
- 00ba835c ["CALL", null, ["callee:00c59270:8"]]
+ 00ba85e0 ["INT_ADD", "register:40f0:8", ["const:ba85e0:8", "const:4:8"]]
+ 00ba85e0 ["CALL", null, ["callee:00c59270:8"]]
- 00ba835c bytes 21c30294
+ 00ba85e0 bytes 24c30294
~~~


<a id="compare-07677ae015fa75903189bab02d9eb9b2"></a>

### [`00ba8438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8438.md) → [`00ba86bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba86bc.md) _ZNSt6__ndk113__stable_sortIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS6_EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db90.md) · 呼出先 4件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5db90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db90.md) [`00c5dc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc20.md) [`00c5dcc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dcc0.md)
- 新版 呼出元 1件 [`00c5de20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de20.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de20.md) [`00c5deb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5deb0.md) [`00c5df50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba84d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8438.md#insn-00ba84d4) · [`00ba85c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8438.md#insn-00ba85c0) · [`00ba8628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8438.md#insn-00ba8628)
- 新版 [`00ba8758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba86bc.md#insn-00ba8758) · [`00ba8844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba86bc.md#insn-00ba8844) · [`00ba88ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba86bc.md#insn-00ba88ac)

~~~diff
- 00ba84d4 ["INT_ADD", "register:40f0:8", ["const:ba84d4:8", "const:4:8"]]
- 00ba84d4 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba8758 ["INT_ADD", "register:40f0:8", ["const:ba8758:8", "const:4:8"]]
+ 00ba8758 ["CALL", null, ["callee:00c59380:8"]]
- 00ba84d4 bytes 07c30294
+ 00ba8758 bytes 0ac30294
- 00ba85c0 ["INT_ADD", "register:40f0:8", ["const:ba85c0:8", "const:4:8"]]
- 00ba85c0 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba8844 ["INT_ADD", "register:40f0:8", ["const:ba8844:8", "const:4:8"]]
+ 00ba8844 ["CALL", null, ["callee:00c59380:8"]]
- 00ba85c0 bytes ccc20294
+ 00ba8844 bytes cfc20294
- 00ba8628 ["INT_ADD", "register:40f0:8", ["const:ba8628:8", "const:4:8"]]
- 00ba8628 ["CALL", null, ["callee:00c5de20:8"]]
+ 00ba88ac ["INT_ADD", "register:40f0:8", ["const:ba88ac:8", "const:4:8"]]
+ 00ba88ac ["CALL", null, ["callee:00c5de20:8"]]
- 00ba8628 bytes 5ad50294
+ 00ba88ac bytes 5dd50294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b642f026246869029b1b3c78f796ba42"></a>

### [`00ba8904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8904.md) → [`00ba8b88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba8b88.md) _ZNSt6__ndk118__stable_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dcc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dcc0.md) · 呼出先 3件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5db90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db90.md) [`00c5dd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd80.md)
- 新版 呼出元 1件 [`00c5df50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df50.md) · 呼出先 3件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5de20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de20.md) [`00c5e010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e010.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba89b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8904.md#insn-00ba89b8) · [`00ba8a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8904.md#insn-00ba8a6c) · [`00ba8a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8904.md#insn-00ba8a88)
- 新版 [`00ba8c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba8b88.md#insn-00ba8c3c) · [`00ba8cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba8b88.md#insn-00ba8cf0) · [`00ba8d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba8b88.md#insn-00ba8d0c)

~~~diff
- 00ba89b8 ["INT_ADD", "register:40f0:8", ["const:ba89b8:8", "const:4:8"]]
- 00ba89b8 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba8c3c ["INT_ADD", "register:40f0:8", ["const:ba8c3c:8", "const:4:8"]]
+ 00ba8c3c ["CALL", null, ["callee:00c59380:8"]]
- 00ba89b8 bytes cec10294
+ 00ba8c3c bytes d1c10294
- 00ba8a6c ["INT_ADD", "register:40f0:8", ["const:ba8a6c:8", "const:4:8"]]
- 00ba8a6c ["CALL", null, ["callee:00c5de20:8"]]
+ 00ba8cf0 ["INT_ADD", "register:40f0:8", ["const:ba8cf0:8", "const:4:8"]]
+ 00ba8cf0 ["CALL", null, ["callee:00c5de20:8"]]
- 00ba8a6c bytes 49d40294
+ 00ba8cf0 bytes 4cd40294
- 00ba8a88 ["INT_ADD", "register:40f0:8", ["const:ba8a88:8", "const:4:8"]]
- 00ba8a88 ["CALL", null, ["callee:00c5de20:8"]]
+ 00ba8d0c ["INT_ADD", "register:40f0:8", ["const:ba8d0c:8", "const:4:8"]]
+ 00ba8d0c ["CALL", null, ["callee:00c5de20:8"]]
- 00ba8a88 bytes 42d40294
+ 00ba8d0c bytes 45d40294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-751b090a67ed12e551c66babd49cfb57"></a>

### [`00ba8cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8cb0.md) → [`00ba8f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba8f34.md) _ZNSt6__ndk115__inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetIS6_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc20.md) · 呼出先 4件 [`00ba96a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba96a4.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc20.md) [`00c5dde0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dde0.md)
- 新版 呼出元 1件 [`00c5deb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5deb0.md) · 呼出先 4件 [`00ba9928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9928.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5deb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5deb0.md) [`00c5e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e070.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba8d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8cb0.md#insn-00ba8d7c) · [`00ba8e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8cb0.md#insn-00ba8e54) · [`00ba8f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8cb0.md#insn-00ba8f40)
- 新版 [`00ba9000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba8f34.md#insn-00ba9000) · [`00ba90d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba8f34.md#insn-00ba90d8) · [`00ba91c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba8f34.md#insn-00ba91c4)

~~~diff
- 00ba8d7c ["INT_ADD", "register:40f0:8", ["const:ba8d7c:8", "const:4:8"]]
- 00ba8d7c ["CALL", null, ["callee:00c59380:8"]]
+ 00ba9000 ["INT_ADD", "register:40f0:8", ["const:ba9000:8", "const:4:8"]]
+ 00ba9000 ["CALL", null, ["callee:00c59380:8"]]
- 00ba8d7c bytes ddc00294
+ 00ba9000 bytes e0c00294
- 00ba8e54 ["INT_ADD", "register:40f0:8", ["const:ba8e54:8", "const:4:8"]]
- 00ba8e54 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba90d8 ["INT_ADD", "register:40f0:8", ["const:ba90d8:8", "const:4:8"]]
+ 00ba90d8 ["CALL", null, ["callee:00c59380:8"]]
- 00ba8e54 bytes a7c00294
+ 00ba90d8 bytes aac00294
- 00ba8f40 ["INT_ADD", "register:40f0:8", ["const:ba8f40:8", "const:4:8"]]
- 00ba8f40 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba91c4 ["INT_ADD", "register:40f0:8", ["const:ba91c4:8", "const:4:8"]]
+ 00ba91c4 ["CALL", null, ["callee:00c59380:8"]]
- 00ba8f40 bytes 6cc00294
+ 00ba91c4 bytes 6fc00294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a33ac75ea56c52b11864ee321e6b82be"></a>

### [`00ba90d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba90d8.md) → [`00ba935c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba935c.md) _ZNSt6__ndk121__insertion_sort_moveIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6Offse

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd80.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e010.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba9188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba90d8.md#insn-00ba9188) · [`00ba9210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba90d8.md#insn-00ba9210)
- 新版 [`00ba940c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba935c.md#insn-00ba940c) · [`00ba9494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba935c.md#insn-00ba9494)

~~~diff
- 00ba9188 ["INT_ADD", "register:40f0:8", ["const:ba9188:8", "const:4:8"]]
- 00ba9188 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba940c ["INT_ADD", "register:40f0:8", ["const:ba940c:8", "const:4:8"]]
+ 00ba940c ["CALL", null, ["callee:00c59380:8"]]
- 00ba9188 bytes dabf0294
+ 00ba940c bytes ddbf0294
- 00ba9210 ["INT_ADD", "register:40f0:8", ["const:ba9210:8", "const:4:8"]]
- 00ba9210 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba9494 ["INT_ADD", "register:40f0:8", ["const:ba9494:8", "const:4:8"]]
+ 00ba9494 ["CALL", null, ["callee:00c59380:8"]]
- 00ba9210 bytes b8bf0294
+ 00ba9494 bytes bbbf0294
~~~


<a id="compare-f3c35aa89b6151c2ea5eed5557d85fe2"></a>

### [`00ba9290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9290.md) → [`00ba9514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9514.md) _ZNSt6__ndk124__buffered_inplace_mergeIRN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6Of

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dde0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dde0.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd20.md)
- 新版 呼出元 1件 [`00c5e070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e070.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba941c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9290.md#insn-00ba941c) · [`00ba950c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9290.md#insn-00ba950c) · [`00ba9568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9290.md#insn-00ba9568)
- 新版 [`00ba96a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9514.md#insn-00ba96a0) · [`00ba9790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9514.md#insn-00ba9790) · [`00ba97ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9514.md#insn-00ba97ec)

~~~diff
- 00ba941c ["INT_ADD", "register:40f0:8", ["const:ba941c:8", "const:4:8"]]
- 00ba941c ["CALL", null, ["callee:00c59380:8"]]
+ 00ba96a0 ["INT_ADD", "register:40f0:8", ["const:ba96a0:8", "const:4:8"]]
+ 00ba96a0 ["CALL", null, ["callee:00c59380:8"]]
- 00ba941c bytes 35bf0294
+ 00ba96a0 bytes 38bf0294
- 00ba950c ["INT_ADD", "register:40f0:8", ["const:ba950c:8", "const:4:8"]]
- 00ba950c ["CALL", null, ["callee:00c5dfb0:8"]]
+ 00ba9790 ["INT_ADD", "register:40f0:8", ["const:ba9790:8", "const:4:8"]]
+ 00ba9790 ["CALL", null, ["callee:00c5dfb0:8"]]
- 00ba950c bytes 05d20294
+ 00ba9790 bytes 08d20294
- 00ba9568 ["INT_ADD", "register:40f0:8", ["const:ba9568:8", "const:4:8"]]
- 00ba9568 ["CALL", null, ["callee:00c59210:8"]]
+ 00ba97ec ["INT_ADD", "register:40f0:8", ["const:ba97ec:8", "const:4:8"]]
+ 00ba97ec ["CALL", null, ["callee:00c59210:8"]]
- 00ba9568 bytes 86be0294
+ 00ba97ec bytes 89be0294
~~~


<a id="compare-b3b394bd5f30cf38a649b25833b84aa2"></a>

### [`00ba956c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba956c.md) → [`00ba97f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba97f0.md) _ZNSt6__ndk120__half_inplace_mergeIN11flatbuffers21FlatBufferBuilderImplILb0EE18TableKeyComparatorIN10reflection10SchemaFileEEEPNS1_6OffsetI

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dd20.md) · 呼出先 2件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5dfb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dfb0.md) · 呼出先 2件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba9630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba956c.md#insn-00ba9630)
- 新版 [`00ba98b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba97f0.md#insn-00ba98b4)

~~~diff
- 00ba9630 ["INT_ADD", "register:40f0:8", ["const:ba9630:8", "const:4:8"]]
- 00ba9630 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba98b4 ["INT_ADD", "register:40f0:8", ["const:ba98b4:8", "const:4:8"]]
+ 00ba98b4 ["CALL", null, ["callee:00c59380:8"]]
- 00ba9630 bytes b0be0294
+ 00ba98b4 bytes b3be0294
~~~


<a id="compare-0055e1d14950831d7677001173cc40f1"></a>

### [`00ba96a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba96a4.md) → [`00ba9928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9928.md) FUN_00ba9928

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ba8cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba8/00ba8cb0.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00ba8f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba8/00ba8f34.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba9764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba96a4.md#insn-00ba9764) · [`00ba9790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba96a4.md#insn-00ba9790)
- 新版 [`00ba99e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9928.md#insn-00ba99e8) · [`00ba9a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9928.md#insn-00ba9a14)

~~~diff
- 00ba9764 ["INT_ADD", "register:40f0:8", ["const:ba9764:8", "const:4:8"]]
- 00ba9764 ["CALL", null, ["callee:00c59270:8"]]
+ 00ba99e8 ["INT_ADD", "register:40f0:8", ["const:ba99e8:8", "const:4:8"]]
+ 00ba99e8 ["CALL", null, ["callee:00c59270:8"]]
- 00ba9764 bytes 1fbe0294
+ 00ba99e8 bytes 22be0294
- 00ba9790 ["INT_ADD", "register:40f0:8", ["const:ba9790:8", "const:4:8"]]
- 00ba9790 ["CALL", null, ["callee:00c59270:8"]]
+ 00ba9a14 ["INT_ADD", "register:40f0:8", ["const:ba9a14:8", "const:4:8"]]
+ 00ba9a14 ["CALL", null, ["callee:00c59270:8"]]
- 00ba9790 bytes 14be0294
+ 00ba9a14 bytes 17be0294
~~~


<a id="compare-a3e617c0f9ad31f68205e0440ac46bd2"></a>

### [`00ba986c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba986c.md) → [`00ba9af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9af0.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE6FinishEjPKcb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d3d0.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d660.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba98f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba986c.md#insn-00ba98f8) · [`00ba9958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba986c.md#insn-00ba9958) · [`00ba99bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba986c.md#insn-00ba99bc)
- 新版 [`00ba9b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9af0.md#insn-00ba9b7c) · [`00ba9bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9af0.md#insn-00ba9bdc) · [`00ba9c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9af0.md#insn-00ba9c40)

~~~diff
- 00ba98f8 ["INT_ADD", "register:40f0:8", ["const:ba98f8:8", "const:4:8"]]
- 00ba98f8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00ba9b7c ["INT_ADD", "register:40f0:8", ["const:ba9b7c:8", "const:4:8"]]
+ 00ba9b7c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00ba98f8 bytes 52ce0294
+ 00ba9b7c bytes 55ce0294
- 00ba9958 ["INT_ADD", "register:40f0:8", ["const:ba9958:8", "const:4:8"]]
- 00ba9958 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00ba9bdc ["INT_ADD", "register:40f0:8", ["const:ba9bdc:8", "const:4:8"]]
+ 00ba9bdc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00ba9958 bytes 3ace0294
+ 00ba9bdc bytes 3dce0294
- 00ba99bc ["INT_ADD", "register:40f0:8", ["const:ba99bc:8", "const:4:8"]]
- 00ba99bc ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00ba9c40 ["INT_ADD", "register:40f0:8", ["const:ba9c40:8", "const:4:8"]]
+ 00ba9c40 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00ba99bc bytes 21ce0294
+ 00ba9c40 bytes 24ce0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c8389e580ca1373c5f4f32e8a192e6e7"></a>

### [`00ba9a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9a3c.md) → [`00ba9cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9cc0.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_co

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db10.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5dda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dda0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba9ad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9a3c.md#insn-00ba9ad4) · [`00ba9b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9a3c.md#insn-00ba9b1c)
- 新版 [`00ba9d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9cc0.md#insn-00ba9d58) · [`00ba9da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9cc0.md#insn-00ba9da0)

~~~diff
- 00ba9ad4 ["INT_ADD", "register:40f0:8", ["const:ba9ad4:8", "const:4:8"]]
- 00ba9ad4 ["CALL", null, ["callee:00c59380:8"]]
+ 00ba9d58 ["INT_ADD", "register:40f0:8", ["const:ba9d58:8", "const:4:8"]]
+ 00ba9d58 ["CALL", null, ["callee:00c59380:8"]]
- 00ba9ad4 bytes 87bd0294
+ 00ba9d58 bytes 8abd0294
- 00ba9b1c ["INT_ADD", "register:40f0:8", ["const:ba9b1c:8", "const:4:8"]]
- 00ba9b1c ["CALL", null, ["callee:00c59380:8"]]
+ 00ba9da0 ["INT_ADD", "register:40f0:8", ["const:ba9da0:8", "const:4:8"]]
+ 00ba9da0 ["CALL", null, ["callee:00c59380:8"]]
- 00ba9b1c bytes 75bd0294
+ 00ba9da0 bytes 78bd0294
~~~


<a id="compare-c95d3d71ae7c6e6827ad659269e8d1d5"></a>

### [`00ba9b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9b50.md) → [`00ba9dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9dd4.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md) · 呼出先 3件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5c140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c140.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md) · 呼出先 3件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5c3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3d0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba9b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9b50.md#insn-00ba9b88) · [`00ba9bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9b50.md#insn-00ba9bdc) · [`00ba9c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9b50.md#insn-00ba9c24)
- 新版 [`00ba9e0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9dd4.md#insn-00ba9e0c) · [`00ba9e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9dd4.md#insn-00ba9e60) · [`00ba9ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9dd4.md#insn-00ba9ea8)

~~~diff
- 00ba9b88 ["INT_ADD", "register:40f0:8", ["const:ba9b88:8", "const:4:8"]]
- 00ba9b88 ["CALL", null, ["callee:00c5c470:8"]]
+ 00ba9e0c ["INT_ADD", "register:40f0:8", ["const:ba9e0c:8", "const:4:8"]]
+ 00ba9e0c ["CALL", null, ["callee:00c5c470:8"]]
- 00ba9b88 bytes 96c90294
+ 00ba9e0c bytes 99c90294
- 00ba9bdc ["INT_ADD", "register:40f0:8", ["const:ba9bdc:8", "const:4:8"]]
- 00ba9bdc ["CALL", null, ["callee:00c5c3d0:8"]]
+ 00ba9e60 ["INT_ADD", "register:40f0:8", ["const:ba9e60:8", "const:4:8"]]
+ 00ba9e60 ["CALL", null, ["callee:00c5c3d0:8"]]
- 00ba9bdc bytes 59c90294
+ 00ba9e60 bytes 5cc90294
- 00ba9c24 ["INT_ADD", "register:40f0:8", ["const:ba9c24:8", "const:4:8"]]
- 00ba9c24 ["CALL", null, ["callee:00c59270:8"]]
+ 00ba9ea8 ["INT_ADD", "register:40f0:8", ["const:ba9ea8:8", "const:4:8"]]
+ 00ba9ea8 ["CALL", null, ["callee:00c59270:8"]]
- 00ba9c24 bytes efbc0294
+ 00ba9ea8 bytes f2bc0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6088ccaf8745e86b6574843bd63eb50"></a>

### [`00ba9c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9c70.md) → [`00ba9ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9ef4.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE23__append_forward_unsafeIPKcEERS5_T_SA_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db70.md) · 呼出先 6件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md)
- 新版 呼出元 1件 [`00c5de00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de00.md) · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba9d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9c70.md#insn-00ba9d6c) · [`00ba9e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9c70.md#insn-00ba9e30) · [`00ba9eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9c70.md#insn-00ba9eb8)
- 新版 [`00ba9ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9ef4.md#insn-00ba9ff0) · [`00baa0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9ef4.md#insn-00baa0b4) · [`00baa13c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ba9/00ba9ef4.md#insn-00baa13c)

~~~diff
- 00ba9d6c ["INT_ADD", "register:40f0:8", ["const:ba9d6c:8", "const:4:8"]]
- 00ba9d6c ["CALL", null, ["callee:00c5bc10:8"]]
+ 00ba9ff0 ["INT_ADD", "register:40f0:8", ["const:ba9ff0:8", "const:4:8"]]
+ 00ba9ff0 ["CALL", null, ["callee:00c5bc10:8"]]
- 00ba9d6c bytes 05c70294
+ 00ba9ff0 bytes 08c70294
- 00ba9e30 ["INT_ADD", "register:40f0:8", ["const:ba9e30:8", "const:4:8"]]
- 00ba9e30 ["CALL", null, ["callee:00c591c0:8"]]
+ 00baa0b4 ["INT_ADD", "register:40f0:8", ["const:baa0b4:8", "const:4:8"]]
+ 00baa0b4 ["CALL", null, ["callee:00c591c0:8"]]
- 00ba9e30 bytes 40bc0294
+ 00baa0b4 bytes 43bc0294
- 00ba9eb8 ["INT_ADD", "register:40f0:8", ["const:ba9eb8:8", "const:4:8"]]
- 00ba9eb8 ["CALL", null, ["callee:00c592b0:8"]]
+ 00baa13c ["INT_ADD", "register:40f0:8", ["const:baa13c:8", "const:4:8"]]
+ 00baa13c ["CALL", null, ["callee:00c592b0:8"]]
- 00ba9eb8 bytes 5abc0294
+ 00baa13c bytes 5dbc0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02b390a566a13509e2cc03819548f71e"></a>

### [`00ba9f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9f00.md) → [`00baa184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa184.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_valu

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db50.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5dde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dde0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00ba9f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9f00.md#insn-00ba9f98) · [`00ba9fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ba9/00ba9f00.md#insn-00ba9fe0)
- 新版 [`00baa21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa184.md#insn-00baa21c) · [`00baa264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa184.md#insn-00baa264)

~~~diff
- 00ba9f98 ["INT_ADD", "register:40f0:8", ["const:ba9f98:8", "const:4:8"]]
- 00ba9f98 ["CALL", null, ["callee:00c59380:8"]]
+ 00baa21c ["INT_ADD", "register:40f0:8", ["const:baa21c:8", "const:4:8"]]
+ 00baa21c ["CALL", null, ["callee:00c59380:8"]]
- 00ba9f98 bytes 56bc0294
+ 00baa21c bytes 59bc0294
- 00ba9fe0 ["INT_ADD", "register:40f0:8", ["const:ba9fe0:8", "const:4:8"]]
- 00ba9fe0 ["CALL", null, ["callee:00c59380:8"]]
+ 00baa264 ["INT_ADD", "register:40f0:8", ["const:baa264:8", "const:4:8"]]
+ 00baa264 ["CALL", null, ["callee:00c59380:8"]]
- 00ba9fe0 bytes 44bc0294
+ 00baa264 bytes 47bc0294
~~~


<a id="compare-aa370375235bb807b1040984e783e54a"></a>

### [`00baa014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa014.md) → [`00baa298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa298.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dff0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e280.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baa0ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa014.md#insn-00baa0ac) · [`00baa0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa014.md#insn-00baa0f4)
- 新版 [`00baa330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa298.md#insn-00baa330) · [`00baa378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa298.md#insn-00baa378)

~~~diff
- 00baa0ac ["INT_ADD", "register:40f0:8", ["const:baa0ac:8", "const:4:8"]]
- 00baa0ac ["CALL", null, ["callee:00c59380:8"]]
+ 00baa330 ["INT_ADD", "register:40f0:8", ["const:baa330:8", "const:4:8"]]
+ 00baa330 ["CALL", null, ["callee:00c59380:8"]]
- 00baa0ac bytes 11bc0294
+ 00baa330 bytes 14bc0294
- 00baa0f4 ["INT_ADD", "register:40f0:8", ["const:baa0f4:8", "const:4:8"]]
- 00baa0f4 ["CALL", null, ["callee:00c59380:8"]]
+ 00baa378 ["INT_ADD", "register:40f0:8", ["const:baa378:8", "const:4:8"]]
+ 00baa378 ["CALL", null, ["callee:00c59380:8"]]
- 00baa0f4 bytes ffbb0294
+ 00baa378 bytes 02bc0294
~~~


<a id="compare-87effed99e01b2d777f922a0e3c61b2a"></a>

### [`00baa128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa128.md) → [`00baa3ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa3ac.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dfe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dfe0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e270.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baa1c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa128.md#insn-00baa1c4) · [`00baa204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa128.md#insn-00baa204)
- 新版 [`00baa448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa3ac.md#insn-00baa448) · [`00baa488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa3ac.md#insn-00baa488)

~~~diff
- 00baa1c4 ["INT_ADD", "register:40f0:8", ["const:baa1c4:8", "const:4:8"]]
- 00baa1c4 ["CALL", null, ["callee:00c59380:8"]]
+ 00baa448 ["INT_ADD", "register:40f0:8", ["const:baa448:8", "const:4:8"]]
+ 00baa448 ["CALL", null, ["callee:00c59380:8"]]
- 00baa1c4 bytes cbbb0294
+ 00baa448 bytes cebb0294
- 00baa204 ["INT_ADD", "register:40f0:8", ["const:baa204:8", "const:4:8"]]
- 00baa204 ["CALL", null, ["callee:00c59380:8"]]
+ 00baa488 ["INT_ADD", "register:40f0:8", ["const:baa488:8", "const:4:8"]]
+ 00baa488 ["CALL", null, ["callee:00c59380:8"]]
- 00baa204 bytes bbbb0294
+ 00baa488 bytes bebb0294
~~~


<a id="compare-e5504eef337af42658dace858420f9a1"></a>

### [`00baa248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa248.md) → [`00baa4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa4cc.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE6assignIPS6_EENS_9enable_ifIXaasr21__is_forward_ite

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0d0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md)
- 新版 呼出元 1件 [`00c5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e360.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baa2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa248.md#insn-00baa2d0) · [`00baa318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa248.md#insn-00baa318) · [`00baa368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa248.md#insn-00baa368)
- 新版 [`00baa554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa4cc.md#insn-00baa554) · [`00baa59c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa4cc.md#insn-00baa59c) · [`00baa5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa4cc.md#insn-00baa5ec)

~~~diff
- 00baa2d0 ["INT_ADD", "register:40f0:8", ["const:baa2d0:8", "const:4:8"]]
- 00baa2d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00baa554 ["INT_ADD", "register:40f0:8", ["const:baa554:8", "const:4:8"]]
+ 00baa554 ["CALL", null, ["callee:00c591e0:8"]]
- 00baa2d0 bytes 20bb0294
+ 00baa554 bytes 23bb0294
- 00baa318 ["INT_ADD", "register:40f0:8", ["const:baa318:8", "const:4:8"]]
- 00baa318 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00baa59c ["INT_ADD", "register:40f0:8", ["const:baa59c:8", "const:4:8"]]
+ 00baa59c ["CALL", null, ["callee:00c5c8e0:8"]]
- 00baa318 bytes cec80294
+ 00baa59c bytes d1c80294
- 00baa368 ["INT_ADD", "register:40f0:8", ["const:baa368:8", "const:4:8"]]
- 00baa368 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00baa5ec ["INT_ADD", "register:40f0:8", ["const:baa5ec:8", "const:4:8"]]
+ 00baa5ec ["CALL", null, ["callee:00c5c3e0:8"]]
- 00baa368 bytes 7ac70294
+ 00baa5ec bytes 7dc70294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ecd8aca0d20c3b1f34b71c19922497e3"></a>

### [`00baa46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa46c.md) → [`00baa6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa6f0.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_com

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df50.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1e0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baa504`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa46c.md#insn-00baa504) · [`00baa54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa46c.md#insn-00baa54c)
- 新版 [`00baa788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa6f0.md#insn-00baa788) · [`00baa7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa6f0.md#insn-00baa7d0)

~~~diff
- 00baa504 ["INT_ADD", "register:40f0:8", ["const:baa504:8", "const:4:8"]]
- 00baa504 ["CALL", null, ["callee:00c59380:8"]]
+ 00baa788 ["INT_ADD", "register:40f0:8", ["const:baa788:8", "const:4:8"]]
+ 00baa788 ["CALL", null, ["callee:00c59380:8"]]
- 00baa504 bytes fbba0294
+ 00baa788 bytes feba0294
- 00baa54c ["INT_ADD", "register:40f0:8", ["const:baa54c:8", "const:4:8"]]
- 00baa54c ["CALL", null, ["callee:00c59380:8"]]
+ 00baa7d0 ["INT_ADD", "register:40f0:8", ["const:baa7d0:8", "const:4:8"]]
+ 00baa7d0 ["CALL", null, ["callee:00c59380:8"]]
- 00baa54c bytes e9ba0294
+ 00baa7d0 bytes ecba0294
~~~


<a id="compare-22c51053891ea165c451d7df5062c7b2"></a>

### [`00baa580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa580.md) → [`00baa804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa804.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers5ValueEEENS_19__map_value_com

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df40.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1d0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baa61c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa580.md#insn-00baa61c) · [`00baa65c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa580.md#insn-00baa65c)
- 新版 [`00baa8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa804.md#insn-00baa8a0) · [`00baa8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa804.md#insn-00baa8e0)

~~~diff
- 00baa61c ["INT_ADD", "register:40f0:8", ["const:baa61c:8", "const:4:8"]]
- 00baa61c ["CALL", null, ["callee:00c59380:8"]]
+ 00baa8a0 ["INT_ADD", "register:40f0:8", ["const:baa8a0:8", "const:4:8"]]
+ 00baa8a0 ["CALL", null, ["callee:00c59380:8"]]
- 00baa61c bytes b5ba0294
+ 00baa8a0 bytes b8ba0294
- 00baa65c ["INT_ADD", "register:40f0:8", ["const:baa65c:8", "const:4:8"]]
- 00baa65c ["CALL", null, ["callee:00c59380:8"]]
+ 00baa8e0 ["INT_ADD", "register:40f0:8", ["const:baa8e0:8", "const:4:8"]]
+ 00baa8e0 ["CALL", null, ["callee:00c59380:8"]]
- 00baa65c bytes a5ba0294
+ 00baa8e0 bytes a8ba0294
~~~


<a id="compare-958484657451c608f16a832bfd60aca9"></a>

### [`00baa6a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa6a0.md) → [`00baa924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa924.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE18CreateSharedStringEPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d350.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5d340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d340.md) [`00c5dee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dee0.md)
- 新版 呼出元 1件 [`00c5d5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5e0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5d0.md) [`00c5e170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e170.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baa6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa6a0.md#insn-00baa6e4) · [`00baa710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa6a0.md#insn-00baa710) · [`00baa770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa6a0.md#insn-00baa770)
- 新版 [`00baa968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa924.md#insn-00baa968) · [`00baa994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa924.md#insn-00baa994) · [`00baa9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baa924.md#insn-00baa9f4)

~~~diff
- 00baa6e4 ["INT_ADD", "register:40f0:8", ["const:baa6e4:8", "const:4:8"]]
- 00baa6e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00baa968 ["INT_ADD", "register:40f0:8", ["const:baa968:8", "const:4:8"]]
+ 00baa968 ["CALL", null, ["callee:00c591c0:8"]]
- 00baa6e4 bytes 13ba0294
+ 00baa968 bytes 16ba0294
- 00baa710 ["INT_ADD", "register:40f0:8", ["const:baa710:8", "const:4:8"]]
- 00baa710 ["CALL", null, ["callee:00c5d5d0:8"]]
+ 00baa994 ["INT_ADD", "register:40f0:8", ["const:baa994:8", "const:4:8"]]
+ 00baa994 ["CALL", null, ["callee:00c5d5d0:8"]]
- 00baa710 bytes 0ccb0294
+ 00baa994 bytes 0fcb0294
- 00baa770 ["INT_ADD", "register:40f0:8", ["const:baa770:8", "const:4:8"]]
- 00baa770 ["CALL", null, ["callee:00c59380:8"]]
+ 00baa9f4 ["INT_ADD", "register:40f0:8", ["const:baa9f4:8", "const:4:8"]]
+ 00baa9f4 ["CALL", null, ["callee:00c59380:8"]]
- 00baa770 bytes 60ba0294
+ 00baa9f4 bytes 63ba0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-504e3dea4efed4cfaa73b702d6317c94"></a>

### [`00baa84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa84c.md) → [`00baaad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaad0.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE16CreateStringImplEPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d340.md) · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5d0.md) · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baa8b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa84c.md#insn-00baa8b4) · [`00baa90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa84c.md#insn-00baa90c) · [`00baa94c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa84c.md#insn-00baa94c)
- 新版 [`00baab38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaad0.md#insn-00baab38) · [`00baab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaad0.md#insn-00baab90) · [`00baabd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaad0.md#insn-00baabd0)

~~~diff
- 00baa8b4 ["INT_ADD", "register:40f0:8", ["const:baa8b4:8", "const:4:8"]]
- 00baa8b4 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00baab38 ["INT_ADD", "register:40f0:8", ["const:baab38:8", "const:4:8"]]
+ 00baab38 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00baa8b4 bytes 63ca0294
+ 00baab38 bytes 66ca0294
- 00baa90c ["INT_ADD", "register:40f0:8", ["const:baa90c:8", "const:4:8"]]
- 00baa90c ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00baab90 ["INT_ADD", "register:40f0:8", ["const:baab90:8", "const:4:8"]]
+ 00baab90 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00baa90c bytes 4dca0294
+ 00baab90 bytes 50ca0294
- 00baa94c ["INT_ADD", "register:40f0:8", ["const:baa94c:8", "const:4:8"]]
- 00baa94c ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00baabd0 ["INT_ADD", "register:40f0:8", ["const:baabd0:8", "const:4:8"]]
+ 00baabd0 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00baa94c bytes 3dca0294
+ 00baabd0 bytes 40ca0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0be53edabe7a53196a3e10084c5316c8"></a>

### [`00baa98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa98c.md) → [`00baac10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baac10.md) _ZNSt6__ndk16__treeIN11flatbuffers6OffsetINS1_6StringEEENS1_21FlatBufferBuilderImplILb0EE19StringOffsetCompareENS_9allocatorIS4_EEE25__empla

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dee0.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md)
- 新版 呼出元 1件 [`00c5e170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e170.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baa9fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa98c.md#insn-00baa9fc) · [`00baaa44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa98c.md#insn-00baaa44) · [`00baaa94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baa98c.md#insn-00baaa94)
- 新版 [`00baac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baac10.md#insn-00baac80) · [`00baacc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baac10.md#insn-00baacc8) · [`00baad18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baac10.md#insn-00baad18)

~~~diff
- 00baa9fc ["INT_ADD", "register:40f0:8", ["const:baa9fc:8", "const:4:8"]]
- 00baa9fc ["CALL", null, ["callee:00c59380:8"]]
+ 00baac80 ["INT_ADD", "register:40f0:8", ["const:baac80:8", "const:4:8"]]
+ 00baac80 ["CALL", null, ["callee:00c59380:8"]]
- 00baa9fc bytes bdb90294
+ 00baac80 bytes c0b90294
- 00baaa44 ["INT_ADD", "register:40f0:8", ["const:baaa44:8", "const:4:8"]]
- 00baaa44 ["CALL", null, ["callee:00c59380:8"]]
+ 00baacc8 ["INT_ADD", "register:40f0:8", ["const:baacc8:8", "const:4:8"]]
+ 00baacc8 ["CALL", null, ["callee:00c59380:8"]]
- 00baaa44 bytes abb90294
+ 00baacc8 bytes aeb90294
- 00baaa94 ["INT_ADD", "register:40f0:8", ["const:baaa94:8", "const:4:8"]]
- 00baaa94 ["CALL", null, ["callee:00c591c0:8"]]
+ 00baad18 ["INT_ADD", "register:40f0:8", ["const:baad18:8", "const:4:8"]]
+ 00baad18 ["CALL", null, ["callee:00c591c0:8"]]
- 00baaa94 bytes 27b90294
+ 00baad18 bytes 2ab90294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7c649a2fa3e726da5dee0e249ebc83bc"></a>

### [`00baacb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baacb8.md) → [`00baaf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaf3c.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers8FieldDefEEENS_19__map_value

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db40.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5ddd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ddd0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baad50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baacb8.md#insn-00baad50) · [`00baad98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baa/00baacb8.md#insn-00baad98)
- 新版 [`00baafd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaf3c.md#insn-00baafd4) · [`00bab01c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baa/00baaf3c.md#insn-00bab01c)

~~~diff
- 00baad50 ["INT_ADD", "register:40f0:8", ["const:baad50:8", "const:4:8"]]
- 00baad50 ["CALL", null, ["callee:00c59380:8"]]
+ 00baafd4 ["INT_ADD", "register:40f0:8", ["const:baafd4:8", "const:4:8"]]
+ 00baafd4 ["CALL", null, ["callee:00c59380:8"]]
- 00baad50 bytes e8b80294
+ 00baafd4 bytes ebb80294
- 00baad98 ["INT_ADD", "register:40f0:8", ["const:baad98:8", "const:4:8"]]
- 00baad98 ["CALL", null, ["callee:00c59380:8"]]
+ 00bab01c ["INT_ADD", "register:40f0:8", ["const:bab01c:8", "const:4:8"]]
+ 00bab01c ["CALL", null, ["callee:00c59380:8"]]
- 00baad98 bytes d6b80294
+ 00bab01c bytes d9b80294
~~~


<a id="compare-b630a57c98383763920de3a1090c19f7"></a>

### [`00bab440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00bab440.md) → [`00bab6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00bab6c4.md) _ZNSt6__ndk16vectorINS_4pairIN11flatbuffers5ValueEPNS2_8FieldDefEEENS_9allocatorIS6_EEE6insertENS_11__wrap_iterIPKS6_EEOS6_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0f0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5dc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc10.md)
- 新版 呼出元 1件 [`00c5e380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e380.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5dea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bab5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00bab440.md#insn-00bab5c4) · [`00bab698`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00bab440.md#insn-00bab698) · [`00bab6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00bab440.md#insn-00bab6b8)
- 新版 [`00bab848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00bab6c4.md#insn-00bab848) · [`00bab91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00bab6c4.md#insn-00bab91c) · [`00bab93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00bab6c4.md#insn-00bab93c)

~~~diff
- 00bab5c4 ["INT_ADD", "register:40f0:8", ["const:bab5c4:8", "const:4:8"]]
- 00bab5c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bab848 ["INT_ADD", "register:40f0:8", ["const:bab848:8", "const:4:8"]]
+ 00bab848 ["CALL", null, ["callee:00c591e0:8"]]
- 00bab5c4 bytes 63b60294
+ 00bab848 bytes 66b60294
- 00bab698 ["INT_ADD", "register:40f0:8", ["const:bab698:8", "const:4:8"]]
- 00bab698 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bab91c ["INT_ADD", "register:40f0:8", ["const:bab91c:8", "const:4:8"]]
+ 00bab91c ["CALL", null, ["callee:00c591c0:8"]]
- 00bab698 bytes 26b60294
+ 00bab91c bytes 29b60294
- 00bab6b8 ["INT_ADD", "register:40f0:8", ["const:bab6b8:8", "const:4:8"]]
- 00bab6b8 ["CALL", null, ["callee:00c5dea0:8"]]
+ 00bab93c ["INT_ADD", "register:40f0:8", ["const:bab93c:8", "const:4:8"]]
+ 00bab93c ["CALL", null, ["callee:00c5dea0:8"]]
- 00bab6b8 bytes 56c90294
+ 00bab93c bytes 59c90294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c36e3647065d6e98c3049b4a9965e9e"></a>

### [`00bab8dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00bab8dc.md) → [`00babb60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00babb60.md) _ZNSt6__ndk114__split_bufferINS_4pairIN11flatbuffers5ValueEPNS2_8FieldDefEEERNS_9allocatorIS6_EEE9push_backEOS6_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc10.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5dea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dea0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bab9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00bab8dc.md#insn-00bab9d0) · [`00baba28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00bab8dc.md#insn-00baba28) · [`00babb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00bab8dc.md#insn-00babb10)
- 新版 [`00babc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00babb60.md#insn-00babc54) · [`00babcac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00babb60.md#insn-00babcac) · [`00babd94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00babb60.md#insn-00babd94)

~~~diff
- 00bab9d0 ["INT_ADD", "register:40f0:8", ["const:bab9d0:8", "const:4:8"]]
- 00bab9d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00babc54 ["INT_ADD", "register:40f0:8", ["const:babc54:8", "const:4:8"]]
+ 00babc54 ["CALL", null, ["callee:00c591e0:8"]]
- 00bab9d0 bytes 60b50294
+ 00babc54 bytes 63b50294
- 00baba28 ["INT_ADD", "register:40f0:8", ["const:baba28:8", "const:4:8"]]
- 00baba28 ["CALL", null, ["callee:00c591c0:8"]]
+ 00babcac ["INT_ADD", "register:40f0:8", ["const:babcac:8", "const:4:8"]]
+ 00babcac ["CALL", null, ["callee:00c591c0:8"]]
- 00baba28 bytes 42b50294
+ 00babcac bytes 45b50294
- 00babb10 ["INT_ADD", "register:40f0:8", ["const:babb10:8", "const:4:8"]]
- 00babb10 ["CALL", null, ["callee:00c591e0:8"]]
+ 00babd94 ["INT_ADD", "register:40f0:8", ["const:babd94:8", "const:4:8"]]
+ 00babd94 ["CALL", null, ["callee:00c591e0:8"]]
- 00babb10 bytes 10b50294
+ 00babd94 bytes 13b50294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fe78a6272c04b7ef6e6a5f8e5a20f34"></a>

### [`00babb94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00babb94.md) → [`00babe18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00babe18.md) FUN_00babe18

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) · 呼出先 7件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00babc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00babb94.md#insn-00babc30) · [`00babc4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00babb94.md#insn-00babc4c) · [`00babcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00babb94.md#insn-00babcf0)
- 新版 [`00babeb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00babe18.md#insn-00babeb4) · [`00babed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00babe18.md#insn-00babed0) · [`00babf74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bab/00babe18.md#insn-00babf74)

~~~diff
- 00babc30 ["INT_ADD", "register:40f0:8", ["const:babc30:8", "const:4:8"]]
- 00babc30 ["CALL", null, ["callee:00c5d860:8"]]
+ 00babeb4 ["INT_ADD", "register:40f0:8", ["const:babeb4:8", "const:4:8"]]
+ 00babeb4 ["CALL", null, ["callee:00c5d860:8"]]
- 00babc30 bytes 68c60294
+ 00babeb4 bytes 6bc60294
- 00babc4c ["INT_ADD", "register:40f0:8", ["const:babc4c:8", "const:4:8"]]
- 00babc4c ["CALL", null, ["callee:00c591e0:8"]]
+ 00babed0 ["INT_ADD", "register:40f0:8", ["const:babed0:8", "const:4:8"]]
+ 00babed0 ["CALL", null, ["callee:00c591e0:8"]]
- 00babc4c bytes c1b40294
+ 00babed0 bytes c4b40294
- 00babcf0 ["INT_ADD", "register:40f0:8", ["const:babcf0:8", "const:4:8"]]
- 00babcf0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00babf74 ["INT_ADD", "register:40f0:8", ["const:babf74:8", "const:4:8"]]
+ 00babf74 ["CALL", null, ["callee:00c591c0:8"]]
- 00babcf0 bytes 90b40294
+ 00babf74 bytes 93b40294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-760700baab46e1fbaf2ffc6d516b8b47"></a>

### [`00babdec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00babdec.md) → [`00bac070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac070.md) _ZNSt6__ndk16vectorINS_4pairIN11flatbuffers5ValueEPNS2_8FieldDefEEENS_9allocatorIS6_EEE21__push_back_slow_pathIS6_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0e0.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5e370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e370.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00babe80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00babdec.md#insn-00babe80) · [`00babf78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00babdec.md#insn-00babf78) · [`00babf98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00babdec.md#insn-00babf98)
- 新版 [`00bac104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac070.md#insn-00bac104) · [`00bac1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac070.md#insn-00bac1fc) · [`00bac21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac070.md#insn-00bac21c)

~~~diff
- 00babe80 ["INT_ADD", "register:40f0:8", ["const:babe80:8", "const:4:8"]]
- 00babe80 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bac104 ["INT_ADD", "register:40f0:8", ["const:bac104:8", "const:4:8"]]
+ 00bac104 ["CALL", null, ["callee:00c591c0:8"]]
- 00babe80 bytes 2cb40294
+ 00bac104 bytes 2fb40294
- 00babf78 ["INT_ADD", "register:40f0:8", ["const:babf78:8", "const:4:8"]]
- 00babf78 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bac1fc ["INT_ADD", "register:40f0:8", ["const:bac1fc:8", "const:4:8"]]
+ 00bac1fc ["CALL", null, ["callee:00c591e0:8"]]
- 00babf78 bytes f6b30294
+ 00bac1fc bytes f9b30294
- 00babf98 ["INT_ADD", "register:40f0:8", ["const:babf98:8", "const:4:8"]]
- 00babf98 ["CALL", null, ["callee:00c5c470:8"]]
+ 00bac21c ["INT_ADD", "register:40f0:8", ["const:bac21c:8", "const:4:8"]]
+ 00bac21c ["CALL", null, ["callee:00c5c470:8"]]
- 00babf98 bytes 92c00294
+ 00bac21c bytes 95c00294
~~~


<a id="compare-a6b3398359bf8273a77c8633d37f561b"></a>

### [`00bac8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00bac8b8.md) → [`00bacb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bacb3c.md) FUN_00bacb3c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b7d08c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7d08c.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5d520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d520.md) [`00c5d6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d6d0.md) [`00c5e0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0a0.md)
- 新版 呼出元 1件 [`00b7d310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7d/00b7d310.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5d7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d7b0.md) [`00c5d960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d960.md) [`00c5e330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bac968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00bac8b8.md#insn-00bac968) · [`00bac978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00bac8b8.md#insn-00bac978) · [`00bac9c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00bac8b8.md#insn-00bac9c4)
- 新版 [`00bacbec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bacb3c.md#insn-00bacbec) · [`00bacbfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bacb3c.md#insn-00bacbfc) · [`00bacc48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bacb3c.md#insn-00bacc48)

~~~diff
- 00bac968 ["INT_ADD", "register:40f0:8", ["const:bac968:8", "const:4:8"]]
- 00bac968 ["CALL", null, ["callee:00c5e330:8"]]
+ 00bacbec ["INT_ADD", "register:40f0:8", ["const:bacbec:8", "const:4:8"]]
+ 00bacbec ["CALL", null, ["callee:00c5e330:8"]]
- 00bac968 bytes cec50294
+ 00bacbec bytes d1c50294
- 00bac978 ["INT_ADD", "register:40f0:8", ["const:bac978:8", "const:4:8"]]
- 00bac978 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bacbfc ["INT_ADD", "register:40f0:8", ["const:bacbfc:8", "const:4:8"]]
+ 00bacbfc ["CALL", null, ["callee:00c591e0:8"]]
- 00bac978 bytes 76b10294
+ 00bacbfc bytes 79b10294
- 00bac9c4 ["INT_ADD", "register:40f0:8", ["const:bac9c4:8", "const:4:8"]]
- 00bac9c4 ["CALL", null, ["callee:00c5d7b0:8"]]
+ 00bacc48 ["INT_ADD", "register:40f0:8", ["const:bacc48:8", "const:4:8"]]
+ 00bacc48 ["CALL", null, ["callee:00c5d7b0:8"]]
- 00bac9c4 bytes d7c20294
+ 00bacc48 bytes dac20294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f174a411a037e124e1d270d9cda02828"></a>

### [`00baca20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00baca20.md) → [`00bacca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bacca4.md) _ZNSt6__ndk16vectorIN11flatbuffers5ValueENS_9allocatorIS2_EEE24__emplace_back_slow_pathIJS2_EEEvDpOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0a0.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5e330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e330.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baca7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00baca20.md#insn-00baca7c) · [`00baca88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00baca20.md#insn-00baca88) · [`00bacb64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00baca20.md#insn-00bacb64)
- 新版 [`00bacd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bacca4.md#insn-00bacd00) · [`00bacd0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bacca4.md#insn-00bacd0c) · [`00bacde8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bacca4.md#insn-00bacde8)

~~~diff
- 00baca7c ["INT_ADD", "register:40f0:8", ["const:baca7c:8", "const:4:8"]]
- 00baca7c ["CALL", null, ["callee:00c5c470:8"]]
+ 00bacd00 ["INT_ADD", "register:40f0:8", ["const:bacd00:8", "const:4:8"]]
+ 00bacd00 ["CALL", null, ["callee:00c5c470:8"]]
- 00baca7c bytes d9bd0294
+ 00bacd00 bytes dcbd0294
- 00baca88 ["INT_ADD", "register:40f0:8", ["const:baca88:8", "const:4:8"]]
- 00baca88 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bacd0c ["INT_ADD", "register:40f0:8", ["const:bacd0c:8", "const:4:8"]]
+ 00bacd0c ["CALL", null, ["callee:00c591c0:8"]]
- 00baca88 bytes 2ab10294
+ 00bacd0c bytes 2db10294
- 00bacb64 ["INT_ADD", "register:40f0:8", ["const:bacb64:8", "const:4:8"]]
- 00bacb64 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bacde8 ["INT_ADD", "register:40f0:8", ["const:bacde8:8", "const:4:8"]]
+ 00bacde8 ["CALL", null, ["callee:00c591e0:8"]]
- 00bacb64 bytes fbb00294
+ 00bacde8 bytes feb00294
~~~


<a id="compare-a779f5676168855727b03a23ae52f40d"></a>

### [`00bacf0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00bacf0c.md) → [`00bad190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00bad190.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_value

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e020.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2b0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bacfa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00bacf0c.md#insn-00bacfa8) · [`00bacfe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bac/00bacf0c.md#insn-00bacfe8)
- 新版 [`00bad22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00bad190.md#insn-00bad22c) · [`00bad26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00bad190.md#insn-00bad26c)

~~~diff
- 00bacfa8 ["INT_ADD", "register:40f0:8", ["const:bacfa8:8", "const:4:8"]]
- 00bacfa8 ["CALL", null, ["callee:00c59380:8"]]
+ 00bad22c ["INT_ADD", "register:40f0:8", ["const:bad22c:8", "const:4:8"]]
+ 00bad22c ["CALL", null, ["callee:00c59380:8"]]
- 00bacfa8 bytes 52b00294
+ 00bad22c bytes 55b00294
- 00bacfe8 ["INT_ADD", "register:40f0:8", ["const:bacfe8:8", "const:4:8"]]
- 00bacfe8 ["CALL", null, ["callee:00c59380:8"]]
+ 00bad26c ["INT_ADD", "register:40f0:8", ["const:bad26c:8", "const:4:8"]]
+ 00bad26c ["CALL", null, ["callee:00c59380:8"]]
- 00bacfe8 bytes 42b00294
+ 00bad26c bytes 45b00294
~~~


<a id="compare-c5c9f9a7ad8c9481200db8c501dfc7c8"></a>

### [`00bad9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bad9e0.md) → [`00badc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badc64.md) FUN_00badc64

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00bad02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bad02c.md) [`00badc8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00badc8c.md) [`00bae174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00bae174.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 3件 [`00bad2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00bad2b0.md) [`00badf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badf10.md) [`00bae3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae3f8.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bada6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bad9e0.md#insn-00bada6c) · [`00badaec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bad9e0.md#insn-00badaec) · [`00badb6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bad9e0.md#insn-00badb6c)
- 新版 [`00badcf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badc64.md#insn-00badcf0) · [`00badd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badc64.md#insn-00badd70) · [`00baddf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badc64.md#insn-00baddf0)

~~~diff
- 00bada6c ["INT_ADD", "register:40f0:8", ["const:bada6c:8", "const:4:8"]]
- 00bada6c ["CALL", null, ["callee:00c59380:8"]]
+ 00badcf0 ["INT_ADD", "register:40f0:8", ["const:badcf0:8", "const:4:8"]]
+ 00badcf0 ["CALL", null, ["callee:00c59380:8"]]
- 00bada6c bytes a1ad0294
+ 00badcf0 bytes a4ad0294
- 00badaec ["INT_ADD", "register:40f0:8", ["const:badaec:8", "const:4:8"]]
- 00badaec ["CALL", null, ["callee:00c59380:8"]]
+ 00badd70 ["INT_ADD", "register:40f0:8", ["const:badd70:8", "const:4:8"]]
+ 00badd70 ["CALL", null, ["callee:00c59380:8"]]
- 00badaec bytes 81ad0294
+ 00badd70 bytes 84ad0294
- 00badb6c ["INT_ADD", "register:40f0:8", ["const:badb6c:8", "const:4:8"]]
- 00badb6c ["CALL", null, ["callee:00c59380:8"]]
+ 00baddf0 ["INT_ADD", "register:40f0:8", ["const:baddf0:8", "const:4:8"]]
+ 00baddf0 ["CALL", null, ["callee:00c59380:8"]]
- 00badb6c bytes 61ad0294
+ 00baddf0 bytes 64ad0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b643a0c6cb59e8b6ed03c5b6781df51c"></a>

### [`00badc8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00badc8c.md) → [`00badf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badf10.md) FUN_00badf10

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00bad02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bad02c.md) [`00bade94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bade94.md) [`00bae174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00bae174.md) · 呼出先 2件 [`00bad9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bad9e0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 3件 [`00bad2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00bad2b0.md) [`00bae118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae118.md) [`00bae3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae3f8.md) · 呼出先 2件 [`00badc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badc64.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00badcb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00badc8c.md#insn-00badcb8) · [`00badd28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00badc8c.md#insn-00badd28) · [`00baddb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00badc8c.md#insn-00baddb8)
- 新版 [`00badf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badf10.md#insn-00badf3c) · [`00badfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badf10.md#insn-00badfac) · [`00bae03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badf10.md#insn-00bae03c)

~~~diff
- 00badcb8 ["INT_ADD", "register:40f0:8", ["const:badcb8:8", "const:4:8"]]
- 00badcb8 ["CALL", null, ["callee:00badc64:8"]]
+ 00badf3c ["INT_ADD", "register:40f0:8", ["const:badf3c:8", "const:4:8"]]
+ 00badf3c ["CALL", null, ["callee:00badc64:8"]]
- 00badcb8 bytes 4affff97
+ 00badf3c bytes 4affff97
- 00badd28 ["INT_ADD", "register:40f0:8", ["const:badd28:8", "const:4:8"]]
- 00badd28 ["CALL", null, ["callee:00c59380:8"]]
+ 00badfac ["INT_ADD", "register:40f0:8", ["const:badfac:8", "const:4:8"]]
+ 00badfac ["CALL", null, ["callee:00c59380:8"]]
- 00badd28 bytes f2ac0294
+ 00badfac bytes f5ac0294
- 00baddb8 ["INT_ADD", "register:40f0:8", ["const:baddb8:8", "const:4:8"]]
- 00baddb8 ["CALL", null, ["callee:00c59380:8"]]
+ 00bae03c ["INT_ADD", "register:40f0:8", ["const:bae03c:8", "const:4:8"]]
+ 00bae03c ["CALL", null, ["callee:00c59380:8"]]
- 00baddb8 bytes ceac0294
+ 00bae03c bytes d1ac0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-599b5f9f74e97517e74d5e048c69a9f5"></a>

### [`00bade94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bade94.md) → [`00bae118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae118.md) FUN_00bae118

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bad02c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bad02c.md) [`00bae174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00bae174.md) · 呼出先 2件 [`00badc8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00badc8c.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00bad2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00bad2b0.md) [`00bae3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae3f8.md) · 呼出先 2件 [`00badf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bad/00badf10.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00badec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bade94.md#insn-00badec8) · [`00badf4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bade94.md#insn-00badf4c) · [`00bae004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bad/00bade94.md#insn-00bae004)
- 新版 [`00bae14c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae118.md#insn-00bae14c) · [`00bae1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae118.md#insn-00bae1d0) · [`00bae288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae118.md#insn-00bae288)

~~~diff
- 00badec8 ["INT_ADD", "register:40f0:8", ["const:badec8:8", "const:4:8"]]
- 00badec8 ["CALL", null, ["callee:00badf10:8"]]
+ 00bae14c ["INT_ADD", "register:40f0:8", ["const:bae14c:8", "const:4:8"]]
+ 00bae14c ["CALL", null, ["callee:00badf10:8"]]
- 00badec8 bytes 71ffff97
+ 00bae14c bytes 71ffff97
- 00badf4c ["INT_ADD", "register:40f0:8", ["const:badf4c:8", "const:4:8"]]
- 00badf4c ["CALL", null, ["callee:00c59380:8"]]
+ 00bae1d0 ["INT_ADD", "register:40f0:8", ["const:bae1d0:8", "const:4:8"]]
+ 00bae1d0 ["CALL", null, ["callee:00c59380:8"]]
- 00badf4c bytes 69ac0294
+ 00bae1d0 bytes 6cac0294
- 00bae004 ["INT_ADD", "register:40f0:8", ["const:bae004:8", "const:4:8"]]
- 00bae004 ["CALL", null, ["callee:00c59380:8"]]
+ 00bae288 ["INT_ADD", "register:40f0:8", ["const:bae288:8", "const:4:8"]]
+ 00bae288 ["CALL", null, ["callee:00c59380:8"]]
- 00bae004 bytes 3bac0294
+ 00bae288 bytes 3eac0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd9ab9724b65d928d50d0615fafea65f"></a>

### [`00baee54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00baee54.md) → [`00baf0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md) FUN_00baf0d8

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00bae488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00bae488.md) [`00baf100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf100.md) [`00baf5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf5e8.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 3件 [`00bae70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae70c.md) [`00baf384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md) [`00baf86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf86c.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baeee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00baee54.md#insn-00baeee0) · [`00baef60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00baee54.md#insn-00baef60) · [`00baefe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00baee54.md#insn-00baefe0)
- 新版 [`00baf164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md#insn-00baf164) · [`00baf1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md#insn-00baf1e4) · [`00baf264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md#insn-00baf264)

~~~diff
- 00baeee0 ["INT_ADD", "register:40f0:8", ["const:baeee0:8", "const:4:8"]]
- 00baeee0 ["CALL", null, ["callee:00c59380:8"]]
+ 00baf164 ["INT_ADD", "register:40f0:8", ["const:baf164:8", "const:4:8"]]
+ 00baf164 ["CALL", null, ["callee:00c59380:8"]]
- 00baeee0 bytes 84a80294
+ 00baf164 bytes 87a80294
- 00baef60 ["INT_ADD", "register:40f0:8", ["const:baef60:8", "const:4:8"]]
- 00baef60 ["CALL", null, ["callee:00c59380:8"]]
+ 00baf1e4 ["INT_ADD", "register:40f0:8", ["const:baf1e4:8", "const:4:8"]]
+ 00baf1e4 ["CALL", null, ["callee:00c59380:8"]]
- 00baef60 bytes 64a80294
+ 00baf1e4 bytes 67a80294
- 00baefe0 ["INT_ADD", "register:40f0:8", ["const:baefe0:8", "const:4:8"]]
- 00baefe0 ["CALL", null, ["callee:00c59380:8"]]
+ 00baf264 ["INT_ADD", "register:40f0:8", ["const:baf264:8", "const:4:8"]]
+ 00baf264 ["CALL", null, ["callee:00c59380:8"]]
- 00baefe0 bytes 44a80294
+ 00baf264 bytes 47a80294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5fe7b81e27c3ee56999d5bb7c7becae6"></a>

### [`00baf100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf100.md) → [`00baf384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md) FUN_00baf384

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00bae488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00bae488.md) [`00baf308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf308.md) [`00baf5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf5e8.md) · 呼出先 2件 [`00baee54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00baee54.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 3件 [`00bae70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae70c.md) [`00baf58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf58c.md) [`00baf86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf86c.md) · 呼出先 2件 [`00baf0d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf0d8.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baf12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf100.md#insn-00baf12c) · [`00baf19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf100.md#insn-00baf19c) · [`00baf22c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf100.md#insn-00baf22c)
- 新版 [`00baf3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md#insn-00baf3b0) · [`00baf420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md#insn-00baf420) · [`00baf4b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md#insn-00baf4b0)

~~~diff
- 00baf12c ["INT_ADD", "register:40f0:8", ["const:baf12c:8", "const:4:8"]]
- 00baf12c ["CALL", null, ["callee:00baf0d8:8"]]
+ 00baf3b0 ["INT_ADD", "register:40f0:8", ["const:baf3b0:8", "const:4:8"]]
+ 00baf3b0 ["CALL", null, ["callee:00baf0d8:8"]]
- 00baf12c bytes 4affff97
+ 00baf3b0 bytes 4affff97
- 00baf19c ["INT_ADD", "register:40f0:8", ["const:baf19c:8", "const:4:8"]]
- 00baf19c ["CALL", null, ["callee:00c59380:8"]]
+ 00baf420 ["INT_ADD", "register:40f0:8", ["const:baf420:8", "const:4:8"]]
+ 00baf420 ["CALL", null, ["callee:00c59380:8"]]
- 00baf19c bytes d5a70294
+ 00baf420 bytes d8a70294
- 00baf22c ["INT_ADD", "register:40f0:8", ["const:baf22c:8", "const:4:8"]]
- 00baf22c ["CALL", null, ["callee:00c59380:8"]]
+ 00baf4b0 ["INT_ADD", "register:40f0:8", ["const:baf4b0:8", "const:4:8"]]
+ 00baf4b0 ["CALL", null, ["callee:00c59380:8"]]
- 00baf22c bytes b1a70294
+ 00baf4b0 bytes b4a70294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd6a78f7a3de9e0d7ff0541abdcec64d"></a>

### [`00baf308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf308.md) → [`00baf58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf58c.md) FUN_00baf58c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bae488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bae/00bae488.md) [`00baf5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf5e8.md) · 呼出先 2件 [`00baf100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf100.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00bae70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bae/00bae70c.md) [`00baf86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf86c.md) · 呼出先 2件 [`00baf384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf384.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baf33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf308.md#insn-00baf33c) · [`00baf3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf308.md#insn-00baf3c0) · [`00baf478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf308.md#insn-00baf478)
- 新版 [`00baf5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf58c.md#insn-00baf5c0) · [`00baf644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf58c.md#insn-00baf644) · [`00baf6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baf58c.md#insn-00baf6fc)

~~~diff
- 00baf33c ["INT_ADD", "register:40f0:8", ["const:baf33c:8", "const:4:8"]]
- 00baf33c ["CALL", null, ["callee:00baf384:8"]]
+ 00baf5c0 ["INT_ADD", "register:40f0:8", ["const:baf5c0:8", "const:4:8"]]
+ 00baf5c0 ["CALL", null, ["callee:00baf384:8"]]
- 00baf33c bytes 71ffff97
+ 00baf5c0 bytes 71ffff97
- 00baf3c0 ["INT_ADD", "register:40f0:8", ["const:baf3c0:8", "const:4:8"]]
- 00baf3c0 ["CALL", null, ["callee:00c59380:8"]]
+ 00baf644 ["INT_ADD", "register:40f0:8", ["const:baf644:8", "const:4:8"]]
+ 00baf644 ["CALL", null, ["callee:00c59380:8"]]
- 00baf3c0 bytes 4ca70294
+ 00baf644 bytes 4fa70294
- 00baf478 ["INT_ADD", "register:40f0:8", ["const:baf478:8", "const:4:8"]]
- 00baf478 ["CALL", null, ["callee:00c59380:8"]]
+ 00baf6fc ["INT_ADD", "register:40f0:8", ["const:baf6fc:8", "const:4:8"]]
+ 00baf6fc ["CALL", null, ["callee:00c59380:8"]]
- 00baf478 bytes 1ea70294
+ 00baf6fc bytes 21a70294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5b77a62fcbedb597de025ba0354d030e"></a>

### [`00baf8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf8fc.md) → [`00bafb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafb80.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumValEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dfb0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e240.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00baf994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf8fc.md#insn-00baf994) · [`00baf9dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00baf8fc.md#insn-00baf9dc)
- 新版 [`00bafc18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafb80.md#insn-00bafc18) · [`00bafc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafb80.md#insn-00bafc60)

~~~diff
- 00baf994 ["INT_ADD", "register:40f0:8", ["const:baf994:8", "const:4:8"]]
- 00baf994 ["CALL", null, ["callee:00c59380:8"]]
+ 00bafc18 ["INT_ADD", "register:40f0:8", ["const:bafc18:8", "const:4:8"]]
+ 00bafc18 ["CALL", null, ["callee:00c59380:8"]]
- 00baf994 bytes d7a50294
+ 00bafc18 bytes daa50294
- 00baf9dc ["INT_ADD", "register:40f0:8", ["const:baf9dc:8", "const:4:8"]]
- 00baf9dc ["CALL", null, ["callee:00c59380:8"]]
+ 00bafc60 ["INT_ADD", "register:40f0:8", ["const:bafc60:8", "const:4:8"]]
+ 00bafc60 ["CALL", null, ["callee:00c59380:8"]]
- 00baf9dc bytes c5a50294
+ 00bafc60 bytes c8a50294
~~~


<a id="compare-ab3ae8a7bddb0f31359de82e6980dfc9"></a>

### [`00bafa10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafa10.md) → [`00bafc94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafc94.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumValEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dfa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dfa0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e230.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bafaac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafa10.md#insn-00bafaac) · [`00bafaec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafa10.md#insn-00bafaec)
- 新版 [`00bafd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafc94.md#insn-00bafd30) · [`00bafd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafc94.md#insn-00bafd70)

~~~diff
- 00bafaac ["INT_ADD", "register:40f0:8", ["const:bafaac:8", "const:4:8"]]
- 00bafaac ["CALL", null, ["callee:00c59380:8"]]
+ 00bafd30 ["INT_ADD", "register:40f0:8", ["const:bafd30:8", "const:4:8"]]
+ 00bafd30 ["CALL", null, ["callee:00c59380:8"]]
- 00bafaac bytes 91a50294
+ 00bafd30 bytes 94a50294
- 00bafaec ["INT_ADD", "register:40f0:8", ["const:bafaec:8", "const:4:8"]]
- 00bafaec ["CALL", null, ["callee:00c59380:8"]]
+ 00bafd70 ["INT_ADD", "register:40f0:8", ["const:bafd70:8", "const:4:8"]]
+ 00bafd70 ["CALL", null, ["callee:00c59380:8"]]
- 00bafaec bytes 81a50294
+ 00bafd70 bytes 84a50294
~~~


<a id="compare-d5797f0ee4e10f40726a353070f51c0a"></a>

### [`00bafb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafb30.md) → [`00bafdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdb4.md) _ZNSt6__ndk16__treeINS_4pairIN11flatbuffers8BaseTypeEPNS2_9StructDefEEENS_4lessIS6_EENS_9allocatorIS6_EEE7destroyEPNS_11__tree_nodeIS6_PvEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e050.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e050.md)
- 新版 呼出元 1件 [`00c5e2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2e0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bafb4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafb30.md#insn-00bafb4c) · [`00bafb58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafb30.md#insn-00bafb58)
- 新版 [`00bafdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdb4.md#insn-00bafdd0) · [`00bafddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdb4.md#insn-00bafddc)

~~~diff
- 00bafb4c ["INT_ADD", "register:40f0:8", ["const:bafb4c:8", "const:4:8"]]
- 00bafb4c ["CALL", null, ["callee:00c5e2e0:8"]]
+ 00bafdd0 ["INT_ADD", "register:40f0:8", ["const:bafdd0:8", "const:4:8"]]
+ 00bafdd0 ["CALL", null, ["callee:00c5e2e0:8"]]
- 00bafb4c bytes 41b90294
+ 00bafdd0 bytes 44b90294
- 00bafb58 ["INT_ADD", "register:40f0:8", ["const:bafb58:8", "const:4:8"]]
- 00bafb58 ["CALL", null, ["callee:00c5e2e0:8"]]
+ 00bafddc ["INT_ADD", "register:40f0:8", ["const:bafddc:8", "const:4:8"]]
+ 00bafddc ["CALL", null, ["callee:00c5e2e0:8"]]
- 00bafb58 bytes 3eb90294
+ 00bafddc bytes 41b90294
~~~


<a id="compare-93bf68a934dce74cc12d5c75f0752e0d"></a>

### [`00bafb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafb70.md) → [`00bafdf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdf4.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers4TypeEEENS_19__map_value_comp

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df30.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e1c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1c0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bafc08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafb70.md#insn-00bafc08) · [`00bafc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafb70.md#insn-00bafc50)
- 新版 [`00bafe8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdf4.md#insn-00bafe8c) · [`00bafed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00bafdf4.md#insn-00bafed4)

~~~diff
- 00bafc08 ["INT_ADD", "register:40f0:8", ["const:bafc08:8", "const:4:8"]]
- 00bafc08 ["CALL", null, ["callee:00c59380:8"]]
+ 00bafe8c ["INT_ADD", "register:40f0:8", ["const:bafe8c:8", "const:4:8"]]
+ 00bafe8c ["CALL", null, ["callee:00c59380:8"]]
- 00bafc08 bytes 3aa50294
+ 00bafe8c bytes 3da50294
- 00bafc50 ["INT_ADD", "register:40f0:8", ["const:bafc50:8", "const:4:8"]]
- 00bafc50 ["CALL", null, ["callee:00c59380:8"]]
+ 00bafed4 ["INT_ADD", "register:40f0:8", ["const:bafed4:8", "const:4:8"]]
+ 00bafed4 ["CALL", null, ["callee:00c59380:8"]]
- 00bafc50 bytes 28a50294
+ 00bafed4 bytes 2ba50294
~~~


<a id="compare-80cca3622dcdbf7418ca65a11e362a7e"></a>

### [`00bafc84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafc84.md) → [`00baff08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baff08.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers4TypeEEENS_19__map_value_comp

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df20.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1b0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bafd20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafc84.md#insn-00bafd20) · [`00bafd60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafc84.md#insn-00bafd60)
- 新版 [`00baffa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baff08.md#insn-00baffa4) · [`00baffe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00baf/00baff08.md#insn-00baffe4)

~~~diff
- 00bafd20 ["INT_ADD", "register:40f0:8", ["const:bafd20:8", "const:4:8"]]
- 00bafd20 ["CALL", null, ["callee:00c59380:8"]]
+ 00baffa4 ["INT_ADD", "register:40f0:8", ["const:baffa4:8", "const:4:8"]]
+ 00baffa4 ["CALL", null, ["callee:00c59380:8"]]
- 00bafd20 bytes f4a40294
+ 00baffa4 bytes f7a40294
- 00bafd60 ["INT_ADD", "register:40f0:8", ["const:bafd60:8", "const:4:8"]]
- 00bafd60 ["CALL", null, ["callee:00c59380:8"]]
+ 00baffe4 ["INT_ADD", "register:40f0:8", ["const:baffe4:8", "const:4:8"]]
+ 00baffe4 ["CALL", null, ["callee:00c59380:8"]]
- 00bafd60 bytes e4a40294
+ 00baffe4 bytes e7a40294
~~~


<a id="compare-99dca7cc22621254cbcb29ef3617c25f"></a>

### [`00bafda4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafda4.md) → [`00bb0028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0028.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_3setIN11flatbuffers12IncludedFileENS_4le

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db00.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd90.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bafe3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafda4.md#insn-00bafe3c) · [`00bafe84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafda4.md#insn-00bafe84)
- 新版 [`00bb00c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0028.md#insn-00bb00c0) · [`00bb0108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0028.md#insn-00bb0108)

~~~diff
- 00bafe3c ["INT_ADD", "register:40f0:8", ["const:bafe3c:8", "const:4:8"]]
- 00bafe3c ["CALL", null, ["callee:00c59380:8"]]
+ 00bb00c0 ["INT_ADD", "register:40f0:8", ["const:bb00c0:8", "const:4:8"]]
+ 00bb00c0 ["CALL", null, ["callee:00c59380:8"]]
- 00bafe3c bytes ada40294
+ 00bb00c0 bytes b0a40294
- 00bafe84 ["INT_ADD", "register:40f0:8", ["const:bafe84:8", "const:4:8"]]
- 00bafe84 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb0108 ["INT_ADD", "register:40f0:8", ["const:bb0108:8", "const:4:8"]]
+ 00bb0108 ["CALL", null, ["callee:00c59380:8"]]
- 00bafe84 bytes 9ba40294
+ 00bb0108 bytes 9ea40294
~~~


<a id="compare-ca625ed637b8cc368aa6041692206254"></a>

### [`00bb03d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb03d0.md) → [`00bb0654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0654.md) _ZNSt6__ndk17__sort4IRPFbPKN11flatbuffers8FieldDefES4_EPPS2_EEjT0_SA_SA_SA_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e150.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5e3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3e0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb0404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb03d0.md#insn-00bb0404) · [`00bb041c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb03d0.md#insn-00bb041c) · [`00bb0460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb03d0.md#insn-00bb0460)
- 新版 [`00bb0688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0654.md#insn-00bb0688) · [`00bb06a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0654.md#insn-00bb06a0) · [`00bb06e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0654.md#insn-00bb06e4)

~~~diff
- 00bb0404 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb0404 ["INT_ADD", "register:40f0:8", ["const:bb0404:8", "const:4:8"]]
- 00bb0404 ["CALLIND", null, ["register:0:8"]]
+ 00bb0688 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb0688 ["INT_ADD", "register:40f0:8", ["const:bb0688:8", "const:4:8"]]
+ 00bb0688 ["CALLIND", null, ["register:0:8"]]
- 00bb0404 bytes 00013fd6
+ 00bb0688 bytes 00013fd6
- 00bb041c ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb041c ["INT_ADD", "register:40f0:8", ["const:bb041c:8", "const:4:8"]]
- 00bb041c ["CALLIND", null, ["register:0:8"]]
+ 00bb06a0 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb06a0 ["INT_ADD", "register:40f0:8", ["const:bb06a0:8", "const:4:8"]]
+ 00bb06a0 ["CALLIND", null, ["register:0:8"]]
- 00bb041c bytes 20013fd6
+ 00bb06a0 bytes 20013fd6
- 00bb0460 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb0460 ["INT_ADD", "register:40f0:8", ["const:bb0460:8", "const:4:8"]]
- 00bb0460 ["CALLIND", null, ["register:0:8"]]
+ 00bb06e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb06e4 ["INT_ADD", "register:40f0:8", ["const:bb06e4:8", "const:4:8"]]
+ 00bb06e4 ["CALLIND", null, ["register:0:8"]]
- 00bb0460 bytes 00013fd6
+ 00bb06e4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dbd0b749d43f2d38d3899bbfd30de72a"></a>

### [`00bb0554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0554.md) → [`00bb07d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md) FUN_00bb07d8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00bafeb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00baf/00bafeb8.md) [`00bb07b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb07b8.md) · 呼出先 1件 [`00c5e150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e150.md)
- 新版 呼出元 2件 [`00bb013c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb013c.md) [`00bb0a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0a3c.md) · 呼出先 1件 [`00c5e3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb0588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0554.md#insn-00bb0588) · [`00bb05a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0554.md#insn-00bb05a0) · [`00bb05c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0554.md#insn-00bb05c4)
- 新版 [`00bb080c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md#insn-00bb080c) · [`00bb0824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md#insn-00bb0824) · [`00bb0848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb07d8.md#insn-00bb0848)

~~~diff
- 00bb0588 ["INT_ADD", "register:40f0:8", ["const:bb0588:8", "const:4:8"]]
- 00bb0588 ["CALL", null, ["callee:00c5e3e0:8"]]
+ 00bb080c ["INT_ADD", "register:40f0:8", ["const:bb080c:8", "const:4:8"]]
+ 00bb080c ["CALL", null, ["callee:00c5e3e0:8"]]
- 00bb0588 bytes f2b60294
+ 00bb080c bytes f5b60294
- 00bb05a0 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb05a0 ["INT_ADD", "register:40f0:8", ["const:bb05a0:8", "const:4:8"]]
- 00bb05a0 ["CALLIND", null, ["register:0:8"]]
+ 00bb0824 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb0824 ["INT_ADD", "register:40f0:8", ["const:bb0824:8", "const:4:8"]]
+ 00bb0824 ["CALLIND", null, ["register:0:8"]]
- 00bb05a0 bytes 20013fd6
+ 00bb0824 bytes 20013fd6
- 00bb05c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb05c4 ["INT_ADD", "register:40f0:8", ["const:bb05c4:8", "const:4:8"]]
- 00bb05c4 ["CALLIND", null, ["register:0:8"]]
+ 00bb0848 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb0848 ["INT_ADD", "register:40f0:8", ["const:bb0848:8", "const:4:8"]]
+ 00bb0848 ["CALLIND", null, ["register:0:8"]]
- 00bb05c4 bytes 00013fd6
+ 00bb0848 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

