# v16.0.3 → v16.0.4 · 要調査の変更候補 (41)

[一覧の目次](README.md)

<a id="compare-d4c31c85256305a3b466cc2bf70864c1"></a>

### [`00bc873c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc873c.md) → [`00bc89c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc89c0.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal27SetConfigSettingsLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e870.md) · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 1件 [`00c5eb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb00.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc875c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc873c.md#insn-00bc875c) · [`00bc8768`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc873c.md#insn-00bc8768) · [`00bc8774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc873c.md#insn-00bc8774)
- 新版 [`00bc89e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc89c0.md#insn-00bc89e0) · [`00bc89ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc89c0.md#insn-00bc89ec) · [`00bc89f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc89c0.md#insn-00bc89f8)

~~~diff
- 00bc875c ["INT_ADD", "register:40f0:8", ["const:bc875c:8", "const:4:8"]]
- 00bc875c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc89e0 ["INT_ADD", "register:40f0:8", ["const:bc89e0:8", "const:4:8"]]
+ 00bc89e0 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc875c bytes d14c0294
+ 00bc89e0 bytes d44c0294
- 00bc8768 ["INT_ADD", "register:40f0:8", ["const:bc8768:8", "const:4:8"]]
- 00bc8768 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc89ec ["INT_ADD", "register:40f0:8", ["const:bc89ec:8", "const:4:8"]]
+ 00bc89ec ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc8768 bytes d24c0294
+ 00bc89ec bytes d54c0294
- 00bc8774 ["INT_ADD", "register:40f0:8", ["const:bc8774:8", "const:4:8"]]
- 00bc8774 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bc89f8 ["INT_ADD", "register:40f0:8", ["const:bc89f8:8", "const:4:8"]]
+ 00bc89f8 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bc8774 bytes 674d0294
+ 00bc89f8 bytes 6a4d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66d35c8606121afc656fffb1da4e3a18"></a>

### [`00bc8e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8e84.md) → [`00bc9108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9108.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal26SetCustomSignalsLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e850.md) · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 1件 [`00c5eae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eae0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc8ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8e84.md#insn-00bc8ea4) · [`00bc8eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8e84.md#insn-00bc8eb0) · [`00bc8ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8e84.md#insn-00bc8ebc)
- 新版 [`00bc9128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9108.md#insn-00bc9128) · [`00bc9134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9108.md#insn-00bc9134) · [`00bc9140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9108.md#insn-00bc9140)

~~~diff
- 00bc8ea4 ["INT_ADD", "register:40f0:8", ["const:bc8ea4:8", "const:4:8"]]
- 00bc8ea4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc9128 ["INT_ADD", "register:40f0:8", ["const:bc9128:8", "const:4:8"]]
+ 00bc9128 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc8ea4 bytes ff4a0294
+ 00bc9128 bytes 024b0294
- 00bc8eb0 ["INT_ADD", "register:40f0:8", ["const:bc8eb0:8", "const:4:8"]]
- 00bc8eb0 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc9134 ["INT_ADD", "register:40f0:8", ["const:bc9134:8", "const:4:8"]]
+ 00bc9134 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc8eb0 bytes 004b0294
+ 00bc9134 bytes 034b0294
- 00bc8ebc ["INT_ADD", "register:40f0:8", ["const:bc8ebc:8", "const:4:8"]]
- 00bc8ebc ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bc9140 ["INT_ADD", "register:40f0:8", ["const:bc9140:8", "const:4:8"]]
+ 00bc9140 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bc8ebc bytes 954b0294
+ 00bc9140 bytes 984b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4edb9e92300d7b53d723be5c817d8fec"></a>

### [`00bc9a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc9a44.md) → [`00bc9cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cc8.md) _ZN8firebase9MutexLockD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e9e0.md) · 呼出先 1件 [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5ec70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec70.md) · 呼出先 1件 [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc9a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc9/00bc9a44.md#insn-00bc9a50)
- 新版 [`00bc9cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc9/00bc9cc8.md#insn-00bc9cd4)

~~~diff
- 00bc9a50 ["INT_ADD", "register:40f0:8", ["const:bc9a50:8", "const:4:8"]]
- 00bc9a50 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc9cd4 ["INT_ADD", "register:40f0:8", ["const:bc9cd4:8", "const:4:8"]]
+ 00bc9cd4 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc9a50 bytes 18480294
+ 00bc9cd4 bytes 1b480294
~~~


<a id="compare-96444f1016222429299ab5c39ec8c689"></a>

### [`00bca6e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca6e4.md) → [`00bca968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca968.md) _ZN8firebase13remote_config8internal37JniConfigUpdateListener_nativeOnErrorEP7_JNIEnvP8_jobjectli

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00b621bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b621bc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bca734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca6e4.md#insn-00bca734) · [`00bca770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca6e4.md#insn-00bca770) · [`00bca788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca6e4.md#insn-00bca788)
- 新版 [`00bca9b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca968.md#insn-00bca9b8) · [`00bca9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca968.md#insn-00bca9f4) · [`00bcaa0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca968.md#insn-00bcaa0c)

~~~diff
- 00bca734 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bca734 ["INT_ADD", "register:40f0:8", ["const:bca734:8", "const:4:8"]]
- 00bca734 ["CALLIND", null, ["register:0:8"]]
+ 00bca9b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bca9b8 ["INT_ADD", "register:40f0:8", ["const:bca9b8:8", "const:4:8"]]
+ 00bca9b8 ["CALLIND", null, ["register:0:8"]]
- 00bca734 bytes 00013fd6
+ 00bca9b8 bytes 00013fd6
- 00bca770 ["INT_ADD", "register:40f0:8", ["const:bca770:8", "const:4:8"]]
- 00bca770 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bca9f4 ["INT_ADD", "register:40f0:8", ["const:bca9f4:8", "const:4:8"]]
+ 00bca9f4 ["CALL", null, ["callee:00c591e0:8"]]
- 00bca770 bytes f8390294
+ 00bca9f4 bytes fb390294
- 00bca788 ["INT_ADD", "register:40f0:8", ["const:bca788:8", "const:4:8"]]
- 00bca788 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bcaa0c ["INT_ADD", "register:40f0:8", ["const:bcaa0c:8", "const:4:8"]]
+ 00bcaa0c ["CALL", null, ["callee:00c591e0:8"]]
- 00bca788 bytes f2390294
+ 00bcaa0c bytes f5390294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffa3ac655c5415ebc5a36c44d9272721"></a>

### [`00bca818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca818.md) → [`00bcaa9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaa9c.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase7VariantEEENS_19__map_value_compar

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ea00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea00.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8e0.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md) [`00c5e9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e9f0.md)
- 新版 呼出元 1件 [`00c5ec90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec90.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bb70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb70.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5ec80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bca84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca818.md#insn-00bca84c) · [`00bca868`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca818.md#insn-00bca868) · [`00bca890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca818.md#insn-00bca890)
- 新版 [`00bcaad0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaa9c.md#insn-00bcaad0) · [`00bcaaec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaa9c.md#insn-00bcaaec) · [`00bcab14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcaa9c.md#insn-00bcab14)

~~~diff
- 00bca84c ["INT_ADD", "register:40f0:8", ["const:bca84c:8", "const:4:8"]]
- 00bca84c ["CALL", null, ["callee:00c5ec80:8"]]
+ 00bcaad0 ["INT_ADD", "register:40f0:8", ["const:bcaad0:8", "const:4:8"]]
+ 00bcaad0 ["CALL", null, ["callee:00c5ec80:8"]]
- 00bca84c bytes 69500294
+ 00bcaad0 bytes 6c500294
- 00bca868 ["INT_ADD", "register:40f0:8", ["const:bca868:8", "const:4:8"]]
- 00bca868 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bcaaec ["INT_ADD", "register:40f0:8", ["const:bcaaec:8", "const:4:8"]]
+ 00bcaaec ["CALL", null, ["callee:00c591c0:8"]]
- 00bca868 bytes b2390294
+ 00bcaaec bytes b5390294
- 00bca890 ["INT_ADD", "register:40f0:8", ["const:bca890:8", "const:4:8"]]
- 00bca890 ["CALL", null, ["callee:00c5bb70:8"]]
+ 00bcab14 ["INT_ADD", "register:40f0:8", ["const:bcab14:8", "const:4:8"]]
+ 00bcab14 ["CALL", null, ["callee:00c5bb70:8"]]
- 00bca890 bytes 14440294
+ 00bcab14 bytes 17440294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fc979fa3f40ccd4b5ec2902242d877a4"></a>

### [`00bca908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca908.md) → [`00bcab8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcab8c.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase7VariantEEENS_19__map_value_compar

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e9f0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5ec80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec80.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bca9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca908.md#insn-00bca9a4) · [`00bca9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca908.md#insn-00bca9e4)
- 新版 [`00bcac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcab8c.md#insn-00bcac28) · [`00bcac68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcab8c.md#insn-00bcac68)

~~~diff
- 00bca9a4 ["INT_ADD", "register:40f0:8", ["const:bca9a4:8", "const:4:8"]]
- 00bca9a4 ["CALL", null, ["callee:00c59380:8"]]
+ 00bcac28 ["INT_ADD", "register:40f0:8", ["const:bcac28:8", "const:4:8"]]
+ 00bcac28 ["CALL", null, ["callee:00c59380:8"]]
- 00bca9a4 bytes d3390294
+ 00bcac28 bytes d6390294
- 00bca9e4 ["INT_ADD", "register:40f0:8", ["const:bca9e4:8", "const:4:8"]]
- 00bca9e4 ["CALL", null, ["callee:00c59380:8"]]
+ 00bcac68 ["INT_ADD", "register:40f0:8", ["const:bcac68:8", "const:4:8"]]
+ 00bcac68 ["CALL", null, ["callee:00c59380:8"]]
- 00bca9e4 bytes c3390294
+ 00bcac68 bytes c6390294
~~~


<a id="compare-dce73605eeb9cd1bb2909e8f30e5db58"></a>

### [`00bcaa28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaa28.md) → [`00bcacac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacac.md) FUN_00bcacac

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bca284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bca284.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e730.md)
- 新版 呼出元 1件 [`00bca508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bca508.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcaa3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaa28.md#insn-00bcaa3c)
- 新版 [`00bcacc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bca/00bcacac.md#insn-00bcacc0)

~~~diff
- 00bcaa3c ["INT_ADD", "register:40f0:8", ["const:bcaa3c:8", "const:4:8"]]
- 00bcaa3c ["CALL", null, ["callee:00c5e9c0:8"]]
+ 00bcacc0 ["INT_ADD", "register:40f0:8", ["const:bcacc0:8", "const:4:8"]]
+ 00bcacc0 ["CALL", null, ["callee:00c5e9c0:8"]]
- 00bcaa3c bytes 3d4f0294
+ 00bcacc0 bytes 404f0294
~~~


<a id="compare-3f02960d3589f4aca193320da2a75bdc"></a>

### [`00bcadb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcadb8.md) → [`00bcb03c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb03c.md) _ZN8firebase6FutureINS_13remote_config10ConfigInfoEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e9b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e9b0.md) · 呼出先 3件 [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5be90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be90.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 1件 [`00c5ec40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec40.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcadd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcadb8.md#insn-00bcadd8) · [`00bcadec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcadb8.md#insn-00bcadec) · [`00bcae00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcadb8.md#insn-00bcae00)
- 新版 [`00bcb05c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb03c.md#insn-00bcb05c) · [`00bcb070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb03c.md#insn-00bcb070) · [`00bcb084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb03c.md#insn-00bcb084)

~~~diff
- 00bcadd8 ["INT_ADD", "register:40f0:8", ["const:bcadd8:8", "const:4:8"]]
- 00bcadd8 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bcb05c ["INT_ADD", "register:40f0:8", ["const:bcb05c:8", "const:4:8"]]
+ 00bcb05c ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bcadd8 bytes ce430294
+ 00bcb05c bytes d1430294
- 00bcadec ["INT_ADD", "register:40f0:8", ["const:bcadec:8", "const:4:8"]]
- 00bcadec ["CALL", null, ["callee:00c5c130:8"]]
+ 00bcb070 ["INT_ADD", "register:40f0:8", ["const:bcb070:8", "const:4:8"]]
+ 00bcb070 ["CALL", null, ["callee:00c5c130:8"]]
- 00bcadec bytes 2d440294
+ 00bcb070 bytes 30440294
- 00bcae00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcae00 ["INT_ADD", "register:40f0:8", ["const:bcae00:8", "const:4:8"]]
- 00bcae00 ["CALLIND", null, ["register:0:8"]]
+ 00bcb084 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcb084 ["INT_ADD", "register:40f0:8", ["const:bcb084:8", "const:4:8"]]
+ 00bcb084 ["CALLIND", null, ["register:0:8"]]
- 00bcae00 bytes 00013fd6
+ 00bcb084 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c60c410e6bd94ed10f0b07c30109b2b"></a>

### [`00bcaf6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaf6c.md) → [`00bcb1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb1f0.md) _ZN8firebase6FutureIbEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e9c0.md) · 呼出先 3件 [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5be90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be90.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 1件 [`00c5ec50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec50.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcaf8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaf6c.md#insn-00bcaf8c) · [`00bcafa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaf6c.md#insn-00bcafa0) · [`00bcafb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bca/00bcaf6c.md#insn-00bcafb4)
- 新版 [`00bcb210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb1f0.md#insn-00bcb210) · [`00bcb224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb1f0.md#insn-00bcb224) · [`00bcb238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb1f0.md#insn-00bcb238)

~~~diff
- 00bcaf8c ["INT_ADD", "register:40f0:8", ["const:bcaf8c:8", "const:4:8"]]
- 00bcaf8c ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bcb210 ["INT_ADD", "register:40f0:8", ["const:bcb210:8", "const:4:8"]]
+ 00bcb210 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bcaf8c bytes 61430294
+ 00bcb210 bytes 64430294
- 00bcafa0 ["INT_ADD", "register:40f0:8", ["const:bcafa0:8", "const:4:8"]]
- 00bcafa0 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bcb224 ["INT_ADD", "register:40f0:8", ["const:bcb224:8", "const:4:8"]]
+ 00bcb224 ["CALL", null, ["callee:00c5c130:8"]]
- 00bcafa0 bytes c0430294
+ 00bcb224 bytes c3430294
- 00bcafb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcafb4 ["INT_ADD", "register:40f0:8", ["const:bcafb4:8", "const:4:8"]]
- 00bcafb4 ["CALLIND", null, ["register:0:8"]]
+ 00bcb238 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcb238 ["INT_ADD", "register:40f0:8", ["const:bcb238:8", "const:4:8"]]
+ 00bcb238 ["CALLIND", null, ["register:0:8"]]
- 00bcafb4 bytes 00013fd6
+ 00bcb238 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e783225ecef978fd15f8e26553ca10f5"></a>

### [`00bcb3b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb3b4.md) → [`00bcb638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb638.md) _ZN8firebase13remote_config32ConfigUpdateListenerRegistration6RemoveEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e710.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcb3d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb3b4.md#insn-00bcb3d4)
- 新版 [`00bcb658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb638.md#insn-00bcb658)

~~~diff
- 00bcb3d4 ["INT_ADD", "register:40f0:8", ["const:bcb3d4:8", "const:4:8"]]
- 00bcb3d4 ["CALL", null, ["callee:00c5e9a0:8"]]
+ 00bcb658 ["INT_ADD", "register:40f0:8", ["const:bcb658:8", "const:4:8"]]
+ 00bcb658 ["CALL", null, ["callee:00c5e9a0:8"]]
- 00bcb3d4 bytes cf4c0294
+ 00bcb658 bytes d24c0294
~~~


<a id="compare-e59b1a6b20c9f541be196f880a649c67"></a>

### [`00bcb3f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb3f8.md) → [`00bcb67c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb67c.md) _ZN8firebase13remote_config8internal40ConfigUpdateListenerRegistrationInternalC2EPNS1_20RemoteConfigInternalENSt6__ndk18functionIFvvEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e720.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5e9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9b0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcb42c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb3f8.md#insn-00bcb42c) · [`00bcb450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb3f8.md#insn-00bcb450)
- 新版 [`00bcb6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb67c.md#insn-00bcb6b0) · [`00bcb6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb67c.md#insn-00bcb6d4)

~~~diff
- 00bcb42c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcb42c ["INT_ADD", "register:40f0:8", ["const:bcb42c:8", "const:4:8"]]
- 00bcb42c ["CALLIND", null, ["register:0:8"]]
+ 00bcb6b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcb6b0 ["INT_ADD", "register:40f0:8", ["const:bcb6b0:8", "const:4:8"]]
+ 00bcb6b0 ["CALLIND", null, ["register:0:8"]]
- 00bcb42c bytes 00013fd6
+ 00bcb6b0 bytes 00013fd6
- 00bcb450 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcb450 ["INT_ADD", "register:40f0:8", ["const:bcb450:8", "const:4:8"]]
- 00bcb450 ["CALLIND", null, ["register:0:8"]]
+ 00bcb6d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcb6d4 ["INT_ADD", "register:40f0:8", ["const:bcb6d4:8", "const:4:8"]]
+ 00bcb6d4 ["CALLIND", null, ["register:0:8"]]
- 00bcb450 bytes 00013fd6
+ 00bcb6d4 bytes 00013fd6
~~~


<a id="compare-1bbda1f3b38e20ea6308e6c8587befd6"></a>

### [`00bcb464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb464.md) → [`00bcb6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb6e8.md) _ZN8firebase13remote_config8internal40ConfigUpdateListenerRegistrationInternalD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e730.md) · 呼出先 1件 [`00b621bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b621bc.md)
- 新版 呼出元 1件 [`00c5e9c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9c0.md) · 呼出先 1件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcb494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb464.md#insn-00bcb494) · [`00bcb4d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb464.md#insn-00bcb4d8)
- 新版 [`00bcb718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb6e8.md#insn-00bcb718) · [`00bcb75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb6e8.md#insn-00bcb75c)

~~~diff
- 00bcb494 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcb494 ["INT_ADD", "register:40f0:8", ["const:bcb494:8", "const:4:8"]]
- 00bcb494 ["CALLIND", null, ["register:0:8"]]
+ 00bcb718 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcb718 ["INT_ADD", "register:40f0:8", ["const:bcb718:8", "const:4:8"]]
+ 00bcb718 ["CALLIND", null, ["register:0:8"]]
- 00bcb494 bytes 00013fd6
+ 00bcb718 bytes 00013fd6
- 00bcb4d8 ["INT_ADD", "register:40f0:8", ["const:bcb4d8:8", "const:4:8"]]
- 00bcb4d8 ["CALL", null, ["callee:00b62440:8"]]
+ 00bcb75c ["INT_ADD", "register:40f0:8", ["const:bcb75c:8", "const:4:8"]]
+ 00bcb75c ["CALL", null, ["callee:00b62440:8"]]
- 00bcb4d8 bytes 395bfe97
+ 00bcb75c bytes 395bfe97
~~~


<a id="compare-0f343e49d1e825e55e046c39dfa6b9b0"></a>

### [`00bcb4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb4f0.md) → [`00bcb774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb774.md) _ZN8firebase13remote_config8internal40ConfigUpdateListenerRegistrationInternal6RemoveEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e710.md) · 呼出先 1件 [`00b621bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b62/00b621bc.md)
- 新版 呼出元 1件 [`00c5e9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9a0.md) · 呼出先 1件 [`00b62440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b62/00b62440.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcb52c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcb4f0.md#insn-00bcb52c)
- 新版 [`00bcb7b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcb774.md#insn-00bcb7b0)

~~~diff
- 00bcb52c ["INT_ADD", "register:40f0:8", ["const:bcb52c:8", "const:4:8"]]
- 00bcb52c ["CALL", null, ["callee:00b62440:8"]]
+ 00bcb7b0 ["INT_ADD", "register:40f0:8", ["const:bcb7b0:8", "const:4:8"]]
+ 00bcb7b0 ["CALL", null, ["callee:00b62440:8"]]
- 00bcb52c bytes 245bfe97
+ 00bcb7b0 bytes 245bfe97
~~~


<a id="compare-29bc08de7bb23a7fbb8a2e60f7413315"></a>

### [`00bcbd28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbd28.md) → [`00bcbfac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbfac.md) _ZN8firebase4auth8AuthDataD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eb50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb50.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baf0.md) [`00c5bb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb40.md) [`00c5bcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcf0.md) [`00c5ea40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea40.md)
- 新版 呼出元 1件 [`00c5ede0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ede0.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd80.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md) [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md) [`00c5ecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ecd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcbd38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbd28.md#insn-00bcbd38) · [`00bcbd54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbd28.md#insn-00bcbd54) · [`00bcbd64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbd28.md#insn-00bcbd64)
- 新版 [`00bcbfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbfac.md#insn-00bcbfbc) · [`00bcbfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbfac.md#insn-00bcbfd8) · [`00bcbfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcb/00bcbfac.md#insn-00bcbfe8)

~~~diff
- 00bcbd38 ["INT_ADD", "register:40f0:8", ["const:bcbd38:8", "const:4:8"]]
- 00bcbd38 ["CALL", null, ["callee:00c5ecd0:8"]]
+ 00bcbfbc ["INT_ADD", "register:40f0:8", ["const:bcbfbc:8", "const:4:8"]]
+ 00bcbfbc ["CALL", null, ["callee:00c5ecd0:8"]]
- 00bcbd38 bytes 424b0294
+ 00bcbfbc bytes 454b0294
- 00bcbd54 ["INT_ADD", "register:40f0:8", ["const:bcbd54:8", "const:4:8"]]
- 00bcbd54 ["CALL", null, ["callee:00c5eda0:8"]]
+ 00bcbfd8 ["INT_ADD", "register:40f0:8", ["const:bcbfd8:8", "const:4:8"]]
+ 00bcbfd8 ["CALL", null, ["callee:00c5eda0:8"]]
- 00bcbd54 bytes 6f4b0294
+ 00bcbfd8 bytes 724b0294
- 00bcbd64 ["INT_ADD", "register:40f0:8", ["const:bcbd64:8", "const:4:8"]]
- 00bcbd64 ["CALL", null, ["callee:00c5ed90:8"]]
+ 00bcbfe8 ["INT_ADD", "register:40f0:8", ["const:bcbfe8:8", "const:4:8"]]
+ 00bcbfe8 ["CALL", null, ["callee:00c5ed90:8"]]
- 00bcbd64 bytes 674b0294
+ 00bcbfe8 bytes 6a4b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e1da630af41d0fefe59125590a7613b"></a>

### [`00bcbe74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbe74.md) → [`00bcc0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc0f8.md) _ZN8firebase4auth4AuthD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ead0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ead0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ed60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcbe7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcb/00bcbe74.md#insn-00bcbe7c)
- 新版 [`00bcc100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc0f8.md#insn-00bcc100)

~~~diff
- 00bcbe7c ["INT_ADD", "register:40f0:8", ["const:bcbe7c:8", "const:4:8"]]
- 00bcbe7c ["CALL", null, ["callee:00c5ed60:8"]]
+ 00bcc100 ["INT_ADD", "register:40f0:8", ["const:bcc100:8", "const:4:8"]]
+ 00bcc100 ["CALL", null, ["callee:00c5ed60:8"]]
- 00bcbe7c bytes 154b0294
+ 00bcc100 bytes 184b0294
~~~


<a id="compare-35ee1b59b4d9acede8073554c9b3831d"></a>

### [`00bcc26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc26c.md) → [`00bcc4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc4f0.md) _ZN8firebase4auth4Auth23RemoveAuthStateListenerEPNS0_17AuthStateListenerE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb10.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5eda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eda0.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcc294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc26c.md#insn-00bcc294) · [`00bcc368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc26c.md#insn-00bcc368)
- 新版 [`00bcc518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc4f0.md#insn-00bcc518) · [`00bcc5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc4f0.md#insn-00bcc5ec)

~~~diff
- 00bcc294 ["INT_ADD", "register:40f0:8", ["const:bcc294:8", "const:4:8"]]
- 00bcc294 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcc518 ["INT_ADD", "register:40f0:8", ["const:bcc518:8", "const:4:8"]]
+ 00bcc518 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcc294 bytes 033e0294
+ 00bcc518 bytes 063e0294
- 00bcc368 ["INT_ADD", "register:40f0:8", ["const:bcc368:8", "const:4:8"]]
- 00bcc368 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bcc5ec ["INT_ADD", "register:40f0:8", ["const:bcc5ec:8", "const:4:8"]]
+ 00bcc5ec ["CALL", null, ["callee:00c5bd40:8"]]
- 00bcc368 bytes d23d0294
+ 00bcc5ec bytes d53d0294
~~~


<a id="compare-220b0518a2664ee2b79c4778f9d927ea"></a>

### [`00bcc380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc380.md) → [`00bcc604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc604.md) _ZN8firebase4auth4Auth21RemoveIdTokenListenerEPNS0_15IdTokenListenerE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb00.md) · 呼出先 3件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5eaa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eaa0.md)
- 新版 呼出元 1件 [`00c5ed90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed90.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ed30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcc3b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc380.md#insn-00bcc3b4) · [`00bcc488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc380.md#insn-00bcc488)
- 新版 [`00bcc638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc604.md#insn-00bcc638) · [`00bcc70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc604.md#insn-00bcc70c)

~~~diff
- 00bcc3b4 ["INT_ADD", "register:40f0:8", ["const:bcc3b4:8", "const:4:8"]]
- 00bcc3b4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcc638 ["INT_ADD", "register:40f0:8", ["const:bcc638:8", "const:4:8"]]
+ 00bcc638 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcc3b4 bytes bb3d0294
+ 00bcc638 bytes be3d0294
- 00bcc488 ["INT_ADD", "register:40f0:8", ["const:bcc488:8", "const:4:8"]]
- 00bcc488 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bcc70c ["INT_ADD", "register:40f0:8", ["const:bcc70c:8", "const:4:8"]]
+ 00bcc70c ["CALL", null, ["callee:00c5bd40:8"]]
- 00bcc488 bytes 8a3d0294
+ 00bcc70c bytes 8d3d0294
~~~


<a id="compare-d2d9eabcb2e01030ff09486e9531fcd1"></a>

### [`00bcc74c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc74c.md) → [`00bcc9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc9d0.md) _ZNSt6__ndk16vectorIPN8firebase4auth17AuthStateListenerENS_9allocatorIS4_EEEC2ERKS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eba0.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md)
- 新版 呼出元 1件 [`00c5ee30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ee30.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcc784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc74c.md#insn-00bcc784) · [`00bcc7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc74c.md#insn-00bcc7b0) · [`00bcc7d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc74c.md#insn-00bcc7d0)
- 新版 [`00bcca08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc9d0.md#insn-00bcca08) · [`00bcca34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc9d0.md#insn-00bcca34) · [`00bcca54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcc9d0.md#insn-00bcca54)

~~~diff
- 00bcc784 ["INT_ADD", "register:40f0:8", ["const:bcc784:8", "const:4:8"]]
- 00bcc784 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bcca08 ["INT_ADD", "register:40f0:8", ["const:bcca08:8", "const:4:8"]]
+ 00bcca08 ["CALL", null, ["callee:00c591c0:8"]]
- 00bcc784 bytes eb310294
+ 00bcca08 bytes ee310294
- 00bcc7b0 ["INT_ADD", "register:40f0:8", ["const:bcc7b0:8", "const:4:8"]]
- 00bcc7b0 ["CALL", null, ["callee:00c59330:8"]]
+ 00bcca34 ["INT_ADD", "register:40f0:8", ["const:bcca34:8", "const:4:8"]]
+ 00bcca34 ["CALL", null, ["callee:00c59330:8"]]
- 00bcc7b0 bytes 3c320294
+ 00bcca34 bytes 3f320294
- 00bcc7d0 ["INT_ADD", "register:40f0:8", ["const:bcc7d0:8", "const:4:8"]]
- 00bcc7d0 ["CALL", null, ["callee:00c5c040:8"]]
+ 00bcca54 ["INT_ADD", "register:40f0:8", ["const:bcca54:8", "const:4:8"]]
+ 00bcca54 ["CALL", null, ["callee:00c5c040:8"]]
- 00bcc7d0 bytes 783d0294
+ 00bcca54 bytes 7b3d0294
~~~


<a id="compare-a5156be416345ab5b77b2ead79d08850"></a>

### [`00bcc974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc974.md) → [`00bccbf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccbf8.md) _ZNSt6__ndk16vectorIPN8firebase4auth15IdTokenListenerENS_9allocatorIS4_EEEC2ERKS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb80.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md)
- 新版 呼出元 1件 [`00c5ee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ee10.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcc9ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc974.md#insn-00bcc9ac) · [`00bcc9d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc974.md#insn-00bcc9d8) · [`00bcc9f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcc974.md#insn-00bcc9f8)
- 新版 [`00bccc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccbf8.md#insn-00bccc30) · [`00bccc5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccbf8.md#insn-00bccc5c) · [`00bccc7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccbf8.md#insn-00bccc7c)

~~~diff
- 00bcc9ac ["INT_ADD", "register:40f0:8", ["const:bcc9ac:8", "const:4:8"]]
- 00bcc9ac ["CALL", null, ["callee:00c591c0:8"]]
+ 00bccc30 ["INT_ADD", "register:40f0:8", ["const:bccc30:8", "const:4:8"]]
+ 00bccc30 ["CALL", null, ["callee:00c591c0:8"]]
- 00bcc9ac bytes 61310294
+ 00bccc30 bytes 64310294
- 00bcc9d8 ["INT_ADD", "register:40f0:8", ["const:bcc9d8:8", "const:4:8"]]
- 00bcc9d8 ["CALL", null, ["callee:00c59330:8"]]
+ 00bccc5c ["INT_ADD", "register:40f0:8", ["const:bccc5c:8", "const:4:8"]]
+ 00bccc5c ["CALL", null, ["callee:00c59330:8"]]
- 00bcc9d8 bytes b2310294
+ 00bccc5c bytes b5310294
- 00bcc9f8 ["INT_ADD", "register:40f0:8", ["const:bcc9f8:8", "const:4:8"]]
- 00bcc9f8 ["CALL", null, ["callee:00c5c040:8"]]
+ 00bccc7c ["INT_ADD", "register:40f0:8", ["const:bccc7c:8", "const:4:8"]]
+ 00bccc7c ["CALL", null, ["callee:00c5c040:8"]]
- 00bcc9f8 bytes ee3c0294
+ 00bccc7c bytes f13c0294
~~~


<a id="compare-626d09da2ba5347074762de2eb0a9de8"></a>

### [`00bcca34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcca34.md) → [`00bcccb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcccb8.md) _ZNK8firebase4auth4Auth32FetchProvidersForEmailLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcca54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcca34.md#insn-00bcca54) · [`00bcca60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcca34.md#insn-00bcca60) · [`00bcca6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcca34.md#insn-00bcca6c)
- 新版 [`00bcccd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcccb8.md#insn-00bcccd8) · [`00bccce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcccb8.md#insn-00bccce4) · [`00bcccf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcccb8.md#insn-00bcccf0)

~~~diff
- 00bcca54 ["INT_ADD", "register:40f0:8", ["const:bcca54:8", "const:4:8"]]
- 00bcca54 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcccd8 ["INT_ADD", "register:40f0:8", ["const:bcccd8:8", "const:4:8"]]
+ 00bcccd8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcca54 bytes 133c0294
+ 00bcccd8 bytes 163c0294
- 00bcca60 ["INT_ADD", "register:40f0:8", ["const:bcca60:8", "const:4:8"]]
- 00bcca60 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bccce4 ["INT_ADD", "register:40f0:8", ["const:bccce4:8", "const:4:8"]]
+ 00bccce4 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bcca60 bytes 143c0294
+ 00bccce4 bytes 173c0294
- 00bcca6c ["INT_ADD", "register:40f0:8", ["const:bcca6c:8", "const:4:8"]]
- 00bcca6c ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bcccf0 ["INT_ADD", "register:40f0:8", ["const:bcccf0:8", "const:4:8"]]
+ 00bcccf0 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bcca6c bytes a93c0294
+ 00bcccf0 bytes ac3c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-02c23d7327801190df2729f4a2ae0a29"></a>

### [`00bccac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccac4.md) → [`00bccd48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccd48.md) _ZNK8firebase4auth4Auth32SendPasswordResetEmailLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bccae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccac4.md#insn-00bccae4) · [`00bccaf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccac4.md#insn-00bccaf0) · [`00bccafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccac4.md#insn-00bccafc)
- 新版 [`00bccd68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccd48.md#insn-00bccd68) · [`00bccd74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccd48.md#insn-00bccd74) · [`00bccd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccd48.md#insn-00bccd80)

~~~diff
- 00bccae4 ["INT_ADD", "register:40f0:8", ["const:bccae4:8", "const:4:8"]]
- 00bccae4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bccd68 ["INT_ADD", "register:40f0:8", ["const:bccd68:8", "const:4:8"]]
+ 00bccd68 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bccae4 bytes ef3b0294
+ 00bccd68 bytes f23b0294
- 00bccaf0 ["INT_ADD", "register:40f0:8", ["const:bccaf0:8", "const:4:8"]]
- 00bccaf0 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bccd74 ["INT_ADD", "register:40f0:8", ["const:bccd74:8", "const:4:8"]]
+ 00bccd74 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bccaf0 bytes f03b0294
+ 00bccd74 bytes f33b0294
- 00bccafc ["INT_ADD", "register:40f0:8", ["const:bccafc:8", "const:4:8"]]
- 00bccafc ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bccd80 ["INT_ADD", "register:40f0:8", ["const:bccd80:8", "const:4:8"]]
+ 00bccd80 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bccafc bytes 853c0294
+ 00bccd80 bytes 883c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fbc9ca78c06f538c389b2dc7f0391ab"></a>

### [`00bccb54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccb54.md) → [`00bccdd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccdd8.md) _ZNK8firebase4auth4Auth31SignInWithCustomTokenLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bccb74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccb54.md#insn-00bccb74) · [`00bccb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccb54.md#insn-00bccb80) · [`00bccb8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccb54.md#insn-00bccb8c)
- 新版 [`00bccdf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccdd8.md#insn-00bccdf8) · [`00bcce04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccdd8.md#insn-00bcce04) · [`00bcce10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccdd8.md#insn-00bcce10)

~~~diff
- 00bccb74 ["INT_ADD", "register:40f0:8", ["const:bccb74:8", "const:4:8"]]
- 00bccb74 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bccdf8 ["INT_ADD", "register:40f0:8", ["const:bccdf8:8", "const:4:8"]]
+ 00bccdf8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bccb74 bytes cb3b0294
+ 00bccdf8 bytes ce3b0294
- 00bccb80 ["INT_ADD", "register:40f0:8", ["const:bccb80:8", "const:4:8"]]
- 00bccb80 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bcce04 ["INT_ADD", "register:40f0:8", ["const:bcce04:8", "const:4:8"]]
+ 00bcce04 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bccb80 bytes cc3b0294
+ 00bcce04 bytes cf3b0294
- 00bccb8c ["INT_ADD", "register:40f0:8", ["const:bccb8c:8", "const:4:8"]]
- 00bccb8c ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bcce10 ["INT_ADD", "register:40f0:8", ["const:bcce10:8", "const:4:8"]]
+ 00bcce10 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bccb8c bytes 613c0294
+ 00bcce10 bytes 643c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c5b3ec8dabfc954701603dbe564ea93"></a>

### [`00bccbe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccbe4.md) → [`00bcce68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcce68.md) _ZNK8firebase4auth4Auth45SignInAndRetrieveDataWithCredentialLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bccc04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccbe4.md#insn-00bccc04) · [`00bccc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccbe4.md#insn-00bccc10) · [`00bccc1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccbe4.md#insn-00bccc1c)
- 新版 [`00bcce88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcce68.md#insn-00bcce88) · [`00bcce94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcce68.md#insn-00bcce94) · [`00bccea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bcce68.md#insn-00bccea0)

~~~diff
- 00bccc04 ["INT_ADD", "register:40f0:8", ["const:bccc04:8", "const:4:8"]]
- 00bccc04 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcce88 ["INT_ADD", "register:40f0:8", ["const:bcce88:8", "const:4:8"]]
+ 00bcce88 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bccc04 bytes a73b0294
+ 00bcce88 bytes aa3b0294
- 00bccc10 ["INT_ADD", "register:40f0:8", ["const:bccc10:8", "const:4:8"]]
- 00bccc10 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bcce94 ["INT_ADD", "register:40f0:8", ["const:bcce94:8", "const:4:8"]]
+ 00bcce94 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bccc10 bytes a83b0294
+ 00bcce94 bytes ab3b0294
- 00bccc1c ["INT_ADD", "register:40f0:8", ["const:bccc1c:8", "const:4:8"]]
- 00bccc1c ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bccea0 ["INT_ADD", "register:40f0:8", ["const:bccea0:8", "const:4:8"]]
+ 00bccea0 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bccc1c bytes 3d3c0294
+ 00bccea0 bytes 403c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-675d54e5623fe611a5559467ce0cd199"></a>

### [`00bccc74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccc74.md) → [`00bccef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccef8.md) _ZNK8firebase4auth4Auth27SignInAnonymouslyLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bccc94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccc74.md#insn-00bccc94) · [`00bccca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccc74.md#insn-00bccca0) · [`00bcccac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccc74.md#insn-00bcccac)
- 新版 [`00bccf18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccef8.md#insn-00bccf18) · [`00bccf24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccef8.md#insn-00bccf24) · [`00bccf30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccef8.md#insn-00bccf30)

~~~diff
- 00bccc94 ["INT_ADD", "register:40f0:8", ["const:bccc94:8", "const:4:8"]]
- 00bccc94 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bccf18 ["INT_ADD", "register:40f0:8", ["const:bccf18:8", "const:4:8"]]
+ 00bccf18 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bccc94 bytes 833b0294
+ 00bccf18 bytes 863b0294
- 00bccca0 ["INT_ADD", "register:40f0:8", ["const:bccca0:8", "const:4:8"]]
- 00bccca0 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bccf24 ["INT_ADD", "register:40f0:8", ["const:bccf24:8", "const:4:8"]]
+ 00bccf24 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bccca0 bytes 843b0294
+ 00bccf24 bytes 873b0294
- 00bcccac ["INT_ADD", "register:40f0:8", ["const:bcccac:8", "const:4:8"]]
- 00bcccac ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bccf30 ["INT_ADD", "register:40f0:8", ["const:bccf30:8", "const:4:8"]]
+ 00bccf30 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bcccac bytes 193c0294
+ 00bccf30 bytes 1c3c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-922c223238af10c5fc3dd7e2f6c05815"></a>

### [`00bccd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccd04.md) → [`00bccf88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccf88.md) _ZNK8firebase4auth4Auth36SignInWithEmailAndPasswordLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bccd24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccd04.md#insn-00bccd24) · [`00bccd30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccd04.md#insn-00bccd30) · [`00bccd3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccd04.md#insn-00bccd3c)
- 新版 [`00bccfa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccf88.md#insn-00bccfa8) · [`00bccfb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccf88.md#insn-00bccfb4) · [`00bccfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcc/00bccf88.md#insn-00bccfc0)

~~~diff
- 00bccd24 ["INT_ADD", "register:40f0:8", ["const:bccd24:8", "const:4:8"]]
- 00bccd24 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bccfa8 ["INT_ADD", "register:40f0:8", ["const:bccfa8:8", "const:4:8"]]
+ 00bccfa8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bccd24 bytes 5f3b0294
+ 00bccfa8 bytes 623b0294
- 00bccd30 ["INT_ADD", "register:40f0:8", ["const:bccd30:8", "const:4:8"]]
- 00bccd30 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bccfb4 ["INT_ADD", "register:40f0:8", ["const:bccfb4:8", "const:4:8"]]
+ 00bccfb4 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bccd30 bytes 603b0294
+ 00bccfb4 bytes 633b0294
- 00bccd3c ["INT_ADD", "register:40f0:8", ["const:bccd3c:8", "const:4:8"]]
- 00bccd3c ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bccfc0 ["INT_ADD", "register:40f0:8", ["const:bccfc0:8", "const:4:8"]]
+ 00bccfc0 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bccd3c bytes f53b0294
+ 00bccfc0 bytes f83b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93a8b6fd433f524d2e6adf75f5608011"></a>

### [`00bccd94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccd94.md) → [`00bcd018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd018.md) _ZNK8firebase4auth4Auth40CreateUserWithEmailAndPasswordLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bccdb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccd94.md#insn-00bccdb4) · [`00bccdc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccd94.md#insn-00bccdc0) · [`00bccdcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bccd94.md#insn-00bccdcc)
- 新版 [`00bcd038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd018.md#insn-00bcd038) · [`00bcd044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd018.md#insn-00bcd044) · [`00bcd050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd018.md#insn-00bcd050)

~~~diff
- 00bccdb4 ["INT_ADD", "register:40f0:8", ["const:bccdb4:8", "const:4:8"]]
- 00bccdb4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcd038 ["INT_ADD", "register:40f0:8", ["const:bcd038:8", "const:4:8"]]
+ 00bcd038 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bccdb4 bytes 3b3b0294
+ 00bcd038 bytes 3e3b0294
- 00bccdc0 ["INT_ADD", "register:40f0:8", ["const:bccdc0:8", "const:4:8"]]
- 00bccdc0 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bcd044 ["INT_ADD", "register:40f0:8", ["const:bcd044:8", "const:4:8"]]
+ 00bcd044 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bccdc0 bytes 3c3b0294
+ 00bcd044 bytes 3f3b0294
- 00bccdcc ["INT_ADD", "register:40f0:8", ["const:bccdcc:8", "const:4:8"]]
- 00bccdcc ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bcd050 ["INT_ADD", "register:40f0:8", ["const:bcd050:8", "const:4:8"]]
+ 00bcd050 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bccdcc bytes d13b0294
+ 00bcd050 bytes d43b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-801d881878d2c3e929121b111a634390"></a>

### [`00bcce74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcce74.md) → [`00bcd0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd0f8.md) _ZNSt6__ndk16__treeINS_12__value_typeIPN8firebase3AppEPNS2_4auth4AuthEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1EEENS_9allocatorIS8_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb60.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5eb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eb60.md)
- 新版 呼出元 1件 [`00c5edf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5edf0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5edf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5edf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcce90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcce74.md#insn-00bcce90) · [`00bcce9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcc/00bcce74.md#insn-00bcce9c)
- 新版 [`00bcd114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd0f8.md#insn-00bcd114) · [`00bcd120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd0f8.md#insn-00bcd120)

~~~diff
- 00bcce90 ["INT_ADD", "register:40f0:8", ["const:bcce90:8", "const:4:8"]]
- 00bcce90 ["CALL", null, ["callee:00c5edf0:8"]]
+ 00bcd114 ["INT_ADD", "register:40f0:8", ["const:bcd114:8", "const:4:8"]]
+ 00bcd114 ["CALL", null, ["callee:00c5edf0:8"]]
- 00bcce90 bytes 34470294
+ 00bcd114 bytes 37470294
- 00bcce9c ["INT_ADD", "register:40f0:8", ["const:bcce9c:8", "const:4:8"]]
- 00bcce9c ["CALL", null, ["callee:00c5edf0:8"]]
+ 00bcd120 ["INT_ADD", "register:40f0:8", ["const:bcd120:8", "const:4:8"]]
+ 00bcd120 ["CALL", null, ["callee:00c5edf0:8"]]
- 00bcce9c bytes 31470294
+ 00bcd120 bytes 34470294
~~~


<a id="compare-b7d7aeb16398f8c731bfb8e13239be55"></a>

### [`00bcd260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd260.md) → [`00bcd4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd4e4.md) _ZN8firebase4auth14ClearUserInfosEPNS0_8AuthDataE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ea40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea40.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5ecd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ecd0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcd2bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd260.md#insn-00bcd2bc)
- 新版 [`00bcd540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd4e4.md#insn-00bcd540)

~~~diff
- 00bcd2bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bcd2bc ["INT_ADD", "register:40f0:8", ["const:bcd2bc:8", "const:4:8"]]
- 00bcd2bc ["CALLIND", null, ["register:0:8"]]
+ 00bcd540 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bcd540 ["INT_ADD", "register:40f0:8", ["const:bcd540:8", "const:4:8"]]
+ 00bcd540 ["CALLIND", null, ["register:0:8"]]
- 00bcd2bc bytes 00013fd6
+ 00bcd540 bytes 00013fd6
~~~


<a id="compare-6ea4ad1e52db78e971a5746735560054"></a>

### [`00bcd334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd334.md) → [`00bcd5b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5b8.md) _ZNK8firebase4auth4UsereqERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5bd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcd344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd334.md#insn-00bcd344) · [`00bcd350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd334.md#insn-00bcd350)
- 新版 [`00bcd5c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5b8.md#insn-00bcd5c8) · [`00bcd5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5b8.md#insn-00bcd5d4)

~~~diff
- 00bcd344 ["INT_ADD", "register:40f0:8", ["const:bcd344:8", "const:4:8"]]
- 00bcd344 ["CALL", null, ["callee:00c5bd90:8"]]
+ 00bcd5c8 ["INT_ADD", "register:40f0:8", ["const:bcd5c8:8", "const:4:8"]]
+ 00bcd5c8 ["CALL", null, ["callee:00c5bd90:8"]]
- 00bcd344 bytes ef390294
+ 00bcd5c8 bytes f2390294
- 00bcd350 ["INT_ADD", "register:40f0:8", ["const:bcd350:8", "const:4:8"]]
- 00bcd350 ["CALL", null, ["callee:00c5bd90:8"]]
+ 00bcd5d4 ["INT_ADD", "register:40f0:8", ["const:bcd5d4:8", "const:4:8"]]
+ 00bcd5d4 ["CALL", null, ["callee:00c5bd90:8"]]
- 00bcd350 bytes ec390294
+ 00bcd5d4 bytes ef390294
~~~


<a id="compare-800728b5bccd363aa863cefe1f419598"></a>

### [`00bcd368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd368.md) → [`00bcd5ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5ec.md) _ZNK8firebase4auth4UserneERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5bb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5bd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcd378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd368.md#insn-00bcd378) · [`00bcd384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcd/00bcd368.md#insn-00bcd384)
- 新版 [`00bcd5fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5ec.md#insn-00bcd5fc) · [`00bcd608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcd/00bcd5ec.md#insn-00bcd608)

~~~diff
- 00bcd378 ["INT_ADD", "register:40f0:8", ["const:bcd378:8", "const:4:8"]]
- 00bcd378 ["CALL", null, ["callee:00c5bd90:8"]]
+ 00bcd5fc ["INT_ADD", "register:40f0:8", ["const:bcd5fc:8", "const:4:8"]]
+ 00bcd5fc ["CALL", null, ["callee:00c5bd90:8"]]
- 00bcd378 bytes e2390294
+ 00bcd5fc bytes e5390294
- 00bcd384 ["INT_ADD", "register:40f0:8", ["const:bcd384:8", "const:4:8"]]
- 00bcd384 ["CALL", null, ["callee:00c5bd90:8"]]
+ 00bcd608 ["INT_ADD", "register:40f0:8", ["const:bcd608:8", "const:4:8"]]
+ 00bcd608 ["CALL", null, ["callee:00c5bd90:8"]]
- 00bcd384 bytes df390294
+ 00bcd608 bytes e2390294
~~~


<a id="compare-c77a89dec6b1aae95988403bae2aabc1"></a>

### [`00bcebd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcebd4.md) → [`00bcee58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcee58.md) _ZN8firebase4auth45JniAuthStateListener_nativeOnAuthStateChangedEP7_JNIEnvP8_jobjectl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5eab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eab0.md) [`00c5ecd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ecd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ed40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed40.md) [`00c5ef60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcebe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcebd4.md#insn-00bcebe8)
- 新版 [`00bcee6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcee58.md#insn-00bcee6c)

~~~diff
- 00bcebe8 ["INT_ADD", "register:40f0:8", ["const:bcebe8:8", "const:4:8"]]
- 00bcebe8 ["CALL", null, ["callee:00c5ef60:8"]]
+ 00bcee6c ["INT_ADD", "register:40f0:8", ["const:bcee6c:8", "const:4:8"]]
+ 00bcee6c ["CALL", null, ["callee:00c5ef60:8"]]
- 00bcebe8 bytes 3a400294
+ 00bcee6c bytes 3d400294
~~~


<a id="compare-fe2769983ad28777da6c07e017747f17"></a>

### [`00bcebfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcebfc.md) → [`00bcee80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcee80.md) _ZN8firebase4auth41JniIdTokenListener_nativeOnIdTokenChangedEP7_JNIEnvP8_jobjectl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5ea90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea90.md) [`00c5ecd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ecd0.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ed20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ed20.md) [`00c5ef60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcec14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcebfc.md#insn-00bcec14) · [`00bcec20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcebfc.md#insn-00bcec20) · [`00bcec28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcebfc.md#insn-00bcec28)
- 新版 [`00bcee98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcee80.md#insn-00bcee98) · [`00bceea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcee80.md#insn-00bceea4) · [`00bceeac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bcee80.md#insn-00bceeac)

~~~diff
- 00bcec14 ["INT_ADD", "register:40f0:8", ["const:bcec14:8", "const:4:8"]]
- 00bcec14 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bcee98 ["INT_ADD", "register:40f0:8", ["const:bcee98:8", "const:4:8"]]
+ 00bcee98 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bcec14 bytes a3330294
+ 00bcee98 bytes a6330294
- 00bcec20 ["INT_ADD", "register:40f0:8", ["const:bcec20:8", "const:4:8"]]
- 00bcec20 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bceea4 ["INT_ADD", "register:40f0:8", ["const:bceea4:8", "const:4:8"]]
+ 00bceea4 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bcec20 bytes a4330294
+ 00bceea4 bytes a7330294
- 00bcec28 ["INT_ADD", "register:40f0:8", ["const:bcec28:8", "const:4:8"]]
- 00bcec28 ["CALL", null, ["callee:00c5ef60:8"]]
+ 00bceeac ["INT_ADD", "register:40f0:8", ["const:bceeac:8", "const:4:8"]]
+ 00bceeac ["CALL", null, ["callee:00c5ef60:8"]]
- 00bcec28 bytes 2a400294
+ 00bceeac bytes 2d400294
~~~


<a id="compare-2a7bfe11acd3e596389008eba92c74f0"></a>

### [`00bcee40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcee40.md) → [`00bcf0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf0c4.md) _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_4Auth20FetchProvidersResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFut

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ed80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed80.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5ec70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec70.md)
- 新版 呼出元 1件 [`00c5f010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f010.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5ef00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcee74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcee40.md#insn-00bcee74) · [`00bcee88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcee40.md#insn-00bcee88) · [`00bceeb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcee40.md#insn-00bceeb4)
- 新版 [`00bcf0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf0c4.md#insn-00bcf0f8) · [`00bcf10c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf0c4.md#insn-00bcf10c) · [`00bcf138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf0c4.md#insn-00bcf138)

~~~diff
- 00bcee74 ["INT_ADD", "register:40f0:8", ["const:bcee74:8", "const:4:8"]]
- 00bcee74 ["CALL", null, ["callee:00c5f040:8"]]
+ 00bcf0f8 ["INT_ADD", "register:40f0:8", ["const:bcf0f8:8", "const:4:8"]]
+ 00bcf0f8 ["CALL", null, ["callee:00c5f040:8"]]
- 00bcee74 bytes cf3f0294
+ 00bcf0f8 bytes d23f0294
- 00bcee88 ["INT_ADD", "register:40f0:8", ["const:bcee88:8", "const:4:8"]]
- 00bcee88 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bcf10c ["INT_ADD", "register:40f0:8", ["const:bcf10c:8", "const:4:8"]]
+ 00bcf10c ["CALL", null, ["callee:00c5c130:8"]]
- 00bcee88 bytes 06340294
+ 00bcf10c bytes 09340294
- 00bceeb4 ["INT_ADD", "register:40f0:8", ["const:bceeb4:8", "const:4:8"]]
- 00bceeb4 ["CALL", null, ["callee:00c5ef00:8"]]
+ 00bcf138 ["INT_ADD", "register:40f0:8", ["const:bcf138:8", "const:4:8"]]
+ 00bcf138 ["CALL", null, ["callee:00c5ef00:8"]]
- 00bceeb4 bytes 6f3f0294
+ 00bcf138 bytes 723f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7de63251d861eb59e73af500b4a2dea6"></a>

### [`00bcf468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf468.md) → [`00bcf6ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf6ec.md) _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_10AuthResultEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ed70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed70.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5ec60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec60.md)
- 新版 呼出元 1件 [`00c5f000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f000.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5eef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eef0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcf49c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf468.md#insn-00bcf49c) · [`00bcf4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf468.md#insn-00bcf4b0) · [`00bcf4dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf468.md#insn-00bcf4dc)
- 新版 [`00bcf720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf6ec.md#insn-00bcf720) · [`00bcf734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf6ec.md#insn-00bcf734) · [`00bcf760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf6ec.md#insn-00bcf760)

~~~diff
- 00bcf49c ["INT_ADD", "register:40f0:8", ["const:bcf49c:8", "const:4:8"]]
- 00bcf49c ["CALL", null, ["callee:00c5f040:8"]]
+ 00bcf720 ["INT_ADD", "register:40f0:8", ["const:bcf720:8", "const:4:8"]]
+ 00bcf720 ["CALL", null, ["callee:00c5f040:8"]]
- 00bcf49c bytes 453e0294
+ 00bcf720 bytes 483e0294
- 00bcf4b0 ["INT_ADD", "register:40f0:8", ["const:bcf4b0:8", "const:4:8"]]
- 00bcf4b0 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bcf734 ["INT_ADD", "register:40f0:8", ["const:bcf734:8", "const:4:8"]]
+ 00bcf734 ["CALL", null, ["callee:00c5c130:8"]]
- 00bcf4b0 bytes 7c320294
+ 00bcf734 bytes 7f320294
- 00bcf4dc ["INT_ADD", "register:40f0:8", ["const:bcf4dc:8", "const:4:8"]]
- 00bcf4dc ["CALL", null, ["callee:00c5eef0:8"]]
+ 00bcf760 ["INT_ADD", "register:40f0:8", ["const:bcf760:8", "const:4:8"]]
+ 00bcf760 ["CALL", null, ["callee:00c5eef0:8"]]
- 00bcf4dc bytes e13d0294
+ 00bcf760 bytes e43d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5d8cd00f629e05acb6ba6d7c001b3f8"></a>

### [`00bcf81c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf81c.md) → [`00bcfaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfaa0.md) _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINS0_4UserEEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ed90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed90.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5ec80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec80.md)
- 新版 呼出元 1件 [`00c5f020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f020.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5ef10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bcf850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf81c.md#insn-00bcf850) · [`00bcf864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf81c.md#insn-00bcf864) · [`00bcf890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf81c.md#insn-00bcf890)
- 新版 [`00bcfad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfaa0.md#insn-00bcfad4) · [`00bcfae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfaa0.md#insn-00bcfae8) · [`00bcfb14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfaa0.md#insn-00bcfb14)

~~~diff
- 00bcf850 ["INT_ADD", "register:40f0:8", ["const:bcf850:8", "const:4:8"]]
- 00bcf850 ["CALL", null, ["callee:00c5f040:8"]]
+ 00bcfad4 ["INT_ADD", "register:40f0:8", ["const:bcfad4:8", "const:4:8"]]
+ 00bcfad4 ["CALL", null, ["callee:00c5f040:8"]]
- 00bcf850 bytes 583d0294
+ 00bcfad4 bytes 5b3d0294
- 00bcf864 ["INT_ADD", "register:40f0:8", ["const:bcf864:8", "const:4:8"]]
- 00bcf864 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bcfae8 ["INT_ADD", "register:40f0:8", ["const:bcfae8:8", "const:4:8"]]
+ 00bcfae8 ["CALL", null, ["callee:00c5c130:8"]]
- 00bcf864 bytes 8f310294
+ 00bcfae8 bytes 92310294
- 00bcf890 ["INT_ADD", "register:40f0:8", ["const:bcf890:8", "const:4:8"]]
- 00bcf890 ["CALL", null, ["callee:00c5ef10:8"]]
+ 00bcfb14 ["INT_ADD", "register:40f0:8", ["const:bcfb14:8", "const:4:8"]]
+ 00bcfb14 ["CALL", null, ["callee:00c5ef10:8"]]
- 00bcf890 bytes fc3c0294
+ 00bcfb14 bytes ff3c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-385a7cfa7d06653c6694a758d77252aa"></a>

### [`00bd078c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd078c.md) → [`00bd0a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0a10.md) _ZN8firebase4auth29CheckAndCompleteFutureOnErrorIvEEbP7_JNIEnvPNS_26ReferenceCountedFutureImplERKNS_16SafeFutureHandleIT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eda0.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5be40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be40.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 1件 [`00c5f030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f030.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c0d0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd07c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd078c.md#insn-00bd07c0) · [`00bd07d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd078c.md#insn-00bd07d4) · [`00bd0800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd078c.md#insn-00bd0800)
- 新版 [`00bd0a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0a10.md#insn-00bd0a44) · [`00bd0a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0a10.md#insn-00bd0a58) · [`00bd0a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0a10.md#insn-00bd0a84)

~~~diff
- 00bd07c0 ["INT_ADD", "register:40f0:8", ["const:bd07c0:8", "const:4:8"]]
- 00bd07c0 ["CALL", null, ["callee:00c5f040:8"]]
+ 00bd0a44 ["INT_ADD", "register:40f0:8", ["const:bd0a44:8", "const:4:8"]]
+ 00bd0a44 ["CALL", null, ["callee:00c5f040:8"]]
- 00bd07c0 bytes 7c390294
+ 00bd0a44 bytes 7f390294
- 00bd07d4 ["INT_ADD", "register:40f0:8", ["const:bd07d4:8", "const:4:8"]]
- 00bd07d4 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bd0a58 ["INT_ADD", "register:40f0:8", ["const:bd0a58:8", "const:4:8"]]
+ 00bd0a58 ["CALL", null, ["callee:00c5c130:8"]]
- 00bd07d4 bytes b32d0294
+ 00bd0a58 bytes b62d0294
- 00bd0800 ["INT_ADD", "register:40f0:8", ["const:bd0800:8", "const:4:8"]]
- 00bd0800 ["CALL", null, ["callee:00c5c0d0:8"]]
+ 00bd0a84 ["INT_ADD", "register:40f0:8", ["const:bd0a84:8", "const:4:8"]]
+ 00bd0a84 ["CALL", null, ["callee:00c5c0d0:8"]]
- 00bd0800 bytes 902d0294
+ 00bd0a84 bytes 932d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c83c89cf1b1a535d93a2186cb00770f"></a>

### [`00bd0930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0930.md) → [`00bd0bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0bb4.md) _ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth4Auth20FetchProvidersResultEEEvPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bcec40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcec40.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00bceec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bceec4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd0980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0930.md#insn-00bd0980) · [`00bd099c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0930.md#insn-00bd099c)
- 新版 [`00bd0c04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0bb4.md#insn-00bd0c04) · [`00bd0c20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0bb4.md#insn-00bd0c20)

~~~diff
- 00bd0980 ["INT_ADD", "register:40f0:8", ["const:bd0980:8", "const:4:8"]]
- 00bd0980 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bd0c04 ["INT_ADD", "register:40f0:8", ["const:bd0c04:8", "const:4:8"]]
+ 00bd0c04 ["CALL", null, ["callee:00c591e0:8"]]
- 00bd0980 bytes 74210294
+ 00bd0c04 bytes 77210294
- 00bd099c ["INT_ADD", "register:40f0:8", ["const:bd099c:8", "const:4:8"]]
- 00bd099c ["CALL", null, ["callee:00c591e0:8"]]
+ 00bd0c20 ["INT_ADD", "register:40f0:8", ["const:bd0c20:8", "const:4:8"]]
+ 00bd0c20 ["CALL", null, ["callee:00c591e0:8"]]
- 00bd099c bytes 6d210294
+ 00bd0c20 bytes 70210294
~~~


<a id="compare-92aa4c815b0e7d19c803c35b3da96cb9"></a>

### [`00bd0abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0abc.md) → [`00bd0d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0d40.md) _ZN8firebase4auth14FutureCallbackINS0_4Auth20FetchProvidersResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bcec40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bce/00bcec40.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5ec40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec40.md)
- 新版 呼出元 1件 [`00bceec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bce/00bceec4.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5eed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eed0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd0af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0abc.md#insn-00bd0af4) · [`00bd0b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0abc.md#insn-00bd0b0c) · [`00bd0b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0abc.md#insn-00bd0b34)
- 新版 [`00bd0d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0d40.md#insn-00bd0d78) · [`00bd0d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0d40.md#insn-00bd0d90) · [`00bd0db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0d40.md#insn-00bd0db8)

~~~diff
- 00bd0af4 ["INT_ADD", "register:40f0:8", ["const:bd0af4:8", "const:4:8"]]
- 00bd0af4 ["CALL", null, ["callee:00c5f050:8"]]
+ 00bd0d78 ["INT_ADD", "register:40f0:8", ["const:bd0d78:8", "const:4:8"]]
+ 00bd0d78 ["CALL", null, ["callee:00c5f050:8"]]
- 00bd0af4 bytes b3380294
+ 00bd0d78 bytes b6380294
- 00bd0b0c ["INT_ADD", "register:40f0:8", ["const:bd0b0c:8", "const:4:8"]]
- 00bd0b0c ["CALL", null, ["callee:00c5c130:8"]]
+ 00bd0d90 ["INT_ADD", "register:40f0:8", ["const:bd0d90:8", "const:4:8"]]
+ 00bd0d90 ["CALL", null, ["callee:00c5c130:8"]]
- 00bd0b0c bytes e52c0294
+ 00bd0d90 bytes e82c0294
- 00bd0b34 ["INT_ADD", "register:40f0:8", ["const:bd0b34:8", "const:4:8"]]
- 00bd0b34 ["CALL", null, ["callee:00c5eed0:8"]]
+ 00bd0db8 ["INT_ADD", "register:40f0:8", ["const:bd0db8:8", "const:4:8"]]
+ 00bd0db8 ["CALL", null, ["callee:00c5eed0:8"]]
- 00bd0b34 bytes 43380294
+ 00bd0db8 bytes 46380294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8c17a6835f5da915db8cd8a1afa391d6"></a>

### [`00bd0cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0cc8.md) → [`00bd0f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0f4c.md) _ZN8firebase6FutureINS_4auth4Auth20FetchProvidersResultEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ede0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ede0.md) · 呼出先 3件 [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5be90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be90.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 1件 [`00c5f070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f070.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd0ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0cc8.md#insn-00bd0ce8) · [`00bd0cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0cc8.md#insn-00bd0cfc) · [`00bd0d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0cc8.md#insn-00bd0d10)
- 新版 [`00bd0f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0f4c.md#insn-00bd0f6c) · [`00bd0f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0f4c.md#insn-00bd0f80) · [`00bd0f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0f4c.md#insn-00bd0f94)

~~~diff
- 00bd0ce8 ["INT_ADD", "register:40f0:8", ["const:bd0ce8:8", "const:4:8"]]
- 00bd0ce8 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bd0f6c ["INT_ADD", "register:40f0:8", ["const:bd0f6c:8", "const:4:8"]]
+ 00bd0f6c ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bd0ce8 bytes 0a2c0294
+ 00bd0f6c bytes 0d2c0294
- 00bd0cfc ["INT_ADD", "register:40f0:8", ["const:bd0cfc:8", "const:4:8"]]
- 00bd0cfc ["CALL", null, ["callee:00c5c130:8"]]
+ 00bd0f80 ["INT_ADD", "register:40f0:8", ["const:bd0f80:8", "const:4:8"]]
+ 00bd0f80 ["CALL", null, ["callee:00c5c130:8"]]
- 00bd0cfc bytes 692c0294
+ 00bd0f80 bytes 6c2c0294
- 00bd0d10 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd0d10 ["INT_ADD", "register:40f0:8", ["const:bd0d10:8", "const:4:8"]]
- 00bd0d10 ["CALLIND", null, ["register:0:8"]]
+ 00bd0f94 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd0f94 ["INT_ADD", "register:40f0:8", ["const:bd0f94:8", "const:4:8"]]
+ 00bd0f94 ["CALLIND", null, ["register:0:8"]]
- 00bd0d10 bytes 00013fd6
+ 00bd0f94 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1573565737e5398e7831098c09a6b3ab"></a>

### [`00bd0d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0d68.md) → [`00bd0fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0fec.md) _ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10AuthResultEEEvPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bcf31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf31c.md) [`00bdcbfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdcbfc.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5ba90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5ba90.md) [`00c5baf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baf0.md) [`00c5cec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cec0.md)
- 新版 呼出元 2件 [`00bcf5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf5a0.md) [`00bdce80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdce80.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd20.md) [`00c5bd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd80.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd0d80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0d68.md#insn-00bd0d80) · [`00bd0d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0d68.md#insn-00bd0d88) · [`00bd0d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0d68.md#insn-00bd0d90)
- 新版 [`00bd1004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0fec.md#insn-00bd1004) · [`00bd100c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0fec.md#insn-00bd100c) · [`00bd1014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd0fec.md#insn-00bd1014)

~~~diff
- 00bd0d80 ["INT_ADD", "register:40f0:8", ["const:bd0d80:8", "const:4:8"]]
- 00bd0d80 ["CALL", null, ["callee:00c5bd80:8"]]
+ 00bd1004 ["INT_ADD", "register:40f0:8", ["const:bd1004:8", "const:4:8"]]
+ 00bd1004 ["CALL", null, ["callee:00c5bd80:8"]]
- 00bd0d80 bytes 5c2b0294
+ 00bd1004 bytes 5f2b0294
- 00bd0d88 ["INT_ADD", "register:40f0:8", ["const:bd0d88:8", "const:4:8"]]
- 00bd0d88 ["CALL", null, ["callee:00c5bd20:8"]]
+ 00bd100c ["INT_ADD", "register:40f0:8", ["const:bd100c:8", "const:4:8"]]
+ 00bd100c ["CALL", null, ["callee:00c5bd20:8"]]
- 00bd0d88 bytes 422b0294
+ 00bd100c bytes 452b0294
- 00bd0d90 ["INT_ADD", "register:40f0:8", ["const:bd0d90:8", "const:4:8"]]
- 00bd0d90 ["CALL", null, ["callee:00c5bd20:8"]]
+ 00bd1014 ["INT_ADD", "register:40f0:8", ["const:bd1014:8", "const:4:8"]]
+ 00bd1014 ["CALL", null, ["callee:00c5bd20:8"]]
- 00bd0d90 bytes 402b0294
+ 00bd1014 bytes 432b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b6cbaed2750d9e7c2b3250c71dd75a20"></a>

### [`00bd0dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0dd4.md) → [`00bd1058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1058.md) _ZN8firebase4auth14FutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`00bcf158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf158.md) [`00bcf920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf920.md) [`00bcfb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfb90.md) [`00bcfd1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcfd1c.md) [`00bcffa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcffa8.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5ec30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec30.md)
- 新版 呼出元 8件 [`00bcf3dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf3dc.md) [`00bcfba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfba4.md) [`00bcfe14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcfe14.md) [`00bcffa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcffa0.md) [`00bd022c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd022c.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5eec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd0e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0dd4.md#insn-00bd0e0c) · [`00bd0e24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0dd4.md#insn-00bd0e24) · [`00bd0e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0dd4.md#insn-00bd0e4c)
- 新版 [`00bd1090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1058.md#insn-00bd1090) · [`00bd10a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1058.md#insn-00bd10a8) · [`00bd10d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1058.md#insn-00bd10d0)

~~~diff
- 00bd0e0c ["INT_ADD", "register:40f0:8", ["const:bd0e0c:8", "const:4:8"]]
- 00bd0e0c ["CALL", null, ["callee:00c5f050:8"]]
+ 00bd1090 ["INT_ADD", "register:40f0:8", ["const:bd1090:8", "const:4:8"]]
+ 00bd1090 ["CALL", null, ["callee:00c5f050:8"]]
- 00bd0e0c bytes ed370294
+ 00bd1090 bytes f0370294
- 00bd0e24 ["INT_ADD", "register:40f0:8", ["const:bd0e24:8", "const:4:8"]]
- 00bd0e24 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bd10a8 ["INT_ADD", "register:40f0:8", ["const:bd10a8:8", "const:4:8"]]
+ 00bd10a8 ["CALL", null, ["callee:00c5c130:8"]]
- 00bd0e24 bytes 1f2c0294
+ 00bd10a8 bytes 222c0294
- 00bd0e4c ["INT_ADD", "register:40f0:8", ["const:bd0e4c:8", "const:4:8"]]
- 00bd0e4c ["CALL", null, ["callee:00c5eec0:8"]]
+ 00bd10d0 ["INT_ADD", "register:40f0:8", ["const:bd10d0:8", "const:4:8"]]
+ 00bd10d0 ["CALL", null, ["callee:00c5eec0:8"]]
- 00bd0e4c bytes 79370294
+ 00bd10d0 bytes 7c370294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1466bad059700ac7637a5323201f3307"></a>

### [`00bd0fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0fe0.md) → [`00bd1264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1264.md) _ZN8firebase6FutureINS_4auth10AuthResultEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5edd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5edd0.md) · 呼出先 3件 [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5be90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be90.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 1件 [`00c5f060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f060.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd1000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0fe0.md#insn-00bd1000) · [`00bd1014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0fe0.md#insn-00bd1014) · [`00bd1028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0fe0.md#insn-00bd1028)
- 新版 [`00bd1284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1264.md#insn-00bd1284) · [`00bd1298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1264.md#insn-00bd1298) · [`00bd12ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1264.md#insn-00bd12ac)

~~~diff
- 00bd1000 ["INT_ADD", "register:40f0:8", ["const:bd1000:8", "const:4:8"]]
- 00bd1000 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bd1284 ["INT_ADD", "register:40f0:8", ["const:bd1284:8", "const:4:8"]]
+ 00bd1284 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bd1000 bytes 442b0294
+ 00bd1284 bytes 472b0294
- 00bd1014 ["INT_ADD", "register:40f0:8", ["const:bd1014:8", "const:4:8"]]
- 00bd1014 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bd1298 ["INT_ADD", "register:40f0:8", ["const:bd1298:8", "const:4:8"]]
+ 00bd1298 ["CALL", null, ["callee:00c5c130:8"]]
- 00bd1014 bytes a32b0294
+ 00bd1298 bytes a62b0294
- 00bd1028 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd1028 ["INT_ADD", "register:40f0:8", ["const:bd1028:8", "const:4:8"]]
- 00bd1028 ["CALLIND", null, ["register:0:8"]]
+ 00bd12ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd12ac ["INT_ADD", "register:40f0:8", ["const:bd12ac:8", "const:4:8"]]
+ 00bd12ac ["CALLIND", null, ["register:0:8"]]
- 00bd1028 bytes 00013fd6
+ 00bd12ac bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14f054092fbd477e3fa2424d2729a0ef"></a>

### [`00bd119c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd119c.md) → [`00bd1420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1420.md) _ZN8firebase4auth14FutureCallbackINS0_4UserEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bcf56c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bcf/00bcf56c.md) [`00be1294`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be1294.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5ec50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec50.md)
- 新版 呼出元 2件 [`00bcf7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bcf/00bcf7f0.md) [`00be1518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1518.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5eee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eee0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd11d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd119c.md#insn-00bd11d4) · [`00bd11ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd119c.md#insn-00bd11ec) · [`00bd1214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd119c.md#insn-00bd1214)
- 新版 [`00bd1458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1420.md#insn-00bd1458) · [`00bd1470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1420.md#insn-00bd1470) · [`00bd1498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd1420.md#insn-00bd1498)

~~~diff
- 00bd11d4 ["INT_ADD", "register:40f0:8", ["const:bd11d4:8", "const:4:8"]]
- 00bd11d4 ["CALL", null, ["callee:00c5f050:8"]]
+ 00bd1458 ["INT_ADD", "register:40f0:8", ["const:bd1458:8", "const:4:8"]]
+ 00bd1458 ["CALL", null, ["callee:00c5f050:8"]]
- 00bd11d4 bytes fb360294
+ 00bd1458 bytes fe360294
- 00bd11ec ["INT_ADD", "register:40f0:8", ["const:bd11ec:8", "const:4:8"]]
- 00bd11ec ["CALL", null, ["callee:00c5c130:8"]]
+ 00bd1470 ["INT_ADD", "register:40f0:8", ["const:bd1470:8", "const:4:8"]]
+ 00bd1470 ["CALL", null, ["callee:00c5c130:8"]]
- 00bd11ec bytes 2d2b0294
+ 00bd1470 bytes 302b0294
- 00bd1214 ["INT_ADD", "register:40f0:8", ["const:bd1214:8", "const:4:8"]]
- 00bd1214 ["CALL", null, ["callee:00c5eee0:8"]]
+ 00bd1498 ["INT_ADD", "register:40f0:8", ["const:bd1498:8", "const:4:8"]]
+ 00bd1498 ["CALL", null, ["callee:00c5eee0:8"]]
- 00bd1214 bytes 8f360294
+ 00bd1498 bytes 92360294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f24f3675c5e465e00e561f5bb0175312"></a>

### [`00bd13a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd13a8.md) → [`00bd162c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd162c.md) _ZN8firebase6FutureINS_4auth4UserEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5edf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5edf0.md) · 呼出先 3件 [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5be90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be90.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 1件 [`00c5f080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f080.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd13c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd13a8.md#insn-00bd13c8) · [`00bd13dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd13a8.md#insn-00bd13dc) · [`00bd13f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd13a8.md#insn-00bd13f0)
- 新版 [`00bd164c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd162c.md#insn-00bd164c) · [`00bd1660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd162c.md#insn-00bd1660) · [`00bd1674`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd162c.md#insn-00bd1674)

~~~diff
- 00bd13c8 ["INT_ADD", "register:40f0:8", ["const:bd13c8:8", "const:4:8"]]
- 00bd13c8 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bd164c ["INT_ADD", "register:40f0:8", ["const:bd164c:8", "const:4:8"]]
+ 00bd164c ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bd13c8 bytes 522a0294
+ 00bd164c bytes 552a0294
- 00bd13dc ["INT_ADD", "register:40f0:8", ["const:bd13dc:8", "const:4:8"]]
- 00bd13dc ["CALL", null, ["callee:00c5c130:8"]]
+ 00bd1660 ["INT_ADD", "register:40f0:8", ["const:bd1660:8", "const:4:8"]]
+ 00bd1660 ["CALL", null, ["callee:00c5c130:8"]]
- 00bd13dc bytes b12a0294
+ 00bd1660 bytes b42a0294
- 00bd13f0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd13f0 ["INT_ADD", "register:40f0:8", ["const:bd13f0:8", "const:4:8"]]
- 00bd13f0 ["CALLIND", null, ["register:0:8"]]
+ 00bd1674 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd1674 ["INT_ADD", "register:40f0:8", ["const:bd1674:8", "const:4:8"]]
+ 00bd1674 ["CALLIND", null, ["register:0:8"]]
- 00bd13f0 bytes 00013fd6
+ 00bd1674 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d651f9721238d23d1e5b0702d7c6d469"></a>

### [`00bd1550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1550.md) → [`00bd17d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md) _ZN8firebase4auth14FutureCallbackIvEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`00bd0540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd0/00bd0540.md) [`00be07e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be07e0.md) [`00be0a08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be0/00be0a08.md) [`00be14e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be14e0.md) [`00be16d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be1/00be16d0.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5ec90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec90.md)
- 新版 呼出元 8件 [`00bd07c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd0/00bd07c4.md) [`00be0a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0a64.md) [`00be0c8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be0/00be0c8c.md) [`00be1764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1764.md) [`00be1954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be1/00be1954.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5ef20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ef20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd1588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1550.md#insn-00bd1588) · [`00bd15a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1550.md#insn-00bd15a0) · [`00bd15c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd1/00bd1550.md#insn-00bd15c8)
- 新版 [`00bd180c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md#insn-00bd180c) · [`00bd1824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md#insn-00bd1824) · [`00bd184c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd1/00bd17d4.md#insn-00bd184c)

~~~diff
- 00bd1588 ["INT_ADD", "register:40f0:8", ["const:bd1588:8", "const:4:8"]]
- 00bd1588 ["CALL", null, ["callee:00c5f050:8"]]
+ 00bd180c ["INT_ADD", "register:40f0:8", ["const:bd180c:8", "const:4:8"]]
+ 00bd180c ["CALL", null, ["callee:00c5f050:8"]]
- 00bd1588 bytes 0e360294
+ 00bd180c bytes 11360294
- 00bd15a0 ["INT_ADD", "register:40f0:8", ["const:bd15a0:8", "const:4:8"]]
- 00bd15a0 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bd1824 ["INT_ADD", "register:40f0:8", ["const:bd1824:8", "const:4:8"]]
+ 00bd1824 ["CALL", null, ["callee:00c5c130:8"]]
- 00bd15a0 bytes 402a0294
+ 00bd1824 bytes 432a0294
- 00bd15c8 ["INT_ADD", "register:40f0:8", ["const:bd15c8:8", "const:4:8"]]
- 00bd15c8 ["CALL", null, ["callee:00c5ef20:8"]]
+ 00bd184c ["INT_ADD", "register:40f0:8", ["const:bd184c:8", "const:4:8"]]
+ 00bd184c ["CALL", null, ["callee:00c5ef20:8"]]
- 00bd15c8 bytes b2350294
+ 00bd184c bytes b5350294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6aa1a8d6f478bbc9c7d36a5434a6a2d9"></a>

### [`00bd5708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5708.md) → [`00bd598c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd598c.md) _ZN8firebase4auth30CheckAndClearJniAuthExceptionsEP7_JNIEnvPNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5edb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5edb0.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bff0.md) [`00c5ee20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee20.md)
- 新版 呼出元 1件 [`00c5f040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f040.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c280.md) [`00c5f0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd573c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5708.md#insn-00bd573c) · [`00bd5754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5708.md#insn-00bd5754) · [`00bd5760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5708.md#insn-00bd5760)
- 新版 [`00bd59c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd598c.md#insn-00bd59c0) · [`00bd59d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd598c.md#insn-00bd59d8) · [`00bd59e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd598c.md#insn-00bd59e4)

~~~diff
- 00bd573c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd573c ["INT_ADD", "register:40f0:8", ["const:bd573c:8", "const:4:8"]]
- 00bd573c ["CALLIND", null, ["register:0:8"]]
+ 00bd59c0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd59c0 ["INT_ADD", "register:40f0:8", ["const:bd59c0:8", "const:4:8"]]
+ 00bd59c0 ["CALLIND", null, ["register:0:8"]]
- 00bd573c bytes 00013fd6
+ 00bd59c0 bytes 00013fd6
- 00bd5754 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd5754 ["INT_ADD", "register:40f0:8", ["const:bd5754:8", "const:4:8"]]
- 00bd5754 ["CALLIND", null, ["register:0:8"]]
+ 00bd59d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd59d8 ["INT_ADD", "register:40f0:8", ["const:bd59d8:8", "const:4:8"]]
+ 00bd59d8 ["CALLIND", null, ["register:0:8"]]
- 00bd5754 bytes 00013fd6
+ 00bd59d8 bytes 00013fd6
- 00bd5760 ["INT_ADD", "register:40f0:8", ["const:bd5760:8", "const:4:8"]]
- 00bd5760 ["CALL", null, ["callee:00c5f0b0:8"]]
+ 00bd59e4 ["INT_ADD", "register:40f0:8", ["const:bd59e4:8", "const:4:8"]]
+ 00bd59e4 ["CALL", null, ["callee:00c5f0b0:8"]]
- 00bd5760 bytes b0250294
+ 00bd59e4 bytes b3250294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-43434f509318000fa8cac058a53c26e9"></a>

### [`00bd5840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5840.md) → [`00bd5ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5ac4.md) _ZN8firebase4auth19SetImplFromLocalRefEP7_JNIEnvP8_jobjectPPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ed20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ed20.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5efb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5efb0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd5870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5840.md#insn-00bd5870) · [`00bd588c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5840.md#insn-00bd588c) · [`00bd58a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5840.md#insn-00bd58a4)
- 新版 [`00bd5af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5ac4.md#insn-00bd5af4) · [`00bd5b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5ac4.md#insn-00bd5b10) · [`00bd5b28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd5/00bd5ac4.md#insn-00bd5b28)

~~~diff
- 00bd5870 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd5870 ["INT_ADD", "register:40f0:8", ["const:bd5870:8", "const:4:8"]]
- 00bd5870 ["CALLIND", null, ["register:0:8"]]
+ 00bd5af4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd5af4 ["INT_ADD", "register:40f0:8", ["const:bd5af4:8", "const:4:8"]]
+ 00bd5af4 ["CALLIND", null, ["register:0:8"]]
- 00bd5870 bytes 00013fd6
+ 00bd5af4 bytes 00013fd6
- 00bd588c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd588c ["INT_ADD", "register:40f0:8", ["const:bd588c:8", "const:4:8"]]
- 00bd588c ["CALLIND", null, ["register:0:8"]]
+ 00bd5b10 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd5b10 ["INT_ADD", "register:40f0:8", ["const:bd5b10:8", "const:4:8"]]
+ 00bd5b10 ["CALLIND", null, ["register:0:8"]]
- 00bd588c bytes 00013fd6
+ 00bd5b10 bytes 00013fd6
- 00bd58a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bd58a4 ["INT_ADD", "register:40f0:8", ["const:bd58a4:8", "const:4:8"]]
- 00bd58a4 ["CALLIND", null, ["register:0:8"]]
+ 00bd5b28 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bd5b28 ["INT_ADD", "register:40f0:8", ["const:bd5b28:8", "const:4:8"]]
+ 00bd5b28 ["CALLIND", null, ["register:0:8"]]
- 00bd58a4 bytes 00013fd6
+ 00bd5b28 bytes 00013fd6
~~~


<a id="compare-b2c3d71aef7d0aef8265c265405a3ae5"></a>

### [`00bd5df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5df8.md) → [`00bd607c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd607c.md) _ZN8firebase4auth18AdditionalUserInfoaSEOS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ee10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee10.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cec0.md) [`00c5ee00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee00.md)
- 新版 呼出元 1件 [`00c5f0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f0a0.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d150.md) [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bd5e38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5df8.md#insn-00bd5e38) · [`00bd5e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5df8.md#insn-00bd5e88) · [`00bd5eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bd5/00bd5df8.md#insn-00bd5eb8)
- 新版 [`00bd60bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd607c.md#insn-00bd60bc) · [`00bd610c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd607c.md#insn-00bd610c) · [`00bd613c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bd6/00bd607c.md#insn-00bd613c)

~~~diff
- 00bd5e38 ["INT_ADD", "register:40f0:8", ["const:bd5e38:8", "const:4:8"]]
- 00bd5e38 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bd60bc ["INT_ADD", "register:40f0:8", ["const:bd60bc:8", "const:4:8"]]
+ 00bd60bc ["CALL", null, ["callee:00c591e0:8"]]
- 00bd5e38 bytes 460c0294
+ 00bd60bc bytes 490c0294
- 00bd5e88 ["INT_ADD", "register:40f0:8", ["const:bd5e88:8", "const:4:8"]]
- 00bd5e88 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bd610c ["INT_ADD", "register:40f0:8", ["const:bd610c:8", "const:4:8"]]
+ 00bd610c ["CALL", null, ["callee:00c591e0:8"]]
- 00bd5e88 bytes 320c0294
+ 00bd610c bytes 350c0294
- 00bd5eb8 ["INT_ADD", "register:40f0:8", ["const:bd5eb8:8", "const:4:8"]]
- 00bd5eb8 ["CALL", null, ["callee:00c5d150:8"]]
+ 00bd613c ["INT_ADD", "register:40f0:8", ["const:bd613c:8", "const:4:8"]]
+ 00bd613c ["CALL", null, ["callee:00c5d150:8"]]
- 00bd5eb8 bytes 021c0294
+ 00bd613c bytes 051c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9a7d20187527e54a3ec8d6df60798d13"></a>

### [`00bda300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda300.md) → [`00bda584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda584.md) _ZN8firebase4auth10CredentialC2ERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5ee00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee00.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bda324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda300.md#insn-00bda324)
- 新版 [`00bda5a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bda584.md#insn-00bda5a8)

~~~diff
- 00bda324 ["INT_ADD", "register:40f0:8", ["const:bda324:8", "const:4:8"]]
- 00bda324 ["CALL", null, ["callee:00c5f090:8"]]
+ 00bda5a8 ["INT_ADD", "register:40f0:8", ["const:bda5a8:8", "const:4:8"]]
+ 00bda5a8 ["CALL", null, ["callee:00c5f090:8"]]
- 00bda324 bytes b7120294
+ 00bda5a8 bytes ba120294
~~~


<a id="compare-a044996af81391a72f8f03cfdd23c7ee"></a>

### [`00bda7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda7a4.md) → [`00bdaa28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa28.md) _ZN8firebase4auth19PhoneAuthCredentialaSERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eed0.md) · 呼出先 2件 [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5ee00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee00.md)
- 新版 呼出元 1件 [`00c5f160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f160.md) · 呼出先 2件 [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bda7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda7a4.md#insn-00bda7b8) · [`00bda7e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bda/00bda7a4.md#insn-00bda7e4)
- 新版 [`00bdaa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa28.md#insn-00bdaa3c) · [`00bdaa68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bda/00bdaa28.md#insn-00bdaa68)

~~~diff
- 00bda7b8 ["INT_ADD", "register:40f0:8", ["const:bda7b8:8", "const:4:8"]]
- 00bda7b8 ["CALL", null, ["callee:00c5f090:8"]]
+ 00bdaa3c ["INT_ADD", "register:40f0:8", ["const:bdaa3c:8", "const:4:8"]]
+ 00bdaa3c ["CALL", null, ["callee:00c5f090:8"]]
- 00bda7b8 bytes 92110294
+ 00bdaa3c bytes 95110294
- 00bda7e4 ["INT_ADD", "register:40f0:8", ["const:bda7e4:8", "const:4:8"]]
- 00bda7e4 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bdaa68 ["INT_ADD", "register:40f0:8", ["const:bdaa68:8", "const:4:8"]]
+ 00bdaa68 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bda7e4 bytes 5b060294
+ 00bdaa68 bytes 5e060294
~~~


<a id="compare-3a2eecc89f267d12182acc6bb6fb4f12"></a>

### [`00bdb5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb5c4.md) → [`00bdb848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb848.md) _ZN8firebase4auth22GameCenterAuthProvider23GetCredentialLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 8件 [`0087c3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087c/0087c3c0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md)
- 新版 呼出元 0件  · 呼出先 8件 [`0087c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdb5e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb5c4.md#insn-00bdb5e8) · [`00bdb5f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb5c4.md#insn-00bdb5f8) · [`00bdb604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb5c4.md#insn-00bdb604)
- 新版 [`00bdb86c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb848.md#insn-00bdb86c) · [`00bdb87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb848.md#insn-00bdb87c) · [`00bdb888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb848.md#insn-00bdb888)

~~~diff
- 00bdb5e8 ["INT_ADD", "register:40f0:8", ["const:bdb5e8:8", "const:4:8"]]
- 00bdb5e8 ["CALL", null, ["callee:00c5ee80:8"]]
+ 00bdb86c ["INT_ADD", "register:40f0:8", ["const:bdb86c:8", "const:4:8"]]
+ 00bdb86c ["CALL", null, ["callee:00c5ee80:8"]]
- 00bdb5e8 bytes 820d0294
+ 00bdb86c bytes 850d0294
- 00bdb5f8 ["INT_ADD", "register:40f0:8", ["const:bdb5f8:8", "const:4:8"]]
- 00bdb5f8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bdb87c ["INT_ADD", "register:40f0:8", ["const:bdb87c:8", "const:4:8"]]
+ 00bdb87c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bdb5f8 bytes 2a010294
+ 00bdb87c bytes 2d010294
- 00bdb604 ["INT_ADD", "register:40f0:8", ["const:bdb604:8", "const:4:8"]]
- 00bdb604 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bdb888 ["INT_ADD", "register:40f0:8", ["const:bdb888:8", "const:4:8"]]
+ 00bdb888 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bdb604 bytes 2b010294
+ 00bdb888 bytes 2e010294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-592162cc89037aea1347613dd30c76ac"></a>

### [`00bdb708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb708.md) → [`00bdb98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb98c.md) _ZN8firebase4auth17PhoneAuthProvider19ForceResendingTokenC2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdb71c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb708.md#insn-00bdb71c)
- 新版 [`00bdb9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb98c.md#insn-00bdb9a0)

~~~diff
- 00bdb71c ["INT_ADD", "register:40f0:8", ["const:bdb71c:8", "const:4:8"]]
- 00bdb71c ["CALL", null, ["callee:00c591c0:8"]]
+ 00bdb9a0 ["INT_ADD", "register:40f0:8", ["const:bdb9a0:8", "const:4:8"]]
+ 00bdb9a0 ["CALL", null, ["callee:00c591c0:8"]]
- 00bdb71c bytes 05f60194
+ 00bdb9a0 bytes 08f60194
~~~


<a id="compare-812b514743fb3942fdb27a9444cb0f03"></a>

### [`00bdb7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb7a0.md) → [`00bdba24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba24.md) _ZN8firebase4auth17PhoneAuthProvider19ForceResendingTokenC1ERKS2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5eee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eee0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f170.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdb7b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb7a0.md#insn-00bdb7b8)
- 新版 [`00bdba3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdba24.md#insn-00bdba3c)

~~~diff
- 00bdb7b8 ["INT_ADD", "register:40f0:8", ["const:bdb7b8:8", "const:4:8"]]
- 00bdb7b8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bdba3c ["INT_ADD", "register:40f0:8", ["const:bdba3c:8", "const:4:8"]]
+ 00bdba3c ["CALL", null, ["callee:00c591c0:8"]]
- 00bdb7b8 bytes def50194
+ 00bdba3c bytes e1f50194
~~~


<a id="compare-4fff476a3c1a8b07fe64982e6dcd293f"></a>

### [`00bdb87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb87c.md) → [`00bdbb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb00.md) _ZN8firebase4auth17PhoneAuthProvider19ForceResendingTokenaSERKS2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5eee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eee0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f170.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdb898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb87c.md#insn-00bdb898)
- 新版 [`00bdbb1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdbb00.md#insn-00bdbb1c)

~~~diff
- 00bdb898 ["INT_ADD", "register:40f0:8", ["const:bdb898:8", "const:4:8"]]
- 00bdb898 ["CALL", null, ["callee:00c5f170:8"]]
+ 00bdbb1c ["INT_ADD", "register:40f0:8", ["const:bdbb1c:8", "const:4:8"]]
+ 00bdbb1c ["CALL", null, ["callee:00c5f170:8"]]
- 00bdb898 bytes 920d0294
+ 00bdbb1c bytes 950d0294
~~~


<a id="compare-094b22abbafabe121efd79333eed4c85"></a>

### [`00bdc370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc370.md) → [`00bdc5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc5f4.md) _ZN8firebase4auth20JniAuthPhoneListener26nativeOnVerificationFailedEP7_JNIEnvP8_jobjectlP8_jstring

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfc0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c250.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdc398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc370.md#insn-00bdc398) · [`00bdc3ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc370.md#insn-00bdc3ac) · [`00bdc3bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc370.md#insn-00bdc3bc)
- 新版 [`00bdc61c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc5f4.md#insn-00bdc61c) · [`00bdc630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc5f4.md#insn-00bdc630) · [`00bdc640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc5f4.md#insn-00bdc640)

~~~diff
- 00bdc398 ["INT_ADD", "register:40f0:8", ["const:bdc398:8", "const:4:8"]]
- 00bdc398 ["CALL", null, ["callee:00c5c250:8"]]
+ 00bdc61c ["INT_ADD", "register:40f0:8", ["const:bdc61c:8", "const:4:8"]]
+ 00bdc61c ["CALL", null, ["callee:00c5c250:8"]]
- 00bdc398 bytes 0aff0194
+ 00bdc61c bytes 0dff0194
- 00bdc3ac ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdc3ac ["INT_ADD", "register:40f0:8", ["const:bdc3ac:8", "const:4:8"]]
- 00bdc3ac ["CALLIND", null, ["register:0:8"]]
+ 00bdc630 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdc630 ["INT_ADD", "register:40f0:8", ["const:bdc630:8", "const:4:8"]]
+ 00bdc630 ["CALLIND", null, ["register:0:8"]]
- 00bdc3ac bytes 00013fd6
+ 00bdc630 bytes 00013fd6
- 00bdc3bc ["INT_ADD", "register:40f0:8", ["const:bdc3bc:8", "const:4:8"]]
- 00bdc3bc ["CALL", null, ["callee:00c591e0:8"]]
+ 00bdc640 ["INT_ADD", "register:40f0:8", ["const:bdc640:8", "const:4:8"]]
+ 00bdc640 ["CALL", null, ["callee:00c591e0:8"]]
- 00bdc3bc bytes e5f20194
+ 00bdc640 bytes e8f20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bbeb50b4b6cf1f94c0d08da096df7231"></a>

### [`00bdc580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc580.md) → [`00bdc804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc804.md) _ZN8firebase4auth20JniAuthPhoneListener32nativeOnCodeAutoRetrievalTimeOutEP7_JNIEnvP8_jobjectlP8_jstring

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c430.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c6c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdc5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc580.md#insn-00bdc5a8) · [`00bdc5bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc580.md#insn-00bdc5bc) · [`00bdc5cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc580.md#insn-00bdc5cc)
- 新版 [`00bdc82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc804.md#insn-00bdc82c) · [`00bdc840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc804.md#insn-00bdc840) · [`00bdc850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdc804.md#insn-00bdc850)

~~~diff
- 00bdc5a8 ["INT_ADD", "register:40f0:8", ["const:bdc5a8:8", "const:4:8"]]
- 00bdc5a8 ["CALL", null, ["callee:00c5c6c0:8"]]
+ 00bdc82c ["INT_ADD", "register:40f0:8", ["const:bdc82c:8", "const:4:8"]]
+ 00bdc82c ["CALL", null, ["callee:00c5c6c0:8"]]
- 00bdc5a8 bytes a2ff0194
+ 00bdc82c bytes a5ff0194
- 00bdc5bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdc5bc ["INT_ADD", "register:40f0:8", ["const:bdc5bc:8", "const:4:8"]]
- 00bdc5bc ["CALLIND", null, ["register:0:8"]]
+ 00bdc840 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdc840 ["INT_ADD", "register:40f0:8", ["const:bdc840:8", "const:4:8"]]
+ 00bdc840 ["CALLIND", null, ["register:0:8"]]
- 00bdc5bc bytes 00013fd6
+ 00bdc840 bytes 00013fd6
- 00bdc5cc ["INT_ADD", "register:40f0:8", ["const:bdc5cc:8", "const:4:8"]]
- 00bdc5cc ["CALL", null, ["callee:00c591e0:8"]]
+ 00bdc850 ["INT_ADD", "register:40f0:8", ["const:bdc850:8", "const:4:8"]]
+ 00bdc850 ["CALL", null, ["callee:00c591e0:8"]]
- 00bdc5cc bytes 61f20194
+ 00bdc850 bytes 64f20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-03acc11a3621a64166d6de105b4d4ba3"></a>

### [`00bdc8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc8b8.md) → [`00bdcb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcb3c.md) _ZN8firebase4auth22FederatedOAuthProvider15SetProviderDataERKNS0_26FederatedOAuthProviderDataE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0053badc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053badc.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5e0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e360.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdc8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc8b8.md#insn-00bdc8f0) · [`00bdc8fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc8b8.md#insn-00bdc8fc)
- 新版 [`00bdcb74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcb3c.md#insn-00bdcb74) · [`00bdcb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcb3c.md#insn-00bdcb80)

~~~diff
- 00bdc8f0 ["INT_ADD", "register:40f0:8", ["const:bdc8f0:8", "const:4:8"]]
- 00bdc8f0 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bdcb74 ["INT_ADD", "register:40f0:8", ["const:bdcb74:8", "const:4:8"]]
+ 00bdcb74 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bdc8f0 bytes 18fe0194
+ 00bdcb74 bytes 1bfe0194
- 00bdc8fc ["INT_ADD", "register:40f0:8", ["const:bdc8fc:8", "const:4:8"]]
- 00bdc8fc ["CALL", null, ["callee:00c5e360:8"]]
+ 00bdcb80 ["INT_ADD", "register:40f0:8", ["const:bdcb80:8", "const:4:8"]]
+ 00bdcb80 ["CALL", null, ["callee:00c5e360:8"]]
- 00bdc8fc bytes f5050294
+ 00bdcb80 bytes f8050294
~~~


<a id="compare-713a4b095a82863b92b4612540a50a37"></a>

### [`00bdd4b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd4b8.md) → [`00bdd73c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd73c.md) _ZN8firebase26ReferenceCountedFutureImpl7DeleteTINS_4auth10CredentialEEEvPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bdb4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdb/00bdb4a0.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5eea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eea0.md)
- 新版 呼出元 1件 [`00bdb724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdb/00bdb724.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdd4cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd4b8.md#insn-00bdd4cc)
- 新版 [`00bdd750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd73c.md#insn-00bdd750)

~~~diff
- 00bdd4cc ["INT_ADD", "register:40f0:8", ["const:bdd4cc:8", "const:4:8"]]
- 00bdd4cc ["CALL", null, ["callee:00c5f130:8"]]
+ 00bdd750 ["INT_ADD", "register:40f0:8", ["const:bdd750:8", "const:4:8"]]
+ 00bdd750 ["CALL", null, ["callee:00c5f130:8"]]
- 00bdd4cc bytes 75060294
+ 00bdd750 bytes 78060294
~~~


<a id="compare-d683313323c77ee699b9d58b7afea4fe"></a>

### [`00bdd5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd5ec.md) → [`00bdd870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd870.md) _ZN8firebase6FutureINS_4auth10CredentialEEC2EPNS_6detail18FutureApiInterfaceERKNS_12FutureHandleE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5eef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eef0.md) · 呼出先 3件 [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5be90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be90.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 1件 [`00c5f180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f180.md) · 呼出先 3件 [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c120.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdd60c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd5ec.md#insn-00bdd60c) · [`00bdd620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd5ec.md#insn-00bdd620) · [`00bdd634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd5ec.md#insn-00bdd634)
- 新版 [`00bdd890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd870.md#insn-00bdd890) · [`00bdd8a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd870.md#insn-00bdd8a4) · [`00bdd8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd870.md#insn-00bdd8b8)

~~~diff
- 00bdd60c ["INT_ADD", "register:40f0:8", ["const:bdd60c:8", "const:4:8"]]
- 00bdd60c ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bdd890 ["INT_ADD", "register:40f0:8", ["const:bdd890:8", "const:4:8"]]
+ 00bdd890 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bdd60c bytes c1f90194
+ 00bdd890 bytes c4f90194
- 00bdd620 ["INT_ADD", "register:40f0:8", ["const:bdd620:8", "const:4:8"]]
- 00bdd620 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bdd8a4 ["INT_ADD", "register:40f0:8", ["const:bdd8a4:8", "const:4:8"]]
+ 00bdd8a4 ["CALL", null, ["callee:00c5c130:8"]]
- 00bdd620 bytes 20fa0194
+ 00bdd8a4 bytes 23fa0194
- 00bdd634 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bdd634 ["INT_ADD", "register:40f0:8", ["const:bdd634:8", "const:4:8"]]
- 00bdd634 ["CALLIND", null, ["register:0:8"]]
+ 00bdd8b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bdd8b8 ["INT_ADD", "register:40f0:8", ["const:bdd8b8:8", "const:4:8"]]
+ 00bdd8b8 ["CALLIND", null, ["register:0:8"]]
- 00bdd634 bytes 00013fd6
+ 00bdd8b8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8996b7153bbdf623e308f6d17727cae6"></a>

### [`00bdd68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd68c.md) → [`00bdd910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd910.md) _ZN8firebase4auth10AuthResultC2ERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ee90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee90.md) · 呼出先 3件 [`00c5bae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bae0.md) [`00c5ee00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee00.md) [`00c5eec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eec0.md)
- 新版 呼出元 1件 [`00c5f120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f120.md) · 呼出先 3件 [`00c5bd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd70.md) [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md) [`00c5f150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f150.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdd6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd68c.md#insn-00bdd6a4) · [`00bdd6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd68c.md#insn-00bdd6c8) · [`00bdd6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd68c.md#insn-00bdd6d4)
- 新版 [`00bdd928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd910.md#insn-00bdd928) · [`00bdd94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd910.md#insn-00bdd94c) · [`00bdd958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd910.md#insn-00bdd958)

~~~diff
- 00bdd6a4 ["INT_ADD", "register:40f0:8", ["const:bdd6a4:8", "const:4:8"]]
- 00bdd6a4 ["CALL", null, ["callee:00c5f150:8"]]
+ 00bdd928 ["INT_ADD", "register:40f0:8", ["const:bdd928:8", "const:4:8"]]
+ 00bdd928 ["CALL", null, ["callee:00c5f150:8"]]
- 00bdd6a4 bytes 07060294
+ 00bdd928 bytes 0a060294
- 00bdd6c8 ["INT_ADD", "register:40f0:8", ["const:bdd6c8:8", "const:4:8"]]
- 00bdd6c8 ["CALL", null, ["callee:00c5f090:8"]]
+ 00bdd94c ["INT_ADD", "register:40f0:8", ["const:bdd94c:8", "const:4:8"]]
+ 00bdd94c ["CALL", null, ["callee:00c5f090:8"]]
- 00bdd6c8 bytes ce050294
+ 00bdd94c bytes d1050294
- 00bdd6d4 ["INT_ADD", "register:40f0:8", ["const:bdd6d4:8", "const:4:8"]]
- 00bdd6d4 ["CALL", null, ["callee:00c5bd70:8"]]
+ 00bdd958 ["INT_ADD", "register:40f0:8", ["const:bdd958:8", "const:4:8"]]
+ 00bdd958 ["CALL", null, ["callee:00c5bd70:8"]]
- 00bdd6d4 bytes 03f90194
+ 00bdd958 bytes 06f90194
~~~


<a id="compare-27ca04670c66bff4745ebea87ee99100"></a>

### [`00bdd75c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd75c.md) → [`00bdd9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd9e0.md) _ZN8firebase4auth18AdditionalUserInfoC2ERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5eec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eec0.md) · 呼出先 3件 [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md) [`00c5ee00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ee00.md) [`00c5ef10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef10.md)
- 新版 呼出元 1件 [`00c5f150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f150.md) · 呼出先 3件 [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5f090`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f090.md) [`00c5f1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdd77c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd75c.md#insn-00bdd77c) · [`00bdd78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd75c.md#insn-00bdd78c) · [`00bdd7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd75c.md#insn-00bdd7d4)
- 新版 [`00bdda00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd9e0.md#insn-00bdda00) · [`00bdda10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd9e0.md#insn-00bdda10) · [`00bdda58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd9e0.md#insn-00bdda58)

~~~diff
- 00bdd77c ["INT_ADD", "register:40f0:8", ["const:bdd77c:8", "const:4:8"]]
- 00bdd77c ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00bdda00 ["INT_ADD", "register:40f0:8", ["const:bdda00:8", "const:4:8"]]
+ 00bdda00 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00bdd77c bytes b5fb0194
+ 00bdda00 bytes b8fb0194
- 00bdd78c ["INT_ADD", "register:40f0:8", ["const:bdd78c:8", "const:4:8"]]
- 00bdd78c ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00bdda10 ["INT_ADD", "register:40f0:8", ["const:bdda10:8", "const:4:8"]]
+ 00bdda10 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00bdd78c bytes b1fb0194
+ 00bdda10 bytes b4fb0194
- 00bdd7d4 ["INT_ADD", "register:40f0:8", ["const:bdd7d4:8", "const:4:8"]]
- 00bdd7d4 ["CALL", null, ["callee:00c5f1a0:8"]]
+ 00bdda58 ["INT_ADD", "register:40f0:8", ["const:bdda58:8", "const:4:8"]]
+ 00bdda58 ["CALL", null, ["callee:00c5f1a0:8"]]
- 00bdd7d4 bytes cf050294
+ 00bdda58 bytes d2050294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c58057132466dc4126ec2966069d8fb5"></a>

### [`00bdd8cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd8cc.md) → [`00bddb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddb50.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE30__emp

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ef10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef10.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b990.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md) [`00c5ef00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef00.md)
- 新版 呼出元 1件 [`00c5f1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1a0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc20.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5f190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdd904`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd8cc.md#insn-00bdd904) · [`00bdd918`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd8cc.md#insn-00bdd918) · [`00bdd930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd8cc.md#insn-00bdd930)
- 新版 [`00bddb88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddb50.md#insn-00bddb88) · [`00bddb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddb50.md#insn-00bddb9c) · [`00bddbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddb50.md#insn-00bddbb4)

~~~diff
- 00bdd904 ["INT_ADD", "register:40f0:8", ["const:bdd904:8", "const:4:8"]]
- 00bdd904 ["CALL", null, ["callee:00c5f190:8"]]
+ 00bddb88 ["INT_ADD", "register:40f0:8", ["const:bddb88:8", "const:4:8"]]
+ 00bddb88 ["CALL", null, ["callee:00c5f190:8"]]
- 00bdd904 bytes 7f050294
+ 00bddb88 bytes 82050294
- 00bdd918 ["INT_ADD", "register:40f0:8", ["const:bdd918:8", "const:4:8"]]
- 00bdd918 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bddb9c ["INT_ADD", "register:40f0:8", ["const:bddb9c:8", "const:4:8"]]
+ 00bddb9c ["CALL", null, ["callee:00c591c0:8"]]
- 00bdd918 bytes 86ed0194
+ 00bddb9c bytes 89ed0194
- 00bdd930 ["INT_ADD", "register:40f0:8", ["const:bdd930:8", "const:4:8"]]
- 00bdd930 ["CALL", null, ["callee:00c5bc20:8"]]
+ 00bddbb4 ["INT_ADD", "register:40f0:8", ["const:bddbb4:8", "const:4:8"]]
+ 00bddbb4 ["CALL", null, ["callee:00c5bc20:8"]]
- 00bdd930 bytes 18f80194
+ 00bddbb4 bytes 1bf80194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db0709e6cd003ba688df737c5815d1a6"></a>

### [`00bdd9e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd9e0.md) → [`00bddc64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddc64.md) _ZNSt6__ndk16__treeINS_12__value_typeIN8firebase7VariantES3_EENS_19__map_value_compareIS3_S4_NS_4lessIS3_EELb1EEENS_9allocatorIS4_EEE12__fin

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ef00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef00.md) · 呼出先 1件 [`00c5c640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c640.md)
- 新版 呼出元 1件 [`00c5f190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f190.md) · 呼出先 1件 [`00c5c8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdda24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd9e0.md#insn-00bdda24) · [`00bdda5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd9e0.md#insn-00bdda5c) · [`00bddaa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd9e0.md#insn-00bddaa0)
- 新版 [`00bddca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddc64.md#insn-00bddca8) · [`00bddce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddc64.md#insn-00bddce0) · [`00bddd24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bddc64.md#insn-00bddd24)

~~~diff
- 00bdda24 ["INT_ADD", "register:40f0:8", ["const:bdda24:8", "const:4:8"]]
- 00bdda24 ["CALL", null, ["callee:00c5c8d0:8"]]
+ 00bddca8 ["INT_ADD", "register:40f0:8", ["const:bddca8:8", "const:4:8"]]
+ 00bddca8 ["CALL", null, ["callee:00c5c8d0:8"]]
- 00bdda24 bytes 07fb0194
+ 00bddca8 bytes 0afb0194
- 00bdda5c ["INT_ADD", "register:40f0:8", ["const:bdda5c:8", "const:4:8"]]
- 00bdda5c ["CALL", null, ["callee:00c5c8d0:8"]]
+ 00bddce0 ["INT_ADD", "register:40f0:8", ["const:bddce0:8", "const:4:8"]]
+ 00bddce0 ["CALL", null, ["callee:00c5c8d0:8"]]
- 00bdda5c bytes f9fa0194
+ 00bddce0 bytes fcfa0194
- 00bddaa0 ["INT_ADD", "register:40f0:8", ["const:bddaa0:8", "const:4:8"]]
- 00bddaa0 ["CALL", null, ["callee:00c5c8d0:8"]]
+ 00bddd24 ["INT_ADD", "register:40f0:8", ["const:bddd24:8", "const:4:8"]]
+ 00bddd24 ["CALL", null, ["callee:00c5c8d0:8"]]
- 00bddaa0 bytes e8fa0194
+ 00bddd24 bytes ebfa0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f508af0fcb6be104698d05ee81c41c2"></a>

### [`00bddc0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddc0c.md) → [`00bdde90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md) _ZN8firebase4auth35FederatedAuthProviderFutureCallbackINS0_10AuthResultEEEvP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00bdc924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdc924.md) [`00bdcf08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdc/00bdcf08.md) [`00bdd1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdd1e0.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5edc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5edc0.md)
- 新版 呼出元 3件 [`00bdcba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdc/00bdcba8.md) [`00bdd18c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd18c.md) [`00bdd464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdd464.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5f050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f050.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bddc44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddc0c.md#insn-00bddc44) · [`00bddc64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddc0c.md#insn-00bddc64) · [`00bddc8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bddc0c.md#insn-00bddc8c)
- 新版 [`00bddec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md#insn-00bddec8) · [`00bddee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md#insn-00bddee8) · [`00bddf10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdd/00bdde90.md#insn-00bddf10)

~~~diff
- 00bddc44 ["INT_ADD", "register:40f0:8", ["const:bddc44:8", "const:4:8"]]
- 00bddc44 ["CALL", null, ["callee:00c5f050:8"]]
+ 00bddec8 ["INT_ADD", "register:40f0:8", ["const:bddec8:8", "const:4:8"]]
+ 00bddec8 ["CALL", null, ["callee:00c5f050:8"]]
- 00bddc44 bytes 5f040294
+ 00bddec8 bytes 62040294
- 00bddc64 ["INT_ADD", "register:40f0:8", ["const:bddc64:8", "const:4:8"]]
- 00bddc64 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bddee8 ["INT_ADD", "register:40f0:8", ["const:bddee8:8", "const:4:8"]]
+ 00bddee8 ["CALL", null, ["callee:00c5c130:8"]]
- 00bddc64 bytes 8ff80194
+ 00bddee8 bytes 92f80194
- 00bddc8c ["INT_ADD", "register:40f0:8", ["const:bddc8c:8", "const:4:8"]]
- 00bddc8c ["CALL", null, ["callee:00c5f0f0:8"]]
+ 00bddf10 ["INT_ADD", "register:40f0:8", ["const:bddf10:8", "const:4:8"]]
+ 00bddf10 ["CALL", null, ["callee:00c5f0f0:8"]]
- 00bddc8c bytes 75040294
+ 00bddf10 bytes 78040294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df895eb955ece31a2ee2ee50c6c2e132"></a>

### [`00bdde50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdde50.md) → [`00bde0d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde0d4.md) _ZN8firebase4auth19PhoneAuthCredentialC2ERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5eed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eed0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f160.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdde74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdd/00bdde50.md#insn-00bdde74)
- 新版 [`00bde0f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bde/00bde0d4.md#insn-00bde0f8)

~~~diff
- 00bdde74 ["INT_ADD", "register:40f0:8", ["const:bdde74:8", "const:4:8"]]
- 00bdde74 ["CALL", null, ["callee:00c5f160:8"]]
+ 00bde0f8 ["INT_ADD", "register:40f0:8", ["const:bde0f8:8", "const:4:8"]]
+ 00bde0f8 ["CALL", null, ["callee:00c5f160:8"]]
- 00bdde74 bytes 17040294
+ 00bde0f8 bytes 1a040294
~~~


<a id="compare-19364ae7d5541118e574623d2f273a42"></a>

### [`00bdfb08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdfb08.md) → [`00bdfd8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfd8c.md) _ZN8firebase4auth29CheckAndCompleteFutureOnErrorINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEbP7_JNIEnvPNS_26Refere

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ef50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef50.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5edb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5edb0.md)
- 新版 呼出元 1件 [`00c5f1e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1e0.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5f040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bdfb3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdfb08.md#insn-00bdfb3c) · [`00bdfb50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdfb08.md#insn-00bdfb50) · [`00bdfb7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdfb08.md#insn-00bdfb7c)
- 新版 [`00bdfdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfd8c.md#insn-00bdfdc0) · [`00bdfdd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfd8c.md#insn-00bdfdd4) · [`00bdfe00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfd8c.md#insn-00bdfe00)

~~~diff
- 00bdfb3c ["INT_ADD", "register:40f0:8", ["const:bdfb3c:8", "const:4:8"]]
- 00bdfb3c ["CALL", null, ["callee:00c5f040:8"]]
+ 00bdfdc0 ["INT_ADD", "register:40f0:8", ["const:bdfdc0:8", "const:4:8"]]
+ 00bdfdc0 ["CALL", null, ["callee:00c5f040:8"]]
- 00bdfb3c bytes 9dfc0194
+ 00bdfdc0 bytes a0fc0194
- 00bdfb50 ["INT_ADD", "register:40f0:8", ["const:bdfb50:8", "const:4:8"]]
- 00bdfb50 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bdfdd4 ["INT_ADD", "register:40f0:8", ["const:bdfdd4:8", "const:4:8"]]
+ 00bdfdd4 ["CALL", null, ["callee:00c5c130:8"]]
- 00bdfb50 bytes d4f00194
+ 00bdfdd4 bytes d7f00194
- 00bdfb7c ["INT_ADD", "register:40f0:8", ["const:bdfb7c:8", "const:4:8"]]
- 00bdfb7c ["CALL", null, ["callee:00c5f1c0:8"]]
+ 00bdfe00 ["INT_ADD", "register:40f0:8", ["const:bdfe00:8", "const:4:8"]]
+ 00bdfe00 ["CALL", null, ["callee:00c5f1c0:8"]]
- 00bdfb7c bytes edfc0194
+ 00bdfe00 bytes f0fc0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-222789a97d4ddc1739c7661e56ff067e"></a>

### [`00be2444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2444.md) → [`00be26c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be26c8.md) _ZN8firebase4auth14FutureCallbackINSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEEEEvP7_JNIEnvP8_jobjectNS_4util12FutureR

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bdf8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bdf/00bdf8a8.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5edc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5edc0.md)
- 新版 呼出元 1件 [`00bdfb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bdf/00bdfb2c.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5f050`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f050.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be247c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2444.md#insn-00be247c) · [`00be2494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2444.md#insn-00be2494) · [`00be24bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2444.md#insn-00be24bc)
- 新版 [`00be2700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be26c8.md#insn-00be2700) · [`00be2718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be26c8.md#insn-00be2718) · [`00be2740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be26c8.md#insn-00be2740)

~~~diff
- 00be247c ["INT_ADD", "register:40f0:8", ["const:be247c:8", "const:4:8"]]
- 00be247c ["CALL", null, ["callee:00c5f050:8"]]
+ 00be2700 ["INT_ADD", "register:40f0:8", ["const:be2700:8", "const:4:8"]]
+ 00be2700 ["CALL", null, ["callee:00c5f050:8"]]
- 00be247c bytes 51f20194
+ 00be2700 bytes 54f20194
- 00be2494 ["INT_ADD", "register:40f0:8", ["const:be2494:8", "const:4:8"]]
- 00be2494 ["CALL", null, ["callee:00c5c130:8"]]
+ 00be2718 ["INT_ADD", "register:40f0:8", ["const:be2718:8", "const:4:8"]]
+ 00be2718 ["CALL", null, ["callee:00c5c130:8"]]
- 00be2494 bytes 83e60194
+ 00be2718 bytes 86e60194
- 00be24bc ["INT_ADD", "register:40f0:8", ["const:be24bc:8", "const:4:8"]]
- 00be24bc ["CALL", null, ["callee:00c5f1b0:8"]]
+ 00be2740 ["INT_ADD", "register:40f0:8", ["const:be2740:8", "const:4:8"]]
+ 00be2740 ["CALL", null, ["callee:00c5f1b0:8"]]
- 00be24bc bytes 99f20194
+ 00be2740 bytes 9cf20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f97494d53c41bcd81f7ae89b29a69abd"></a>

### [`00be27b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be27b8.md) → [`00be2a3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2a3c.md) _ZNSt6__ndk16vectorIN8firebase4auth17UserInfoInterfaceENS_9allocatorIS3_EEE21__push_back_slow_pathIRKS3_EEvOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5ef60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef60.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md) [`00c5ef40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ef40.md)
- 新版 呼出元 1件 [`00c5f1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1f0.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md) [`00c5f1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f1d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be27b8.md#insn-00be2854) · [`00be286c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be27b8.md#insn-00be286c) · [`00be288c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be27b8.md#insn-00be288c)
- 新版 [`00be2ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2a3c.md#insn-00be2ad8) · [`00be2af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2a3c.md#insn-00be2af0) · [`00be2b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2a3c.md#insn-00be2b10)

~~~diff
- 00be2854 ["INT_ADD", "register:40f0:8", ["const:be2854:8", "const:4:8"]]
- 00be2854 ["CALL", null, ["callee:00c591c0:8"]]
+ 00be2ad8 ["INT_ADD", "register:40f0:8", ["const:be2ad8:8", "const:4:8"]]
+ 00be2ad8 ["CALL", null, ["callee:00c591c0:8"]]
- 00be2854 bytes b7d90194
+ 00be2ad8 bytes bad90194
- 00be286c ["INT_ADD", "register:40f0:8", ["const:be286c:8", "const:4:8"]]
- 00be286c ["CALL", null, ["callee:00c5f1d0:8"]]
+ 00be2af0 ["INT_ADD", "register:40f0:8", ["const:be2af0:8", "const:4:8"]]
+ 00be2af0 ["CALL", null, ["callee:00c5f1d0:8"]]
- 00be286c bytes b5f10194
+ 00be2af0 bytes b8f10194
- 00be288c ["INT_ADD", "register:40f0:8", ["const:be288c:8", "const:4:8"]]
- 00be288c ["CALL", null, ["callee:00c5f1d0:8"]]
+ 00be2b10 ["INT_ADD", "register:40f0:8", ["const:be2b10:8", "const:4:8"]]
+ 00be2b10 ["CALL", null, ["callee:00c5f1d0:8"]]
- 00be288c bytes adf10194
+ 00be2b10 bytes b0f10194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4e35fa21c5359dafb1dcb2c087ad429"></a>

### [`00be2968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2968.md) → [`00be2bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2bec.md) _ZNK8firebase4auth4User18GetTokenLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2968.md#insn-00be2988) · [`00be2994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2968.md#insn-00be2994) · [`00be29a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2968.md#insn-00be29a0)
- 新版 [`00be2c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2bec.md#insn-00be2c0c) · [`00be2c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2bec.md#insn-00be2c18) · [`00be2c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2bec.md#insn-00be2c24)

~~~diff
- 00be2988 ["INT_ADD", "register:40f0:8", ["const:be2988:8", "const:4:8"]]
- 00be2988 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be2c0c ["INT_ADD", "register:40f0:8", ["const:be2c0c:8", "const:4:8"]]
+ 00be2c0c ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2988 bytes 46e40194
+ 00be2c0c bytes 49e40194
- 00be2994 ["INT_ADD", "register:40f0:8", ["const:be2994:8", "const:4:8"]]
- 00be2994 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be2c18 ["INT_ADD", "register:40f0:8", ["const:be2c18:8", "const:4:8"]]
+ 00be2c18 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2994 bytes 47e40194
+ 00be2c18 bytes 4ae40194
- 00be29a0 ["INT_ADD", "register:40f0:8", ["const:be29a0:8", "const:4:8"]]
- 00be29a0 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be2c24 ["INT_ADD", "register:40f0:8", ["const:be2c24:8", "const:4:8"]]
+ 00be2c24 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be29a0 bytes dce40194
+ 00be2c24 bytes dfe40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4fc71fe7437ccac3fbac99657789e1e9"></a>

### [`00be29f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be29f8.md) → [`00be2c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2c7c.md) _ZNK8firebase4auth4User24UpdatePasswordLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be29f8.md#insn-00be2a18) · [`00be2a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be29f8.md#insn-00be2a24) · [`00be2a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be29f8.md#insn-00be2a30)
- 新版 [`00be2c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2c7c.md#insn-00be2c9c) · [`00be2ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2c7c.md#insn-00be2ca8) · [`00be2cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2c7c.md#insn-00be2cb4)

~~~diff
- 00be2a18 ["INT_ADD", "register:40f0:8", ["const:be2a18:8", "const:4:8"]]
- 00be2a18 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be2c9c ["INT_ADD", "register:40f0:8", ["const:be2c9c:8", "const:4:8"]]
+ 00be2c9c ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2a18 bytes 22e40194
+ 00be2c9c bytes 25e40194
- 00be2a24 ["INT_ADD", "register:40f0:8", ["const:be2a24:8", "const:4:8"]]
- 00be2a24 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be2ca8 ["INT_ADD", "register:40f0:8", ["const:be2ca8:8", "const:4:8"]]
+ 00be2ca8 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2a24 bytes 23e40194
+ 00be2ca8 bytes 26e40194
- 00be2a30 ["INT_ADD", "register:40f0:8", ["const:be2a30:8", "const:4:8"]]
- 00be2a30 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be2cb4 ["INT_ADD", "register:40f0:8", ["const:be2cb4:8", "const:4:8"]]
+ 00be2cb4 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2a30 bytes b8e40194
+ 00be2cb4 bytes bbe40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15ede33a79c5fc705b752f6807950976"></a>

### [`00be2a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2a88.md) → [`00be2d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d0c.md) _ZNK8firebase4auth4User28LinkWithCredentialLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2a88.md#insn-00be2aa8) · [`00be2ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2a88.md#insn-00be2ab4) · [`00be2ac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2a88.md#insn-00be2ac0)
- 新版 [`00be2d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d0c.md#insn-00be2d2c) · [`00be2d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d0c.md#insn-00be2d38) · [`00be2d44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d0c.md#insn-00be2d44)

~~~diff
- 00be2aa8 ["INT_ADD", "register:40f0:8", ["const:be2aa8:8", "const:4:8"]]
- 00be2aa8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be2d2c ["INT_ADD", "register:40f0:8", ["const:be2d2c:8", "const:4:8"]]
+ 00be2d2c ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2aa8 bytes fee30194
+ 00be2d2c bytes 01e40194
- 00be2ab4 ["INT_ADD", "register:40f0:8", ["const:be2ab4:8", "const:4:8"]]
- 00be2ab4 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be2d38 ["INT_ADD", "register:40f0:8", ["const:be2d38:8", "const:4:8"]]
+ 00be2d38 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2ab4 bytes ffe30194
+ 00be2d38 bytes 02e40194
- 00be2ac0 ["INT_ADD", "register:40f0:8", ["const:be2ac0:8", "const:4:8"]]
- 00be2ac0 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be2d44 ["INT_ADD", "register:40f0:8", ["const:be2d44:8", "const:4:8"]]
+ 00be2d44 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2ac0 bytes 94e40194
+ 00be2d44 bytes 97e40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be72d817f8ece48bf93d2e1844020cd3"></a>

### [`00be2b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2b18.md) → [`00be2d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d9c.md) _ZNK8firebase4auth4User24ReauthenticateLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2b18.md#insn-00be2b38) · [`00be2b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2b18.md#insn-00be2b44) · [`00be2b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2b18.md#insn-00be2b50)
- 新版 [`00be2dbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d9c.md#insn-00be2dbc) · [`00be2dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d9c.md#insn-00be2dc8) · [`00be2dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2d9c.md#insn-00be2dd4)

~~~diff
- 00be2b38 ["INT_ADD", "register:40f0:8", ["const:be2b38:8", "const:4:8"]]
- 00be2b38 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be2dbc ["INT_ADD", "register:40f0:8", ["const:be2dbc:8", "const:4:8"]]
+ 00be2dbc ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2b38 bytes dae30194
+ 00be2dbc bytes dde30194
- 00be2b44 ["INT_ADD", "register:40f0:8", ["const:be2b44:8", "const:4:8"]]
- 00be2b44 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be2dc8 ["INT_ADD", "register:40f0:8", ["const:be2dc8:8", "const:4:8"]]
+ 00be2dc8 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2b44 bytes dbe30194
+ 00be2dc8 bytes dee30194
- 00be2b50 ["INT_ADD", "register:40f0:8", ["const:be2b50:8", "const:4:8"]]
- 00be2b50 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be2dd4 ["INT_ADD", "register:40f0:8", ["const:be2dd4:8", "const:4:8"]]
+ 00be2dd4 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2b50 bytes 70e40194
+ 00be2dd4 bytes 73e40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5dd3ccda85c25b7749f4d036a8b887cd"></a>

### [`00be2ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2ba8.md) → [`00be2e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2e2c.md) _ZNK8firebase4auth4User39ReauthenticateAndRetrieveDataLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2ba8.md#insn-00be2bc8) · [`00be2bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2ba8.md#insn-00be2bd4) · [`00be2be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2ba8.md#insn-00be2be0)
- 新版 [`00be2e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2e2c.md#insn-00be2e4c) · [`00be2e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2e2c.md#insn-00be2e58) · [`00be2e64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2e2c.md#insn-00be2e64)

~~~diff
- 00be2bc8 ["INT_ADD", "register:40f0:8", ["const:be2bc8:8", "const:4:8"]]
- 00be2bc8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be2e4c ["INT_ADD", "register:40f0:8", ["const:be2e4c:8", "const:4:8"]]
+ 00be2e4c ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2bc8 bytes b6e30194
+ 00be2e4c bytes b9e30194
- 00be2bd4 ["INT_ADD", "register:40f0:8", ["const:be2bd4:8", "const:4:8"]]
- 00be2bd4 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be2e58 ["INT_ADD", "register:40f0:8", ["const:be2e58:8", "const:4:8"]]
+ 00be2e58 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2bd4 bytes b7e30194
+ 00be2e58 bytes bae30194
- 00be2be0 ["INT_ADD", "register:40f0:8", ["const:be2be0:8", "const:4:8"]]
- 00be2be0 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be2e64 ["INT_ADD", "register:40f0:8", ["const:be2e64:8", "const:4:8"]]
+ 00be2e64 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2be0 bytes 4ce40194
+ 00be2e64 bytes 4fe40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-df069fa3866cb0fd0d0a0ca389a94921"></a>

### [`00be2c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2c38.md) → [`00be2ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2ebc.md) _ZNK8firebase4auth4User31SendEmailVerificationLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2c38.md#insn-00be2c58) · [`00be2c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2c38.md#insn-00be2c64) · [`00be2c70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2c38.md#insn-00be2c70)
- 新版 [`00be2edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2ebc.md#insn-00be2edc) · [`00be2ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2ebc.md#insn-00be2ee8) · [`00be2ef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2ebc.md#insn-00be2ef4)

~~~diff
- 00be2c58 ["INT_ADD", "register:40f0:8", ["const:be2c58:8", "const:4:8"]]
- 00be2c58 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be2edc ["INT_ADD", "register:40f0:8", ["const:be2edc:8", "const:4:8"]]
+ 00be2edc ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2c58 bytes 92e30194
+ 00be2edc bytes 95e30194
- 00be2c64 ["INT_ADD", "register:40f0:8", ["const:be2c64:8", "const:4:8"]]
- 00be2c64 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be2ee8 ["INT_ADD", "register:40f0:8", ["const:be2ee8:8", "const:4:8"]]
+ 00be2ee8 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2c64 bytes 93e30194
+ 00be2ee8 bytes 96e30194
- 00be2c70 ["INT_ADD", "register:40f0:8", ["const:be2c70:8", "const:4:8"]]
- 00be2c70 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be2ef4 ["INT_ADD", "register:40f0:8", ["const:be2ef4:8", "const:4:8"]]
+ 00be2ef4 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2c70 bytes 28e40194
+ 00be2ef4 bytes 2be40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e593b6a38f6d111ac4639da3dc20dda3"></a>

### [`00be2cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2cc8.md) → [`00be2f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2f4c.md) _ZNK8firebase4auth4User50SendEmailVerificationBeforeUpdatingEmailLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2ce8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2cc8.md#insn-00be2ce8) · [`00be2cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2cc8.md#insn-00be2cf4) · [`00be2d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2cc8.md#insn-00be2d00)
- 新版 [`00be2f6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2f4c.md#insn-00be2f6c) · [`00be2f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2f4c.md#insn-00be2f78) · [`00be2f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2f4c.md#insn-00be2f84)

~~~diff
- 00be2ce8 ["INT_ADD", "register:40f0:8", ["const:be2ce8:8", "const:4:8"]]
- 00be2ce8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be2f6c ["INT_ADD", "register:40f0:8", ["const:be2f6c:8", "const:4:8"]]
+ 00be2f6c ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2ce8 bytes 6ee30194
+ 00be2f6c bytes 71e30194
- 00be2cf4 ["INT_ADD", "register:40f0:8", ["const:be2cf4:8", "const:4:8"]]
- 00be2cf4 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be2f78 ["INT_ADD", "register:40f0:8", ["const:be2f78:8", "const:4:8"]]
+ 00be2f78 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2cf4 bytes 6fe30194
+ 00be2f78 bytes 72e30194
- 00be2d00 ["INT_ADD", "register:40f0:8", ["const:be2d00:8", "const:4:8"]]
- 00be2d00 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be2f84 ["INT_ADD", "register:40f0:8", ["const:be2f84:8", "const:4:8"]]
+ 00be2f84 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2d00 bytes 04e40194
+ 00be2f84 bytes 07e40194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-319300447a9fcbd8c8aa2b752dccb518"></a>

### [`00be2d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2d58.md) → [`00be2fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2fdc.md) _ZNK8firebase4auth4User16UnlinkLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2d58.md#insn-00be2d78) · [`00be2d84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2d58.md#insn-00be2d84) · [`00be2d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2d58.md#insn-00be2d90)
- 新版 [`00be2ffc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2fdc.md#insn-00be2ffc) · [`00be3008`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2fdc.md#insn-00be3008) · [`00be3014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be2/00be2fdc.md#insn-00be3014)

~~~diff
- 00be2d78 ["INT_ADD", "register:40f0:8", ["const:be2d78:8", "const:4:8"]]
- 00be2d78 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be2ffc ["INT_ADD", "register:40f0:8", ["const:be2ffc:8", "const:4:8"]]
+ 00be2ffc ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2d78 bytes 4ae30194
+ 00be2ffc bytes 4de30194
- 00be2d84 ["INT_ADD", "register:40f0:8", ["const:be2d84:8", "const:4:8"]]
- 00be2d84 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be3008 ["INT_ADD", "register:40f0:8", ["const:be3008:8", "const:4:8"]]
+ 00be3008 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2d84 bytes 4be30194
+ 00be3008 bytes 4ee30194
- 00be2d90 ["INT_ADD", "register:40f0:8", ["const:be2d90:8", "const:4:8"]]
- 00be2d90 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be3014 ["INT_ADD", "register:40f0:8", ["const:be3014:8", "const:4:8"]]
+ 00be3014 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2d90 bytes e0e30194
+ 00be3014 bytes e3e30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7682698aed316d2ac5e05d25f12b5ec9"></a>

### [`00be2de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2de8.md) → [`00be306c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be306c.md) _ZNK8firebase4auth4User27UpdateUserProfileLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2de8.md#insn-00be2e08) · [`00be2e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2de8.md#insn-00be2e14) · [`00be2e20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2de8.md#insn-00be2e20)
- 新版 [`00be308c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be306c.md#insn-00be308c) · [`00be3098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be306c.md#insn-00be3098) · [`00be30a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be306c.md#insn-00be30a4)

~~~diff
- 00be2e08 ["INT_ADD", "register:40f0:8", ["const:be2e08:8", "const:4:8"]]
- 00be2e08 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be308c ["INT_ADD", "register:40f0:8", ["const:be308c:8", "const:4:8"]]
+ 00be308c ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2e08 bytes 26e30194
+ 00be308c bytes 29e30194
- 00be2e14 ["INT_ADD", "register:40f0:8", ["const:be2e14:8", "const:4:8"]]
- 00be2e14 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be3098 ["INT_ADD", "register:40f0:8", ["const:be3098:8", "const:4:8"]]
+ 00be3098 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2e14 bytes 27e30194
+ 00be3098 bytes 2ae30194
- 00be2e20 ["INT_ADD", "register:40f0:8", ["const:be2e20:8", "const:4:8"]]
- 00be2e20 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be30a4 ["INT_ADD", "register:40f0:8", ["const:be30a4:8", "const:4:8"]]
+ 00be30a4 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2e20 bytes bce30194
+ 00be30a4 bytes bfe30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9068976a1da3ff7f950cd63007753251"></a>

### [`00be2e78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2e78.md) → [`00be30fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be30fc.md) _ZNK8firebase4auth4User16ReloadLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2e78.md#insn-00be2e98) · [`00be2ea4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2e78.md#insn-00be2ea4) · [`00be2eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2e78.md#insn-00be2eb0)
- 新版 [`00be311c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be30fc.md#insn-00be311c) · [`00be3128`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be30fc.md#insn-00be3128) · [`00be3134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be30fc.md#insn-00be3134)

~~~diff
- 00be2e98 ["INT_ADD", "register:40f0:8", ["const:be2e98:8", "const:4:8"]]
- 00be2e98 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be311c ["INT_ADD", "register:40f0:8", ["const:be311c:8", "const:4:8"]]
+ 00be311c ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2e98 bytes 02e30194
+ 00be311c bytes 05e30194
- 00be2ea4 ["INT_ADD", "register:40f0:8", ["const:be2ea4:8", "const:4:8"]]
- 00be2ea4 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be3128 ["INT_ADD", "register:40f0:8", ["const:be3128:8", "const:4:8"]]
+ 00be3128 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2ea4 bytes 03e30194
+ 00be3128 bytes 06e30194
- 00be2eb0 ["INT_ADD", "register:40f0:8", ["const:be2eb0:8", "const:4:8"]]
- 00be2eb0 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be3134 ["INT_ADD", "register:40f0:8", ["const:be3134:8", "const:4:8"]]
+ 00be3134 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2eb0 bytes 98e30194
+ 00be3134 bytes 9be30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-914eca004e75404888daa28306fc1395"></a>

### [`00be2f08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2f08.md) → [`00be318c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be318c.md) _ZNK8firebase4auth4User16DeleteLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2f08.md#insn-00be2f28) · [`00be2f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2f08.md#insn-00be2f34) · [`00be2f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2f08.md#insn-00be2f40)
- 新版 [`00be31ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be318c.md#insn-00be31ac) · [`00be31b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be318c.md#insn-00be31b8) · [`00be31c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be318c.md#insn-00be31c4)

~~~diff
- 00be2f28 ["INT_ADD", "register:40f0:8", ["const:be2f28:8", "const:4:8"]]
- 00be2f28 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be31ac ["INT_ADD", "register:40f0:8", ["const:be31ac:8", "const:4:8"]]
+ 00be31ac ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2f28 bytes dee20194
+ 00be31ac bytes e1e20194
- 00be2f34 ["INT_ADD", "register:40f0:8", ["const:be2f34:8", "const:4:8"]]
- 00be2f34 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be31b8 ["INT_ADD", "register:40f0:8", ["const:be31b8:8", "const:4:8"]]
+ 00be31b8 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2f34 bytes dfe20194
+ 00be31b8 bytes e2e20194
- 00be2f40 ["INT_ADD", "register:40f0:8", ["const:be2f40:8", "const:4:8"]]
- 00be2f40 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be31c4 ["INT_ADD", "register:40f0:8", ["const:be31c4:8", "const:4:8"]]
+ 00be31c4 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2f40 bytes 74e30194
+ 00be31c4 bytes 77e30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c2db6068a496c55fd3c2e8710d480f51"></a>

### [`00be2f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2f98.md) → [`00be321c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be321c.md) _ZNK8firebase4auth4User37UpdatePhoneNumberCredentialLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be2fb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2f98.md#insn-00be2fb8) · [`00be2fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2f98.md#insn-00be2fc4) · [`00be2fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be2/00be2f98.md#insn-00be2fd0)
- 新版 [`00be323c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be321c.md#insn-00be323c) · [`00be3248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be321c.md#insn-00be3248) · [`00be3254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be321c.md#insn-00be3254)

~~~diff
- 00be2fb8 ["INT_ADD", "register:40f0:8", ["const:be2fb8:8", "const:4:8"]]
- 00be2fb8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be323c ["INT_ADD", "register:40f0:8", ["const:be323c:8", "const:4:8"]]
+ 00be323c ["CALL", null, ["callee:00c5bd30:8"]]
- 00be2fb8 bytes bae20194
+ 00be323c bytes bde20194
- 00be2fc4 ["INT_ADD", "register:40f0:8", ["const:be2fc4:8", "const:4:8"]]
- 00be2fc4 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00be3248 ["INT_ADD", "register:40f0:8", ["const:be3248:8", "const:4:8"]]
+ 00be3248 ["CALL", null, ["callee:00c5bd40:8"]]
- 00be2fc4 bytes bbe20194
+ 00be3248 bytes bee20194
- 00be2fd0 ["INT_ADD", "register:40f0:8", ["const:be2fd0:8", "const:4:8"]]
- 00be2fd0 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00be3254 ["INT_ADD", "register:40f0:8", ["const:be3254:8", "const:4:8"]]
+ 00be3254 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00be2fd0 bytes 50e30194
+ 00be3254 bytes 53e30194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fadc04b4deade265f137eed594a18453"></a>

### [`00be3028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be3028.md) → [`00be32ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be32ac.md) _ZN8firebase4auth4User18GetTokenThreadSafeEb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 10件 [`0087c3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087c/0087c3c0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb10.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0087c728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087c/0087c728.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be3058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be3028.md#insn-00be3058) · [`00be3060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be3028.md#insn-00be3060) · [`00be307c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be3028.md#insn-00be307c)
- 新版 [`00be32dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be32ac.md#insn-00be32dc) · [`00be32e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be32ac.md#insn-00be32e4) · [`00be3300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be32ac.md#insn-00be3300)

~~~diff
- 00be3058 ["INT_ADD", "register:40f0:8", ["const:be3058:8", "const:4:8"]]
- 00be3058 ["CALL", null, ["callee:00c5bda0:8"]]
+ 00be32dc ["INT_ADD", "register:40f0:8", ["const:be32dc:8", "const:4:8"]]
+ 00be32dc ["CALL", null, ["callee:00c5bda0:8"]]
- 00be3058 bytes aee20194
+ 00be32dc bytes b1e20194
- 00be3060 ["INT_ADD", "register:40f0:8", ["const:be3060:8", "const:4:8"]]
- 00be3060 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00be32e4 ["INT_ADD", "register:40f0:8", ["const:be32e4:8", "const:4:8"]]
+ 00be32e4 ["CALL", null, ["callee:00c5bd30:8"]]
- 00be3060 bytes 90e20194
+ 00be32e4 bytes 93e20194
- 00be307c ["COPY", "register:0:8", ["register:4040:8"]]
- 00be307c ["INT_ADD", "register:40f0:8", ["const:be307c:8", "const:4:8"]]
- 00be307c ["CALLIND", null, ["register:0:8"]]
+ 00be3300 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00be3300 ["INT_ADD", "register:40f0:8", ["const:be3300:8", "const:4:8"]]
+ 00be3300 ["CALLIND", null, ["register:0:8"]]
- 00be307c bytes 00013fd6
+ 00be3300 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-568e0caad4075825b409a5c563c248ff"></a>

### [`00be3270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be3270.md) → [`00be34f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be34f4.md) _ZN8firebase4auth17UserInfoInterfaceD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5ec20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ec20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5eeb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eeb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be3280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be3/00be3270.md#insn-00be3280)
- 新版 [`00be3504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be3/00be34f4.md#insn-00be3504)

~~~diff
- 00be3280 ["INT_ADD", "register:40f0:8", ["const:be3280:8", "const:4:8"]]
- 00be3280 ["CALL", null, ["callee:00c5eeb0:8"]]
+ 00be3504 ["INT_ADD", "register:40f0:8", ["const:be3504:8", "const:4:8"]]
+ 00be3504 ["CALL", null, ["callee:00c5eeb0:8"]]
- 00be3280 bytes 68ee0194
+ 00be3504 bytes 6bee0194
~~~


<a id="compare-d8ef95b3c60f63b6034969d7275999e7"></a>

### [`00be96e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96e8.md) → [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) FUN_00be996c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00be96c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96c8.md) [`00be96e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96e8.md) · 呼出先 5件 [`00be96e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96e8.md) [`00beffb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00beffb0.md) [`00bf03cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf03cc.md) [`00bf0624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0624.md) [`00c54458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54458.md)
- 新版 呼出元 2件 [`00be994c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be994c.md) [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) · 呼出先 5件 [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) [`00bf0234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md) [`00bf0650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md) [`00bf08a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md) [`00c546dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c546dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00be978c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96e8.md#insn-00be978c) · [`00be9798`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96e8.md#insn-00be9798) · [`00be97bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96e8.md#insn-00be97bc)
- 新版 [`00be9a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md#insn-00be9a10) · [`00be9a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md#insn-00be9a1c) · [`00be9a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md#insn-00be9a40)

~~~diff
- 00be978c ["INT_ADD", "register:40f0:8", ["const:be978c:8", "const:4:8"]]
- 00be978c ["CALL", null, ["callee:00c546dc:8"]]
+ 00be9a10 ["INT_ADD", "register:40f0:8", ["const:be9a10:8", "const:4:8"]]
+ 00be9a10 ["CALL", null, ["callee:00c546dc:8"]]
- 00be978c bytes 33ab0194
+ 00be9a10 bytes 33ab0194
- 00be9798 ["INT_ADD", "register:40f0:8", ["const:be9798:8", "const:4:8"]]
- 00be9798 ["CALL", null, ["callee:00c546dc:8"]]
+ 00be9a1c ["INT_ADD", "register:40f0:8", ["const:be9a1c:8", "const:4:8"]]
+ 00be9a1c ["CALL", null, ["callee:00c546dc:8"]]
- 00be9798 bytes 30ab0194
+ 00be9a1c bytes 30ab0194
- 00be97bc ["INT_ADD", "register:40f0:8", ["const:be97bc:8", "const:4:8"]]
- 00be97bc ["CALL", null, ["callee:00c546dc:8"]]
+ 00be9a40 ["INT_ADD", "register:40f0:8", ["const:be9a40:8", "const:4:8"]]
+ 00be9a40 ["CALL", null, ["callee:00c546dc:8"]]
- 00be97bc bytes 27ab0194
+ 00be9a40 bytes 27ab0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0e55e058835434a0162727902643aee"></a>

### [`00beffb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00beffb0.md) → [`00bf0234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md) FUN_00bf0234

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00be96e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96e8.md) · 呼出先 2件 [`00bf03cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf03cc.md) [`00c54458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54458.md)
- 新版 呼出元 1件 [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) · 呼出先 2件 [`00bf0650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md) [`00c546dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c546dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00beffb0.md#insn-00bf0000) · [`00bf004c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00beffb0.md#insn-00bf004c) · [`00bf0068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00beffb0.md#insn-00bf0068)
- 新版 [`00bf0284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md#insn-00bf0284) · [`00bf02d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md#insn-00bf02d0) · [`00bf02ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md#insn-00bf02ec)

~~~diff
- 00bf0000 ["INT_ADD", "register:40f0:8", ["const:bf0000:8", "const:4:8"]]
- 00bf0000 ["CALL", null, ["callee:00c546dc:8"]]
+ 00bf0284 ["INT_ADD", "register:40f0:8", ["const:bf0284:8", "const:4:8"]]
+ 00bf0284 ["CALL", null, ["callee:00c546dc:8"]]
- 00bf0000 bytes 16910194
+ 00bf0284 bytes 16910194
- 00bf004c ["INT_ADD", "register:40f0:8", ["const:bf004c:8", "const:4:8"]]
- 00bf004c ["CALL", null, ["callee:00bf0650:8"]]
+ 00bf02d0 ["INT_ADD", "register:40f0:8", ["const:bf02d0:8", "const:4:8"]]
+ 00bf02d0 ["CALL", null, ["callee:00bf0650:8"]]
- 00bf004c bytes e0000094
+ 00bf02d0 bytes e0000094
- 00bf0068 ["INT_ADD", "register:40f0:8", ["const:bf0068:8", "const:4:8"]]
- 00bf0068 ["CALL", null, ["callee:00c546dc:8"]]
+ 00bf02ec ["INT_ADD", "register:40f0:8", ["const:bf02ec:8", "const:4:8"]]
+ 00bf02ec ["CALL", null, ["callee:00c546dc:8"]]
- 00bf0068 bytes fc900194
+ 00bf02ec bytes fc900194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-525a58fc6d890455e5eafcec8f99791b"></a>

### [`00bf03cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf03cc.md) → [`00bf0650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md) FUN_00bf0650

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00be96e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96e8.md) [`00beffb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bef/00beffb0.md) · 呼出先 1件 [`00c54458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54458.md)
- 新版 呼出元 2件 [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) [`00bf0234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0234.md) · 呼出先 1件 [`00c546dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c546dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf03cc.md#insn-00bf0414) · [`00bf0424`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf03cc.md#insn-00bf0424) · [`00bf0444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf03cc.md#insn-00bf0444)
- 新版 [`00bf0698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md#insn-00bf0698) · [`00bf06a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md#insn-00bf06a8) · [`00bf06c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0650.md#insn-00bf06c8)

~~~diff
- 00bf0414 ["INT_ADD", "register:40f0:8", ["const:bf0414:8", "const:4:8"]]
- 00bf0414 ["CALL", null, ["callee:00c546dc:8"]]
+ 00bf0698 ["INT_ADD", "register:40f0:8", ["const:bf0698:8", "const:4:8"]]
+ 00bf0698 ["CALL", null, ["callee:00c546dc:8"]]
- 00bf0414 bytes 11900194
+ 00bf0698 bytes 11900194
- 00bf0424 ["INT_ADD", "register:40f0:8", ["const:bf0424:8", "const:4:8"]]
- 00bf0424 ["CALL", null, ["callee:00c546dc:8"]]
+ 00bf06a8 ["INT_ADD", "register:40f0:8", ["const:bf06a8:8", "const:4:8"]]
+ 00bf06a8 ["CALL", null, ["callee:00c546dc:8"]]
- 00bf0424 bytes 0d900194
+ 00bf06a8 bytes 0d900194
- 00bf0444 ["INT_ADD", "register:40f0:8", ["const:bf0444:8", "const:4:8"]]
- 00bf0444 ["CALL", null, ["callee:00c546dc:8"]]
+ 00bf06c8 ["INT_ADD", "register:40f0:8", ["const:bf06c8:8", "const:4:8"]]
+ 00bf06c8 ["CALL", null, ["callee:00c546dc:8"]]
- 00bf0444 bytes 05900194
+ 00bf06c8 bytes 05900194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-98a74140a6178e22161d4b930fbda681"></a>

### [`00bf0624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0624.md) → [`00bf08a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md) FUN_00bf08a8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00be96e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00be9/00be96e8.md) · 呼出先 1件 [`00c54458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54458.md)
- 新版 呼出元 1件 [`00be996c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00be9/00be996c.md) · 呼出先 1件 [`00c546dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c546dc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf06c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0624.md#insn-00bf06c4) · [`00bf06e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0624.md#insn-00bf06e8) · [`00bf0704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0624.md#insn-00bf0704)
- 新版 [`00bf0948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md#insn-00bf0948) · [`00bf096c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md#insn-00bf096c) · [`00bf0988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf08a8.md#insn-00bf0988)

~~~diff
- 00bf06c4 ["INT_ADD", "register:40f0:8", ["const:bf06c4:8", "const:4:8"]]
- 00bf06c4 ["CALL", null, ["callee:00c546dc:8"]]
+ 00bf0948 ["INT_ADD", "register:40f0:8", ["const:bf0948:8", "const:4:8"]]
+ 00bf0948 ["CALL", null, ["callee:00c546dc:8"]]
- 00bf06c4 bytes 658f0194
+ 00bf0948 bytes 658f0194
- 00bf06e8 ["INT_ADD", "register:40f0:8", ["const:bf06e8:8", "const:4:8"]]
- 00bf06e8 ["CALL", null, ["callee:00c546dc:8"]]
+ 00bf096c ["INT_ADD", "register:40f0:8", ["const:bf096c:8", "const:4:8"]]
+ 00bf096c ["CALL", null, ["callee:00c546dc:8"]]
- 00bf06e8 bytes 5c8f0194
+ 00bf096c bytes 5c8f0194
- 00bf0704 ["INT_ADD", "register:40f0:8", ["const:bf0704:8", "const:4:8"]]
- 00bf0704 ["CALL", null, ["callee:00c546dc:8"]]
+ 00bf0988 ["INT_ADD", "register:40f0:8", ["const:bf0988:8", "const:4:8"]]
+ 00bf0988 ["CALL", null, ["callee:00c546dc:8"]]
- 00bf0704 bytes 558f0194
+ 00bf0988 bytes 558f0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93f3cddf6fc5a74560dc81d55eadf2d6"></a>

### [`00bf0af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0af0.md) → [`00bf0d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d74.md) _ZSt18uncaught_exceptionv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e190.md) · 呼出先 1件 [`00c5efa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efa0.md)
- 新版 呼出元 1件 [`00c5e420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e420.md) · 呼出先 1件 [`00c5f230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f230.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0af0.md#insn-00bf0afc)
- 新版 [`00bf0d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0d74.md#insn-00bf0d80)

~~~diff
- 00bf0afc ["INT_ADD", "register:40f0:8", ["const:bf0afc:8", "const:4:8"]]
- 00bf0afc ["CALL", null, ["callee:00c5f230:8"]]
+ 00bf0d80 ["INT_ADD", "register:40f0:8", ["const:bf0d80:8", "const:4:8"]]
+ 00bf0d80 ["CALL", null, ["callee:00c5f230:8"]]
- 00bf0afc bytes 29b90194
+ 00bf0d80 bytes 2cb90194
~~~


<a id="compare-7cd41ded615f06f9c078c07ec3510497"></a>

### [`00bf0b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0b40.md) → [`00bf0dc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0dc4.md) _ZNSt13exception_ptraSERKS_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5efd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efd0.md) · 呼出先 2件 [`00c5efb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efb0.md) [`00c5efc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efc0.md)
- 新版 呼出元 1件 [`00c5f260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f260.md) · 呼出先 2件 [`00c5f240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f240.md) [`00c5f250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f250.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0b40.md#insn-00bf0b68) · [`00bf0b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0b40.md#insn-00bf0b70)
- 新版 [`00bf0dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0dc4.md#insn-00bf0dec) · [`00bf0df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0dc4.md#insn-00bf0df4)

~~~diff
- 00bf0b68 ["INT_ADD", "register:40f0:8", ["const:bf0b68:8", "const:4:8"]]
- 00bf0b68 ["CALL", null, ["callee:00c5f250:8"]]
+ 00bf0dec ["INT_ADD", "register:40f0:8", ["const:bf0dec:8", "const:4:8"]]
+ 00bf0dec ["CALL", null, ["callee:00c5f250:8"]]
- 00bf0b68 bytes 16b90194
+ 00bf0dec bytes 19b90194
- 00bf0b70 ["INT_ADD", "register:40f0:8", ["const:bf0b70:8", "const:4:8"]]
- 00bf0b70 ["CALL", null, ["callee:00c5f240:8"]]
+ 00bf0df4 ["INT_ADD", "register:40f0:8", ["const:bf0df4:8", "const:4:8"]]
+ 00bf0df4 ["CALL", null, ["callee:00c5f240:8"]]
- 00bf0b70 bytes 10b90194
+ 00bf0df4 bytes 13b90194
~~~


<a id="compare-1f5b0451f32fb1c2532a15dc3eecbe22"></a>

### [`00bf0bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0bd8.md) → [`00bf0e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e5c.md) _ZSt17current_exceptionv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59600.md) · 呼出先 1件 [`00c5efe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5efe0.md)
- 新版 呼出元 1件 [`00c59890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59890.md) · 呼出先 1件 [`00c5f270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0bec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0bd8.md#insn-00bf0bec)
- 新版 [`00bf0e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0e5c.md#insn-00bf0e70)

~~~diff
- 00bf0bec ["INT_ADD", "register:40f0:8", ["const:bf0bec:8", "const:4:8"]]
- 00bf0bec ["CALL", null, ["callee:00c5f270:8"]]
+ 00bf0e70 ["INT_ADD", "register:40f0:8", ["const:bf0e70:8", "const:4:8"]]
+ 00bf0e70 ["CALL", null, ["callee:00c5f270:8"]]
- 00bf0bec bytes fdb80194
+ 00bf0e70 bytes 00b90194
~~~


<a id="compare-7ee9d67be580c3b5ed3b5ced4419f3ec"></a>

### [`00bf0c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0c1c.md) → [`00bf0ea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ea0.md) _ZNSt16nested_exceptionD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5eff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5eff0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f280.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0c30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0c1c.md#insn-00bf0c30)
- 新版 [`00bf0eb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ea0.md#insn-00bf0eb4)

~~~diff
- 00bf0c30 ["INT_ADD", "register:40f0:8", ["const:bf0c30:8", "const:4:8"]]
- 00bf0c30 ["CALL", null, ["callee:00c5f280:8"]]
+ 00bf0eb4 ["INT_ADD", "register:40f0:8", ["const:bf0eb4:8", "const:4:8"]]
+ 00bf0eb4 ["CALL", null, ["callee:00c5f280:8"]]
- 00bf0c30 bytes f0b80194
+ 00bf0eb4 bytes f3b80194
~~~


<a id="compare-b7b7ca7315194447bc1a1a66379a3090"></a>

### [`00bf0c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0c48.md) → [`00bf0ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ecc.md) _ZNKSt16nested_exception14rethrow_nestedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c59390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59390.md) [`00c59550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59550.md) [`00c59560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59560.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c59620`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59620.md) [`00c597e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597e0.md) [`00c597f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0c48.md#insn-00bf0c6c) · [`00bf0c74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0c48.md#insn-00bf0c74) · [`00bf0c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0c48.md#insn-00bf0c80)
- 新版 [`00bf0ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ecc.md#insn-00bf0ef0) · [`00bf0ef8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ecc.md#insn-00bf0ef8) · [`00bf0f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0ecc.md#insn-00bf0f04)

~~~diff
- 00bf0c6c ["INT_ADD", "register:40f0:8", ["const:bf0c6c:8", "const:4:8"]]
- 00bf0c6c ["CALL", null, ["callee:00c59620:8"]]
+ 00bf0ef0 ["INT_ADD", "register:40f0:8", ["const:bf0ef0:8", "const:4:8"]]
+ 00bf0ef0 ["CALL", null, ["callee:00c59620:8"]]
- 00bf0c6c bytes c9a10194
+ 00bf0ef0 bytes cca10194
- 00bf0c74 ["INT_ADD", "register:40f0:8", ["const:bf0c74:8", "const:4:8"]]
- 00bf0c74 ["CALL", null, ["callee:00c59350:8"]]
+ 00bf0ef8 ["INT_ADD", "register:40f0:8", ["const:bf0ef8:8", "const:4:8"]]
+ 00bf0ef8 ["CALL", null, ["callee:00c59350:8"]]
- 00bf0c74 bytes 13a10194
+ 00bf0ef8 bytes 16a10194
- 00bf0c80 ["INT_ADD", "register:40f0:8", ["const:bf0c80:8", "const:4:8"]]
- 00bf0c80 ["CALL", null, ["callee:00c597e0:8"]]
+ 00bf0f04 ["INT_ADD", "register:40f0:8", ["const:bf0f04:8", "const:4:8"]]
+ 00bf0f04 ["CALL", null, ["callee:00c597e0:8"]]
- 00bf0c80 bytes 34a20194
+ 00bf0f04 bytes 37a20194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-605eb269dc01ae2c2ea069b63a86309b"></a>

### [`00bf0ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0ca0.md) → [`00bf0f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f24.md) _ZSt17rethrow_exceptionSt13exception_ptr

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59560.md) · 呼出先 2件 [`00c590c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590c0.md) [`00c5f000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f000.md)
- 新版 呼出元 1件 [`00c597f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c597f0.md) · 呼出先 2件 [`00c59350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59350.md) [`00c5f290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f290.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf0cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0ca0.md#insn-00bf0cb0) · [`00bf0cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf0/00bf0ca0.md#insn-00bf0cb4)
- 新版 [`00bf0f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f24.md#insn-00bf0f34) · [`00bf0f38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf0/00bf0f24.md#insn-00bf0f38)

~~~diff
- 00bf0cb0 ["INT_ADD", "register:40f0:8", ["const:bf0cb0:8", "const:4:8"]]
- 00bf0cb0 ["CALL", null, ["callee:00c5f290:8"]]
+ 00bf0f34 ["INT_ADD", "register:40f0:8", ["const:bf0f34:8", "const:4:8"]]
+ 00bf0f34 ["CALL", null, ["callee:00c5f290:8"]]
- 00bf0cb0 bytes d4b80194
+ 00bf0f34 bytes d7b80194
- 00bf0cb4 ["INT_ADD", "register:40f0:8", ["const:bf0cb4:8", "const:4:8"]]
- 00bf0cb4 ["CALL", null, ["callee:00c59350:8"]]
+ 00bf0f38 ["INT_ADD", "register:40f0:8", ["const:bf0f38:8", "const:4:8"]]
+ 00bf0f38 ["CALL", null, ["callee:00c59350:8"]]
- 00bf0cb4 bytes 03a10194
+ 00bf0f38 bytes 06a10194
~~~


<a id="compare-2adfcf6c9d0f3a9593f1a4a34852e349"></a>

### [`00bf146c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf146c.md) → [`00bf16f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16f0.md) _ZNSt6__ndk112bad_weak_ptrD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5b830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b830.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bac0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf146c.md#insn-00bf1480)
- 新版 [`00bf1704`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf16f0.md#insn-00bf1704)

~~~diff
- 00bf1480 ["INT_ADD", "register:40f0:8", ["const:bf1480:8", "const:4:8"]]
- 00bf1480 ["CALL", null, ["callee:00c5bac0:8"]]
+ 00bf1704 ["INT_ADD", "register:40f0:8", ["const:bf1704:8", "const:4:8"]]
+ 00bf1704 ["CALL", null, ["callee:00c5bac0:8"]]
- 00bf1480 bytes eca80194
+ 00bf1704 bytes efa80194
~~~


<a id="compare-01adf7ba1f5772e5946dbaabc39cd0fb"></a>

### [`00bf14c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf14c0.md) → [`00bf1744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1744.md) _ZNSt6__ndk114__shared_count12__add_sharedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf14d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf14c0.md#insn-00bf14d4)
- 新版 [`00bf1758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1744.md#insn-00bf1758)

~~~diff
- 00bf14d4 ["INT_ADD", "register:40f0:8", ["const:bf14d4:8", "const:4:8"]]
- 00bf14d4 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00bf1758 ["INT_ADD", "register:40f0:8", ["const:bf1758:8", "const:4:8"]]
+ 00bf1758 ["CALL", null, ["callee:00c54ff0:8"]]
- 00bf14d4 bytes 238e0194
+ 00bf1758 bytes 268e0194
~~~


<a id="compare-2c3380139af9809d12352bf455c2b552"></a>

### [`00bf14e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf14e4.md) → [`00bf1768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1768.md) _ZNSt6__ndk114__shared_count16__release_sharedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf14e4.md#insn-00bf1500) · [`00bf1518`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf14e4.md#insn-00bf1518)
- 新版 [`00bf1784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1768.md#insn-00bf1784) · [`00bf179c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1768.md#insn-00bf179c)

~~~diff
- 00bf1500 ["INT_ADD", "register:40f0:8", ["const:bf1500:8", "const:4:8"]]
- 00bf1500 ["CALL", null, ["callee:00c55020:8"]]
+ 00bf1784 ["INT_ADD", "register:40f0:8", ["const:bf1784:8", "const:4:8"]]
+ 00bf1784 ["CALL", null, ["callee:00c55020:8"]]
- 00bf1500 bytes 248e0194
+ 00bf1784 bytes 278e0194
- 00bf1518 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bf1518 ["INT_ADD", "register:40f0:8", ["const:bf1518:8", "const:4:8"]]
- 00bf1518 ["CALLIND", null, ["register:0:8"]]
+ 00bf179c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bf179c ["INT_ADD", "register:40f0:8", ["const:bf179c:8", "const:4:8"]]
+ 00bf179c ["CALLIND", null, ["register:0:8"]]
- 00bf1518 bytes 00013fd6
+ 00bf179c bytes 00013fd6
~~~


<a id="compare-e0e8b6f28307020b72dc2f48e9536e1c"></a>

### [`00bf1534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1534.md) → [`00bf17b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf17b8.md) _ZNSt6__ndk119__shared_weak_count12__add_sharedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1534.md#insn-00bf1548)
- 新版 [`00bf17cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf17b8.md#insn-00bf17cc)

~~~diff
- 00bf1548 ["INT_ADD", "register:40f0:8", ["const:bf1548:8", "const:4:8"]]
- 00bf1548 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00bf17cc ["INT_ADD", "register:40f0:8", ["const:bf17cc:8", "const:4:8"]]
+ 00bf17cc ["CALL", null, ["callee:00c54ff0:8"]]
- 00bf1548 bytes 068e0194
+ 00bf17cc bytes 098e0194
~~~


<a id="compare-5d10a0c2d7a7a92cf0d86ebcbc1c4a71"></a>

### [`00bf1558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1558.md) → [`00bf17dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf17dc.md) _ZNSt6__ndk119__shared_weak_count10__add_weakEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf156c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1558.md#insn-00bf156c)
- 新版 [`00bf17f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf17dc.md#insn-00bf17f0)

~~~diff
- 00bf156c ["INT_ADD", "register:40f0:8", ["const:bf156c:8", "const:4:8"]]
- 00bf156c ["CALL", null, ["callee:00c54ff0:8"]]
+ 00bf17f0 ["INT_ADD", "register:40f0:8", ["const:bf17f0:8", "const:4:8"]]
+ 00bf17f0 ["CALL", null, ["callee:00c54ff0:8"]]
- 00bf156c bytes fd8d0194
+ 00bf17f0 bytes 008e0194
~~~


<a id="compare-fc8c0ee1a3a0a459d00824456a25c4e9"></a>

### [`00bf157c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf157c.md) → [`00bf1800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1800.md) _ZNSt6__ndk119__shared_weak_count16__release_sharedEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf157c.md#insn-00bf1598) · [`00bf15c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf157c.md#insn-00bf15c0) · [`00bf15d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf157c.md#insn-00bf15d4)
- 新版 [`00bf181c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1800.md#insn-00bf181c) · [`00bf1844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1800.md#insn-00bf1844) · [`00bf1858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf1800.md#insn-00bf1858)

~~~diff
- 00bf1598 ["INT_ADD", "register:40f0:8", ["const:bf1598:8", "const:4:8"]]
- 00bf1598 ["CALL", null, ["callee:00c55020:8"]]
+ 00bf181c ["INT_ADD", "register:40f0:8", ["const:bf181c:8", "const:4:8"]]
+ 00bf181c ["CALL", null, ["callee:00c55020:8"]]
- 00bf1598 bytes fe8d0194
+ 00bf181c bytes 018e0194
- 00bf15c0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bf15c0 ["INT_ADD", "register:40f0:8", ["const:bf15c0:8", "const:4:8"]]
- 00bf15c0 ["CALLIND", null, ["register:0:8"]]
+ 00bf1844 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bf1844 ["INT_ADD", "register:40f0:8", ["const:bf1844:8", "const:4:8"]]
+ 00bf1844 ["CALLIND", null, ["register:0:8"]]
- 00bf15c0 bytes 00013fd6
+ 00bf1844 bytes 00013fd6
- 00bf15d4 ["INT_ADD", "register:40f0:8", ["const:bf15d4:8", "const:4:8"]]
- 00bf15d4 ["CALL", null, ["callee:00c55020:8"]]
+ 00bf1858 ["INT_ADD", "register:40f0:8", ["const:bf1858:8", "const:4:8"]]
+ 00bf1858 ["CALL", null, ["callee:00c55020:8"]]
- 00bf15d4 bytes ef8d0194
+ 00bf1858 bytes f28d0194
~~~


<a id="compare-cf2ae3d21a86c9c54d28636295ffba3c"></a>

### [`00bf15f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf15f8.md) → [`00bf187c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf187c.md) _ZNSt6__ndk119__shared_weak_count14__release_weakEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) · 呼出先 1件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) · 呼出先 1件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf161c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf15f8.md#insn-00bf161c)
- 新版 [`00bf18a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf187c.md#insn-00bf18a0)

~~~diff
- 00bf161c ["INT_ADD", "register:40f0:8", ["const:bf161c:8", "const:4:8"]]
- 00bf161c ["CALL", null, ["callee:00c55020:8"]]
+ 00bf18a0 ["INT_ADD", "register:40f0:8", ["const:bf18a0:8", "const:4:8"]]
+ 00bf18a0 ["CALL", null, ["callee:00c55020:8"]]
- 00bf161c bytes dd8d0194
+ 00bf18a0 bytes e08d0194
~~~


<a id="compare-9ed8f4e0f6f445382e3c4dc5b370db60"></a>

### [`00bf1650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1650.md) → [`00bf18d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf18d4.md) _ZNSt6__ndk119__shared_weak_count4lockEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59590.md) · 呼出先 1件 [`00c54c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54c90.md)
- 新版 呼出元 1件 [`00c59820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59820.md) · 呼出先 1件 [`00c54f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54f20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bf1680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf1/00bf1650.md#insn-00bf1680)
- 新版 [`00bf1904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf1/00bf18d4.md#insn-00bf1904)

~~~diff
- 00bf1680 ["INT_ADD", "register:40f0:8", ["const:bf1680:8", "const:4:8"]]
- 00bf1680 ["CALL", null, ["callee:00c54f20:8"]]
+ 00bf1904 ["INT_ADD", "register:40f0:8", ["const:bf1904:8", "const:4:8"]]
+ 00bf1904 ["CALL", null, ["callee:00c54f20:8"]]
- 00bf1680 bytes 848d0194
+ 00bf1904 bytes 878d0194
~~~


