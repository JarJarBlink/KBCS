# v16.0.3 → v16.0.4 · 要調査の変更候補 (43)

[一覧の目次](README.md)

<a id="compare-e5d49289bd371ffe97590a991b5dabb1"></a>

### [`00bfa180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa180.md) → [`00bfa404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa404.md) FUN_00bfa404

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5ef90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa180.md#insn-00bfa194)
- 新版 [`00bfa418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa404.md#insn-00bfa418)

~~~diff
- 00bfa194 ["INT_ADD", "register:40f0:8", ["const:bfa194:8", "const:4:8"]]
- 00bfa194 ["CALL", null, ["callee:00c5f220:8"]]
+ 00bfa418 ["INT_ADD", "register:40f0:8", ["const:bfa418:8", "const:4:8"]]
+ 00bfa418 ["CALL", null, ["callee:00c5f220:8"]]
- 00bfa194 bytes 7f930194
+ 00bfa418 bytes 82930194
~~~


<a id="compare-84070fd96684306fb7fcab115f32b9fb"></a>

### [`00bfa1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa1ac.md) → [`00bfa430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa430.md) FUN_00bfa430

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5ef90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa1ac.md#insn-00bfa1c0)
- 新版 [`00bfa444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa430.md#insn-00bfa444)

~~~diff
- 00bfa1c0 ["INT_ADD", "register:40f0:8", ["const:bfa1c0:8", "const:4:8"]]
- 00bfa1c0 ["CALL", null, ["callee:00c5f220:8"]]
+ 00bfa444 ["INT_ADD", "register:40f0:8", ["const:bfa444:8", "const:4:8"]]
+ 00bfa444 ["CALL", null, ["callee:00c5f220:8"]]
- 00bfa1c0 bytes 74930194
+ 00bfa444 bytes 77930194
~~~


<a id="compare-2eee137e879bc2185419bc2597238f8e"></a>

### [`00bfa214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa214.md) → [`00bfa498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa498.md) _ZNKSt6__ndk114error_category10equivalentEiRKNS_15error_conditionE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa214.md#insn-00bfa230)
- 新版 [`00bfa4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa498.md#insn-00bfa4b4)

~~~diff
- 00bfa230 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfa230 ["INT_ADD", "register:40f0:8", ["const:bfa230:8", "const:4:8"]]
- 00bfa230 ["CALLIND", null, ["register:0:8"]]
+ 00bfa4b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfa4b4 ["INT_ADD", "register:40f0:8", ["const:bfa4b4:8", "const:4:8"]]
+ 00bfa4b4 ["CALLIND", null, ["register:0:8"]]
- 00bfa230 bytes 00013fd6
+ 00bfa4b4 bytes 00013fd6
~~~


<a id="compare-cc9ac28b34e6ffa49a18e75f37b92d30"></a>

### [`00bfa274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa274.md) → [`00bfa4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa4f8.md) _ZNSt6__ndk118condition_variableD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59170.md) · 呼出先 1件 [`00c5e6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e6c0.md)
- 新版 呼出元 1件 [`00c59400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59400.md) · 呼出先 1件 [`00c5e950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e950.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa274.md#insn-00bfa280)
- 新版 [`00bfa504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa4f8.md#insn-00bfa504)

~~~diff
- 00bfa280 ["INT_ADD", "register:40f0:8", ["const:bfa280:8", "const:4:8"]]
- 00bfa280 ["CALL", null, ["callee:00c5e950:8"]]
+ 00bfa504 ["INT_ADD", "register:40f0:8", ["const:bfa504:8", "const:4:8"]]
+ 00bfa504 ["CALL", null, ["callee:00c5e950:8"]]
- 00bfa280 bytes 10910194
+ 00bfa504 bytes 13910194
~~~


<a id="compare-011148346f3b4cace6730342a9a73f47"></a>

### [`00bfa294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa294.md) → [`00bfa518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa518.md) _ZNSt6__ndk118condition_variable10notify_oneEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5a1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a1b0.md) · 呼出先 1件 [`00c5e6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e6d0.md)
- 新版 呼出元 1件 [`00c5a440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a440.md) · 呼出先 1件 [`00c5e960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e960.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa294.md#insn-00bfa2a0)
- 新版 [`00bfa524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa518.md#insn-00bfa524)

~~~diff
- 00bfa2a0 ["INT_ADD", "register:40f0:8", ["const:bfa2a0:8", "const:4:8"]]
- 00bfa2a0 ["CALL", null, ["callee:00c5e960:8"]]
+ 00bfa524 ["INT_ADD", "register:40f0:8", ["const:bfa524:8", "const:4:8"]]
+ 00bfa524 ["CALL", null, ["callee:00c5e960:8"]]
- 00bfa2a0 bytes 0c910194
+ 00bfa524 bytes 0f910194
~~~


<a id="compare-ac97e4d19711da820813f77944dbb76d"></a>

### [`00bfa2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa2b4.md) → [`00bfa538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa538.md) _ZNSt6__ndk118condition_variable10notify_allEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md) · 呼出先 1件 [`00c5f260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f260.md)
- 新版 呼出元 1件 [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md) · 呼出先 1件 [`00c5f4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa2b4.md#insn-00bfa2c0)
- 新版 [`00bfa544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa538.md#insn-00bfa544)

~~~diff
- 00bfa2c0 ["INT_ADD", "register:40f0:8", ["const:bfa2c0:8", "const:4:8"]]
- 00bfa2c0 ["CALL", null, ["callee:00c5f4f0:8"]]
+ 00bfa544 ["INT_ADD", "register:40f0:8", ["const:bfa544:8", "const:4:8"]]
+ 00bfa544 ["CALL", null, ["callee:00c5f4f0:8"]]
- 00bfa2c0 bytes e8930194
+ 00bfa544 bytes eb930194
~~~


<a id="compare-b5fb5f249bed4e975a6ecd83dfb3cf1e"></a>

### [`00bfa3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa3c0.md) → [`00bfa644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa644.md) _ZNSt6__ndk125notify_all_at_thread_exitERNS_18condition_variableENS_11unique_lockINS_5mutexEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c591a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591a0.md) [`00c591d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591d0.md) [`00c591e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591e0.md) [`00c5f290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f290.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59430.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59470.md) [`00c5f520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f520.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa3dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa3c0.md#insn-00bfa3dc) · [`00bfa3e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa3c0.md#insn-00bfa3e8) · [`00bfa3f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa3c0.md#insn-00bfa3f4)
- 新版 [`00bfa660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa644.md#insn-00bfa660) · [`00bfa66c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa644.md#insn-00bfa66c) · [`00bfa678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa644.md#insn-00bfa678)

~~~diff
- 00bfa3dc ["INT_ADD", "register:40f0:8", ["const:bfa3dc:8", "const:4:8"]]
- 00bfa3dc ["CALL", null, ["callee:00c59460:8"]]
+ 00bfa660 ["INT_ADD", "register:40f0:8", ["const:bfa660:8", "const:4:8"]]
+ 00bfa660 ["CALL", null, ["callee:00c59460:8"]]
- 00bfa3dc bytes 7d7b0194
+ 00bfa660 bytes 807b0194
- 00bfa3e8 ["INT_ADD", "register:40f0:8", ["const:bfa3e8:8", "const:4:8"]]
- 00bfa3e8 ["CALL", null, ["callee:00c5f520:8"]]
+ 00bfa66c ["INT_ADD", "register:40f0:8", ["const:bfa66c:8", "const:4:8"]]
+ 00bfa66c ["CALL", null, ["callee:00c5f520:8"]]
- 00bfa3e8 bytes aa930194
+ 00bfa66c bytes ad930194
- 00bfa3f4 ["INT_ADD", "register:40f0:8", ["const:bfa3f4:8", "const:4:8"]]
- 00bfa3f4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bfa678 ["INT_ADD", "register:40f0:8", ["const:bfa678:8", "const:4:8"]]
+ 00bfa678 ["CALL", null, ["callee:00c591c0:8"]]
- 00bfa3f4 bytes cf7a0194
+ 00bfa678 bytes d27a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98311a9be0eacdb69c5ece727440695d"></a>

### [`00bfa6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa6d0.md) → [`00bfa954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa954.md) _ZNSt6__ndk112future_errorD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59410.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c596a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa6d0.md#insn-00bfa6e4)
- 新版 [`00bfa968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa954.md#insn-00bfa968)

~~~diff
- 00bfa6e4 ["INT_ADD", "register:40f0:8", ["const:bfa6e4:8", "const:4:8"]]
- 00bfa6e4 ["CALL", null, ["callee:00c596a0:8"]]
+ 00bfa968 ["INT_ADD", "register:40f0:8", ["const:bfa968:8", "const:4:8"]]
+ 00bfa968 ["CALL", null, ["callee:00c596a0:8"]]
- 00bfa6e4 bytes 4b7b0194
+ 00bfa968 bytes 4e7b0194
~~~


<a id="compare-f21e16f68dd306df2fce83b3ce034a36"></a>

### [`00bfa70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa70c.md) → [`00bfa990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa990.md) _ZNSt6__ndk117__assoc_sub_state9set_valueEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c595f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595f0.md) · 呼出先 5件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md)
- 新版 呼出元 1件 [`00c59880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59880.md) · 呼出先 5件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa70c.md#insn-00bfa728) · [`00bfa740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa70c.md#insn-00bfa740) · [`00bfa75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa70c.md#insn-00bfa75c)
- 新版 [`00bfa9ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa990.md#insn-00bfa9ac) · [`00bfa9c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa990.md#insn-00bfa9c4) · [`00bfa9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfa990.md#insn-00bfa9e0)

~~~diff
- 00bfa728 ["INT_ADD", "register:40f0:8", ["const:bfa728:8", "const:4:8"]]
- 00bfa728 ["CALL", null, ["callee:00c59410:8"]]
+ 00bfa9ac ["INT_ADD", "register:40f0:8", ["const:bfa9ac:8", "const:4:8"]]
+ 00bfa9ac ["CALL", null, ["callee:00c59410:8"]]
- 00bfa728 bytes 967a0194
+ 00bfa9ac bytes 997a0194
- 00bfa740 ["INT_ADD", "register:40f0:8", ["const:bfa740:8", "const:4:8"]]
- 00bfa740 ["CALL", null, ["callee:00c59620:8"]]
+ 00bfa9c4 ["INT_ADD", "register:40f0:8", ["const:bfa9c4:8", "const:4:8"]]
+ 00bfa9c4 ["CALL", null, ["callee:00c59620:8"]]
- 00bfa740 bytes 147b0194
+ 00bfa9c4 bytes 177b0194
- 00bfa75c ["INT_ADD", "register:40f0:8", ["const:bfa75c:8", "const:4:8"]]
- 00bfa75c ["CALL", null, ["callee:00c596b0:8"]]
+ 00bfa9e0 ["INT_ADD", "register:40f0:8", ["const:bfa9e0:8", "const:4:8"]]
+ 00bfa9e0 ["CALL", null, ["callee:00c596b0:8"]]
- 00bfa75c bytes 317b0194
+ 00bfa9e0 bytes 347b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1064684c9543c0a00afedad25cc231c7"></a>

### [`00bfa798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa798.md) → [`00bfaa1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaa1c.md) _ZNSt6__ndk117__assoc_sub_state24set_value_at_thread_exitEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f2c0.md) · 呼出先 7件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c591d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591d0.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 1件 [`00c5f550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f550.md) · 呼出先 7件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa798.md#insn-00bfa7b4) · [`00bfa7cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa798.md#insn-00bfa7cc) · [`00bfa7e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa798.md#insn-00bfa7e0)
- 新版 [`00bfaa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaa1c.md#insn-00bfaa38) · [`00bfaa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaa1c.md#insn-00bfaa50) · [`00bfaa64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaa1c.md#insn-00bfaa64)

~~~diff
- 00bfa7b4 ["INT_ADD", "register:40f0:8", ["const:bfa7b4:8", "const:4:8"]]
- 00bfa7b4 ["CALL", null, ["callee:00c59410:8"]]
+ 00bfaa38 ["INT_ADD", "register:40f0:8", ["const:bfaa38:8", "const:4:8"]]
+ 00bfaa38 ["CALL", null, ["callee:00c59410:8"]]
- 00bfa7b4 bytes 737a0194
+ 00bfaa38 bytes 767a0194
- 00bfa7cc ["INT_ADD", "register:40f0:8", ["const:bfa7cc:8", "const:4:8"]]
- 00bfa7cc ["CALL", null, ["callee:00c59620:8"]]
+ 00bfaa50 ["INT_ADD", "register:40f0:8", ["const:bfaa50:8", "const:4:8"]]
+ 00bfaa50 ["CALL", null, ["callee:00c59620:8"]]
- 00bfa7cc bytes f17a0194
+ 00bfaa50 bytes f47a0194
- 00bfa7e0 ["INT_ADD", "register:40f0:8", ["const:bfa7e0:8", "const:4:8"]]
- 00bfa7e0 ["CALL", null, ["callee:00c59460:8"]]
+ 00bfaa64 ["INT_ADD", "register:40f0:8", ["const:bfaa64:8", "const:4:8"]]
+ 00bfaa64 ["CALL", null, ["callee:00c59460:8"]]
- 00bfa7e0 bytes 7c7a0194
+ 00bfaa64 bytes 7f7a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a417a2198701ee96079e2f8063e5f531"></a>

### [`00bfa82c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa82c.md) → [`00bfaab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaab0.md) _ZNSt6__ndk117__assoc_sub_state13set_exceptionESt13exception_ptr

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59400.md) · 呼出先 6件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md)
- 新版 呼出元 1件 [`00c59690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59690.md) · 呼出先 6件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa82c.md#insn-00bfa850) · [`00bfa86c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa82c.md#insn-00bfa86c) · [`00bfa87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa82c.md#insn-00bfa87c)
- 新版 [`00bfaad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaab0.md#insn-00bfaad4) · [`00bfaaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaab0.md#insn-00bfaaf0) · [`00bfab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaab0.md#insn-00bfab00)

~~~diff
- 00bfa850 ["INT_ADD", "register:40f0:8", ["const:bfa850:8", "const:4:8"]]
- 00bfa850 ["CALL", null, ["callee:00c59410:8"]]
+ 00bfaad4 ["INT_ADD", "register:40f0:8", ["const:bfaad4:8", "const:4:8"]]
+ 00bfaad4 ["CALL", null, ["callee:00c59410:8"]]
- 00bfa850 bytes 4c7a0194
+ 00bfaad4 bytes 4f7a0194
- 00bfa86c ["INT_ADD", "register:40f0:8", ["const:bfa86c:8", "const:4:8"]]
- 00bfa86c ["CALL", null, ["callee:00c59620:8"]]
+ 00bfaaf0 ["INT_ADD", "register:40f0:8", ["const:bfaaf0:8", "const:4:8"]]
+ 00bfaaf0 ["CALL", null, ["callee:00c59620:8"]]
- 00bfa86c bytes c97a0194
+ 00bfaaf0 bytes cc7a0194
- 00bfa87c ["INT_ADD", "register:40f0:8", ["const:bfa87c:8", "const:4:8"]]
- 00bfa87c ["CALL", null, ["callee:00c5f260:8"]]
+ 00bfab00 ["INT_ADD", "register:40f0:8", ["const:bfab00:8", "const:4:8"]]
+ 00bfab00 ["CALL", null, ["callee:00c5f260:8"]]
- 00bfa87c bytes d5910194
+ 00bfab00 bytes d8910194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e96575eacdc661184dcdf4db0eb83e74"></a>

### [`00bfa8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa8d0.md) → [`00bfab54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfab54.md) _ZNSt6__ndk117__assoc_sub_state28set_exception_at_thread_exitESt13exception_ptr

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f2e0.md) · 呼出先 8件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c591d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591d0.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md)
- 新版 呼出元 1件 [`00c5f570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f570.md) · 呼出先 8件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59460.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa8f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa8d0.md#insn-00bfa8f4) · [`00bfa910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa8d0.md#insn-00bfa910) · [`00bfa920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa8d0.md#insn-00bfa920)
- 新版 [`00bfab78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfab54.md#insn-00bfab78) · [`00bfab94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfab54.md#insn-00bfab94) · [`00bfaba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfab54.md#insn-00bfaba4)

~~~diff
- 00bfa8f4 ["INT_ADD", "register:40f0:8", ["const:bfa8f4:8", "const:4:8"]]
- 00bfa8f4 ["CALL", null, ["callee:00c59410:8"]]
+ 00bfab78 ["INT_ADD", "register:40f0:8", ["const:bfab78:8", "const:4:8"]]
+ 00bfab78 ["CALL", null, ["callee:00c59410:8"]]
- 00bfa8f4 bytes 237a0194
+ 00bfab78 bytes 267a0194
- 00bfa910 ["INT_ADD", "register:40f0:8", ["const:bfa910:8", "const:4:8"]]
- 00bfa910 ["CALL", null, ["callee:00c59620:8"]]
+ 00bfab94 ["INT_ADD", "register:40f0:8", ["const:bfab94:8", "const:4:8"]]
+ 00bfab94 ["CALL", null, ["callee:00c59620:8"]]
- 00bfa910 bytes a07a0194
+ 00bfab94 bytes a37a0194
- 00bfa920 ["INT_ADD", "register:40f0:8", ["const:bfa920:8", "const:4:8"]]
- 00bfa920 ["CALL", null, ["callee:00c5f260:8"]]
+ 00bfaba4 ["INT_ADD", "register:40f0:8", ["const:bfaba4:8", "const:4:8"]]
+ 00bfaba4 ["CALL", null, ["callee:00c5f260:8"]]
- 00bfa920 bytes ac910194
+ 00bfaba4 bytes af910194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2a2898b4b76b72b97e50e639490cd331"></a>

### [`00bfa974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa974.md) → [`00bfabf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfabf8.md) _ZNSt6__ndk117__assoc_sub_state12__make_readyEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f2f0.md) · 呼出先 3件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md)
- 新版 呼出元 1件 [`00c5f580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f580.md) · 呼出先 3件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa974.md#insn-00bfa98c) · [`00bfa9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa974.md#insn-00bfa9a0)
- 新版 [`00bfac10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfabf8.md#insn-00bfac10) · [`00bfac24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfabf8.md#insn-00bfac24)

~~~diff
- 00bfa98c ["INT_ADD", "register:40f0:8", ["const:bfa98c:8", "const:4:8"]]
- 00bfa98c ["CALL", null, ["callee:00c59410:8"]]
+ 00bfac10 ["INT_ADD", "register:40f0:8", ["const:bfac10:8", "const:4:8"]]
+ 00bfac10 ["CALL", null, ["callee:00c59410:8"]]
- 00bfa98c bytes fd790194
+ 00bfac10 bytes 007a0194
- 00bfa9a0 ["INT_ADD", "register:40f0:8", ["const:bfa9a0:8", "const:4:8"]]
- 00bfa9a0 ["CALL", null, ["callee:00c596b0:8"]]
+ 00bfac24 ["INT_ADD", "register:40f0:8", ["const:bfac24:8", "const:4:8"]]
+ 00bfac24 ["CALL", null, ["callee:00c596b0:8"]]
- 00bfa9a0 bytes a07a0194
+ 00bfac24 bytes a37a0194
~~~


<a id="compare-edb831733304528741d707b142709e86"></a>

### [`00bfa9b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa9b8.md) → [`00bfac3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfac3c.md) _ZNSt6__ndk117__assoc_sub_state4copyEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f300.md) · 呼出先 7件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md) [`00c59520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59520.md)
- 新版 呼出元 1件 [`00c5f590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f590.md) · 呼出先 7件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfa9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa9b8.md#insn-00bfa9e4) · [`00bfa9fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa9b8.md#insn-00bfa9fc) · [`00bfaa18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfa9b8.md#insn-00bfaa18)
- 新版 [`00bfac68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfac3c.md#insn-00bfac68) · [`00bfac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfac3c.md#insn-00bfac80) · [`00bfac9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfac3c.md#insn-00bfac9c)

~~~diff
- 00bfa9e4 ["INT_ADD", "register:40f0:8", ["const:bfa9e4:8", "const:4:8"]]
- 00bfa9e4 ["CALL", null, ["callee:00c59410:8"]]
+ 00bfac68 ["INT_ADD", "register:40f0:8", ["const:bfac68:8", "const:4:8"]]
+ 00bfac68 ["CALL", null, ["callee:00c59410:8"]]
- 00bfa9e4 bytes e7790194
+ 00bfac68 bytes ea790194
- 00bfa9fc ["INT_ADD", "register:40f0:8", ["const:bfa9fc:8", "const:4:8"]]
- 00bfa9fc ["CALL", null, ["callee:00c597b0:8"]]
+ 00bfac80 ["INT_ADD", "register:40f0:8", ["const:bfac80:8", "const:4:8"]]
+ 00bfac80 ["CALL", null, ["callee:00c597b0:8"]]
- 00bfa9fc bytes c97a0194
+ 00bfac80 bytes cc7a0194
- 00bfaa18 ["INT_ADD", "register:40f0:8", ["const:bfaa18:8", "const:4:8"]]
- 00bfaa18 ["CALL", null, ["callee:00c59420:8"]]
+ 00bfac9c ["INT_ADD", "register:40f0:8", ["const:bfac9c:8", "const:4:8"]]
+ 00bfac9c ["CALL", null, ["callee:00c59420:8"]]
- 00bfaa18 bytes de790194
+ 00bfac9c bytes e1790194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a66166778a36aaf507ce4147f930a4ce"></a>

### [`00bfaaa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaaa0.md) → [`00bfad24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfad24.md) _ZNSt6__ndk117__assoc_sub_state10__sub_waitERNS_11unique_lockINS_5mutexEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59540.md) · 呼出先 3件 [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c591c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591c0.md) [`00c59520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59520.md)
- 新版 呼出元 1件 [`00c597d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597d0.md) · 呼出先 3件 [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c59450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59450.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfaacc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaaa0.md#insn-00bfaacc) · [`00bfaafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaaa0.md#insn-00bfaafc) · [`00bfab2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaaa0.md#insn-00bfab2c)
- 新版 [`00bfad50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfad24.md#insn-00bfad50) · [`00bfad80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfad24.md#insn-00bfad80) · [`00bfadb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfad24.md#insn-00bfadb0)

~~~diff
- 00bfaacc ["INT_ADD", "register:40f0:8", ["const:bfaacc:8", "const:4:8"]]
- 00bfaacc ["CALL", null, ["callee:00c597b0:8"]]
+ 00bfad50 ["INT_ADD", "register:40f0:8", ["const:bfad50:8", "const:4:8"]]
+ 00bfad50 ["CALL", null, ["callee:00c597b0:8"]]
- 00bfaacc bytes 957a0194
+ 00bfad50 bytes 987a0194
- 00bfaafc ["INT_ADD", "register:40f0:8", ["const:bfaafc:8", "const:4:8"]]
- 00bfaafc ["CALL", null, ["callee:00c59420:8"]]
+ 00bfad80 ["INT_ADD", "register:40f0:8", ["const:bfad80:8", "const:4:8"]]
+ 00bfad80 ["CALL", null, ["callee:00c59420:8"]]
- 00bfaafc bytes a5790194
+ 00bfad80 bytes a8790194
- 00bfab2c ["INT_ADD", "register:40f0:8", ["const:bfab2c:8", "const:4:8"]]
- 00bfab2c ["CALL", null, ["callee:00c59450:8"]]
+ 00bfadb0 ["INT_ADD", "register:40f0:8", ["const:bfadb0:8", "const:4:8"]]
+ 00bfadb0 ["CALL", null, ["callee:00c59450:8"]]
- 00bfab2c bytes a5790194
+ 00bfadb0 bytes a8790194
~~~


<a id="compare-9fdc3df06f6f7830d040b1d317077c3c"></a>

### [`00bfab30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfab30.md) → [`00bfadb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfadb4.md) _ZNSt6__ndk117__assoc_sub_state4waitEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c595d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595d0.md) · 呼出先 3件 [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59520`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59520.md)
- 新版 呼出元 1件 [`00c59860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59860.md) · 呼出先 3件 [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c597b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfab5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfab30.md#insn-00bfab5c) · [`00bfab74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfab30.md#insn-00bfab74) · [`00bfab8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfab30.md#insn-00bfab8c)
- 新版 [`00bfade0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfadb4.md#insn-00bfade0) · [`00bfadf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfadb4.md#insn-00bfadf8) · [`00bfae10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfadb4.md#insn-00bfae10)

~~~diff
- 00bfab5c ["INT_ADD", "register:40f0:8", ["const:bfab5c:8", "const:4:8"]]
- 00bfab5c ["CALL", null, ["callee:00c59410:8"]]
+ 00bfade0 ["INT_ADD", "register:40f0:8", ["const:bfade0:8", "const:4:8"]]
+ 00bfade0 ["CALL", null, ["callee:00c59410:8"]]
- 00bfab5c bytes 89790194
+ 00bfade0 bytes 8c790194
- 00bfab74 ["INT_ADD", "register:40f0:8", ["const:bfab74:8", "const:4:8"]]
- 00bfab74 ["CALL", null, ["callee:00c597b0:8"]]
+ 00bfadf8 ["INT_ADD", "register:40f0:8", ["const:bfadf8:8", "const:4:8"]]
+ 00bfadf8 ["CALL", null, ["callee:00c597b0:8"]]
- 00bfab74 bytes 6b7a0194
+ 00bfadf8 bytes 6e7a0194
- 00bfab8c ["INT_ADD", "register:40f0:8", ["const:bfab8c:8", "const:4:8"]]
- 00bfab8c ["CALL", null, ["callee:00c59420:8"]]
+ 00bfae10 ["INT_ADD", "register:40f0:8", ["const:bfae10:8", "const:4:8"]]
+ 00bfae10 ["CALL", null, ["callee:00c59420:8"]]
- 00bfab8c bytes 81790194
+ 00bfae10 bytes 84790194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8ce827c58be14ab0440dba366b52870"></a>

### [`00bfabd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfabd4.md) → [`00bfae58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae58.md) _ZNSt6__ndk117__assoc_sub_state9__executeEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfabe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfabd4.md#insn-00bfabe4)
- 新版 [`00bfae68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae58.md#insn-00bfae68)

~~~diff
- 00bfabe4 ["INT_ADD", "register:40f0:8", ["const:bfabe4:8", "const:4:8"]]
- 00bfabe4 ["CALL", null, ["callee:0045aa44:8"]]
+ 00bfae68 ["INT_ADD", "register:40f0:8", ["const:bfae68:8", "const:4:8"]]
+ 00bfae68 ["CALL", null, ["callee:0045aa44:8"]]
- 00bfabe4 bytes 947fe197
+ 00bfae68 bytes f77ee197
~~~


<a id="compare-fdf51365aed0c8c50685af3b9cd01a41"></a>

### [`00bfabe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfabe8.md) → [`00bfae6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae6c.md) _ZNSt6__ndk16futureIvEC1EPNS_17__assoc_sub_stateE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c595c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595c0.md) · 呼出先 4件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c59180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59180.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md)
- 新版 呼出元 1件 [`00c59850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59850.md) · 呼出先 4件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c59410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59410.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfac04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfabe8.md#insn-00bfac04) · [`00bfac18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfabe8.md#insn-00bfac18) · [`00bfac3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfabe8.md#insn-00bfac3c)
- 新版 [`00bfae88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae6c.md#insn-00bfae88) · [`00bfae9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae6c.md#insn-00bfae9c) · [`00bfaec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfae6c.md#insn-00bfaec0)

~~~diff
- 00bfac04 ["INT_ADD", "register:40f0:8", ["const:bfac04:8", "const:4:8"]]
- 00bfac04 ["CALL", null, ["callee:00c59410:8"]]
+ 00bfae88 ["INT_ADD", "register:40f0:8", ["const:bfae88:8", "const:4:8"]]
+ 00bfae88 ["CALL", null, ["callee:00c59410:8"]]
- 00bfac04 bytes 5f790194
+ 00bfae88 bytes 62790194
- 00bfac18 ["INT_ADD", "register:40f0:8", ["const:bfac18:8", "const:4:8"]]
- 00bfac18 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00bfae9c ["INT_ADD", "register:40f0:8", ["const:bfae9c:8", "const:4:8"]]
+ 00bfae9c ["CALL", null, ["callee:00c54ff0:8"]]
- 00bfac18 bytes 52680194
+ 00bfae9c bytes 55680194
- 00bfac3c ["INT_ADD", "register:40f0:8", ["const:bfac3c:8", "const:4:8"]]
- 00bfac3c ["CALL", null, ["callee:0045aa44:8"]]
+ 00bfaec0 ["INT_ADD", "register:40f0:8", ["const:bfaec0:8", "const:4:8"]]
+ 00bfaec0 ["CALL", null, ["callee:0045aa44:8"]]
- 00bfac3c bytes 7e7fe197
+ 00bfaec0 bytes e17ee197
~~~


<a id="compare-aafa305759c8d9db51a16e05b4e8211c"></a>

### [`00bfac54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfac54.md) → [`00bfaed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaed8.md) _ZNSt6__ndk16futureIvED1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59580.md) · 呼出先 1件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`00c59810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59810.md) · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfac74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfac54.md#insn-00bfac74)
- 新版 [`00bfaef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaed8.md#insn-00bfaef8)

~~~diff
- 00bfac74 ["INT_ADD", "register:40f0:8", ["const:bfac74:8", "const:4:8"]]
- 00bfac74 ["CALL", null, ["callee:00c55020:8"]]
+ 00bfaef8 ["INT_ADD", "register:40f0:8", ["const:bfaef8:8", "const:4:8"]]
+ 00bfaef8 ["CALL", null, ["callee:00c55020:8"]]
- 00bfac74 bytes 47680194
+ 00bfaef8 bytes 4a680194
~~~


<a id="compare-050b449e4f1fa08c8eb961115ee9cd9c"></a>

### [`00bfaca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaca8.md) → [`00bfaf2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaf2c.md) _ZNSt6__ndk16futureIvE3getEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c5f300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f300.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c5f590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f590.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfacc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaca8.md#insn-00bfacc4) · [`00bfacd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaca8.md#insn-00bfacd0)
- 新版 [`00bfaf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaf2c.md#insn-00bfaf48) · [`00bfaf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfa/00bfaf2c.md#insn-00bfaf54)

~~~diff
- 00bfacc4 ["INT_ADD", "register:40f0:8", ["const:bfacc4:8", "const:4:8"]]
- 00bfacc4 ["CALL", null, ["callee:00c5f590:8"]]
+ 00bfaf48 ["INT_ADD", "register:40f0:8", ["const:bfaf48:8", "const:4:8"]]
+ 00bfaf48 ["CALL", null, ["callee:00c5f590:8"]]
- 00bfacc4 bytes 8f910194
+ 00bfaf48 bytes 92910194
- 00bfacd0 ["INT_ADD", "register:40f0:8", ["const:bfacd0:8", "const:4:8"]]
- 00bfacd0 ["CALL", null, ["callee:00c55020:8"]]
+ 00bfaf54 ["INT_ADD", "register:40f0:8", ["const:bfaf54:8", "const:4:8"]]
+ 00bfaf54 ["CALL", null, ["callee:00c55020:8"]]
- 00bfacd0 bytes 30680194
+ 00bfaf54 bytes 33680194
~~~


<a id="compare-00f47b0806e8d9efc5fc49936f655f7c"></a>

### [`00bfaf1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaf1c.md) → [`00bfb1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1a0.md) _ZNSt6__ndk17promiseIvE10get_futureEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c595c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59850.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfaf40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaf1c.md#insn-00bfaf40)
- 新版 [`00bfb1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1a0.md#insn-00bfb1c4)

~~~diff
- 00bfaf40 ["INT_ADD", "register:40f0:8", ["const:bfaf40:8", "const:4:8"]]
- 00bfaf40 ["CALL", null, ["callee:0045aa44:8"]]
+ 00bfb1c4 ["INT_ADD", "register:40f0:8", ["const:bfb1c4:8", "const:4:8"]]
+ 00bfb1c4 ["CALL", null, ["callee:0045aa44:8"]]
- 00bfaf40 bytes bd7ee197
+ 00bfb1c4 bytes 207ee197
~~~


<a id="compare-1243f6e803cf5f7e71ecec78cd6d7539"></a>

### [`00bfaf44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaf44.md) → [`00bfb1c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1c8.md) _ZNSt6__ndk17promiseIvE9set_valueEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c595f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59880.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfaf64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaf44.md#insn-00bfaf64)
- 新版 [`00bfb1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1c8.md#insn-00bfb1e8)

~~~diff
- 00bfaf64 ["INT_ADD", "register:40f0:8", ["const:bfaf64:8", "const:4:8"]]
- 00bfaf64 ["CALL", null, ["callee:0045aa44:8"]]
+ 00bfb1e8 ["INT_ADD", "register:40f0:8", ["const:bfb1e8:8", "const:4:8"]]
+ 00bfb1e8 ["CALL", null, ["callee:0045aa44:8"]]
- 00bfaf64 bytes b47ee197
+ 00bfb1e8 bytes 177ee197
~~~


<a id="compare-5787133e737f8c9d6b0d417db71c9770"></a>

### [`00bfaf68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaf68.md) → [`00bfb1ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1ec.md) _ZNSt6__ndk17promiseIvE13set_exceptionESt13exception_ptr

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md) [`00c59400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59400.md) [`00c59550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59550.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c59690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59690.md) [`00c597e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfaf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaf68.md#insn-00bfaf84) · [`00bfaf90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaf68.md#insn-00bfaf90) · [`00bfaf98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfaf68.md#insn-00bfaf98)
- 新版 [`00bfb208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1ec.md#insn-00bfb208) · [`00bfb214`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1ec.md#insn-00bfb214) · [`00bfb21c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb1ec.md#insn-00bfb21c)

~~~diff
- 00bfaf84 ["INT_ADD", "register:40f0:8", ["const:bfaf84:8", "const:4:8"]]
- 00bfaf84 ["CALL", null, ["callee:00c597e0:8"]]
+ 00bfb208 ["INT_ADD", "register:40f0:8", ["const:bfb208:8", "const:4:8"]]
+ 00bfb208 ["CALL", null, ["callee:00c597e0:8"]]
- 00bfaf84 bytes 73790194
+ 00bfb208 bytes 76790194
- 00bfaf90 ["INT_ADD", "register:40f0:8", ["const:bfaf90:8", "const:4:8"]]
- 00bfaf90 ["CALL", null, ["callee:00c59690:8"]]
+ 00bfb214 ["INT_ADD", "register:40f0:8", ["const:bfb214:8", "const:4:8"]]
+ 00bfb214 ["CALL", null, ["callee:00c59690:8"]]
- 00bfaf90 bytes 1c790194
+ 00bfb214 bytes 1f790194
- 00bfaf98 ["INT_ADD", "register:40f0:8", ["const:bfaf98:8", "const:4:8"]]
- 00bfaf98 ["CALL", null, ["callee:00c59620:8"]]
+ 00bfb21c ["INT_ADD", "register:40f0:8", ["const:bfb21c:8", "const:4:8"]]
+ 00bfb21c ["CALL", null, ["callee:00c59620:8"]]
- 00bfaf98 bytes fe780194
+ 00bfb21c bytes 01790194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-30af8254b1cf9a733f5a2fd5a206b2f3"></a>

### [`00bfafc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfafc8.md) → [`00bfb24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb24c.md) _ZNSt6__ndk17promiseIvE24set_value_at_thread_exitEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c5f2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f2c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c5f550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f550.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfafe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfafc8.md#insn-00bfafe8)
- 新版 [`00bfb26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb24c.md#insn-00bfb26c)

~~~diff
- 00bfafe8 ["INT_ADD", "register:40f0:8", ["const:bfafe8:8", "const:4:8"]]
- 00bfafe8 ["CALL", null, ["callee:0045aa44:8"]]
+ 00bfb26c ["INT_ADD", "register:40f0:8", ["const:bfb26c:8", "const:4:8"]]
+ 00bfb26c ["CALL", null, ["callee:0045aa44:8"]]
- 00bfafe8 bytes 937ee197
+ 00bfb26c bytes f67de197
~~~


<a id="compare-4b49c1112885697431017552ba7f9e1e"></a>

### [`00bfafec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfafec.md) → [`00bfb270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb270.md) _ZNSt6__ndk17promiseIvE28set_exception_at_thread_exitESt13exception_ptr

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0045aa34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045aa34.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md) [`00c59550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59550.md) [`00c5f2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f2e0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0045aa44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045aa44.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c597e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597e0.md) [`00c5f570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f570.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfafec.md#insn-00bfb008) · [`00bfb014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfafec.md#insn-00bfb014) · [`00bfb01c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfa/00bfafec.md#insn-00bfb01c)
- 新版 [`00bfb28c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb270.md#insn-00bfb28c) · [`00bfb298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb270.md#insn-00bfb298) · [`00bfb2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb270.md#insn-00bfb2a0)

~~~diff
- 00bfb008 ["INT_ADD", "register:40f0:8", ["const:bfb008:8", "const:4:8"]]
- 00bfb008 ["CALL", null, ["callee:00c597e0:8"]]
+ 00bfb28c ["INT_ADD", "register:40f0:8", ["const:bfb28c:8", "const:4:8"]]
+ 00bfb28c ["CALL", null, ["callee:00c597e0:8"]]
- 00bfb008 bytes 52790194
+ 00bfb28c bytes 55790194
- 00bfb014 ["INT_ADD", "register:40f0:8", ["const:bfb014:8", "const:4:8"]]
- 00bfb014 ["CALL", null, ["callee:00c5f570:8"]]
+ 00bfb298 ["INT_ADD", "register:40f0:8", ["const:bfb298:8", "const:4:8"]]
+ 00bfb298 ["CALL", null, ["callee:00c5f570:8"]]
- 00bfb014 bytes b3900194
+ 00bfb298 bytes b6900194
- 00bfb01c ["INT_ADD", "register:40f0:8", ["const:bfb01c:8", "const:4:8"]]
- 00bfb01c ["CALL", null, ["callee:00c59620:8"]]
+ 00bfb2a0 ["INT_ADD", "register:40f0:8", ["const:bfb2a0:8", "const:4:8"]]
+ 00bfb2a0 ["CALL", null, ["callee:00c59620:8"]]
- 00bfb01c bytes dd780194
+ 00bfb2a0 bytes e0780194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea6ef85a11a1aec2f7fa3e7703da653a"></a>

### [`00bfb04c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb04c.md) → [`00bfb2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb2d0.md) _ZNSt6__ndk113shared_futureIvED1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb06c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb04c.md#insn-00bfb06c)
- 新版 [`00bfb2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb2d0.md#insn-00bfb2f0)

~~~diff
- 00bfb06c ["INT_ADD", "register:40f0:8", ["const:bfb06c:8", "const:4:8"]]
- 00bfb06c ["CALL", null, ["callee:00c55020:8"]]
+ 00bfb2f0 ["INT_ADD", "register:40f0:8", ["const:bfb2f0:8", "const:4:8"]]
+ 00bfb2f0 ["CALL", null, ["callee:00c55020:8"]]
- 00bfb06c bytes 49670194
+ 00bfb2f0 bytes 4c670194
~~~


<a id="compare-373d08fae4de6345cdf9027f2ddf3f10"></a>

### [`00bfb0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb0a0.md) → [`00bfb324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb324.md) _ZNSt6__ndk113shared_futureIvEaSERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb0cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb0a0.md#insn-00bfb0cc) · [`00bfb0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb0a0.md#insn-00bfb0e0) · [`00bfb0f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb0a0.md#insn-00bfb0f4)
- 新版 [`00bfb350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb324.md#insn-00bfb350) · [`00bfb364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb324.md#insn-00bfb364) · [`00bfb378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb324.md#insn-00bfb378)

~~~diff
- 00bfb0cc ["INT_ADD", "register:40f0:8", ["const:bfb0cc:8", "const:4:8"]]
- 00bfb0cc ["CALL", null, ["callee:00c54ff0:8"]]
+ 00bfb350 ["INT_ADD", "register:40f0:8", ["const:bfb350:8", "const:4:8"]]
+ 00bfb350 ["CALL", null, ["callee:00c54ff0:8"]]
- 00bfb0cc bytes 25670194
+ 00bfb350 bytes 28670194
- 00bfb0e0 ["INT_ADD", "register:40f0:8", ["const:bfb0e0:8", "const:4:8"]]
- 00bfb0e0 ["CALL", null, ["callee:00c55020:8"]]
+ 00bfb364 ["INT_ADD", "register:40f0:8", ["const:bfb364:8", "const:4:8"]]
+ 00bfb364 ["CALL", null, ["callee:00c55020:8"]]
- 00bfb0e0 bytes 2c670194
+ 00bfb364 bytes 2f670194
- 00bfb0f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfb0f4 ["INT_ADD", "register:40f0:8", ["const:bfb0f4:8", "const:4:8"]]
- 00bfb0f4 ["CALLIND", null, ["register:0:8"]]
+ 00bfb378 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfb378 ["INT_ADD", "register:40f0:8", ["const:bfb378:8", "const:4:8"]]
+ 00bfb378 ["CALLIND", null, ["register:0:8"]]
- 00bfb0f4 bytes 00013fd6
+ 00bfb378 bytes 00013fd6
~~~


<a id="compare-b825548f927548c3181c823f3bfac98f"></a>

### [`00bfb174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb174.md) → [`00bfb3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb3f8.md) FUN_00bfb3f8

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5ef90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb174.md#insn-00bfb188)
- 新版 [`00bfb40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb3f8.md#insn-00bfb40c)

~~~diff
- 00bfb188 ["INT_ADD", "register:40f0:8", ["const:bfb188:8", "const:4:8"]]
- 00bfb188 ["CALL", null, ["callee:00c5f220:8"]]
+ 00bfb40c ["INT_ADD", "register:40f0:8", ["const:bfb40c:8", "const:4:8"]]
+ 00bfb40c ["CALL", null, ["callee:00c5f220:8"]]
- 00bfb188 bytes 828f0194
+ 00bfb40c bytes 858f0194
~~~


<a id="compare-d51bcb2eb98bdb9f6720bb261a9f92cd"></a>

### [`00bfb1a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb1a0.md) → [`00bfb424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb424.md) _ZNSt6__ndk15mutexD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`0043b1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043b1d8.md) [`00452848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452848.md) [`00452fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00452/00452fb4.md) [`0048be50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0048b/0048be50.md) [`0058fa10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0058f/0058fa10.md) · 呼出先 1件 [`00c5c730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c730.md)
- 新版 呼出元 6件 [`0043b1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043b1e8.md) [`00452858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452858.md) [`00452fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00452/00452fc4.md) [`0048be60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0048b/0048be60.md) [`0058fa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0058f/0058fa20.md) · 呼出先 1件 [`00c5c9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb1a0.md#insn-00bfb1ac)
- 新版 [`00bfb430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb424.md#insn-00bfb430)

~~~diff
- 00bfb1ac ["INT_ADD", "register:40f0:8", ["const:bfb1ac:8", "const:4:8"]]
- 00bfb1ac ["CALL", null, ["callee:00c5c9c0:8"]]
+ 00bfb430 ["INT_ADD", "register:40f0:8", ["const:bfb430:8", "const:4:8"]]
+ 00bfb430 ["CALL", null, ["callee:00c5c9c0:8"]]
- 00bfb1ac bytes 61850194
+ 00bfb430 bytes 64850194
~~~


<a id="compare-6afaea557da939ceba9ec674a2344fa3"></a>

### [`00bfb1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb1ec.md) → [`00bfb470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb470.md) _ZNSt6__ndk15mutex8try_lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f310.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb1f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb1ec.md#insn-00bfb1f8)
- 新版 [`00bfb47c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb470.md#insn-00bfb47c)

~~~diff
- 00bfb1f8 ["INT_ADD", "register:40f0:8", ["const:bfb1f8:8", "const:4:8"]]
- 00bfb1f8 ["CALL", null, ["callee:00c5f5a0:8"]]
+ 00bfb47c ["INT_ADD", "register:40f0:8", ["const:bfb47c:8", "const:4:8"]]
+ 00bfb47c ["CALL", null, ["callee:00c5f5a0:8"]]
- 00bfb1f8 bytes 46900194
+ 00bfb47c bytes 49900194
~~~


<a id="compare-9c233bf5b54ffc24520fb400f0ad3ffd"></a>

### [`00bfb214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb214.md) → [`00bfb498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb498.md) _ZNSt6__ndk15mutex6unlockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) · 呼出先 1件 [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 1件 [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) · 呼出先 1件 [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb214.md#insn-00bfb220)
- 新版 [`00bfb4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb498.md#insn-00bfb4a4)

~~~diff
- 00bfb220 ["INT_ADD", "register:40f0:8", ["const:bfb220:8", "const:4:8"]]
- 00bfb220 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00bfb4a4 ["INT_ADD", "register:40f0:8", ["const:bfb4a4:8", "const:4:8"]]
+ 00bfb4a4 ["CALL", null, ["callee:00c5c9e0:8"]]
- 00bfb220 bytes 4c850194
+ 00bfb4a4 bytes 4f850194
~~~


<a id="compare-e88ed211aad13788c09421cf19b8d052"></a>

### [`00bfb2d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb2d8.md) → [`00bfb55c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb55c.md) _ZNSt6__ndk115recursive_mutexD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b170.md) · 呼出先 1件 [`00c5c730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c730.md)
- 新版 呼出元 1件 [`00c5b400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b400.md) · 呼出先 1件 [`00c5c9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb2e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb2d8.md#insn-00bfb2e4)
- 新版 [`00bfb568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb55c.md#insn-00bfb568)

~~~diff
- 00bfb2e4 ["INT_ADD", "register:40f0:8", ["const:bfb2e4:8", "const:4:8"]]
- 00bfb2e4 ["CALL", null, ["callee:00c5c9c0:8"]]
+ 00bfb568 ["INT_ADD", "register:40f0:8", ["const:bfb568:8", "const:4:8"]]
+ 00bfb568 ["CALL", null, ["callee:00c5c9c0:8"]]
- 00bfb2e4 bytes 13850194
+ 00bfb568 bytes 16850194
~~~


<a id="compare-4e927745591a87adcbd78791d94b37bb"></a>

### [`00bfb324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb324.md) → [`00bfb5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb5a8.md) _ZNSt6__ndk115recursive_mutex6unlockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5b190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b190.md) · 呼出先 1件 [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md)
- 新版 呼出元 1件 [`00c5b420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b420.md) · 呼出先 1件 [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb324.md#insn-00bfb330)
- 新版 [`00bfb5b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb5a8.md#insn-00bfb5b4)

~~~diff
- 00bfb330 ["INT_ADD", "register:40f0:8", ["const:bfb330:8", "const:4:8"]]
- 00bfb330 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00bfb5b4 ["INT_ADD", "register:40f0:8", ["const:bfb5b4:8", "const:4:8"]]
+ 00bfb5b4 ["CALL", null, ["callee:00c5c9e0:8"]]
- 00bfb330 bytes 08850194
+ 00bfb5b4 bytes 0b850194
~~~


<a id="compare-c15e0037f9ab7424569330eb81dde90e"></a>

### [`00bfb344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb344.md) → [`00bfb5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb5c8.md) _ZNSt6__ndk115recursive_mutex8try_lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f310.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb344.md#insn-00bfb350)
- 新版 [`00bfb5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb5c8.md#insn-00bfb5d4)

~~~diff
- 00bfb350 ["INT_ADD", "register:40f0:8", ["const:bfb350:8", "const:4:8"]]
- 00bfb350 ["CALL", null, ["callee:00c5f5a0:8"]]
+ 00bfb5d4 ["INT_ADD", "register:40f0:8", ["const:bfb5d4:8", "const:4:8"]]
+ 00bfb5d4 ["CALL", null, ["callee:00c5f5a0:8"]]
- 00bfb350 bytes f08f0194
+ 00bfb5d4 bytes f38f0194
~~~


<a id="compare-21aedda654942827003c17a7fc34014b"></a>

### [`00bfb46c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb46c.md) → [`00bfb6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb6f0.md) _ZNSt6__ndk111timed_mutex8try_lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md) [`00c5f310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f310.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb46c.md#insn-00bfb480) · [`00bfb4ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb46c.md#insn-00bfb4ac)
- 新版 [`00bfb704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb6f0.md#insn-00bfb704) · [`00bfb730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb6f0.md#insn-00bfb730)

~~~diff
- 00bfb480 ["INT_ADD", "register:40f0:8", ["const:bfb480:8", "const:4:8"]]
- 00bfb480 ["CALL", null, ["callee:00c5f5a0:8"]]
+ 00bfb704 ["INT_ADD", "register:40f0:8", ["const:bfb704:8", "const:4:8"]]
+ 00bfb704 ["CALL", null, ["callee:00c5f5a0:8"]]
- 00bfb480 bytes a48f0194
+ 00bfb704 bytes a78f0194
- 00bfb4ac ["INT_ADD", "register:40f0:8", ["const:bfb4ac:8", "const:4:8"]]
- 00bfb4ac ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00bfb730 ["INT_ADD", "register:40f0:8", ["const:bfb730:8", "const:4:8"]]
+ 00bfb730 ["CALL", null, ["callee:00c5c9e0:8"]]
- 00bfb4ac bytes a9840194
+ 00bfb730 bytes ac840194
~~~


<a id="compare-b46bebe59e791b6e6c940b9ef7fa817b"></a>

### [`00bfb670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb670.md) → [`00bfb8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb8f4.md) _ZNSt6__ndk121recursive_timed_mutex8try_lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c596c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c596c0.md) [`00c5c750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c750.md) [`00c5f310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f310.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59950.md) [`00c5c9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c9e0.md) [`00c5f5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb670.md#insn-00bfb688) · [`00bfb694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb670.md#insn-00bfb694) · [`00bfb6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb670.md#insn-00bfb6d4)
- 新版 [`00bfb90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb8f4.md#insn-00bfb90c) · [`00bfb918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb8f4.md#insn-00bfb918) · [`00bfb958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb8f4.md#insn-00bfb958)

~~~diff
- 00bfb688 ["INT_ADD", "register:40f0:8", ["const:bfb688:8", "const:4:8"]]
- 00bfb688 ["CALL", null, ["callee:00c59950:8"]]
+ 00bfb90c ["INT_ADD", "register:40f0:8", ["const:bfb90c:8", "const:4:8"]]
+ 00bfb90c ["CALL", null, ["callee:00c59950:8"]]
- 00bfb688 bytes 0e780194
+ 00bfb90c bytes 11780194
- 00bfb694 ["INT_ADD", "register:40f0:8", ["const:bfb694:8", "const:4:8"]]
- 00bfb694 ["CALL", null, ["callee:00c5f5a0:8"]]
+ 00bfb918 ["INT_ADD", "register:40f0:8", ["const:bfb918:8", "const:4:8"]]
+ 00bfb918 ["CALL", null, ["callee:00c5f5a0:8"]]
- 00bfb694 bytes 1f8f0194
+ 00bfb918 bytes 228f0194
- 00bfb6d4 ["INT_ADD", "register:40f0:8", ["const:bfb6d4:8", "const:4:8"]]
- 00bfb6d4 ["CALL", null, ["callee:00c5c9e0:8"]]
+ 00bfb958 ["INT_ADD", "register:40f0:8", ["const:bfb958:8", "const:4:8"]]
+ 00bfb958 ["CALL", null, ["callee:00c5c9e0:8"]]
- 00bfb6d4 bytes 1f840194
+ 00bfb958 bytes 22840194
~~~


<a id="compare-97995d11cb3cebfc9d8b5d7186ead63e"></a>

### [`00bfb774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb774.md) → [`00bfb9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb9f8.md) _ZNSt6__ndk16threadD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59220.md) · 呼出先 1件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md)
- 新版 呼出元 1件 [`00c594b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594b0.md) · 呼出先 1件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb774.md#insn-00bfb790)
- 新版 [`00bfba14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfb9f8.md#insn-00bfba14)

~~~diff
- 00bfb790 ["INT_ADD", "register:40f0:8", ["const:bfb790:8", "const:4:8"]]
- 00bfb790 ["CALL", null, ["callee:00c59350:8"]]
+ 00bfba14 ["INT_ADD", "register:40f0:8", ["const:bfba14:8", "const:4:8"]]
+ 00bfba14 ["CALL", null, ["callee:00c59350:8"]]
- 00bfb790 bytes 4c760194
+ 00bfba14 bytes 4f760194
~~~


<a id="compare-e7f06d177600478492185b6e8182c675"></a>

### [`00bfb828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb828.md) → [`00bfbaac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbaac.md) _ZNSt6__ndk16thread20hardware_concurrencyEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f330.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb838`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb828.md#insn-00bfb838)
- 新版 [`00bfbabc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbaac.md#insn-00bfbabc)

~~~diff
- 00bfb838 ["INT_ADD", "register:40f0:8", ["const:bfb838:8", "const:4:8"]]
- 00bfb838 ["CALL", null, ["callee:00c5f5c0:8"]]
+ 00bfbabc ["INT_ADD", "register:40f0:8", ["const:bfbabc:8", "const:4:8"]]
+ 00bfbabc ["CALL", null, ["callee:00c5f5c0:8"]]
- 00bfb838 bytes be8e0194
+ 00bfbabc bytes c18e0194
~~~


<a id="compare-fbc433d32d3b1305c60b4de860a44957"></a>

### [`00bfb854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb854.md) → [`00bfbad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbad8.md) _ZNSt6__ndk111this_thread9sleep_forERKNS_6chrono8durationIxNS_5ratioILl1ELl1000000000EEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59530`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59530.md) · 呼出先 2件 [`00c59160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59160.md) [`00c5f340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f340.md)
- 新版 呼出元 1件 [`00c597c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597c0.md) · 呼出先 2件 [`00c593f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593f0.md) [`00c5f5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb854.md#insn-00bfb8a8) · [`00bfb8b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb854.md#insn-00bfb8b4)
- 新版 [`00bfbb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbad8.md#insn-00bfbb2c) · [`00bfbb38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbad8.md#insn-00bfbb38)

~~~diff
- 00bfb8a8 ["INT_ADD", "register:40f0:8", ["const:bfb8a8:8", "const:4:8"]]
- 00bfb8a8 ["CALL", null, ["callee:00c5f5d0:8"]]
+ 00bfbb2c ["INT_ADD", "register:40f0:8", ["const:bfbb2c:8", "const:4:8"]]
+ 00bfbb2c ["CALL", null, ["callee:00c5f5d0:8"]]
- 00bfb8a8 bytes a68e0194
+ 00bfbb2c bytes a98e0194
- 00bfb8b4 ["INT_ADD", "register:40f0:8", ["const:bfb8b4:8", "const:4:8"]]
- 00bfb8b4 ["CALL", null, ["callee:00c593f0:8"]]
+ 00bfbb38 ["INT_ADD", "register:40f0:8", ["const:bfbb38:8", "const:4:8"]]
+ 00bfbb38 ["CALL", null, ["callee:00c593f0:8"]]
- 00bfb8b4 bytes 2b760194
+ 00bfbb38 bytes 2e760194
~~~


<a id="compare-2dffcd778f40c758ebbf3707b82cd759"></a>

### [`00bfb98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb98c.md) → [`00bfbc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md) FUN_00bfbc10

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00bfbc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbc80.md) · 呼出先 5件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59190.md) [`00c59420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59420.md) [`00c5f2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f2f0.md)
- 新版 呼出元 1件 [`00bfbf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf04.md) · 呼出先 5件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59420.md) [`00c596b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c596b0.md) [`00c5f580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfb9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb98c.md#insn-00bfb9b4) · [`00bfb9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb98c.md#insn-00bfb9bc) · [`00bfb9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb98c.md#insn-00bfb9e4)
- 新版 [`00bfbc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md#insn-00bfbc38) · [`00bfbc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md#insn-00bfbc40) · [`00bfbc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md#insn-00bfbc68)

~~~diff
- 00bfb9b4 ["INT_ADD", "register:40f0:8", ["const:bfb9b4:8", "const:4:8"]]
- 00bfb9b4 ["CALL", null, ["callee:00c596b0:8"]]
+ 00bfbc38 ["INT_ADD", "register:40f0:8", ["const:bfbc38:8", "const:4:8"]]
+ 00bfbc38 ["CALL", null, ["callee:00c596b0:8"]]
- 00bfb9b4 bytes 9b760194
+ 00bfbc38 bytes 9e760194
- 00bfb9bc ["INT_ADD", "register:40f0:8", ["const:bfb9bc:8", "const:4:8"]]
- 00bfb9bc ["CALL", null, ["callee:00c59420:8"]]
+ 00bfbc40 ["INT_ADD", "register:40f0:8", ["const:bfbc40:8", "const:4:8"]]
+ 00bfbc40 ["CALL", null, ["callee:00c59420:8"]]
- 00bfb9bc bytes f5750194
+ 00bfbc40 bytes f8750194
- 00bfb9e4 ["INT_ADD", "register:40f0:8", ["const:bfb9e4:8", "const:4:8"]]
- 00bfb9e4 ["CALL", null, ["callee:00c5f580:8"]]
+ 00bfbc68 ["INT_ADD", "register:40f0:8", ["const:bfbc68:8", "const:4:8"]]
+ 00bfbc68 ["CALL", null, ["callee:00c5f580:8"]]
- 00bfb9e4 bytes 438e0194
+ 00bfbc68 bytes 468e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76429298f82f91c06c88a4ea8afbc673"></a>

### [`00bfba58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfba58.md) → [`00bfbcdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md) FUN_00bfbcdc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bfbcc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcc4.md) · 呼出先 4件 [`00bfbcdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcdc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00bfbf48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf48.md) · 呼出先 4件 [`00bfbf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf60.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfba58.md#insn-00bfbad4) · [`00bfbb18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfba58.md#insn-00bfbb18) · [`00bfbb2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfba58.md#insn-00bfbb2c)
- 新版 [`00bfbd58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md#insn-00bfbd58) · [`00bfbd9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md#insn-00bfbd9c) · [`00bfbdb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbcdc.md#insn-00bfbdb0)

~~~diff
- 00bfbad4 ["INT_ADD", "register:40f0:8", ["const:bfbad4:8", "const:4:8"]]
- 00bfbad4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bfbd58 ["INT_ADD", "register:40f0:8", ["const:bfbd58:8", "const:4:8"]]
+ 00bfbd58 ["CALL", null, ["callee:00c591c0:8"]]
- 00bfbad4 bytes 17750194
+ 00bfbd58 bytes 1a750194
- 00bfbb18 ["INT_ADD", "register:40f0:8", ["const:bfbb18:8", "const:4:8"]]
- 00bfbb18 ["CALL", null, ["callee:00c59330:8"]]
+ 00bfbd9c ["INT_ADD", "register:40f0:8", ["const:bfbd9c:8", "const:4:8"]]
+ 00bfbd9c ["CALL", null, ["callee:00c59330:8"]]
- 00bfbb18 bytes 62750194
+ 00bfbd9c bytes 65750194
- 00bfbb2c ["INT_ADD", "register:40f0:8", ["const:bfbb2c:8", "const:4:8"]]
- 00bfbb2c ["CALL", null, ["callee:00c591e0:8"]]
+ 00bfbdb0 ["INT_ADD", "register:40f0:8", ["const:bfbdb0:8", "const:4:8"]]
+ 00bfbdb0 ["CALL", null, ["callee:00c591e0:8"]]
- 00bfbb2c bytes 09750194
+ 00bfbdb0 bytes 0c750194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9595d89b497d40a7d3f92fbc27951bb4"></a>

### [`00bfbb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbb54.md) → [`00bfbdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md) FUN_00bfbdd8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bfbcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcd0.md) · 呼出先 5件 [`00bfbcf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbcf4.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00bfbf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf54.md) · 呼出先 5件 [`00bfbf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf78.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbbc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbb54.md#insn-00bfbbc8) · [`00bfbbfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbb54.md#insn-00bfbbfc) · [`00bfbc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbb54.md#insn-00bfbc10)
- 新版 [`00bfbe4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md#insn-00bfbe4c) · [`00bfbe80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md#insn-00bfbe80) · [`00bfbe94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbdd8.md#insn-00bfbe94)

~~~diff
- 00bfbbc8 ["INT_ADD", "register:40f0:8", ["const:bfbbc8:8", "const:4:8"]]
- 00bfbbc8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bfbe4c ["INT_ADD", "register:40f0:8", ["const:bfbe4c:8", "const:4:8"]]
+ 00bfbe4c ["CALL", null, ["callee:00c591c0:8"]]
- 00bfbbc8 bytes da740194
+ 00bfbe4c bytes dd740194
- 00bfbbfc ["INT_ADD", "register:40f0:8", ["const:bfbbfc:8", "const:4:8"]]
- 00bfbbfc ["CALL", null, ["callee:00c59330:8"]]
+ 00bfbe80 ["INT_ADD", "register:40f0:8", ["const:bfbe80:8", "const:4:8"]]
+ 00bfbe80 ["CALL", null, ["callee:00c59330:8"]]
- 00bfbbfc bytes 29750194
+ 00bfbe80 bytes 2c750194
- 00bfbc10 ["INT_ADD", "register:40f0:8", ["const:bfbc10:8", "const:4:8"]]
- 00bfbc10 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bfbe94 ["INT_ADD", "register:40f0:8", ["const:bfbe94:8", "const:4:8"]]
+ 00bfbe94 ["CALL", null, ["callee:00c591e0:8"]]
- 00bfbc10 bytes d0740194
+ 00bfbe94 bytes d3740194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-68c479a33842b16acc87c022355d7289"></a>

### [`00bfbc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbc44.md) → [`00bfbec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbec8.md) _ZNSt6__ndk115__thread_structC1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c591a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591a0.md) · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00c59430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59430.md) · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbc5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbc44.md#insn-00bfbc5c)
- 新版 [`00bfbee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbec8.md#insn-00bfbee0)

~~~diff
- 00bfbc5c ["INT_ADD", "register:40f0:8", ["const:bfbc5c:8", "const:4:8"]]
- 00bfbc5c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bfbee0 ["INT_ADD", "register:40f0:8", ["const:bfbee0:8", "const:4:8"]]
+ 00bfbee0 ["CALL", null, ["callee:00c591c0:8"]]
- 00bfbc5c bytes b5740194
+ 00bfbee0 bytes b8740194
~~~


<a id="compare-edb278f719fc82d94d25fbab63a42a21"></a>

### [`00bfbc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbc80.md) → [`00bfbf04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf04.md) _ZNSt6__ndk115__thread_structD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md) · 呼出先 2件 [`00bfb98c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb98c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md) · 呼出先 2件 [`00bfbc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbc10.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbc9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbc80.md#insn-00bfbc9c)
- 新版 [`00bfbf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf04.md#insn-00bfbf20)

~~~diff
- 00bfbc9c ["INT_ADD", "register:40f0:8", ["const:bfbc9c:8", "const:4:8"]]
- 00bfbc9c ["CALL", null, ["callee:00bfbc10:8"]]
+ 00bfbf20 ["INT_ADD", "register:40f0:8", ["const:bfbf20:8", "const:4:8"]]
+ 00bfbf20 ["CALL", null, ["callee:00bfbc10:8"]]
- 00bfbc9c bytes 3cffff97
+ 00bfbf20 bytes 3cffff97
~~~


<a id="compare-fd0d495fbde81950b6a69f919f3b53cc"></a>

### [`00bfbd0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbd0c.md) → [`00bfbf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf90.md) FUN_00bfbf90

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bfb958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfb958.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c591f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c591f0.md)
- 新版 呼出元 1件 [`00bfbbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbbdc.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59480.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbd28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbd0c.md#insn-00bfbd28)
- 新版 [`00bfbfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfb/00bfbf90.md#insn-00bfbfac)

~~~diff
- 00bfbd28 ["INT_ADD", "register:40f0:8", ["const:bfbd28:8", "const:4:8"]]
- 00bfbd28 ["CALL", null, ["callee:00c59480:8"]]
+ 00bfbfac ["INT_ADD", "register:40f0:8", ["const:bfbfac:8", "const:4:8"]]
+ 00bfbfac ["CALL", null, ["callee:00c59480:8"]]
- 00bfbd28 bytes 32750194
+ 00bfbfac bytes 35750194
~~~


<a id="compare-095992209321d47236406de88429739f"></a>

### [`00bfbde8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbde8.md) → [`00bfc06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc06c.md) _ZNSt6__ndk113random_deviceD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00560aec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00560/00560aec.md) [`00c59470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59470.md) · 呼出先 1件 [`00c5a870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a870.md)
- 新版 呼出元 2件 [`00560afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00560/00560afc.md) [`00c59700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59700.md) · 呼出先 1件 [`00c5ab00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbdf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbde8.md#insn-00bfbdf8)
- 新版 [`00bfc07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc06c.md#insn-00bfc07c)

~~~diff
- 00bfbdf8 ["INT_ADD", "register:40f0:8", ["const:bfbdf8:8", "const:4:8"]]
- 00bfbdf8 ["CALL", null, ["callee:00c5ab00:8"]]
+ 00bfc07c ["INT_ADD", "register:40f0:8", ["const:bfc07c:8", "const:4:8"]]
+ 00bfc07c ["CALL", null, ["callee:00c5ab00:8"]]
- 00bfbdf8 bytes 9e7a0194
+ 00bfc07c bytes a17a0194
~~~


<a id="compare-f8204cc5e2bd7873b20a3ab8376ef1d1"></a>

### [`00bfbea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbea0.md) → [`00bfc124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc124.md) _ZNKSt6__ndk113random_device7entropyEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f350.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f5e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbea0.md#insn-00bfbec0)
- 新版 [`00bfc144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc124.md#insn-00bfc144)

~~~diff
- 00bfbec0 ["INT_ADD", "register:40f0:8", ["const:bfbec0:8", "const:4:8"]]
- 00bfbec0 ["CALL", null, ["callee:00c5f5e0:8"]]
+ 00bfc144 ["INT_ADD", "register:40f0:8", ["const:bfc144:8", "const:4:8"]]
+ 00bfc144 ["CALL", null, ["callee:00c5f5e0:8"]]
- 00bfbec0 bytes 248d0194
+ 00bfc144 bytes 278d0194
~~~


<a id="compare-31726b9f3a40b787918cdf3109760ff1"></a>

### [`00bfbf08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbf08.md) → [`00bfc18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc18c.md) FUN_00bfc18c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00bf96a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf9/00bf96a0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00bf9924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf9/00bf9924.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfbf38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfb/00bfbf08.md#insn-00bfbf38)
- 新版 [`00bfc1bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc18c.md#insn-00bfc1bc)

~~~diff
- 00bfbf38 ["INT_ADD", "register:40f0:8", ["const:bfbf38:8", "const:4:8"]]
- 00bfbf38 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bfc1bc ["INT_ADD", "register:40f0:8", ["const:bfc1bc:8", "const:4:8"]]
+ 00bfc1bc ["CALL", null, ["callee:00c591c0:8"]]
- 00bfbf38 bytes fe730194
+ 00bfc1bc bytes 01740194
~~~


<a id="compare-28ae74d6bf6caa09ccd8083cd79df32a"></a>

### [`00bfc054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc054.md) → [`00bfc2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc2d8.md) _ZNSt6__ndk18ios_base7failureD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f360.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f5f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc054.md#insn-00bfc068)
- 新版 [`00bfc2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc2d8.md#insn-00bfc2ec)

~~~diff
- 00bfc068 ["INT_ADD", "register:40f0:8", ["const:bfc068:8", "const:4:8"]]
- 00bfc068 ["CALL", null, ["callee:00c5f5f0:8"]]
+ 00bfc2ec ["INT_ADD", "register:40f0:8", ["const:bfc2ec:8", "const:4:8"]]
+ 00bfc2ec ["CALL", null, ["callee:00c5f5f0:8"]]
- 00bfc068 bytes be8c0194
+ 00bfc2ec bytes c18c0194
~~~


<a id="compare-b7892650913430ef09be0fb1f54e5cc5"></a>

### [`00bfc080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc080.md) → [`00bfc304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc304.md) _ZNSt6__ndk18ios_base16__call_callbacksENS0_5eventE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f370.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5f600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f600.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc080.md#insn-00bfc0c0)
- 新版 [`00bfc344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc304.md#insn-00bfc344)

~~~diff
- 00bfc0c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfc0c0 ["INT_ADD", "register:40f0:8", ["const:bfc0c0:8", "const:4:8"]]
- 00bfc0c0 ["CALLIND", null, ["register:0:8"]]
+ 00bfc344 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfc344 ["INT_ADD", "register:40f0:8", ["const:bfc344:8", "const:4:8"]]
+ 00bfc344 ["CALLIND", null, ["register:0:8"]]
- 00bfc0c0 bytes 00013fd6
+ 00bfc344 bytes 00013fd6
~~~


<a id="compare-c3f157ebd058400a1dc1cd27206fe62b"></a>

### [`00bfc0e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc0e4.md) → [`00bfc368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc368.md) _ZNSt6__ndk18ios_base5imbueERKNS_6localeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc0e4.md#insn-00bfc10c) · [`00bfc118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc0e4.md#insn-00bfc118) · [`00bfc13c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc0e4.md#insn-00bfc13c)
- 新版 [`00bfc390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc368.md#insn-00bfc390) · [`00bfc39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc368.md#insn-00bfc39c) · [`00bfc3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc368.md#insn-00bfc3c0)

~~~diff
- 00bfc10c ["INT_ADD", "register:40f0:8", ["const:bfc10c:8", "const:4:8"]]
- 00bfc10c ["CALL", null, ["callee:00c5bb00:8"]]
+ 00bfc390 ["INT_ADD", "register:40f0:8", ["const:bfc390:8", "const:4:8"]]
+ 00bfc390 ["CALL", null, ["callee:00c5bb00:8"]]
- 00bfc10c bytes d97d0194
+ 00bfc390 bytes dc7d0194
- 00bfc118 ["INT_ADD", "register:40f0:8", ["const:bfc118:8", "const:4:8"]]
- 00bfc118 ["CALL", null, ["callee:00c5f610:8"]]
+ 00bfc39c ["INT_ADD", "register:40f0:8", ["const:bfc39c:8", "const:4:8"]]
+ 00bfc39c ["CALL", null, ["callee:00c5f610:8"]]
- 00bfc118 bytes 9a8c0194
+ 00bfc39c bytes 9d8c0194
- 00bfc13c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfc13c ["INT_ADD", "register:40f0:8", ["const:bfc13c:8", "const:4:8"]]
- 00bfc13c ["CALLIND", null, ["register:0:8"]]
+ 00bfc3c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfc3c0 ["INT_ADD", "register:40f0:8", ["const:bfc3c0:8", "const:4:8"]]
+ 00bfc3c0 ["CALLIND", null, ["register:0:8"]]
- 00bfc13c bytes 00013fd6
+ 00bfc3c0 bytes 00013fd6
~~~


<a id="compare-50e970887c29c1151a7c3fbc84a859b1"></a>

### [`00bfc568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc568.md) → [`00bfc7ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc7ec.md) _ZNSt6__ndk18ios_baseD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f390.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f620.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc568.md#insn-00bfc57c)
- 新版 [`00bfc800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc7ec.md#insn-00bfc800)

~~~diff
- 00bfc57c ["INT_ADD", "register:40f0:8", ["const:bfc57c:8", "const:4:8"]]
- 00bfc57c ["CALL", null, ["callee:00c5f620:8"]]
+ 00bfc800 ["INT_ADD", "register:40f0:8", ["const:bfc800:8", "const:4:8"]]
+ 00bfc800 ["CALL", null, ["callee:00c5f620:8"]]
- 00bfc57c bytes 858b0194
+ 00bfc800 bytes 888b0194
~~~


<a id="compare-dfac10609cd9834fcefe4cd91d077ed3"></a>

### [`00bfc6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc6c0.md) → [`00bfc944`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc944.md) _ZNSt6__ndk18ios_base7copyfmtERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3b0.md) · 呼出先 5件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md) [`00c5f020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f020.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 1件 [`00c5f640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f640.md) · 呼出先 5件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5f2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2b0.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc6f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc6c0.md#insn-00bfc6f4) · [`00bfc704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc6c0.md#insn-00bfc704) · [`00bfc730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc6c0.md#insn-00bfc730)
- 新版 [`00bfc978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc944.md#insn-00bfc978) · [`00bfc988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc944.md#insn-00bfc988) · [`00bfc9b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfc944.md#insn-00bfc9b4)

~~~diff
- 00bfc6f4 ["INT_ADD", "register:40f0:8", ["const:bfc6f4:8", "const:4:8"]]
- 00bfc6f4 ["CALL", null, ["callee:00c5b350:8"]]
+ 00bfc978 ["INT_ADD", "register:40f0:8", ["const:bfc978:8", "const:4:8"]]
+ 00bfc978 ["CALL", null, ["callee:00c5b350:8"]]
- 00bfc6f4 bytes 737a0194
+ 00bfc978 bytes 767a0194
- 00bfc704 ["INT_ADD", "register:40f0:8", ["const:bfc704:8", "const:4:8"]]
- 00bfc704 ["CALL", null, ["callee:00c5b350:8"]]
+ 00bfc988 ["INT_ADD", "register:40f0:8", ["const:bfc988:8", "const:4:8"]]
+ 00bfc988 ["CALL", null, ["callee:00c5b350:8"]]
- 00bfc704 bytes 6f7a0194
+ 00bfc988 bytes 727a0194
- 00bfc730 ["INT_ADD", "register:40f0:8", ["const:bfc730:8", "const:4:8"]]
- 00bfc730 ["CALL", null, ["callee:00c5b350:8"]]
+ 00bfc9b4 ["INT_ADD", "register:40f0:8", ["const:bfc9b4:8", "const:4:8"]]
+ 00bfc9b4 ["CALL", null, ["callee:00c5b350:8"]]
- 00bfc730 bytes 647a0194
+ 00bfc9b4 bytes 677a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9f7d8a306dd2401126e387e90a430ca"></a>

### [`00bfc980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc980.md) → [`00bfcc04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcc04.md) _ZNSt6__ndk18ios_base4moveERS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfc9bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfc980.md#insn-00bfc9bc)
- 新版 [`00bfcc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcc04.md#insn-00bfcc40)

~~~diff
- 00bfc9bc ["INT_ADD", "register:40f0:8", ["const:bfc9bc:8", "const:4:8"]]
- 00bfc9bc ["CALL", null, ["callee:00c5bb00:8"]]
+ 00bfcc40 ["INT_ADD", "register:40f0:8", ["const:bfcc40:8", "const:4:8"]]
+ 00bfcc40 ["CALL", null, ["callee:00c5bb00:8"]]
- 00bfc9bc bytes ad7b0194
+ 00bfcc40 bytes b07b0194
~~~


<a id="compare-8114fd86c96fa20e64599fb2faf652a7"></a>

### [`00bfca1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfca1c.md) → [`00bfcca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcca0.md) _ZNSt6__ndk18ios_base4swapERS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3c0.md) · 呼出先 3件 [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md) · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfca90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfca1c.md#insn-00bfca90) · [`00bfca9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfca1c.md#insn-00bfca9c) · [`00bfcaa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfca1c.md#insn-00bfcaa8)
- 新版 [`00bfcd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcca0.md#insn-00bfcd14) · [`00bfcd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcca0.md#insn-00bfcd20) · [`00bfcd2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcca0.md#insn-00bfcd2c)

~~~diff
- 00bfca90 ["INT_ADD", "register:40f0:8", ["const:bfca90:8", "const:4:8"]]
- 00bfca90 ["CALL", null, ["callee:00c5bb00:8"]]
+ 00bfcd14 ["INT_ADD", "register:40f0:8", ["const:bfcd14:8", "const:4:8"]]
+ 00bfcd14 ["CALL", null, ["callee:00c5bb00:8"]]
- 00bfca90 bytes 787b0194
+ 00bfcd14 bytes 7b7b0194
- 00bfca9c ["INT_ADD", "register:40f0:8", ["const:bfca9c:8", "const:4:8"]]
- 00bfca9c ["CALL", null, ["callee:00c5f610:8"]]
+ 00bfcd20 ["INT_ADD", "register:40f0:8", ["const:bfcd20:8", "const:4:8"]]
+ 00bfcd20 ["CALL", null, ["callee:00c5f610:8"]]
- 00bfca9c bytes 398a0194
+ 00bfcd20 bytes 3c8a0194
- 00bfcaa8 ["INT_ADD", "register:40f0:8", ["const:bfcaa8:8", "const:4:8"]]
- 00bfcaa8 ["CALL", null, ["callee:00c5f610:8"]]
+ 00bfcd2c ["INT_ADD", "register:40f0:8", ["const:bfcd2c:8", "const:4:8"]]
+ 00bfcd2c ["CALL", null, ["callee:00c5f610:8"]]
- 00bfcaa8 bytes 368a0194
+ 00bfcd2c bytes 398a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1c7bb56a998467dfcf0c3c386dc6612"></a>

### [`00bfcb38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcb38.md) → [`00bfcdbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcdbc.md) _ZNSt6__ndk18ios_base33__set_badbit_and_consider_rethrowEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59360.md) · 呼出先 1件 [`00c595a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c595f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595f0.md) · 呼出先 1件 [`00c59830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59830.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcb38.md#insn-00bfcb60)
- 新版 [`00bfcde4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcdbc.md#insn-00bfcde4)

~~~diff
- 00bfcb60 ["INT_ADD", "register:40f0:8", ["const:bfcb60:8", "const:4:8"]]
- 00bfcb60 ["CALL", null, ["callee:00c59830:8"]]
+ 00bfcde4 ["INT_ADD", "register:40f0:8", ["const:bfcde4:8", "const:4:8"]]
+ 00bfcde4 ["CALL", null, ["callee:00c59830:8"]]
- 00bfcb60 bytes 90720194
+ 00bfcde4 bytes 93720194
~~~


<a id="compare-5d0d5d2689e54d7f7e7bd39d09f7aefa"></a>

### [`00bfcb64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcb64.md) → [`00bfcde8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcde8.md) _ZNSt6__ndk18ios_base34__set_failbit_and_consider_rethrowEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3d0.md) · 呼出先 1件 [`00c595a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c595a0.md)
- 新版 呼出元 1件 [`00c5f660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f660.md) · 呼出先 1件 [`00c59830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59830.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcb8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcb64.md#insn-00bfcb8c)
- 新版 [`00bfce10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcde8.md#insn-00bfce10)

~~~diff
- 00bfcb8c ["INT_ADD", "register:40f0:8", ["const:bfcb8c:8", "const:4:8"]]
- 00bfcb8c ["CALL", null, ["callee:00c59830:8"]]
+ 00bfce10 ["INT_ADD", "register:40f0:8", ["const:bfce10:8", "const:4:8"]]
+ 00bfce10 ["CALL", null, ["callee:00c59830:8"]]
- 00bfcb8c bytes 85720194
+ 00bfce10 bytes 88720194
~~~


<a id="compare-25561ef4717ceb796580a44edc99f4a9"></a>

### [`00bfcbac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcbac.md) → [`00bfce30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce30.md) FUN_00bfce30

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5ef90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcbac.md#insn-00bfcbc0)
- 新版 [`00bfce44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce30.md#insn-00bfce44)

~~~diff
- 00bfcbc0 ["INT_ADD", "register:40f0:8", ["const:bfcbc0:8", "const:4:8"]]
- 00bfcbc0 ["CALL", null, ["callee:00c5f220:8"]]
+ 00bfce44 ["INT_ADD", "register:40f0:8", ["const:bfce44:8", "const:4:8"]]
+ 00bfce44 ["CALL", null, ["callee:00c5f220:8"]]
- 00bfcbc0 bytes f4880194
+ 00bfce44 bytes f7880194
~~~


<a id="compare-84fd2464e0c3e9bed095ab99d11b2a3a"></a>

### [`00bfcbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcbe0.md) → [`00bfce64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce64.md) _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f670.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcbf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcbe0.md#insn-00bfcbf4)
- 新版 [`00bfce78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce64.md#insn-00bfce78)

~~~diff
- 00bfcbf4 ["INT_ADD", "register:40f0:8", ["const:bfcbf4:8", "const:4:8"]]
- 00bfcbf4 ["CALL", null, ["callee:00c5f670:8"]]
+ 00bfce78 ["INT_ADD", "register:40f0:8", ["const:bfce78:8", "const:4:8"]]
+ 00bfce78 ["CALL", null, ["callee:00c5f670:8"]]
- 00bfcbf4 bytes fb890194
+ 00bfce78 bytes fe890194
~~~


<a id="compare-7c626ed0cdb4d65106ec05eb6c802fbc"></a>

### [`00bfcc0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcc0c.md) → [`00bfce90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce90.md) _ZNSt6__ndk19basic_iosIcNS_11char_traitsIcEEE7copyfmtERKS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f370.md) [`00c5f3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f600.md) [`00c5f640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcc34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcc0c.md#insn-00bfcc34) · [`00bfcc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcc0c.md#insn-00bfcc40) · [`00bfcc5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcc0c.md#insn-00bfcc5c)
- 新版 [`00bfceb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce90.md#insn-00bfceb8) · [`00bfcec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce90.md#insn-00bfcec4) · [`00bfcee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfce90.md#insn-00bfcee0)

~~~diff
- 00bfcc34 ["INT_ADD", "register:40f0:8", ["const:bfcc34:8", "const:4:8"]]
- 00bfcc34 ["CALL", null, ["callee:00c5f600:8"]]
+ 00bfceb8 ["INT_ADD", "register:40f0:8", ["const:bfceb8:8", "const:4:8"]]
+ 00bfceb8 ["CALL", null, ["callee:00c5f600:8"]]
- 00bfcc34 bytes cf890194
+ 00bfceb8 bytes d2890194
- 00bfcc40 ["INT_ADD", "register:40f0:8", ["const:bfcc40:8", "const:4:8"]]
- 00bfcc40 ["CALL", null, ["callee:00c5f640:8"]]
+ 00bfcec4 ["INT_ADD", "register:40f0:8", ["const:bfcec4:8", "const:4:8"]]
+ 00bfcec4 ["CALL", null, ["callee:00c5f640:8"]]
- 00bfcc40 bytes dc890194
+ 00bfcec4 bytes df890194
- 00bfcc5c ["INT_ADD", "register:40f0:8", ["const:bfcc5c:8", "const:4:8"]]
- 00bfcc5c ["CALL", null, ["callee:00c5f600:8"]]
+ 00bfcee0 ["INT_ADD", "register:40f0:8", ["const:bfcee0:8", "const:4:8"]]
+ 00bfcee0 ["CALL", null, ["callee:00c5f600:8"]]
- 00bfcc5c bytes c5890194
+ 00bfcee0 bytes c8890194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62a93d6f04cbaf13eeb1c12dd0df7fc8"></a>

### [`00bfcca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcca0.md) → [`00bfcf24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf24.md) FUN_00bfcf24

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f680.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfccb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcca0.md#insn-00bfccb4)
- 新版 [`00bfcf38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf24.md#insn-00bfcf38)

~~~diff
- 00bfccb4 ["INT_ADD", "register:40f0:8", ["const:bfccb4:8", "const:4:8"]]
- 00bfccb4 ["CALL", null, ["callee:00c5f680:8"]]
+ 00bfcf38 ["INT_ADD", "register:40f0:8", ["const:bfcf38:8", "const:4:8"]]
+ 00bfcf38 ["CALL", null, ["callee:00c5f680:8"]]
- 00bfccb4 bytes cf890194
+ 00bfcf38 bytes d2890194
~~~


<a id="compare-5bb0b3b4bc594cac71944028e9077992"></a>

### [`00bfcccc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcccc.md) → [`00bfcf50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf50.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE8pubimbueERKNS_6localeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfccf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcccc.md#insn-00bfccf4) · [`00bfcd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcccc.md#insn-00bfcd00)
- 新版 [`00bfcf78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf50.md#insn-00bfcf78) · [`00bfcf84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfc/00bfcf50.md#insn-00bfcf84)

~~~diff
- 00bfccf4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bfccf4 ["INT_ADD", "register:40f0:8", ["const:bfccf4:8", "const:4:8"]]
- 00bfccf4 ["CALLIND", null, ["register:0:8"]]
+ 00bfcf78 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bfcf78 ["INT_ADD", "register:40f0:8", ["const:bfcf78:8", "const:4:8"]]
+ 00bfcf78 ["CALLIND", null, ["register:0:8"]]
- 00bfccf4 bytes 20013fd6
+ 00bfcf78 bytes 20013fd6
- 00bfcd00 ["INT_ADD", "register:40f0:8", ["const:bfcd00:8", "const:4:8"]]
- 00bfcd00 ["CALL", null, ["callee:00c5bb00:8"]]
+ 00bfcf84 ["INT_ADD", "register:40f0:8", ["const:bfcf84:8", "const:4:8"]]
+ 00bfcf84 ["CALL", null, ["callee:00c5bb00:8"]]
- 00bfcd00 bytes dc7a0194
+ 00bfcf84 bytes df7a0194
~~~


<a id="compare-fb8f5469fe628aa3b44960987d0941c2"></a>

### [`00bfcd94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcd94.md) → [`00bfd018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd018.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE6snextcEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcdd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcd94.md#insn-00bfcdd4)
- 新版 [`00bfd058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd018.md#insn-00bfd058)

~~~diff
- 00bfcdd4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfcdd4 ["INT_ADD", "register:40f0:8", ["const:bfcdd4:8", "const:4:8"]]
- 00bfcdd4 ["CALLIND", null, ["register:0:8"]]
+ 00bfd058 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfd058 ["INT_ADD", "register:40f0:8", ["const:bfd058:8", "const:4:8"]]
+ 00bfd058 ["CALLIND", null, ["register:0:8"]]
- 00bfcdd4 bytes 00013fd6
+ 00bfd058 bytes 00013fd6
~~~


<a id="compare-02e817cd91c4466baa22bb1650751449"></a>

### [`00bfcfc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcfc8.md) → [`00bfd24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd24c.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEEaSERKS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfcfe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfc/00bfcfc8.md#insn-00bfcfe8)
- 新版 [`00bfd26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd24c.md#insn-00bfd26c)

~~~diff
- 00bfcfe8 ["INT_ADD", "register:40f0:8", ["const:bfcfe8:8", "const:4:8"]]
- 00bfcfe8 ["CALL", null, ["callee:00c5f610:8"]]
+ 00bfd26c ["INT_ADD", "register:40f0:8", ["const:bfd26c:8", "const:4:8"]]
+ 00bfd26c ["CALL", null, ["callee:00c5f610:8"]]
- 00bfcfe8 bytes e6880194
+ 00bfd26c bytes e9880194
~~~


<a id="compare-9073b6b54aa1e1748eb8011652d3ee87"></a>

### [`00bfd018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd018.md) → [`00bfd29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd29c.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd018.md#insn-00bfd03c) · [`00bfd048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd018.md#insn-00bfd048) · [`00bfd054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd018.md#insn-00bfd054)
- 新版 [`00bfd2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd29c.md#insn-00bfd2c0) · [`00bfd2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd29c.md#insn-00bfd2cc) · [`00bfd2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd29c.md#insn-00bfd2d8)

~~~diff
- 00bfd03c ["INT_ADD", "register:40f0:8", ["const:bfd03c:8", "const:4:8"]]
- 00bfd03c ["CALL", null, ["callee:00c5bb00:8"]]
+ 00bfd2c0 ["INT_ADD", "register:40f0:8", ["const:bfd2c0:8", "const:4:8"]]
+ 00bfd2c0 ["CALL", null, ["callee:00c5bb00:8"]]
- 00bfd03c bytes 0d7a0194
+ 00bfd2c0 bytes 107a0194
- 00bfd048 ["INT_ADD", "register:40f0:8", ["const:bfd048:8", "const:4:8"]]
- 00bfd048 ["CALL", null, ["callee:00c5f610:8"]]
+ 00bfd2cc ["INT_ADD", "register:40f0:8", ["const:bfd2cc:8", "const:4:8"]]
+ 00bfd2cc ["CALL", null, ["callee:00c5f610:8"]]
- 00bfd048 bytes ce880194
+ 00bfd2cc bytes d1880194
- 00bfd054 ["INT_ADD", "register:40f0:8", ["const:bfd054:8", "const:4:8"]]
- 00bfd054 ["CALL", null, ["callee:00c5f610:8"]]
+ 00bfd2d8 ["INT_ADD", "register:40f0:8", ["const:bfd2d8:8", "const:4:8"]]
+ 00bfd2d8 ["CALL", null, ["callee:00c5f610:8"]]
- 00bfd054 bytes cb880194
+ 00bfd2d8 bytes ce880194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-745767437811ba1d690c0624f1b8c824"></a>

### [`00bfd11c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd11c.md) → [`00bfd3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd3a0.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEEC2EPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd11c.md#insn-00bfd158)
- 新版 [`00bfd3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd3a0.md#insn-00bfd3dc)

~~~diff
- 00bfd158 ["INT_ADD", "register:40f0:8", ["const:bfd158:8", "const:4:8"]]
- 00bfd158 ["CALL", null, ["callee:00c59510:8"]]
+ 00bfd3dc ["INT_ADD", "register:40f0:8", ["const:bfd3dc:8", "const:4:8"]]
+ 00bfd3dc ["CALL", null, ["callee:00c59510:8"]]
- 00bfd158 bytes 4a700194
+ 00bfd3dc bytes 4d700194
~~~


<a id="compare-38697d808e41d5b7fe727c0c4902e50f"></a>

### [`00bfd1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd1ec.md) → [`00bfd470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd470.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd224`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd1ec.md#insn-00bfd224)
- 新版 [`00bfd4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd470.md#insn-00bfd4a8)

~~~diff
- 00bfd224 ["INT_ADD", "register:40f0:8", ["const:bfd224:8", "const:4:8"]]
- 00bfd224 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bfd4a8 ["INT_ADD", "register:40f0:8", ["const:bfd4a8:8", "const:4:8"]]
+ 00bfd4a8 ["CALL", null, ["callee:00c5f650:8"]]
- 00bfd224 bytes 67880194
+ 00bfd4a8 bytes 6a880194
~~~


<a id="compare-16b075fa0baafaf8ce01839b9977184e"></a>

### [`00bfd43c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd43c.md) → [`00bfd6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd6c0.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEErsEPFRNS_9basic_iosIcS2_EES6_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd43c.md#insn-00bfd45c)
- 新版 [`00bfd6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd6c0.md#insn-00bfd6e0)

~~~diff
- 00bfd45c ["COPY", "register:0:8", ["register:4008:8"]]
- 00bfd45c ["INT_ADD", "register:40f0:8", ["const:bfd45c:8", "const:4:8"]]
- 00bfd45c ["CALLIND", null, ["register:0:8"]]
+ 00bfd6e0 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00bfd6e0 ["INT_ADD", "register:40f0:8", ["const:bfd6e0:8", "const:4:8"]]
+ 00bfd6e0 ["CALLIND", null, ["register:0:8"]]
- 00bfd45c bytes 20003fd6
+ 00bfd6e0 bytes 20003fd6
~~~


<a id="compare-913aa728ef7f13be4135b004a2b5512e"></a>

### [`00bfd474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd474.md) → [`00bfd6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd6f8.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEErsEPFRNS_8ios_baseES5_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd474.md#insn-00bfd494)
- 新版 [`00bfd718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd6f8.md#insn-00bfd718)

~~~diff
- 00bfd494 ["COPY", "register:0:8", ["register:4008:8"]]
- 00bfd494 ["INT_ADD", "register:40f0:8", ["const:bfd494:8", "const:4:8"]]
- 00bfd494 ["CALLIND", null, ["register:0:8"]]
+ 00bfd718 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00bfd718 ["INT_ADD", "register:40f0:8", ["const:bfd718:8", "const:4:8"]]
+ 00bfd718 ["CALLIND", null, ["register:0:8"]]
- 00bfd494 bytes 20003fd6
+ 00bfd718 bytes 20003fd6
~~~


<a id="compare-51f63da875b2aea50c3c927c9f6add9c"></a>

### [`00bfd4ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd4ac.md) → [`00bfd730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd730.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEErsEPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfd4dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd4ac.md#insn-00bfd4dc) · [`00bfd540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd4ac.md#insn-00bfd540) · [`00bfd578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfd/00bfd4ac.md#insn-00bfd578)
- 新版 [`00bfd760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd730.md#insn-00bfd760) · [`00bfd7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd730.md#insn-00bfd7c4) · [`00bfd7fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfd/00bfd730.md#insn-00bfd7fc)

~~~diff
- 00bfd4dc ["INT_ADD", "register:40f0:8", ["const:bfd4dc:8", "const:4:8"]]
- 00bfd4dc ["CALL", null, ["callee:00c5b100:8"]]
+ 00bfd760 ["INT_ADD", "register:40f0:8", ["const:bfd760:8", "const:4:8"]]
+ 00bfd760 ["CALL", null, ["callee:00c5b100:8"]]
- 00bfd4dc bytes 65760194
+ 00bfd760 bytes 68760194
- 00bfd540 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfd540 ["INT_ADD", "register:40f0:8", ["const:bfd540:8", "const:4:8"]]
- 00bfd540 ["CALLIND", null, ["register:0:8"]]
+ 00bfd7c4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfd7c4 ["INT_ADD", "register:40f0:8", ["const:bfd7c4:8", "const:4:8"]]
+ 00bfd7c4 ["CALLIND", null, ["register:0:8"]]
- 00bfd540 bytes 00013fd6
+ 00bfd7c4 bytes 00013fd6
- 00bfd578 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfd578 ["INT_ADD", "register:40f0:8", ["const:bfd578:8", "const:4:8"]]
- 00bfd578 ["CALLIND", null, ["register:0:8"]]
+ 00bfd7fc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfd7fc ["INT_ADD", "register:40f0:8", ["const:bfd7fc:8", "const:4:8"]]
+ 00bfd7fc ["CALLIND", null, ["register:0:8"]]
- 00bfd578 bytes 00013fd6
+ 00bfd7fc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-949a7a22ac237359c7b6dc6cea6d74cd"></a>

### [`00bfe6bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe6bc.md) → [`00bfe940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe940.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f400.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 1件 [`00c5f690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f690.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfe6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe6bc.md#insn-00bfe6e4) · [`00bfe72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe6bc.md#insn-00bfe72c) · [`00bfe75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe6bc.md#insn-00bfe75c)
- 新版 [`00bfe968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe940.md#insn-00bfe968) · [`00bfe9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe940.md#insn-00bfe9b0) · [`00bfe9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfe940.md#insn-00bfe9e0)

~~~diff
- 00bfe6e4 ["INT_ADD", "register:40f0:8", ["const:bfe6e4:8", "const:4:8"]]
- 00bfe6e4 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bfe968 ["INT_ADD", "register:40f0:8", ["const:bfe968:8", "const:4:8"]]
+ 00bfe968 ["CALL", null, ["callee:00c5b100:8"]]
- 00bfe6e4 bytes e3710194
+ 00bfe968 bytes e6710194
- 00bfe72c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfe72c ["INT_ADD", "register:40f0:8", ["const:bfe72c:8", "const:4:8"]]
- 00bfe72c ["CALLIND", null, ["register:0:8"]]
+ 00bfe9b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfe9b0 ["INT_ADD", "register:40f0:8", ["const:bfe9b0:8", "const:4:8"]]
+ 00bfe9b0 ["CALLIND", null, ["register:0:8"]]
- 00bfe72c bytes 00013fd6
+ 00bfe9b0 bytes 00013fd6
- 00bfe75c ["INT_ADD", "register:40f0:8", ["const:bfe75c:8", "const:4:8"]]
- 00bfe75c ["CALL", null, ["callee:00c595d0:8"]]
+ 00bfe9e0 ["INT_ADD", "register:40f0:8", ["const:bfe9e0:8", "const:4:8"]]
+ 00bfe9e0 ["CALL", null, ["callee:00c595d0:8"]]
- 00bfe75c bytes f96a0194
+ 00bfe9e0 bytes fc6a0194
~~~


<a id="compare-8d9a3e554c00b78d93d1805063bab2d0"></a>

### [`00bfe7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe7d4.md) → [`00bfea58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfea58.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f400.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f690.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfe7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe7d4.md#insn-00bfe7ec)
- 新版 [`00bfea70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfea58.md#insn-00bfea70)

~~~diff
- 00bfe7ec ["INT_ADD", "register:40f0:8", ["const:bfe7ec:8", "const:4:8"]]
- 00bfe7ec ["CALL", null, ["callee:00c5f690:8"]]
+ 00bfea70 ["INT_ADD", "register:40f0:8", ["const:bfea70:8", "const:4:8"]]
+ 00bfea70 ["CALL", null, ["callee:00c5f690:8"]]
- 00bfe7ec bytes 05830194
+ 00bfea70 bytes 08830194
~~~


<a id="compare-62470f2deb57c0ae6607d6ad56528700"></a>

### [`00bfe8b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe8b4.md) → [`00bfeb38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeb38.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getEPclc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f410.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 1件 [`00c5f6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6a0.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfe8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe8b4.md#insn-00bfe8f0) · [`00bfe96c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe8b4.md#insn-00bfe96c) · [`00bfe9ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfe8b4.md#insn-00bfe9ac)
- 新版 [`00bfeb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeb38.md#insn-00bfeb74) · [`00bfebf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeb38.md#insn-00bfebf0) · [`00bfec30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeb38.md#insn-00bfec30)

~~~diff
- 00bfe8f0 ["INT_ADD", "register:40f0:8", ["const:bfe8f0:8", "const:4:8"]]
- 00bfe8f0 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bfeb74 ["INT_ADD", "register:40f0:8", ["const:bfeb74:8", "const:4:8"]]
+ 00bfeb74 ["CALL", null, ["callee:00c5b100:8"]]
- 00bfe8f0 bytes 60710194
+ 00bfeb74 bytes 63710194
- 00bfe96c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfe96c ["INT_ADD", "register:40f0:8", ["const:bfe96c:8", "const:4:8"]]
- 00bfe96c ["CALLIND", null, ["register:0:8"]]
+ 00bfebf0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfebf0 ["INT_ADD", "register:40f0:8", ["const:bfebf0:8", "const:4:8"]]
+ 00bfebf0 ["CALLIND", null, ["register:0:8"]]
- 00bfe96c bytes 00013fd6
+ 00bfebf0 bytes 00013fd6
- 00bfe9ac ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfe9ac ["INT_ADD", "register:40f0:8", ["const:bfe9ac:8", "const:4:8"]]
- 00bfe9ac ["CALLIND", null, ["register:0:8"]]
+ 00bfec30 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfec30 ["INT_ADD", "register:40f0:8", ["const:bfec30:8", "const:4:8"]]
+ 00bfec30 ["CALLIND", null, ["register:0:8"]]
- 00bfe9ac bytes 00013fd6
+ 00bfec30 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dd1152ed8ac44c6a61bfefe992d5a596"></a>

### [`00bfeb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfeb1c.md) → [`00bfeda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeda0.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE3getERNS_15basic_streambufIcS2_EEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f420.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 1件 [`00c5f6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6b0.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfeb50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfeb1c.md#insn-00bfeb50) · [`00bfebb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfeb1c.md#insn-00bfebb4) · [`00bfebf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfeb1c.md#insn-00bfebf8)
- 新版 [`00bfedd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeda0.md#insn-00bfedd4) · [`00bfee38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeda0.md#insn-00bfee38) · [`00bfee7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfeda0.md#insn-00bfee7c)

~~~diff
- 00bfeb50 ["INT_ADD", "register:40f0:8", ["const:bfeb50:8", "const:4:8"]]
- 00bfeb50 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bfedd4 ["INT_ADD", "register:40f0:8", ["const:bfedd4:8", "const:4:8"]]
+ 00bfedd4 ["CALL", null, ["callee:00c5b100:8"]]
- 00bfeb50 bytes c8700194
+ 00bfedd4 bytes cb700194
- 00bfebb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfebb4 ["INT_ADD", "register:40f0:8", ["const:bfebb4:8", "const:4:8"]]
- 00bfebb4 ["CALLIND", null, ["register:0:8"]]
+ 00bfee38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfee38 ["INT_ADD", "register:40f0:8", ["const:bfee38:8", "const:4:8"]]
+ 00bfee38 ["CALLIND", null, ["register:0:8"]]
- 00bfebb4 bytes 00013fd6
+ 00bfee38 bytes 00013fd6
- 00bfebf8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfebf8 ["INT_ADD", "register:40f0:8", ["const:bfebf8:8", "const:4:8"]]
- 00bfebf8 ["CALLIND", null, ["register:0:8"]]
+ 00bfee7c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bfee7c ["INT_ADD", "register:40f0:8", ["const:bfee7c:8", "const:4:8"]]
+ 00bfee7c ["CALLIND", null, ["register:0:8"]]
- 00bfebf8 bytes 00013fd6
+ 00bfee7c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0834ddf016b24ba5649b6fac977d676a"></a>

### [`00bfed30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfed30.md) → [`00bfefb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfefb4.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE7getlineEPclc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f430.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 1件 [`00c5f6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6c0.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfed70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfed30.md#insn-00bfed70) · [`00bfedb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfed30.md#insn-00bfedb4) · [`00bfee0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfed30.md#insn-00bfee0c)
- 新版 [`00bfeff4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfefb4.md#insn-00bfeff4) · [`00bff038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfefb4.md#insn-00bff038) · [`00bff090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bfe/00bfefb4.md#insn-00bff090)

~~~diff
- 00bfed70 ["INT_ADD", "register:40f0:8", ["const:bfed70:8", "const:4:8"]]
- 00bfed70 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bfeff4 ["INT_ADD", "register:40f0:8", ["const:bfeff4:8", "const:4:8"]]
+ 00bfeff4 ["CALL", null, ["callee:00c5b100:8"]]
- 00bfed70 bytes 40700194
+ 00bfeff4 bytes 43700194
- 00bfedb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfedb4 ["INT_ADD", "register:40f0:8", ["const:bfedb4:8", "const:4:8"]]
- 00bfedb4 ["CALLIND", null, ["register:0:8"]]
+ 00bff038 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff038 ["INT_ADD", "register:40f0:8", ["const:bff038:8", "const:4:8"]]
+ 00bff038 ["CALLIND", null, ["register:0:8"]]
- 00bfedb4 bytes 00013fd6
+ 00bff038 bytes 00013fd6
- 00bfee0c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bfee0c ["INT_ADD", "register:40f0:8", ["const:bfee0c:8", "const:4:8"]]
- 00bfee0c ["CALLIND", null, ["register:0:8"]]
+ 00bff090 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff090 ["INT_ADD", "register:40f0:8", ["const:bff090:8", "const:4:8"]]
+ 00bff090 ["CALLIND", null, ["register:0:8"]]
- 00bfee0c bytes 00013fd6
+ 00bff090 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cad27cc428819063a549ca0566399b01"></a>

### [`00bfef74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfef74.md) → [`00bff1f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff1f8.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE6ignoreEli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bfefa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfef74.md#insn-00bfefa8) · [`00bff000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfef74.md#insn-00bff000) · [`00bff07c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bfe/00bfef74.md#insn-00bff07c)
- 新版 [`00bff22c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff1f8.md#insn-00bff22c) · [`00bff284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff1f8.md#insn-00bff284) · [`00bff300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff1f8.md#insn-00bff300)

~~~diff
- 00bfefa8 ["INT_ADD", "register:40f0:8", ["const:bfefa8:8", "const:4:8"]]
- 00bfefa8 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bff22c ["INT_ADD", "register:40f0:8", ["const:bff22c:8", "const:4:8"]]
+ 00bff22c ["CALL", null, ["callee:00c5b100:8"]]
- 00bfefa8 bytes b26f0194
+ 00bff22c bytes b56f0194
- 00bff000 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff000 ["INT_ADD", "register:40f0:8", ["const:bff000:8", "const:4:8"]]
- 00bff000 ["CALLIND", null, ["register:0:8"]]
+ 00bff284 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff284 ["INT_ADD", "register:40f0:8", ["const:bff284:8", "const:4:8"]]
+ 00bff284 ["CALLIND", null, ["register:0:8"]]
- 00bff000 bytes 00013fd6
+ 00bff284 bytes 00013fd6
- 00bff07c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff07c ["INT_ADD", "register:40f0:8", ["const:bff07c:8", "const:4:8"]]
- 00bff07c ["CALLIND", null, ["register:0:8"]]
+ 00bff300 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff300 ["INT_ADD", "register:40f0:8", ["const:bff300:8", "const:4:8"]]
+ 00bff300 ["CALLIND", null, ["register:0:8"]]
- 00bff07c bytes 00013fd6
+ 00bff300 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b766eaa6af4551040802cfc6f3764f02"></a>

### [`00bff130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff130.md) → [`00bff3b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff3b4.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE4peekEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff130.md#insn-00bff158) · [`00bff198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff130.md#insn-00bff198) · [`00bff1c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff130.md#insn-00bff1c0)
- 新版 [`00bff3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff3b4.md#insn-00bff3dc) · [`00bff41c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff3b4.md#insn-00bff41c) · [`00bff444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff3b4.md#insn-00bff444)

~~~diff
- 00bff158 ["INT_ADD", "register:40f0:8", ["const:bff158:8", "const:4:8"]]
- 00bff158 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bff3dc ["INT_ADD", "register:40f0:8", ["const:bff3dc:8", "const:4:8"]]
+ 00bff3dc ["CALL", null, ["callee:00c5b100:8"]]
- 00bff158 bytes 466f0194
+ 00bff3dc bytes 496f0194
- 00bff198 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff198 ["INT_ADD", "register:40f0:8", ["const:bff198:8", "const:4:8"]]
- 00bff198 ["CALLIND", null, ["register:0:8"]]
+ 00bff41c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff41c ["INT_ADD", "register:40f0:8", ["const:bff41c:8", "const:4:8"]]
+ 00bff41c ["CALLIND", null, ["register:0:8"]]
- 00bff198 bytes 00013fd6
+ 00bff41c bytes 00013fd6
- 00bff1c0 ["INT_ADD", "register:40f0:8", ["const:bff1c0:8", "const:4:8"]]
- 00bff1c0 ["CALL", null, ["callee:00c595d0:8"]]
+ 00bff444 ["INT_ADD", "register:40f0:8", ["const:bff444:8", "const:4:8"]]
+ 00bff444 ["CALL", null, ["callee:00c595d0:8"]]
- 00bff1c0 bytes 60680194
+ 00bff444 bytes 63680194
~~~


<a id="compare-95cf3179e1507d86d1135525b1de2e9c"></a>

### [`00bff230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff230.md) → [`00bff4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff4b4.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE4readEPcl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a170.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 1件 [`00c5a400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a400.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff230.md#insn-00bff260) · [`00bff28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff230.md#insn-00bff28c) · [`00bff2bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff230.md#insn-00bff2bc)
- 新版 [`00bff4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff4b4.md#insn-00bff4e4) · [`00bff510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff4b4.md#insn-00bff510) · [`00bff540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff4b4.md#insn-00bff540)

~~~diff
- 00bff260 ["INT_ADD", "register:40f0:8", ["const:bff260:8", "const:4:8"]]
- 00bff260 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bff4e4 ["INT_ADD", "register:40f0:8", ["const:bff4e4:8", "const:4:8"]]
+ 00bff4e4 ["CALL", null, ["callee:00c5b100:8"]]
- 00bff260 bytes 046f0194
+ 00bff4e4 bytes 076f0194
- 00bff28c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff28c ["INT_ADD", "register:40f0:8", ["const:bff28c:8", "const:4:8"]]
- 00bff28c ["CALLIND", null, ["register:0:8"]]
+ 00bff510 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff510 ["INT_ADD", "register:40f0:8", ["const:bff510:8", "const:4:8"]]
+ 00bff510 ["CALLIND", null, ["register:0:8"]]
- 00bff28c bytes 00013fd6
+ 00bff510 bytes 00013fd6
- 00bff2bc ["INT_ADD", "register:40f0:8", ["const:bff2bc:8", "const:4:8"]]
- 00bff2bc ["CALL", null, ["callee:00c595d0:8"]]
+ 00bff540 ["INT_ADD", "register:40f0:8", ["const:bff540:8", "const:4:8"]]
+ 00bff540 ["CALL", null, ["callee:00c595d0:8"]]
- 00bff2bc bytes 21680194
+ 00bff540 bytes 24680194
~~~


<a id="compare-25b45c4184101e03497bee691209a47f"></a>

### [`00bff328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff328.md) → [`00bff5ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff5ac.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE8readsomeEPcl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff328.md#insn-00bff358) · [`00bff398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff328.md#insn-00bff398) · [`00bff3e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff328.md#insn-00bff3e4)
- 新版 [`00bff5dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff5ac.md#insn-00bff5dc) · [`00bff61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff5ac.md#insn-00bff61c) · [`00bff668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff5ac.md#insn-00bff668)

~~~diff
- 00bff358 ["INT_ADD", "register:40f0:8", ["const:bff358:8", "const:4:8"]]
- 00bff358 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bff5dc ["INT_ADD", "register:40f0:8", ["const:bff5dc:8", "const:4:8"]]
+ 00bff5dc ["CALL", null, ["callee:00c5b100:8"]]
- 00bff358 bytes c66e0194
+ 00bff5dc bytes c96e0194
- 00bff398 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff398 ["INT_ADD", "register:40f0:8", ["const:bff398:8", "const:4:8"]]
- 00bff398 ["CALLIND", null, ["register:0:8"]]
+ 00bff61c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff61c ["INT_ADD", "register:40f0:8", ["const:bff61c:8", "const:4:8"]]
+ 00bff61c ["CALLIND", null, ["register:0:8"]]
- 00bff398 bytes 00013fd6
+ 00bff61c bytes 00013fd6
- 00bff3e4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bff3e4 ["INT_ADD", "register:40f0:8", ["const:bff3e4:8", "const:4:8"]]
- 00bff3e4 ["CALLIND", null, ["register:0:8"]]
+ 00bff668 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bff668 ["INT_ADD", "register:40f0:8", ["const:bff668:8", "const:4:8"]]
+ 00bff668 ["CALLIND", null, ["register:0:8"]]
- 00bff3e4 bytes 20013fd6
+ 00bff668 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2472c86a4082a1ec47e75ee56951e2e"></a>

### [`00bff478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff478.md) → [`00bff6fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff6fc.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE7putbackEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff4b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff478.md#insn-00bff4b8) · [`00bff4c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff478.md#insn-00bff4c8) · [`00bff51c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff478.md#insn-00bff51c)
- 新版 [`00bff73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff6fc.md#insn-00bff73c) · [`00bff74c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff6fc.md#insn-00bff74c) · [`00bff7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff6fc.md#insn-00bff7a0)

~~~diff
- 00bff4b8 ["INT_ADD", "register:40f0:8", ["const:bff4b8:8", "const:4:8"]]
- 00bff4b8 ["CALL", null, ["callee:00c595d0:8"]]
+ 00bff73c ["INT_ADD", "register:40f0:8", ["const:bff73c:8", "const:4:8"]]
+ 00bff73c ["CALL", null, ["callee:00c595d0:8"]]
- 00bff4b8 bytes a2670194
+ 00bff73c bytes a5670194
- 00bff4c8 ["INT_ADD", "register:40f0:8", ["const:bff4c8:8", "const:4:8"]]
- 00bff4c8 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bff74c ["INT_ADD", "register:40f0:8", ["const:bff74c:8", "const:4:8"]]
+ 00bff74c ["CALL", null, ["callee:00c5b100:8"]]
- 00bff4c8 bytes 6a6e0194
+ 00bff74c bytes 6d6e0194
- 00bff51c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff51c ["INT_ADD", "register:40f0:8", ["const:bff51c:8", "const:4:8"]]
- 00bff51c ["CALLIND", null, ["register:0:8"]]
+ 00bff7a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff7a0 ["INT_ADD", "register:40f0:8", ["const:bff7a0:8", "const:4:8"]]
+ 00bff7a0 ["CALLIND", null, ["register:0:8"]]
- 00bff51c bytes 00013fd6
+ 00bff7a0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea030d90aeb0a2e0741b18b380c9808f"></a>

### [`00bff5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff5ac.md) → [`00bff830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff830.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE5ungetEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff5ac.md#insn-00bff5e8) · [`00bff5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff5ac.md#insn-00bff5f8) · [`00bff644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff5ac.md#insn-00bff644)
- 新版 [`00bff86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff830.md#insn-00bff86c) · [`00bff87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff830.md#insn-00bff87c) · [`00bff8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff830.md#insn-00bff8c8)

~~~diff
- 00bff5e8 ["INT_ADD", "register:40f0:8", ["const:bff5e8:8", "const:4:8"]]
- 00bff5e8 ["CALL", null, ["callee:00c595d0:8"]]
+ 00bff86c ["INT_ADD", "register:40f0:8", ["const:bff86c:8", "const:4:8"]]
+ 00bff86c ["CALL", null, ["callee:00c595d0:8"]]
- 00bff5e8 bytes 56670194
+ 00bff86c bytes 59670194
- 00bff5f8 ["INT_ADD", "register:40f0:8", ["const:bff5f8:8", "const:4:8"]]
- 00bff5f8 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bff87c ["INT_ADD", "register:40f0:8", ["const:bff87c:8", "const:4:8"]]
+ 00bff87c ["CALL", null, ["callee:00c5b100:8"]]
- 00bff5f8 bytes 1e6e0194
+ 00bff87c bytes 216e0194
- 00bff644 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff644 ["INT_ADD", "register:40f0:8", ["const:bff644:8", "const:4:8"]]
- 00bff644 ["CALLIND", null, ["register:0:8"]]
+ 00bff8c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff8c8 ["INT_ADD", "register:40f0:8", ["const:bff8c8:8", "const:4:8"]]
+ 00bff8c8 ["CALLIND", null, ["register:0:8"]]
- 00bff644 bytes 00013fd6
+ 00bff8c8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-589df442357af4610214afa64a5f7755"></a>

### [`00bff6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff6d4.md) → [`00bff958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff958.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE4syncEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff6d4.md#insn-00bff6f8) · [`00bff720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff6d4.md#insn-00bff720) · [`00bff744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff6d4.md#insn-00bff744)
- 新版 [`00bff97c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff958.md#insn-00bff97c) · [`00bff9a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff958.md#insn-00bff9a4) · [`00bff9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bff958.md#insn-00bff9c8)

~~~diff
- 00bff6f8 ["INT_ADD", "register:40f0:8", ["const:bff6f8:8", "const:4:8"]]
- 00bff6f8 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bff97c ["INT_ADD", "register:40f0:8", ["const:bff97c:8", "const:4:8"]]
+ 00bff97c ["CALL", null, ["callee:00c5b100:8"]]
- 00bff6f8 bytes de6d0194
+ 00bff97c bytes e16d0194
- 00bff720 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff720 ["INT_ADD", "register:40f0:8", ["const:bff720:8", "const:4:8"]]
- 00bff720 ["CALLIND", null, ["register:0:8"]]
+ 00bff9a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bff9a4 ["INT_ADD", "register:40f0:8", ["const:bff9a4:8", "const:4:8"]]
+ 00bff9a4 ["CALLIND", null, ["register:0:8"]]
- 00bff720 bytes 00013fd6
+ 00bff9a4 bytes 00013fd6
- 00bff744 ["INT_ADD", "register:40f0:8", ["const:bff744:8", "const:4:8"]]
- 00bff744 ["CALL", null, ["callee:00c595d0:8"]]
+ 00bff9c8 ["INT_ADD", "register:40f0:8", ["const:bff9c8:8", "const:4:8"]]
+ 00bff9c8 ["CALL", null, ["callee:00c595d0:8"]]
- 00bff744 bytes ff660194
+ 00bff9c8 bytes 02670194
~~~


<a id="compare-3924394855ebc84562b45a26dd172745"></a>

### [`00bff7c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff7c4.md) → [`00bffa48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffa48.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE5seekgENS_4fposI9mbstate_tEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a8a0.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5ae70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5ae70.md)
- 新版 呼出元 1件 [`00c5ab30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab30.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b100.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff7c4.md#insn-00bff800) · [`00bff810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff7c4.md#insn-00bff810) · [`00bff840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff7c4.md#insn-00bff840)
- 新版 [`00bffa84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffa48.md#insn-00bffa84) · [`00bffa94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffa48.md#insn-00bffa94) · [`00bffac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffa48.md#insn-00bffac4)

~~~diff
- 00bff800 ["INT_ADD", "register:40f0:8", ["const:bff800:8", "const:4:8"]]
- 00bff800 ["CALL", null, ["callee:00c595d0:8"]]
+ 00bffa84 ["INT_ADD", "register:40f0:8", ["const:bffa84:8", "const:4:8"]]
+ 00bffa84 ["CALL", null, ["callee:00c595d0:8"]]
- 00bff800 bytes d0660194
+ 00bffa84 bytes d3660194
- 00bff810 ["INT_ADD", "register:40f0:8", ["const:bff810:8", "const:4:8"]]
- 00bff810 ["CALL", null, ["callee:00c5b100:8"]]
+ 00bffa94 ["INT_ADD", "register:40f0:8", ["const:bffa94:8", "const:4:8"]]
+ 00bffa94 ["CALL", null, ["callee:00c5b100:8"]]
- 00bff810 bytes 986d0194
+ 00bffa94 bytes 9b6d0194
- 00bff840 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bff840 ["INT_ADD", "register:40f0:8", ["const:bff840:8", "const:4:8"]]
- 00bff840 ["CALLIND", null, ["register:0:8"]]
+ 00bffac4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bffac4 ["INT_ADD", "register:40f0:8", ["const:bffac4:8", "const:4:8"]]
+ 00bffac4 ["CALLIND", null, ["register:0:8"]]
- 00bff840 bytes 00013fd6
+ 00bffac4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f0c644f2dd72729efdae8d7f14d7aa57"></a>

### [`00bff8d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff8d4.md) → [`00bffb58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffb58.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEEC2EPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff8d4.md#insn-00bff90c)
- 新版 [`00bffb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffb58.md#insn-00bffb90)

~~~diff
- 00bff90c ["INT_ADD", "register:40f0:8", ["const:bff90c:8", "const:4:8"]]
- 00bff90c ["CALL", null, ["callee:00c59510:8"]]
+ 00bffb90 ["INT_ADD", "register:40f0:8", ["const:bffb90:8", "const:4:8"]]
+ 00bffb90 ["CALL", null, ["callee:00c59510:8"]]
- 00bff90c bytes 5d660194
+ 00bffb90 bytes 60660194
~~~


<a id="compare-d678866a24cb91c4d84b8bdf993ad741"></a>

### [`00bff9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff9a0.md) → [`00bffc24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffc24.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bff9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bff9a0.md#insn-00bff9d0)
- 新版 [`00bffc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffc24.md#insn-00bffc54)

~~~diff
- 00bff9d0 ["INT_ADD", "register:40f0:8", ["const:bff9d0:8", "const:4:8"]]
- 00bff9d0 ["CALL", null, ["callee:00c5f650:8"]]
+ 00bffc54 ["INT_ADD", "register:40f0:8", ["const:bffc54:8", "const:4:8"]]
+ 00bffc54 ["CALL", null, ["callee:00c5f650:8"]]
- 00bff9d0 bytes 7c7e0194
+ 00bffc54 bytes 7f7e0194
~~~


<a id="compare-407566bb29cf68ce46faf22fa6f1c42c"></a>

### [`00bffa04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffa04.md) → [`00bffc88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffc88.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE6sentryC1ERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59300.md) · 呼出先 1件 [`00c59f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f90.md)
- 新版 呼出元 1件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) · 呼出先 1件 [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffa48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffa04.md#insn-00bffa48)
- 新版 [`00bffccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffc88.md#insn-00bffccc)

~~~diff
- 00bffa48 ["INT_ADD", "register:40f0:8", ["const:bffa48:8", "const:4:8"]]
- 00bffa48 ["CALL", null, ["callee:00c5a220:8"]]
+ 00bffccc ["INT_ADD", "register:40f0:8", ["const:bffccc:8", "const:4:8"]]
+ 00bffccc ["CALL", null, ["callee:00c5a220:8"]]
- 00bffa48 bytes 52690194
+ 00bffccc bytes 55690194
~~~


<a id="compare-834fb53d7cb44ee7687d186261ca6d93"></a>

### [`00bffa68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffa68.md) → [`00bffcec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffcec.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE6sentryD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59350.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5e190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e190.md)
- 新版 呼出元 1件 [`00c595e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595e0.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5e420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffaa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffa68.md#insn-00bffaa4) · [`00bffac8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffa68.md#insn-00bffac8) · [`00bffaec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffa68.md#insn-00bffaec)
- 新版 [`00bffd28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffcec.md#insn-00bffd28) · [`00bffd4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffcec.md#insn-00bffd4c) · [`00bffd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffcec.md#insn-00bffd70)

~~~diff
- 00bffaa4 ["INT_ADD", "register:40f0:8", ["const:bffaa4:8", "const:4:8"]]
- 00bffaa4 ["CALL", null, ["callee:00c5e420:8"]]
+ 00bffd28 ["INT_ADD", "register:40f0:8", ["const:bffd28:8", "const:4:8"]]
+ 00bffd28 ["CALL", null, ["callee:00c5e420:8"]]
- 00bffaa4 bytes bb790194
+ 00bffd28 bytes be790194
- 00bffac8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bffac8 ["INT_ADD", "register:40f0:8", ["const:bffac8:8", "const:4:8"]]
- 00bffac8 ["CALLIND", null, ["register:0:8"]]
+ 00bffd4c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bffd4c ["INT_ADD", "register:40f0:8", ["const:bffd4c:8", "const:4:8"]]
+ 00bffd4c ["CALLIND", null, ["register:0:8"]]
- 00bffac8 bytes 00013fd6
+ 00bffd4c bytes 00013fd6
- 00bffaec ["INT_ADD", "register:40f0:8", ["const:bffaec:8", "const:4:8"]]
- 00bffaec ["CALL", null, ["callee:00c595d0:8"]]
+ 00bffd70 ["INT_ADD", "register:40f0:8", ["const:bffd70:8", "const:4:8"]]
+ 00bffd70 ["CALL", null, ["callee:00c595d0:8"]]
- 00bffaec bytes 15660194
+ 00bffd70 bytes 18660194
~~~


<a id="compare-19ffbdf2bd6b3af2db79eedd112a110f"></a>

### [`00bffb1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffb1c.md) → [`00bffda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffda0.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEPFRNS_9basic_iosIcS2_EES6_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffb3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffb1c.md#insn-00bffb3c)
- 新版 [`00bffdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffda0.md#insn-00bffdc0)

~~~diff
- 00bffb3c ["COPY", "register:0:8", ["register:4008:8"]]
- 00bffb3c ["INT_ADD", "register:40f0:8", ["const:bffb3c:8", "const:4:8"]]
- 00bffb3c ["CALLIND", null, ["register:0:8"]]
+ 00bffdc0 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00bffdc0 ["INT_ADD", "register:40f0:8", ["const:bffdc0:8", "const:4:8"]]
+ 00bffdc0 ["CALLIND", null, ["register:0:8"]]
- 00bffb3c bytes 20003fd6
+ 00bffdc0 bytes 20003fd6
~~~


<a id="compare-c7a00dedcc71728e42b4f7aeb50b7474"></a>

### [`00bffb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffb54.md) → [`00bffdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffdd8.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEPFRNS_8ios_baseES5_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bffb74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bff/00bffb54.md#insn-00bffb74)
- 新版 [`00bffdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bff/00bffdd8.md#insn-00bffdf8)

~~~diff
- 00bffb74 ["COPY", "register:0:8", ["register:4008:8"]]
- 00bffb74 ["INT_ADD", "register:40f0:8", ["const:bffb74:8", "const:4:8"]]
- 00bffb74 ["CALLIND", null, ["register:0:8"]]
+ 00bffdf8 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00bffdf8 ["INT_ADD", "register:40f0:8", ["const:bffdf8:8", "const:4:8"]]
+ 00bffdf8 ["CALLIND", null, ["register:0:8"]]
- 00bffb74 bytes 20003fd6
+ 00bffdf8 bytes 20003fd6
~~~


<a id="compare-801b3bd4fe8d0dccd536adce73de2267"></a>

### [`00c004f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c004f4.md) → [`00c00778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00778.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE3putEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59300.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59350.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c595e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c004f4.md#insn-00c00518) · [`00c00560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c004f4.md#insn-00c00560) · [`00c00580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c004f4.md#insn-00c00580)
- 新版 [`00c0079c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00778.md#insn-00c0079c) · [`00c007e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00778.md#insn-00c007e4) · [`00c00804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00778.md#insn-00c00804)

~~~diff
- 00c00518 ["INT_ADD", "register:40f0:8", ["const:c00518:8", "const:4:8"]]
- 00c00518 ["CALL", null, ["callee:00c59590:8"]]
+ 00c0079c ["INT_ADD", "register:40f0:8", ["const:c0079c:8", "const:4:8"]]
+ 00c0079c ["CALL", null, ["callee:00c59590:8"]]
- 00c00518 bytes 7a630194
+ 00c0079c bytes 7d630194
- 00c00560 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c00560 ["INT_ADD", "register:40f0:8", ["const:c00560:8", "const:4:8"]]
- 00c00560 ["CALLIND", null, ["register:0:8"]]
+ 00c007e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c007e4 ["INT_ADD", "register:40f0:8", ["const:c007e4:8", "const:4:8"]]
+ 00c007e4 ["CALLIND", null, ["register:0:8"]]
- 00c00560 bytes 00013fd6
+ 00c007e4 bytes 00013fd6
- 00c00580 ["INT_ADD", "register:40f0:8", ["const:c00580:8", "const:4:8"]]
- 00c00580 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c00804 ["INT_ADD", "register:40f0:8", ["const:c00804:8", "const:4:8"]]
+ 00c00804 ["CALL", null, ["callee:00c595d0:8"]]
- 00c00580 bytes 70630194
+ 00c00804 bytes 73630194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a86d222ad095e598bc24419a5f17e8ad"></a>

### [`00c005ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c005ec.md) → [`00c00870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00870.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5tellpEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0063c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c005ec.md#insn-00c0063c)
- 新版 [`00c008c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00870.md#insn-00c008c0)

~~~diff
- 00c0063c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0063c ["INT_ADD", "register:40f0:8", ["const:c0063c:8", "const:4:8"]]
- 00c0063c ["CALLIND", null, ["register:0:8"]]
+ 00c008c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c008c0 ["INT_ADD", "register:40f0:8", ["const:c008c0:8", "const:4:8"]]
+ 00c008c0 ["CALLIND", null, ["register:0:8"]]
- 00c0063c bytes 00013fd6
+ 00c008c0 bytes 00013fd6
~~~


<a id="compare-dc4ae2eeb8df1a26304401cd247d919d"></a>

### [`00c0064c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c0064c.md) → [`00c008d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c008d0.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5seekpENS_4fposI9mbstate_tEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59300.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59350.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c595e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c0064c.md#insn-00c00678) · [`00c006b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c0064c.md#insn-00c006b0) · [`00c006d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c0064c.md#insn-00c006d0)
- 新版 [`00c008fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c008d0.md#insn-00c008fc) · [`00c00934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c008d0.md#insn-00c00934) · [`00c00954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c008d0.md#insn-00c00954)

~~~diff
- 00c00678 ["INT_ADD", "register:40f0:8", ["const:c00678:8", "const:4:8"]]
- 00c00678 ["CALL", null, ["callee:00c59590:8"]]
+ 00c008fc ["INT_ADD", "register:40f0:8", ["const:c008fc:8", "const:4:8"]]
+ 00c008fc ["CALL", null, ["callee:00c59590:8"]]
- 00c00678 bytes 22630194
+ 00c008fc bytes 25630194
- 00c006b0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c006b0 ["INT_ADD", "register:40f0:8", ["const:c006b0:8", "const:4:8"]]
- 00c006b0 ["CALLIND", null, ["register:0:8"]]
+ 00c00934 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c00934 ["INT_ADD", "register:40f0:8", ["const:c00934:8", "const:4:8"]]
+ 00c00934 ["CALLIND", null, ["register:0:8"]]
- 00c006b0 bytes 00013fd6
+ 00c00934 bytes 00013fd6
- 00c006d0 ["INT_ADD", "register:40f0:8", ["const:c006d0:8", "const:4:8"]]
- 00c006d0 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c00954 ["INT_ADD", "register:40f0:8", ["const:c00954:8", "const:4:8"]]
+ 00c00954 ["CALL", null, ["callee:00c595d0:8"]]
- 00c006d0 bytes 1c630194
+ 00c00954 bytes 1f630194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5ff97248e0aa7aa284c7a5da4d5e3fda"></a>

### [`00c00710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00710.md) → [`00c00994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00994.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5seekpExNS_8ios_base7seekdirE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59300.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59350.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c59590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59590.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c595e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0073c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00710.md#insn-00c0073c) · [`00c00774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00710.md#insn-00c00774) · [`00c00794`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00710.md#insn-00c00794)
- 新版 [`00c009c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00994.md#insn-00c009c0) · [`00c009f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00994.md#insn-00c009f8) · [`00c00a18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00994.md#insn-00c00a18)

~~~diff
- 00c0073c ["INT_ADD", "register:40f0:8", ["const:c0073c:8", "const:4:8"]]
- 00c0073c ["CALL", null, ["callee:00c59590:8"]]
+ 00c009c0 ["INT_ADD", "register:40f0:8", ["const:c009c0:8", "const:4:8"]]
+ 00c009c0 ["CALL", null, ["callee:00c59590:8"]]
- 00c0073c bytes f1620194
+ 00c009c0 bytes f4620194
- 00c00774 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c00774 ["INT_ADD", "register:40f0:8", ["const:c00774:8", "const:4:8"]]
- 00c00774 ["CALLIND", null, ["register:0:8"]]
+ 00c009f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c009f8 ["INT_ADD", "register:40f0:8", ["const:c009f8:8", "const:4:8"]]
+ 00c009f8 ["CALLIND", null, ["register:0:8"]]
- 00c00774 bytes 00013fd6
+ 00c009f8 bytes 00013fd6
- 00c00794 ["INT_ADD", "register:40f0:8", ["const:c00794:8", "const:4:8"]]
- 00c00794 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c00a18 ["INT_ADD", "register:40f0:8", ["const:c00a18:8", "const:4:8"]]
+ 00c00a18 ["CALL", null, ["callee:00c595d0:8"]]
- 00c00794 bytes eb620194
+ 00c00a18 bytes ee620194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7df99511c2d9fa9ce7fc67cabf2927cd"></a>

### [`00c007d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c007d4.md) → [`00c00a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00a58.md) _ZNSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEEC2EPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0081c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c007d4.md#insn-00c0081c)
- 新版 [`00c00aa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00a58.md#insn-00c00aa0)

~~~diff
- 00c0081c ["INT_ADD", "register:40f0:8", ["const:c0081c:8", "const:4:8"]]
- 00c0081c ["CALL", null, ["callee:00c59510:8"]]
+ 00c00aa0 ["INT_ADD", "register:40f0:8", ["const:c00aa0:8", "const:4:8"]]
+ 00c00aa0 ["CALL", null, ["callee:00c59510:8"]]
- 00c0081c bytes 99620194
+ 00c00aa0 bytes 9c620194
~~~


<a id="compare-703853548a4af4155b44874bdf070989"></a>

### [`00c00934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00934.md) → [`00c00bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00bb8.md) _ZNSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0094c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00934.md#insn-00c0094c)
- 新版 [`00c00bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00bb8.md#insn-00c00bd0)

~~~diff
- 00c0094c ["INT_ADD", "register:40f0:8", ["const:c0094c:8", "const:4:8"]]
- 00c0094c ["CALL", null, ["callee:00c5e410:8"]]
+ 00c00bd0 ["INT_ADD", "register:40f0:8", ["const:c00bd0:8", "const:4:8"]]
+ 00c00bd0 ["CALL", null, ["callee:00c5e410:8"]]
- 00c0094c bytes 0d760194
+ 00c00bd0 bytes 10760194
~~~


<a id="compare-0a526f64e3b26196ab5ea7e0d33c2b67"></a>

### [`00c00964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00964.md) → [`00c00be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00be8.md) _ZThn16_NSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0097c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00964.md#insn-00c0097c)
- 新版 [`00c00c00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00be8.md#insn-00c00c00)

~~~diff
- 00c0097c ["INT_ADD", "register:40f0:8", ["const:c0097c:8", "const:4:8"]]
- 00c0097c ["CALL", null, ["callee:00c5e410:8"]]
+ 00c00c00 ["INT_ADD", "register:40f0:8", ["const:c00c00:8", "const:4:8"]]
+ 00c00c00 ["CALL", null, ["callee:00c5e410:8"]]
- 00c0097c bytes 01760194
+ 00c00c00 bytes 04760194
~~~


<a id="compare-e9b24e1d480f8d702628b015f0a3bdb3"></a>

### [`00c00994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00994.md) → [`00c00c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00c18.md) _ZTv0_n24_NSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c009b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00994.md#insn-00c009b4)
- 新版 [`00c00c38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00c18.md#insn-00c00c38)

~~~diff
- 00c009b4 ["INT_ADD", "register:40f0:8", ["const:c009b4:8", "const:4:8"]]
- 00c009b4 ["CALL", null, ["callee:00c5e410:8"]]
+ 00c00c38 ["INT_ADD", "register:40f0:8", ["const:c00c38:8", "const:4:8"]]
+ 00c00c38 ["CALL", null, ["callee:00c5e410:8"]]
- 00c009b4 bytes f3750194
+ 00c00c38 bytes f6750194
~~~


<a id="compare-349e7ae8db3f5fb0b147e2fb0fe0d466"></a>

### [`00c009cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c009cc.md) → [`00c00c50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00c50.md) _ZNSt6__ndk114basic_iostreamIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c009cc.md#insn-00c00a04)
- 新版 [`00c00c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00c50.md#insn-00c00c88)

~~~diff
- 00c00a04 ["INT_ADD", "register:40f0:8", ["const:c00a04:8", "const:4:8"]]
- 00c00a04 ["CALL", null, ["callee:00c5f650:8"]]
+ 00c00c88 ["INT_ADD", "register:40f0:8", ["const:c00c88:8", "const:4:8"]]
+ 00c00c88 ["CALL", null, ["callee:00c5f650:8"]]
- 00c00a04 bytes 6f7a0194
+ 00c00c88 bytes 727a0194
~~~


<a id="compare-bf5cdef48a6f50eb9bd3ea7e0ac2b410"></a>

### [`00c00a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00a40.md) → [`00c00cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cc4.md) _ZNSt6__ndk19basic_iosIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f450.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f6e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00a40.md#insn-00c00a54)
- 新版 [`00c00cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cc4.md#insn-00c00cd8)

~~~diff
- 00c00a54 ["INT_ADD", "register:40f0:8", ["const:c00a54:8", "const:4:8"]]
- 00c00a54 ["CALL", null, ["callee:00c5f6e0:8"]]
+ 00c00cd8 ["INT_ADD", "register:40f0:8", ["const:c00cd8:8", "const:4:8"]]
+ 00c00cd8 ["CALL", null, ["callee:00c5f6e0:8"]]
- 00c00a54 bytes 7f7a0194
+ 00c00cd8 bytes 827a0194
~~~


<a id="compare-26608dc607d481694b08fd29d6f246a0"></a>

### [`00c00a6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00a6c.md) → [`00c00cf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cf0.md) _ZNSt6__ndk19basic_iosIwNS_11char_traitsIwEEE7copyfmtERKS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f370.md) [`00c5f3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f600.md) [`00c5f640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f640.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00a94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00a6c.md#insn-00c00a94) · [`00c00aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00a6c.md#insn-00c00aa0) · [`00c00abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00a6c.md#insn-00c00abc)
- 新版 [`00c00d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cf0.md#insn-00c00d18) · [`00c00d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cf0.md#insn-00c00d24) · [`00c00d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00cf0.md#insn-00c00d40)

~~~diff
- 00c00a94 ["INT_ADD", "register:40f0:8", ["const:c00a94:8", "const:4:8"]]
- 00c00a94 ["CALL", null, ["callee:00c5f600:8"]]
+ 00c00d18 ["INT_ADD", "register:40f0:8", ["const:c00d18:8", "const:4:8"]]
+ 00c00d18 ["CALL", null, ["callee:00c5f600:8"]]
- 00c00a94 bytes 377a0194
+ 00c00d18 bytes 3a7a0194
- 00c00aa0 ["INT_ADD", "register:40f0:8", ["const:c00aa0:8", "const:4:8"]]
- 00c00aa0 ["CALL", null, ["callee:00c5f640:8"]]
+ 00c00d24 ["INT_ADD", "register:40f0:8", ["const:c00d24:8", "const:4:8"]]
+ 00c00d24 ["CALL", null, ["callee:00c5f640:8"]]
- 00c00aa0 bytes 447a0194
+ 00c00d24 bytes 477a0194
- 00c00abc ["INT_ADD", "register:40f0:8", ["const:c00abc:8", "const:4:8"]]
- 00c00abc ["CALL", null, ["callee:00c5f600:8"]]
+ 00c00d40 ["INT_ADD", "register:40f0:8", ["const:c00d40:8", "const:4:8"]]
+ 00c00d40 ["CALL", null, ["callee:00c5f600:8"]]
- 00c00abc bytes 2d7a0194
+ 00c00d40 bytes 307a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

