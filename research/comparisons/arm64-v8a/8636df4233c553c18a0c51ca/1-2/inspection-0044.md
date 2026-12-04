# v16.0.3 → v16.0.4 · 要調査の変更候補 (44)

[一覧の目次](README.md)

<a id="compare-3c2339a1f05d763fca511c1e1e3605f5"></a>

### [`00c00b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00b00.md) → [`00c00d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00d84.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f470.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f700.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00b00.md#insn-00c00b14)
- 新版 [`00c00d98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00d84.md#insn-00c00d98)

~~~diff
- 00c00b14 ["INT_ADD", "register:40f0:8", ["const:c00b14:8", "const:4:8"]]
- 00c00b14 ["CALL", null, ["callee:00c5f700:8"]]
+ 00c00d98 ["INT_ADD", "register:40f0:8", ["const:c00d98:8", "const:4:8"]]
+ 00c00d98 ["CALL", null, ["callee:00c5f700:8"]]
- 00c00b14 bytes 577a0194
+ 00c00d98 bytes 5a7a0194
~~~


<a id="compare-c0ff1be5362dc2d3c76dbd3ae808225f"></a>

### [`00c00b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00b2c.md) → [`00c00db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00db0.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE8pubimbueERKNS_6localeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00b2c.md#insn-00c00b54) · [`00c00b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00b2c.md#insn-00c00b60)
- 新版 [`00c00dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00db0.md#insn-00c00dd8) · [`00c00de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00db0.md#insn-00c00de4)

~~~diff
- 00c00b54 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c00b54 ["INT_ADD", "register:40f0:8", ["const:c00b54:8", "const:4:8"]]
- 00c00b54 ["CALLIND", null, ["register:0:8"]]
+ 00c00dd8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c00dd8 ["INT_ADD", "register:40f0:8", ["const:c00dd8:8", "const:4:8"]]
+ 00c00dd8 ["CALLIND", null, ["register:0:8"]]
- 00c00b54 bytes 20013fd6
+ 00c00dd8 bytes 20013fd6
- 00c00b60 ["INT_ADD", "register:40f0:8", ["const:c00b60:8", "const:4:8"]]
- 00c00b60 ["CALL", null, ["callee:00c5bb00:8"]]
+ 00c00de4 ["INT_ADD", "register:40f0:8", ["const:c00de4:8", "const:4:8"]]
+ 00c00de4 ["CALL", null, ["callee:00c5bb00:8"]]
- 00c00b60 bytes 446b0194
+ 00c00de4 bytes 476b0194
~~~


<a id="compare-d870a00cc19345affef965846569534c"></a>

### [`00c00bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00bf8.md) → [`00c00e7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00e7c.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE6snextcEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00c44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00bf8.md#insn-00c00c44)
- 新版 [`00c00ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c00/00c00e7c.md#insn-00c00ec8)

~~~diff
- 00c00c44 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c00c44 ["INT_ADD", "register:40f0:8", ["const:c00c44:8", "const:4:8"]]
- 00c00c44 ["CALLIND", null, ["register:0:8"]]
+ 00c00ec8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c00ec8 ["INT_ADD", "register:40f0:8", ["const:c00ec8:8", "const:4:8"]]
+ 00c00ec8 ["CALLIND", null, ["register:0:8"]]
- 00c00c44 bytes 00013fd6
+ 00c00ec8 bytes 00013fd6
~~~


<a id="compare-d8c12ced3652fd6eef8a49d51f15eedb"></a>

### [`00c00e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00e34.md) → [`00c010b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c010b8.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEEaSERKS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00e54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00e34.md#insn-00c00e54)
- 新版 [`00c010d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c010b8.md#insn-00c010d8)

~~~diff
- 00c00e54 ["INT_ADD", "register:40f0:8", ["const:c00e54:8", "const:4:8"]]
- 00c00e54 ["CALL", null, ["callee:00c5f610:8"]]
+ 00c010d8 ["INT_ADD", "register:40f0:8", ["const:c010d8:8", "const:4:8"]]
+ 00c010d8 ["CALL", null, ["callee:00c5f610:8"]]
- 00c00e54 bytes 4b790194
+ 00c010d8 bytes 4e790194
~~~


<a id="compare-1c24e9f0aa4097c4c3f44fb634389e2e"></a>

### [`00c00e84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00e84.md) → [`00c01108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01108.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE4swapERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c00ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00e84.md#insn-00c00ea8) · [`00c00eb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00e84.md#insn-00c00eb4) · [`00c00ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00e84.md#insn-00c00ec0)
- 新版 [`00c0112c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01108.md#insn-00c0112c) · [`00c01138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01108.md#insn-00c01138) · [`00c01144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01108.md#insn-00c01144)

~~~diff
- 00c00ea8 ["INT_ADD", "register:40f0:8", ["const:c00ea8:8", "const:4:8"]]
- 00c00ea8 ["CALL", null, ["callee:00c5bb00:8"]]
+ 00c0112c ["INT_ADD", "register:40f0:8", ["const:c0112c:8", "const:4:8"]]
+ 00c0112c ["CALL", null, ["callee:00c5bb00:8"]]
- 00c00ea8 bytes 726a0194
+ 00c0112c bytes 756a0194
- 00c00eb4 ["INT_ADD", "register:40f0:8", ["const:c00eb4:8", "const:4:8"]]
- 00c00eb4 ["CALL", null, ["callee:00c5f610:8"]]
+ 00c01138 ["INT_ADD", "register:40f0:8", ["const:c01138:8", "const:4:8"]]
+ 00c01138 ["CALL", null, ["callee:00c5f610:8"]]
- 00c00eb4 bytes 33790194
+ 00c01138 bytes 36790194
- 00c00ec0 ["INT_ADD", "register:40f0:8", ["const:c00ec0:8", "const:4:8"]]
- 00c00ec0 ["CALL", null, ["callee:00c5f610:8"]]
+ 00c01144 ["INT_ADD", "register:40f0:8", ["const:c01144:8", "const:4:8"]]
+ 00c01144 ["CALL", null, ["callee:00c5f610:8"]]
- 00c00ec0 bytes 30790194
+ 00c01144 bytes 33790194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ce2904e534eff22a224252a7a4ed91de"></a>

### [`00c00fd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00fd0.md) → [`00c01254`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01254.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE6xsgetnEPwl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00fd0.md#insn-00c01054) · [`00c0106c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c00/00c00fd0.md#insn-00c0106c)
- 新版 [`00c012d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01254.md#insn-00c012d8) · [`00c012f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01254.md#insn-00c012f0)

~~~diff
- 00c01054 ["INT_ADD", "register:40f0:8", ["const:c01054:8", "const:4:8"]]
- 00c01054 ["CALL", null, ["callee:00c59270:8"]]
+ 00c012d8 ["INT_ADD", "register:40f0:8", ["const:c012d8:8", "const:4:8"]]
+ 00c012d8 ["CALL", null, ["callee:00c59270:8"]]
- 00c01054 bytes e35f0194
+ 00c012d8 bytes e65f0194
- 00c0106c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0106c ["INT_ADD", "register:40f0:8", ["const:c0106c:8", "const:4:8"]]
- 00c0106c ["CALLIND", null, ["register:0:8"]]
+ 00c012f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c012f0 ["INT_ADD", "register:40f0:8", ["const:c012f0:8", "const:4:8"]]
+ 00c012f0 ["CALLIND", null, ["register:0:8"]]
- 00c0106c bytes 00013fd6
+ 00c012f0 bytes 00013fd6
~~~


<a id="compare-8457d9dd08b435597ca2842b4cb57d33"></a>

### [`00c010b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c010b0.md) → [`00c01334`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01334.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE5uflowEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c010cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c010b0.md#insn-00c010cc)
- 新版 [`00c01350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01334.md#insn-00c01350)

~~~diff
- 00c010cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c010cc ["INT_ADD", "register:40f0:8", ["const:c010cc:8", "const:4:8"]]
- 00c010cc ["CALLIND", null, ["register:0:8"]]
+ 00c01350 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c01350 ["INT_ADD", "register:40f0:8", ["const:c01350:8", "const:4:8"]]
+ 00c01350 ["CALLIND", null, ["register:0:8"]]
- 00c010cc bytes 00013fd6
+ 00c01350 bytes 00013fd6
~~~


<a id="compare-970a0009cda38a49996241ca19c2dac9"></a>

### [`00c01100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c01100.md) → [`00c01384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01384.md) _ZNSt6__ndk115basic_streambufIwNS_11char_traitsIwEEE6xsputnEPKwl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0117c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c01100.md#insn-00c0117c) · [`00c01198`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c01100.md#insn-00c01198)
- 新版 [`00c01400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01384.md#insn-00c01400) · [`00c0141c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01384.md#insn-00c0141c)

~~~diff
- 00c0117c ["INT_ADD", "register:40f0:8", ["const:c0117c:8", "const:4:8"]]
- 00c0117c ["CALL", null, ["callee:00c59270:8"]]
+ 00c01400 ["INT_ADD", "register:40f0:8", ["const:c01400:8", "const:4:8"]]
+ 00c01400 ["CALL", null, ["callee:00c59270:8"]]
- 00c0117c bytes 995f0194
+ 00c01400 bytes 9c5f0194
- 00c01198 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c01198 ["INT_ADD", "register:40f0:8", ["const:c01198:8", "const:4:8"]]
- 00c01198 ["CALLIND", null, ["register:0:8"]]
+ 00c0141c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0141c ["INT_ADD", "register:40f0:8", ["const:c0141c:8", "const:4:8"]]
+ 00c0141c ["CALLIND", null, ["register:0:8"]]
- 00c01198 bytes 00013fd6
+ 00c0141c bytes 00013fd6
~~~


<a id="compare-d8982a7636f7976826c9328a6e3e1bb3"></a>

### [`00c011e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c011e4.md) → [`00c01468`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01468.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEEC2EPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c011e4.md#insn-00c01220)
- 新版 [`00c014a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01468.md#insn-00c014a4)

~~~diff
- 00c01220 ["INT_ADD", "register:40f0:8", ["const:c01220:8", "const:4:8"]]
- 00c01220 ["CALL", null, ["callee:00c59510:8"]]
+ 00c014a4 ["INT_ADD", "register:40f0:8", ["const:c014a4:8", "const:4:8"]]
+ 00c014a4 ["CALL", null, ["callee:00c59510:8"]]
- 00c01220 bytes 18600194
+ 00c014a4 bytes 1b600194
~~~


<a id="compare-298a6e6ae489eeda627540a419cdbcad"></a>

### [`00c012d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c012d8.md) → [`00c0155c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0155c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c012f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c012d8.md#insn-00c012f0)
- 新版 [`00c01574`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0155c.md#insn-00c01574)

~~~diff
- 00c012f0 ["INT_ADD", "register:40f0:8", ["const:c012f0:8", "const:4:8"]]
- 00c012f0 ["CALL", null, ["callee:00c5e410:8"]]
+ 00c01574 ["INT_ADD", "register:40f0:8", ["const:c01574:8", "const:4:8"]]
+ 00c01574 ["CALL", null, ["callee:00c5e410:8"]]
- 00c012f0 bytes a4730194
+ 00c01574 bytes a7730194
~~~


<a id="compare-bb2e49c20b28813d57f810261a360c88"></a>

### [`00c01308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c01308.md) → [`00c0158c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0158c.md) _ZTv0_n24_NSt6__ndk113basic_istreamIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c01308.md#insn-00c01328)
- 新版 [`00c015ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c0158c.md#insn-00c015ac)

~~~diff
- 00c01328 ["INT_ADD", "register:40f0:8", ["const:c01328:8", "const:4:8"]]
- 00c01328 ["CALL", null, ["callee:00c5e410:8"]]
+ 00c015ac ["INT_ADD", "register:40f0:8", ["const:c015ac:8", "const:4:8"]]
+ 00c015ac ["CALL", null, ["callee:00c5e410:8"]]
- 00c01328 bytes 96730194
+ 00c015ac bytes 99730194
~~~


<a id="compare-a6daee151eac58069a18e1183a5fabae"></a>

### [`00c01340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c01340.md) → [`00c015c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c015c4.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE4swapERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c01378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c01340.md#insn-00c01378)
- 新版 [`00c015fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c015c4.md#insn-00c015fc)

~~~diff
- 00c01378 ["INT_ADD", "register:40f0:8", ["const:c01378:8", "const:4:8"]]
- 00c01378 ["CALL", null, ["callee:00c5f650:8"]]
+ 00c015fc ["INT_ADD", "register:40f0:8", ["const:c015fc:8", "const:4:8"]]
+ 00c015fc ["CALL", null, ["callee:00c5f650:8"]]
- 00c01378 bytes 12780194
+ 00c015fc bytes 15780194
~~~


<a id="compare-b3515ce67ae0dac5a358f195fc4a70f7"></a>

### [`00c0159c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c0159c.md) → [`00c01820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01820.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5flushEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f490.md) · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4a0.md) [`00c5f4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4b0.md)
- 新版 呼出元 1件 [`00c5f720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f720.md) · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c015d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c0159c.md#insn-00c015d0) · [`00c015f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c0159c.md#insn-00c015f4) · [`00c01614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c0159c.md#insn-00c01614)
- 新版 [`00c01854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01820.md#insn-00c01854) · [`00c01878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01820.md#insn-00c01878) · [`00c01898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01820.md#insn-00c01898)

~~~diff
- 00c015d0 ["INT_ADD", "register:40f0:8", ["const:c015d0:8", "const:4:8"]]
- 00c015d0 ["CALL", null, ["callee:00c5f730:8"]]
+ 00c01854 ["INT_ADD", "register:40f0:8", ["const:c01854:8", "const:4:8"]]
+ 00c01854 ["CALL", null, ["callee:00c5f730:8"]]
- 00c015d0 bytes b4770194
+ 00c01854 bytes b7770194
- 00c015f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c015f4 ["INT_ADD", "register:40f0:8", ["const:c015f4:8", "const:4:8"]]
- 00c015f4 ["CALLIND", null, ["register:0:8"]]
+ 00c01878 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c01878 ["INT_ADD", "register:40f0:8", ["const:c01878:8", "const:4:8"]]
+ 00c01878 ["CALLIND", null, ["register:0:8"]]
- 00c015f4 bytes 00013fd6
+ 00c01878 bytes 00013fd6
- 00c01614 ["INT_ADD", "register:40f0:8", ["const:c01614:8", "const:4:8"]]
- 00c01614 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c01898 ["INT_ADD", "register:40f0:8", ["const:c01898:8", "const:4:8"]]
+ 00c01898 ["CALL", null, ["callee:00c595d0:8"]]
- 00c01614 bytes 4b5f0194
+ 00c01898 bytes 4e5f0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-397257c9cab40cb37cd20e0573de7bd3"></a>

### [`00c0168c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c0168c.md) → [`00c01910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01910.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEErsEPFRNS_9basic_iosIwS2_EES6_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c016ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c0168c.md#insn-00c016ac)
- 新版 [`00c01930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01910.md#insn-00c01930)

~~~diff
- 00c016ac ["COPY", "register:0:8", ["register:4008:8"]]
- 00c016ac ["INT_ADD", "register:40f0:8", ["const:c016ac:8", "const:4:8"]]
- 00c016ac ["CALLIND", null, ["register:0:8"]]
+ 00c01930 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c01930 ["INT_ADD", "register:40f0:8", ["const:c01930:8", "const:4:8"]]
+ 00c01930 ["CALLIND", null, ["register:0:8"]]
- 00c016ac bytes 20003fd6
+ 00c01930 bytes 20003fd6
~~~


<a id="compare-3b16a111637f426f951d486715947e2b"></a>

### [`00c016c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c016c4.md) → [`00c01948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01948.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEErsEPFRNS_8ios_baseES5_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c016e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c016c4.md#insn-00c016e4)
- 新版 [`00c01968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01948.md#insn-00c01968)

~~~diff
- 00c016e4 ["COPY", "register:0:8", ["register:4008:8"]]
- 00c016e4 ["INT_ADD", "register:40f0:8", ["const:c016e4:8", "const:4:8"]]
- 00c016e4 ["CALLIND", null, ["register:0:8"]]
+ 00c01968 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c01968 ["INT_ADD", "register:40f0:8", ["const:c01968:8", "const:4:8"]]
+ 00c01968 ["CALLIND", null, ["register:0:8"]]
- 00c016e4 bytes 20003fd6
+ 00c01968 bytes 20003fd6
~~~


<a id="compare-3ef0252bc1d4394aed2521f61b6126b1"></a>

### [`00c016fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c016fc.md) → [`00c01980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01980.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEErsEPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0172c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c016fc.md#insn-00c0172c) · [`00c01790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c016fc.md#insn-00c01790) · [`00c017c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c01/00c016fc.md#insn-00c017c4)
- 新版 [`00c019b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01980.md#insn-00c019b0) · [`00c01a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01980.md#insn-00c01a14) · [`00c01a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c01/00c01980.md#insn-00c01a48)

~~~diff
- 00c0172c ["INT_ADD", "register:40f0:8", ["const:c0172c:8", "const:4:8"]]
- 00c0172c ["CALL", null, ["callee:00c5f750:8"]]
+ 00c019b0 ["INT_ADD", "register:40f0:8", ["const:c019b0:8", "const:4:8"]]
+ 00c019b0 ["CALL", null, ["callee:00c5f750:8"]]
- 00c0172c bytes 65770194
+ 00c019b0 bytes 68770194
- 00c01790 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c01790 ["INT_ADD", "register:40f0:8", ["const:c01790:8", "const:4:8"]]
- 00c01790 ["CALLIND", null, ["register:0:8"]]
+ 00c01a14 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c01a14 ["INT_ADD", "register:40f0:8", ["const:c01a14:8", "const:4:8"]]
+ 00c01a14 ["CALLIND", null, ["register:0:8"]]
- 00c01790 bytes 00013fd6
+ 00c01a14 bytes 00013fd6
- 00c017c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c017c4 ["INT_ADD", "register:40f0:8", ["const:c017c4:8", "const:4:8"]]
- 00c017c4 ["CALLIND", null, ["register:0:8"]]
+ 00c01a48 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c01a48 ["INT_ADD", "register:40f0:8", ["const:c01a48:8", "const:4:8"]]
+ 00c01a48 ["CALLIND", null, ["register:0:8"]]
- 00c017c4 bytes 00013fd6
+ 00c01a48 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54b4a3cf158396bc23bc38ffe4e6ca70"></a>

### [`00c02908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02908.md) → [`00c02b8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02b8c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4d0.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 1件 [`00c5f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f760.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c02930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02908.md#insn-00c02930) · [`00c02988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02908.md#insn-00c02988) · [`00c029b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02908.md#insn-00c029b0)
- 新版 [`00c02bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02b8c.md#insn-00c02bb4) · [`00c02c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02b8c.md#insn-00c02c0c) · [`00c02c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02b8c.md#insn-00c02c34)

~~~diff
- 00c02930 ["INT_ADD", "register:40f0:8", ["const:c02930:8", "const:4:8"]]
- 00c02930 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c02bb4 ["INT_ADD", "register:40f0:8", ["const:c02bb4:8", "const:4:8"]]
+ 00c02bb4 ["CALL", null, ["callee:00c5f750:8"]]
- 00c02930 bytes e4720194
+ 00c02bb4 bytes e7720194
- 00c02988 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c02988 ["INT_ADD", "register:40f0:8", ["const:c02988:8", "const:4:8"]]
- 00c02988 ["CALLIND", null, ["register:0:8"]]
+ 00c02c0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c02c0c ["INT_ADD", "register:40f0:8", ["const:c02c0c:8", "const:4:8"]]
+ 00c02c0c ["CALLIND", null, ["register:0:8"]]
- 00c02988 bytes 00013fd6
+ 00c02c0c bytes 00013fd6
- 00c029b0 ["INT_ADD", "register:40f0:8", ["const:c029b0:8", "const:4:8"]]
- 00c029b0 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c02c34 ["INT_ADD", "register:40f0:8", ["const:c02c34:8", "const:4:8"]]
+ 00c02c34 ["CALL", null, ["callee:00c595d0:8"]]
- 00c029b0 bytes 645a0194
+ 00c02c34 bytes 675a0194
~~~


<a id="compare-9bae99c622d37a139303cb820b6b7b36"></a>

### [`00c02a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02a20.md) → [`00c02ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02ca4.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getERw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f760.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c02a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02a20.md#insn-00c02a38)
- 新版 [`00c02cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02ca4.md#insn-00c02cbc)

~~~diff
- 00c02a38 ["INT_ADD", "register:40f0:8", ["const:c02a38:8", "const:4:8"]]
- 00c02a38 ["CALL", null, ["callee:00c5f760:8"]]
+ 00c02cbc ["INT_ADD", "register:40f0:8", ["const:c02cbc:8", "const:4:8"]]
+ 00c02cbc ["CALL", null, ["callee:00c5f760:8"]]
- 00c02a38 bytes a6720194
+ 00c02cbc bytes a9720194
~~~


<a id="compare-867fa5ab736b3a7bc0940918b6b546b8"></a>

### [`00c02b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02b00.md) → [`00c02d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02d84.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getEPwlw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4e0.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 1件 [`00c5f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f770.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c02b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02b00.md#insn-00c02b3c) · [`00c02bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02b00.md#insn-00c02bb4) · [`00c02bf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02b00.md#insn-00c02bf0)
- 新版 [`00c02dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02d84.md#insn-00c02dc0) · [`00c02e38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02d84.md#insn-00c02e38) · [`00c02e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02d84.md#insn-00c02e74)

~~~diff
- 00c02b3c ["INT_ADD", "register:40f0:8", ["const:c02b3c:8", "const:4:8"]]
- 00c02b3c ["CALL", null, ["callee:00c5f750:8"]]
+ 00c02dc0 ["INT_ADD", "register:40f0:8", ["const:c02dc0:8", "const:4:8"]]
+ 00c02dc0 ["CALL", null, ["callee:00c5f750:8"]]
- 00c02b3c bytes 61720194
+ 00c02dc0 bytes 64720194
- 00c02bb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c02bb4 ["INT_ADD", "register:40f0:8", ["const:c02bb4:8", "const:4:8"]]
- 00c02bb4 ["CALLIND", null, ["register:0:8"]]
+ 00c02e38 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c02e38 ["INT_ADD", "register:40f0:8", ["const:c02e38:8", "const:4:8"]]
+ 00c02e38 ["CALLIND", null, ["register:0:8"]]
- 00c02bb4 bytes 00013fd6
+ 00c02e38 bytes 00013fd6
- 00c02bf0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c02bf0 ["INT_ADD", "register:40f0:8", ["const:c02bf0:8", "const:4:8"]]
- 00c02bf0 ["CALLIND", null, ["register:0:8"]]
+ 00c02e74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c02e74 ["INT_ADD", "register:40f0:8", ["const:c02e74:8", "const:4:8"]]
+ 00c02e74 ["CALLIND", null, ["register:0:8"]]
- 00c02bf0 bytes 00013fd6
+ 00c02e74 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ea80d35a99a10a6b3546b86cc358ba2a"></a>

### [`00c02d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02d64.md) → [`00c02fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02fe8.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE3getERNS_15basic_streambufIwS2_EEw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4f0.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 1件 [`00c5f780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f780.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c02d98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02d64.md#insn-00c02d98) · [`00c02df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02d64.md#insn-00c02df8) · [`00c02e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02d64.md#insn-00c02e34)
- 新版 [`00c0301c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02fe8.md#insn-00c0301c) · [`00c0307c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02fe8.md#insn-00c0307c) · [`00c030b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c02/00c02fe8.md#insn-00c030b8)

~~~diff
- 00c02d98 ["INT_ADD", "register:40f0:8", ["const:c02d98:8", "const:4:8"]]
- 00c02d98 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c0301c ["INT_ADD", "register:40f0:8", ["const:c0301c:8", "const:4:8"]]
+ 00c0301c ["CALL", null, ["callee:00c5f750:8"]]
- 00c02d98 bytes ca710194
+ 00c0301c bytes cd710194
- 00c02df8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c02df8 ["INT_ADD", "register:40f0:8", ["const:c02df8:8", "const:4:8"]]
- 00c02df8 ["CALLIND", null, ["register:0:8"]]
+ 00c0307c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0307c ["INT_ADD", "register:40f0:8", ["const:c0307c:8", "const:4:8"]]
+ 00c0307c ["CALLIND", null, ["register:0:8"]]
- 00c02df8 bytes 00013fd6
+ 00c0307c bytes 00013fd6
- 00c02e34 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c02e34 ["INT_ADD", "register:40f0:8", ["const:c02e34:8", "const:4:8"]]
- 00c02e34 ["CALLIND", null, ["register:0:8"]]
+ 00c030b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c030b8 ["INT_ADD", "register:40f0:8", ["const:c030b8:8", "const:4:8"]]
+ 00c030b8 ["CALLIND", null, ["register:0:8"]]
- 00c02e34 bytes 00013fd6
+ 00c030b8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-16463a3f4e8b6eed2a10d5d738e47620"></a>

### [`00c02f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02f6c.md) → [`00c031f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c031f0.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE7getlineEPwlw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f500.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 1件 [`00c5f790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f790.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c02fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02f6c.md#insn-00c02fac) · [`00c03004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02f6c.md#insn-00c03004) · [`00c0304c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c02/00c02f6c.md#insn-00c0304c)
- 新版 [`00c03230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c031f0.md#insn-00c03230) · [`00c03288`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c031f0.md#insn-00c03288) · [`00c032d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c031f0.md#insn-00c032d0)

~~~diff
- 00c02fac ["INT_ADD", "register:40f0:8", ["const:c02fac:8", "const:4:8"]]
- 00c02fac ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03230 ["INT_ADD", "register:40f0:8", ["const:c03230:8", "const:4:8"]]
+ 00c03230 ["CALL", null, ["callee:00c5f750:8"]]
- 00c02fac bytes 45710194
+ 00c03230 bytes 48710194
- 00c03004 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03004 ["INT_ADD", "register:40f0:8", ["const:c03004:8", "const:4:8"]]
- 00c03004 ["CALLIND", null, ["register:0:8"]]
+ 00c03288 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03288 ["INT_ADD", "register:40f0:8", ["const:c03288:8", "const:4:8"]]
+ 00c03288 ["CALLIND", null, ["register:0:8"]]
- 00c03004 bytes 00013fd6
+ 00c03288 bytes 00013fd6
- 00c0304c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0304c ["INT_ADD", "register:40f0:8", ["const:c0304c:8", "const:4:8"]]
- 00c0304c ["CALLIND", null, ["register:0:8"]]
+ 00c032d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c032d0 ["INT_ADD", "register:40f0:8", ["const:c032d0:8", "const:4:8"]]
+ 00c032d0 ["CALLIND", null, ["register:0:8"]]
- 00c0304c bytes 00013fd6
+ 00c032d0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b28382b9b031094fb7e8e51aa9725fc8"></a>

### [`00c031a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c031a8.md) → [`00c0342c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0342c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE6ignoreElj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c031dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c031a8.md#insn-00c031dc) · [`00c03234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c031a8.md#insn-00c03234) · [`00c0329c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c031a8.md#insn-00c0329c)
- 新版 [`00c03460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0342c.md#insn-00c03460) · [`00c034b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0342c.md#insn-00c034b8) · [`00c03520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0342c.md#insn-00c03520)

~~~diff
- 00c031dc ["INT_ADD", "register:40f0:8", ["const:c031dc:8", "const:4:8"]]
- 00c031dc ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03460 ["INT_ADD", "register:40f0:8", ["const:c03460:8", "const:4:8"]]
+ 00c03460 ["CALL", null, ["callee:00c5f750:8"]]
- 00c031dc bytes b9700194
+ 00c03460 bytes bc700194
- 00c03234 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c03234 ["INT_ADD", "register:40f0:8", ["const:c03234:8", "const:4:8"]]
- 00c03234 ["CALLIND", null, ["register:0:8"]]
+ 00c034b8 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c034b8 ["INT_ADD", "register:40f0:8", ["const:c034b8:8", "const:4:8"]]
+ 00c034b8 ["CALLIND", null, ["register:0:8"]]
- 00c03234 bytes 20013fd6
+ 00c034b8 bytes 20013fd6
- 00c0329c ["COPY", "register:0:8", ["register:4048:8"]]
- 00c0329c ["INT_ADD", "register:40f0:8", ["const:c0329c:8", "const:4:8"]]
- 00c0329c ["CALLIND", null, ["register:0:8"]]
+ 00c03520 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c03520 ["INT_ADD", "register:40f0:8", ["const:c03520:8", "const:4:8"]]
+ 00c03520 ["CALLIND", null, ["register:0:8"]]
- 00c0329c bytes 20013fd6
+ 00c03520 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-76d44440de29dae8a44c727c34b6cae1"></a>

### [`00c0335c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0335c.md) → [`00c035e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c035e0.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE4peekEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0335c.md#insn-00c03384) · [`00c033c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0335c.md#insn-00c033c4) · [`00c033ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0335c.md#insn-00c033ec)
- 新版 [`00c03608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c035e0.md#insn-00c03608) · [`00c03648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c035e0.md#insn-00c03648) · [`00c03670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c035e0.md#insn-00c03670)

~~~diff
- 00c03384 ["INT_ADD", "register:40f0:8", ["const:c03384:8", "const:4:8"]]
- 00c03384 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03608 ["INT_ADD", "register:40f0:8", ["const:c03608:8", "const:4:8"]]
+ 00c03608 ["CALL", null, ["callee:00c5f750:8"]]
- 00c03384 bytes 4f700194
+ 00c03608 bytes 52700194
- 00c033c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c033c4 ["INT_ADD", "register:40f0:8", ["const:c033c4:8", "const:4:8"]]
- 00c033c4 ["CALLIND", null, ["register:0:8"]]
+ 00c03648 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03648 ["INT_ADD", "register:40f0:8", ["const:c03648:8", "const:4:8"]]
+ 00c03648 ["CALLIND", null, ["register:0:8"]]
- 00c033c4 bytes 00013fd6
+ 00c03648 bytes 00013fd6
- 00c033ec ["INT_ADD", "register:40f0:8", ["const:c033ec:8", "const:4:8"]]
- 00c033ec ["CALL", null, ["callee:00c595d0:8"]]
+ 00c03670 ["INT_ADD", "register:40f0:8", ["const:c03670:8", "const:4:8"]]
+ 00c03670 ["CALL", null, ["callee:00c595d0:8"]]
- 00c033ec bytes d5570194
+ 00c03670 bytes d8570194
~~~


<a id="compare-e37538ca2c6219f55c02538ae18d53db"></a>

### [`00c0345c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0345c.md) → [`00c036e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c036e0.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE4readEPwl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0348c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0345c.md#insn-00c0348c) · [`00c034b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0345c.md#insn-00c034b8) · [`00c034e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0345c.md#insn-00c034e8)
- 新版 [`00c03710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c036e0.md#insn-00c03710) · [`00c0373c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c036e0.md#insn-00c0373c) · [`00c0376c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c036e0.md#insn-00c0376c)

~~~diff
- 00c0348c ["INT_ADD", "register:40f0:8", ["const:c0348c:8", "const:4:8"]]
- 00c0348c ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03710 ["INT_ADD", "register:40f0:8", ["const:c03710:8", "const:4:8"]]
+ 00c03710 ["CALL", null, ["callee:00c5f750:8"]]
- 00c0348c bytes 0d700194
+ 00c03710 bytes 10700194
- 00c034b8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c034b8 ["INT_ADD", "register:40f0:8", ["const:c034b8:8", "const:4:8"]]
- 00c034b8 ["CALLIND", null, ["register:0:8"]]
+ 00c0373c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0373c ["INT_ADD", "register:40f0:8", ["const:c0373c:8", "const:4:8"]]
+ 00c0373c ["CALLIND", null, ["register:0:8"]]
- 00c034b8 bytes 00013fd6
+ 00c0373c bytes 00013fd6
- 00c034e8 ["INT_ADD", "register:40f0:8", ["const:c034e8:8", "const:4:8"]]
- 00c034e8 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c0376c ["INT_ADD", "register:40f0:8", ["const:c0376c:8", "const:4:8"]]
+ 00c0376c ["CALL", null, ["callee:00c595d0:8"]]
- 00c034e8 bytes 96570194
+ 00c0376c bytes 99570194
~~~


<a id="compare-c8e5172825549c61d37bded20f9db042"></a>

### [`00c03554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03554.md) → [`00c037d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c037d8.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE8readsomeEPwl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03554.md#insn-00c03584) · [`00c035c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03554.md#insn-00c035c8) · [`00c03614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03554.md#insn-00c03614)
- 新版 [`00c03808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c037d8.md#insn-00c03808) · [`00c0384c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c037d8.md#insn-00c0384c) · [`00c03898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c037d8.md#insn-00c03898)

~~~diff
- 00c03584 ["INT_ADD", "register:40f0:8", ["const:c03584:8", "const:4:8"]]
- 00c03584 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03808 ["INT_ADD", "register:40f0:8", ["const:c03808:8", "const:4:8"]]
+ 00c03808 ["CALL", null, ["callee:00c5f750:8"]]
- 00c03584 bytes cf6f0194
+ 00c03808 bytes d26f0194
- 00c035c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c035c8 ["INT_ADD", "register:40f0:8", ["const:c035c8:8", "const:4:8"]]
- 00c035c8 ["CALLIND", null, ["register:0:8"]]
+ 00c0384c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0384c ["INT_ADD", "register:40f0:8", ["const:c0384c:8", "const:4:8"]]
+ 00c0384c ["CALLIND", null, ["register:0:8"]]
- 00c035c8 bytes 00013fd6
+ 00c0384c bytes 00013fd6
- 00c03614 ["COPY", "register:0:8", ["register:4048:8"]]
- 00c03614 ["INT_ADD", "register:40f0:8", ["const:c03614:8", "const:4:8"]]
- 00c03614 ["CALLIND", null, ["register:0:8"]]
+ 00c03898 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00c03898 ["INT_ADD", "register:40f0:8", ["const:c03898:8", "const:4:8"]]
+ 00c03898 ["CALLIND", null, ["register:0:8"]]
- 00c03614 bytes 20013fd6
+ 00c03898 bytes 20013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2270a8937e47acd1edd72f0dcbb0cd55"></a>

### [`00c036a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c036a8.md) → [`00c0392c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0392c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE7putbackEw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c036e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c036a8.md#insn-00c036e8) · [`00c036f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c036a8.md#insn-00c036f8) · [`00c03754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c036a8.md#insn-00c03754)
- 新版 [`00c0396c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0392c.md#insn-00c0396c) · [`00c0397c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0392c.md#insn-00c0397c) · [`00c039d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c0392c.md#insn-00c039d8)

~~~diff
- 00c036e8 ["INT_ADD", "register:40f0:8", ["const:c036e8:8", "const:4:8"]]
- 00c036e8 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c0396c ["INT_ADD", "register:40f0:8", ["const:c0396c:8", "const:4:8"]]
+ 00c0396c ["CALL", null, ["callee:00c595d0:8"]]
- 00c036e8 bytes 16570194
+ 00c0396c bytes 19570194
- 00c036f8 ["INT_ADD", "register:40f0:8", ["const:c036f8:8", "const:4:8"]]
- 00c036f8 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c0397c ["INT_ADD", "register:40f0:8", ["const:c0397c:8", "const:4:8"]]
+ 00c0397c ["CALL", null, ["callee:00c5f750:8"]]
- 00c036f8 bytes 726f0194
+ 00c0397c bytes 756f0194
- 00c03754 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03754 ["INT_ADD", "register:40f0:8", ["const:c03754:8", "const:4:8"]]
- 00c03754 ["CALLIND", null, ["register:0:8"]]
+ 00c039d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c039d8 ["INT_ADD", "register:40f0:8", ["const:c039d8:8", "const:4:8"]]
+ 00c039d8 ["CALLIND", null, ["register:0:8"]]
- 00c03754 bytes 00013fd6
+ 00c039d8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1f32e5897652c683e0ecca5acc086440"></a>

### [`00c037e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c037e8.md) → [`00c03a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03a6c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE5ungetEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c037e8.md#insn-00c03824) · [`00c03834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c037e8.md#insn-00c03834) · [`00c03888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c037e8.md#insn-00c03888)
- 新版 [`00c03aa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03a6c.md#insn-00c03aa8) · [`00c03ab8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03a6c.md#insn-00c03ab8) · [`00c03b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03a6c.md#insn-00c03b0c)

~~~diff
- 00c03824 ["INT_ADD", "register:40f0:8", ["const:c03824:8", "const:4:8"]]
- 00c03824 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c03aa8 ["INT_ADD", "register:40f0:8", ["const:c03aa8:8", "const:4:8"]]
+ 00c03aa8 ["CALL", null, ["callee:00c595d0:8"]]
- 00c03824 bytes c7560194
+ 00c03aa8 bytes ca560194
- 00c03834 ["INT_ADD", "register:40f0:8", ["const:c03834:8", "const:4:8"]]
- 00c03834 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03ab8 ["INT_ADD", "register:40f0:8", ["const:c03ab8:8", "const:4:8"]]
+ 00c03ab8 ["CALL", null, ["callee:00c5f750:8"]]
- 00c03834 bytes 236f0194
+ 00c03ab8 bytes 266f0194
- 00c03888 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03888 ["INT_ADD", "register:40f0:8", ["const:c03888:8", "const:4:8"]]
- 00c03888 ["CALLIND", null, ["register:0:8"]]
+ 00c03b0c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03b0c ["INT_ADD", "register:40f0:8", ["const:c03b0c:8", "const:4:8"]]
+ 00c03b0c ["CALLIND", null, ["register:0:8"]]
- 00c03888 bytes 00013fd6
+ 00c03b0c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ffcc23d78310bc67a64cf92d021e601a"></a>

### [`00c0391c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0391c.md) → [`00c03ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03ba0.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE4syncEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0391c.md#insn-00c03940) · [`00c03968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0391c.md#insn-00c03968) · [`00c0398c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c0391c.md#insn-00c0398c)
- 新版 [`00c03bc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03ba0.md#insn-00c03bc4) · [`00c03bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03ba0.md#insn-00c03bec) · [`00c03c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03ba0.md#insn-00c03c10)

~~~diff
- 00c03940 ["INT_ADD", "register:40f0:8", ["const:c03940:8", "const:4:8"]]
- 00c03940 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03bc4 ["INT_ADD", "register:40f0:8", ["const:c03bc4:8", "const:4:8"]]
+ 00c03bc4 ["CALL", null, ["callee:00c5f750:8"]]
- 00c03940 bytes e06e0194
+ 00c03bc4 bytes e36e0194
- 00c03968 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03968 ["INT_ADD", "register:40f0:8", ["const:c03968:8", "const:4:8"]]
- 00c03968 ["CALLIND", null, ["register:0:8"]]
+ 00c03bec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03bec ["INT_ADD", "register:40f0:8", ["const:c03bec:8", "const:4:8"]]
+ 00c03bec ["CALLIND", null, ["register:0:8"]]
- 00c03968 bytes 00013fd6
+ 00c03bec bytes 00013fd6
- 00c0398c ["INT_ADD", "register:40f0:8", ["const:c0398c:8", "const:4:8"]]
- 00c0398c ["CALL", null, ["callee:00c595d0:8"]]
+ 00c03c10 ["INT_ADD", "register:40f0:8", ["const:c03c10:8", "const:4:8"]]
+ 00c03c10 ["CALL", null, ["callee:00c595d0:8"]]
- 00c0398c bytes 6d560194
+ 00c03c10 bytes 70560194
~~~


<a id="compare-7f69651cb3fba5b618e706a89cc9c406"></a>

### [`00c03a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03a0c.md) → [`00c03c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03c90.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE5tellgEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03a0c.md#insn-00c03a30) · [`00c03a60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03a0c.md#insn-00c03a60) · [`00c03a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03a0c.md#insn-00c03a84)
- 新版 [`00c03cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03c90.md#insn-00c03cb4) · [`00c03ce4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03c90.md#insn-00c03ce4) · [`00c03d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03c90.md#insn-00c03d08)

~~~diff
- 00c03a30 ["INT_ADD", "register:40f0:8", ["const:c03a30:8", "const:4:8"]]
- 00c03a30 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03cb4 ["INT_ADD", "register:40f0:8", ["const:c03cb4:8", "const:4:8"]]
+ 00c03cb4 ["CALL", null, ["callee:00c5f750:8"]]
- 00c03a30 bytes a46e0194
+ 00c03cb4 bytes a76e0194
- 00c03a60 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03a60 ["INT_ADD", "register:40f0:8", ["const:c03a60:8", "const:4:8"]]
- 00c03a60 ["CALLIND", null, ["register:0:8"]]
+ 00c03ce4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03ce4 ["INT_ADD", "register:40f0:8", ["const:c03ce4:8", "const:4:8"]]
+ 00c03ce4 ["CALLIND", null, ["register:0:8"]]
- 00c03a60 bytes 00013fd6
+ 00c03ce4 bytes 00013fd6
- 00c03a84 ["INT_ADD", "register:40f0:8", ["const:c03a84:8", "const:4:8"]]
- 00c03a84 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c03d08 ["INT_ADD", "register:40f0:8", ["const:c03d08:8", "const:4:8"]]
+ 00c03d08 ["CALL", null, ["callee:00c595d0:8"]]
- 00c03a84 bytes 2f560194
+ 00c03d08 bytes 32560194
~~~


<a id="compare-4d8ab4efbd2be9151116f768435a71b5"></a>

### [`00c03b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03b08.md) → [`00c03d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03d8c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE5seekgENS_4fposI9mbstate_tEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03b08.md#insn-00c03b44) · [`00c03b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03b08.md#insn-00c03b54) · [`00c03b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03b08.md#insn-00c03b84)
- 新版 [`00c03dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03d8c.md#insn-00c03dc8) · [`00c03dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03d8c.md#insn-00c03dd8) · [`00c03e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03d8c.md#insn-00c03e08)

~~~diff
- 00c03b44 ["INT_ADD", "register:40f0:8", ["const:c03b44:8", "const:4:8"]]
- 00c03b44 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c03dc8 ["INT_ADD", "register:40f0:8", ["const:c03dc8:8", "const:4:8"]]
+ 00c03dc8 ["CALL", null, ["callee:00c595d0:8"]]
- 00c03b44 bytes ff550194
+ 00c03dc8 bytes 02560194
- 00c03b54 ["INT_ADD", "register:40f0:8", ["const:c03b54:8", "const:4:8"]]
- 00c03b54 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03dd8 ["INT_ADD", "register:40f0:8", ["const:c03dd8:8", "const:4:8"]]
+ 00c03dd8 ["CALL", null, ["callee:00c5f750:8"]]
- 00c03b54 bytes 5b6e0194
+ 00c03dd8 bytes 5e6e0194
- 00c03b84 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03b84 ["INT_ADD", "register:40f0:8", ["const:c03b84:8", "const:4:8"]]
- 00c03b84 ["CALLIND", null, ["register:0:8"]]
+ 00c03e08 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03e08 ["INT_ADD", "register:40f0:8", ["const:c03e08:8", "const:4:8"]]
+ 00c03e08 ["CALLIND", null, ["register:0:8"]]
- 00c03b84 bytes 00013fd6
+ 00c03e08 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a7c5e5a5cf39f839210313fdf0a04d32"></a>

### [`00c03c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03c18.md) → [`00c03e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03e9c.md) _ZNSt6__ndk113basic_istreamIwNS_11char_traitsIwEEE5seekgExNS_8ios_base7seekdirE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f750.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03c18.md#insn-00c03c54) · [`00c03c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03c18.md#insn-00c03c64) · [`00c03c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03c18.md#insn-00c03c94)
- 新版 [`00c03ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03e9c.md#insn-00c03ed8) · [`00c03ee8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03e9c.md#insn-00c03ee8) · [`00c03f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03e9c.md#insn-00c03f18)

~~~diff
- 00c03c54 ["INT_ADD", "register:40f0:8", ["const:c03c54:8", "const:4:8"]]
- 00c03c54 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c03ed8 ["INT_ADD", "register:40f0:8", ["const:c03ed8:8", "const:4:8"]]
+ 00c03ed8 ["CALL", null, ["callee:00c595d0:8"]]
- 00c03c54 bytes bb550194
+ 00c03ed8 bytes be550194
- 00c03c64 ["INT_ADD", "register:40f0:8", ["const:c03c64:8", "const:4:8"]]
- 00c03c64 ["CALL", null, ["callee:00c5f750:8"]]
+ 00c03ee8 ["INT_ADD", "register:40f0:8", ["const:c03ee8:8", "const:4:8"]]
+ 00c03ee8 ["CALL", null, ["callee:00c5f750:8"]]
- 00c03c64 bytes 176e0194
+ 00c03ee8 bytes 1a6e0194
- 00c03c94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03c94 ["INT_ADD", "register:40f0:8", ["const:c03c94:8", "const:4:8"]]
- 00c03c94 ["CALLIND", null, ["register:0:8"]]
+ 00c03f18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c03f18 ["INT_ADD", "register:40f0:8", ["const:c03f18:8", "const:4:8"]]
+ 00c03f18 ["CALLIND", null, ["register:0:8"]]
- 00c03c94 bytes 00013fd6
+ 00c03f18 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-cc758c9f649f8727dd26d355a3a3ff3e"></a>

### [`00c03d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03d28.md) → [`00c03fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03fac.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEEC2EPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c59280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59280.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03d28.md#insn-00c03d60)
- 新版 [`00c03fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c03/00c03fac.md#insn-00c03fe4)

~~~diff
- 00c03d60 ["INT_ADD", "register:40f0:8", ["const:c03d60:8", "const:4:8"]]
- 00c03d60 ["CALL", null, ["callee:00c59510:8"]]
+ 00c03fe4 ["INT_ADD", "register:40f0:8", ["const:c03fe4:8", "const:4:8"]]
+ 00c03fe4 ["CALL", null, ["callee:00c59510:8"]]
- 00c03d60 bytes 48550194
+ 00c03fe4 bytes 4b550194
~~~


<a id="compare-450abdc0c4e6d4f37eeca02c59e92b63"></a>

### [`00c03e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03e18.md) → [`00c0409c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c0409c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03e30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03e18.md#insn-00c03e30)
- 新版 [`00c040b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c0409c.md#insn-00c040b4)

~~~diff
- 00c03e30 ["INT_ADD", "register:40f0:8", ["const:c03e30:8", "const:4:8"]]
- 00c03e30 ["CALL", null, ["callee:00c5e410:8"]]
+ 00c040b4 ["INT_ADD", "register:40f0:8", ["const:c040b4:8", "const:4:8"]]
+ 00c040b4 ["CALL", null, ["callee:00c5e410:8"]]
- 00c03e30 bytes d4680194
+ 00c040b4 bytes d7680194
~~~


<a id="compare-23d8ad21ff2ef1c1e467b1f594afc480"></a>

### [`00c03e48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03e48.md) → [`00c040cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c040cc.md) _ZTv0_n24_NSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03e48.md#insn-00c03e68)
- 新版 [`00c040ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c040cc.md#insn-00c040ec)

~~~diff
- 00c03e68 ["INT_ADD", "register:40f0:8", ["const:c03e68:8", "const:4:8"]]
- 00c03e68 ["CALL", null, ["callee:00c5e410:8"]]
+ 00c040ec ["INT_ADD", "register:40f0:8", ["const:c040ec:8", "const:4:8"]]
+ 00c040ec ["CALL", null, ["callee:00c5e410:8"]]
- 00c03e68 bytes c6680194
+ 00c040ec bytes c9680194
~~~


<a id="compare-651f7dc403cbba7a98bd9333a8548b5a"></a>

### [`00c03e80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03e80.md) → [`00c04104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04104.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE4swapERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03eb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03e80.md#insn-00c03eb0)
- 新版 [`00c04134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04104.md#insn-00c04134)

~~~diff
- 00c03eb0 ["INT_ADD", "register:40f0:8", ["const:c03eb0:8", "const:4:8"]]
- 00c03eb0 ["CALL", null, ["callee:00c5f650:8"]]
+ 00c04134 ["INT_ADD", "register:40f0:8", ["const:c04134:8", "const:4:8"]]
+ 00c04134 ["CALL", null, ["callee:00c5f650:8"]]
- 00c03eb0 bytes 446d0194
+ 00c04134 bytes 476d0194
~~~


<a id="compare-0743e824dad18dbae502b614c1f3778f"></a>

### [`00c03ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03ee4.md) → [`00c04168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04168.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE6sentryC1ERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4a0.md) · 呼出先 1件 [`00c5f490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f490.md)
- 新版 呼出元 1件 [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) · 呼出先 1件 [`00c5f720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f720.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03ee4.md#insn-00c03f28)
- 新版 [`00c041ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04168.md#insn-00c041ac)

~~~diff
- 00c03f28 ["INT_ADD", "register:40f0:8", ["const:c03f28:8", "const:4:8"]]
- 00c03f28 ["CALL", null, ["callee:00c5f720:8"]]
+ 00c041ac ["INT_ADD", "register:40f0:8", ["const:c041ac:8", "const:4:8"]]
+ 00c041ac ["CALL", null, ["callee:00c5f720:8"]]
- 00c03f28 bytes 5a6d0194
+ 00c041ac bytes 5d6d0194
~~~


<a id="compare-0dfcff1ae73d089f05df749c4d4da805"></a>

### [`00c03f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03f48.md) → [`00c041cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c041cc.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE6sentryD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4b0.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5e190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e190.md)
- 新版 呼出元 1件 [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5e420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c03f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03f48.md#insn-00c03f84) · [`00c03fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03f48.md#insn-00c03fa8) · [`00c03fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03f48.md#insn-00c03fcc)
- 新版 [`00c04208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c041cc.md#insn-00c04208) · [`00c0422c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c041cc.md#insn-00c0422c) · [`00c04250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c041cc.md#insn-00c04250)

~~~diff
- 00c03f84 ["INT_ADD", "register:40f0:8", ["const:c03f84:8", "const:4:8"]]
- 00c03f84 ["CALL", null, ["callee:00c5e420:8"]]
+ 00c04208 ["INT_ADD", "register:40f0:8", ["const:c04208:8", "const:4:8"]]
+ 00c04208 ["CALL", null, ["callee:00c5e420:8"]]
- 00c03f84 bytes 83680194
+ 00c04208 bytes 86680194
- 00c03fa8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c03fa8 ["INT_ADD", "register:40f0:8", ["const:c03fa8:8", "const:4:8"]]
- 00c03fa8 ["CALLIND", null, ["register:0:8"]]
+ 00c0422c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0422c ["INT_ADD", "register:40f0:8", ["const:c0422c:8", "const:4:8"]]
+ 00c0422c ["CALLIND", null, ["register:0:8"]]
- 00c03fa8 bytes 00013fd6
+ 00c0422c bytes 00013fd6
- 00c03fcc ["INT_ADD", "register:40f0:8", ["const:c03fcc:8", "const:4:8"]]
- 00c03fcc ["CALL", null, ["callee:00c595d0:8"]]
+ 00c04250 ["INT_ADD", "register:40f0:8", ["const:c04250:8", "const:4:8"]]
+ 00c04250 ["CALL", null, ["callee:00c595d0:8"]]
- 00c03fcc bytes dd540194
+ 00c04250 bytes e0540194
~~~


<a id="compare-82df64a1b2c723f2c80fecb5a5b0f0ad"></a>

### [`00c03ffc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03ffc.md) → [`00c04280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04280.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEPFRNS_9basic_iosIwS2_EES6_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0401c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c03/00c03ffc.md#insn-00c0401c)
- 新版 [`00c042a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c04280.md#insn-00c042a0)

~~~diff
- 00c0401c ["COPY", "register:0:8", ["register:4008:8"]]
- 00c0401c ["INT_ADD", "register:40f0:8", ["const:c0401c:8", "const:4:8"]]
- 00c0401c ["CALLIND", null, ["register:0:8"]]
+ 00c042a0 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c042a0 ["INT_ADD", "register:40f0:8", ["const:c042a0:8", "const:4:8"]]
+ 00c042a0 ["CALLIND", null, ["register:0:8"]]
- 00c0401c bytes 20003fd6
+ 00c042a0 bytes 20003fd6
~~~


<a id="compare-93f186251340758f18f96a2de2317e10"></a>

### [`00c04034`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c04/00c04034.md) → [`00c042b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c042b8.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEPFRNS_8ios_baseES5_E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c04054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c04/00c04034.md#insn-00c04054)
- 新版 [`00c042d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c04/00c042b8.md#insn-00c042d8)

~~~diff
- 00c04054 ["COPY", "register:0:8", ["register:4008:8"]]
- 00c04054 ["INT_ADD", "register:40f0:8", ["const:c04054:8", "const:4:8"]]
- 00c04054 ["CALLIND", null, ["register:0:8"]]
+ 00c042d8 ["COPY", "register:0:8", ["register:4008:8"]]
+ 00c042d8 ["INT_ADD", "register:40f0:8", ["const:c042d8:8", "const:4:8"]]
+ 00c042d8 ["CALLIND", null, ["register:0:8"]]
- 00c04054 bytes 20003fd6
+ 00c042d8 bytes 20003fd6
~~~


<a id="compare-dfeea1a0e07fd11d413f001cd070da62"></a>

### [`00c0551c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c0551c.md) → [`00c057a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c057a0.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEElsEPNS_15basic_streambufIwS2_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4a0.md) [`00c5f4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c0551c.md#insn-00c05544) · [`00c05598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c0551c.md#insn-00c05598) · [`00c055c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c0551c.md#insn-00c055c4)
- 新版 [`00c057c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c057a0.md#insn-00c057c8) · [`00c0581c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c057a0.md#insn-00c0581c) · [`00c05848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c057a0.md#insn-00c05848)

~~~diff
- 00c05544 ["INT_ADD", "register:40f0:8", ["const:c05544:8", "const:4:8"]]
- 00c05544 ["CALL", null, ["callee:00c5f730:8"]]
+ 00c057c8 ["INT_ADD", "register:40f0:8", ["const:c057c8:8", "const:4:8"]]
+ 00c057c8 ["CALL", null, ["callee:00c5f730:8"]]
- 00c05544 bytes d7670194
+ 00c057c8 bytes da670194
- 00c05598 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05598 ["INT_ADD", "register:40f0:8", ["const:c05598:8", "const:4:8"]]
- 00c05598 ["CALLIND", null, ["register:0:8"]]
+ 00c0581c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0581c ["INT_ADD", "register:40f0:8", ["const:c0581c:8", "const:4:8"]]
+ 00c0581c ["CALLIND", null, ["register:0:8"]]
- 00c05598 bytes 00013fd6
+ 00c0581c bytes 00013fd6
- 00c055c4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c055c4 ["INT_ADD", "register:40f0:8", ["const:c055c4:8", "const:4:8"]]
- 00c055c4 ["CALLIND", null, ["register:0:8"]]
+ 00c05848 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c05848 ["INT_ADD", "register:40f0:8", ["const:c05848:8", "const:4:8"]]
+ 00c05848 ["CALLIND", null, ["register:0:8"]]
- 00c055c4 bytes 00013fd6
+ 00c05848 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e57ebfc368d4605ddda21c157701c1b2"></a>

### [`00c056e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c056e8.md) → [`00c0596c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c0596c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE3putEw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4a0.md) [`00c5f4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0570c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c056e8.md#insn-00c0570c) · [`00c05758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c056e8.md#insn-00c05758) · [`00c0577c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c056e8.md#insn-00c0577c)
- 新版 [`00c05990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c0596c.md#insn-00c05990) · [`00c059dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c0596c.md#insn-00c059dc) · [`00c05a00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c0596c.md#insn-00c05a00)

~~~diff
- 00c0570c ["INT_ADD", "register:40f0:8", ["const:c0570c:8", "const:4:8"]]
- 00c0570c ["CALL", null, ["callee:00c5f730:8"]]
+ 00c05990 ["INT_ADD", "register:40f0:8", ["const:c05990:8", "const:4:8"]]
+ 00c05990 ["CALL", null, ["callee:00c5f730:8"]]
- 00c0570c bytes 65670194
+ 00c05990 bytes 68670194
- 00c05758 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05758 ["INT_ADD", "register:40f0:8", ["const:c05758:8", "const:4:8"]]
- 00c05758 ["CALLIND", null, ["register:0:8"]]
+ 00c059dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c059dc ["INT_ADD", "register:40f0:8", ["const:c059dc:8", "const:4:8"]]
+ 00c059dc ["CALLIND", null, ["register:0:8"]]
- 00c05758 bytes 00013fd6
+ 00c059dc bytes 00013fd6
- 00c0577c ["INT_ADD", "register:40f0:8", ["const:c0577c:8", "const:4:8"]]
- 00c0577c ["CALL", null, ["callee:00c595d0:8"]]
+ 00c05a00 ["INT_ADD", "register:40f0:8", ["const:c05a00:8", "const:4:8"]]
+ 00c05a00 ["CALL", null, ["callee:00c595d0:8"]]
- 00c0577c bytes f14e0194
+ 00c05a00 bytes f44e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f4312e8b250d655cce615119a415797"></a>

### [`00c057e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c057e8.md) → [`00c05a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05a6c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5writeEPKwl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4a0.md) [`00c5f4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05814`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c057e8.md#insn-00c05814) · [`00c05844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c057e8.md#insn-00c05844) · [`00c05864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c057e8.md#insn-00c05864)
- 新版 [`00c05a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05a6c.md#insn-00c05a98) · [`00c05ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05a6c.md#insn-00c05ac8) · [`00c05ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05a6c.md#insn-00c05ae8)

~~~diff
- 00c05814 ["INT_ADD", "register:40f0:8", ["const:c05814:8", "const:4:8"]]
- 00c05814 ["CALL", null, ["callee:00c5f730:8"]]
+ 00c05a98 ["INT_ADD", "register:40f0:8", ["const:c05a98:8", "const:4:8"]]
+ 00c05a98 ["CALL", null, ["callee:00c5f730:8"]]
- 00c05814 bytes 23670194
+ 00c05a98 bytes 26670194
- 00c05844 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05844 ["INT_ADD", "register:40f0:8", ["const:c05844:8", "const:4:8"]]
- 00c05844 ["CALLIND", null, ["register:0:8"]]
+ 00c05ac8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c05ac8 ["INT_ADD", "register:40f0:8", ["const:c05ac8:8", "const:4:8"]]
+ 00c05ac8 ["CALLIND", null, ["register:0:8"]]
- 00c05844 bytes 00013fd6
+ 00c05ac8 bytes 00013fd6
- 00c05864 ["INT_ADD", "register:40f0:8", ["const:c05864:8", "const:4:8"]]
- 00c05864 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c05ae8 ["INT_ADD", "register:40f0:8", ["const:c05ae8:8", "const:4:8"]]
+ 00c05ae8 ["CALL", null, ["callee:00c595d0:8"]]
- 00c05864 bytes b74e0194
+ 00c05ae8 bytes ba4e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5823af8c24ae75fcb48668eeec6b6e0b"></a>

### [`00c058d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c058d4.md) → [`00c05b58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05b58.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5tellpEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c058d4.md#insn-00c05924)
- 新版 [`00c05ba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05b58.md#insn-00c05ba8)

~~~diff
- 00c05924 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05924 ["INT_ADD", "register:40f0:8", ["const:c05924:8", "const:4:8"]]
- 00c05924 ["CALLIND", null, ["register:0:8"]]
+ 00c05ba8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c05ba8 ["INT_ADD", "register:40f0:8", ["const:c05ba8:8", "const:4:8"]]
+ 00c05ba8 ["CALLIND", null, ["register:0:8"]]
- 00c05924 bytes 00013fd6
+ 00c05ba8 bytes 00013fd6
~~~


<a id="compare-06b3a57f631a23272841e6686e1f1eac"></a>

### [`00c05934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05934.md) → [`00c05bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05bb8.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5seekpENS_4fposI9mbstate_tEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4a0.md) [`00c5f4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05934.md#insn-00c05960) · [`00c05998`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05934.md#insn-00c05998) · [`00c059b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05934.md#insn-00c059b8)
- 新版 [`00c05be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05bb8.md#insn-00c05be4) · [`00c05c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05bb8.md#insn-00c05c1c) · [`00c05c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05bb8.md#insn-00c05c3c)

~~~diff
- 00c05960 ["INT_ADD", "register:40f0:8", ["const:c05960:8", "const:4:8"]]
- 00c05960 ["CALL", null, ["callee:00c5f730:8"]]
+ 00c05be4 ["INT_ADD", "register:40f0:8", ["const:c05be4:8", "const:4:8"]]
+ 00c05be4 ["CALL", null, ["callee:00c5f730:8"]]
- 00c05960 bytes d0660194
+ 00c05be4 bytes d3660194
- 00c05998 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05998 ["INT_ADD", "register:40f0:8", ["const:c05998:8", "const:4:8"]]
- 00c05998 ["CALLIND", null, ["register:0:8"]]
+ 00c05c1c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c05c1c ["INT_ADD", "register:40f0:8", ["const:c05c1c:8", "const:4:8"]]
+ 00c05c1c ["CALLIND", null, ["register:0:8"]]
- 00c05998 bytes 00013fd6
+ 00c05c1c bytes 00013fd6
- 00c059b8 ["INT_ADD", "register:40f0:8", ["const:c059b8:8", "const:4:8"]]
- 00c059b8 ["CALL", null, ["callee:00c595d0:8"]]
+ 00c05c3c ["INT_ADD", "register:40f0:8", ["const:c05c3c:8", "const:4:8"]]
+ 00c05c3c ["CALL", null, ["callee:00c595d0:8"]]
- 00c059b8 bytes 624e0194
+ 00c05c3c bytes 654e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e0282798de5366094d510403cc832ba1"></a>

### [`00c059f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c059f8.md) → [`00c05c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05c7c.md) _ZNSt6__ndk113basic_ostreamIwNS_11char_traitsIwEEE5seekpExNS_8ios_base7seekdirE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4a0.md) [`00c5f4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f4b0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5f730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f730.md) [`00c5f740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c059f8.md#insn-00c05a24) · [`00c05a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c059f8.md#insn-00c05a5c) · [`00c05a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c059f8.md#insn-00c05a7c)
- 新版 [`00c05ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05c7c.md#insn-00c05ca8) · [`00c05ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05c7c.md#insn-00c05ce0) · [`00c05d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05c7c.md#insn-00c05d00)

~~~diff
- 00c05a24 ["INT_ADD", "register:40f0:8", ["const:c05a24:8", "const:4:8"]]
- 00c05a24 ["CALL", null, ["callee:00c5f730:8"]]
+ 00c05ca8 ["INT_ADD", "register:40f0:8", ["const:c05ca8:8", "const:4:8"]]
+ 00c05ca8 ["CALL", null, ["callee:00c5f730:8"]]
- 00c05a24 bytes 9f660194
+ 00c05ca8 bytes a2660194
- 00c05a5c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05a5c ["INT_ADD", "register:40f0:8", ["const:c05a5c:8", "const:4:8"]]
- 00c05a5c ["CALLIND", null, ["register:0:8"]]
+ 00c05ce0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c05ce0 ["INT_ADD", "register:40f0:8", ["const:c05ce0:8", "const:4:8"]]
+ 00c05ce0 ["CALLIND", null, ["register:0:8"]]
- 00c05a5c bytes 00013fd6
+ 00c05ce0 bytes 00013fd6
- 00c05a7c ["INT_ADD", "register:40f0:8", ["const:c05a7c:8", "const:4:8"]]
- 00c05a7c ["CALL", null, ["callee:00c595d0:8"]]
+ 00c05d00 ["INT_ADD", "register:40f0:8", ["const:c05d00:8", "const:4:8"]]
+ 00c05d00 ["CALL", null, ["callee:00c595d0:8"]]
- 00c05a7c bytes 314e0194
+ 00c05d00 bytes 344e0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ed9340aa97857d3d1546afd24f4360d"></a>

### [`00c05b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05b68.md) → [`00c05dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05dec.md) FUN_00c05dec

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c05abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05abc.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 1件 [`00c05d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05d40.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05c20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05b68.md#insn-00c05c20) · [`00c05cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05b68.md#insn-00c05cc4) · [`00c05cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05b68.md#insn-00c05cd8)
- 新版 [`00c05ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05dec.md#insn-00c05ea4) · [`00c05f48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05dec.md#insn-00c05f48) · [`00c05f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05dec.md#insn-00c05f5c)

~~~diff
- 00c05c20 ["INT_ADD", "register:40f0:8", ["const:c05c20:8", "const:4:8"]]
- 00c05c20 ["CALL", null, ["callee:00c591e0:8"]]
+ 00c05ea4 ["INT_ADD", "register:40f0:8", ["const:c05ea4:8", "const:4:8"]]
+ 00c05ea4 ["CALL", null, ["callee:00c591e0:8"]]
- 00c05c20 bytes cc4c0194
+ 00c05ea4 bytes cf4c0194
- 00c05cc4 ["INT_ADD", "register:40f0:8", ["const:c05cc4:8", "const:4:8"]]
- 00c05cc4 ["CALL", null, ["callee:00c5bb00:8"]]
+ 00c05f48 ["INT_ADD", "register:40f0:8", ["const:c05f48:8", "const:4:8"]]
+ 00c05f48 ["CALL", null, ["callee:00c5bb00:8"]]
- 00c05cc4 bytes eb560194
+ 00c05f48 bytes ee560194
- 00c05cd8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05cd8 ["INT_ADD", "register:40f0:8", ["const:c05cd8:8", "const:4:8"]]
- 00c05cd8 ["CALLIND", null, ["register:0:8"]]
+ 00c05f5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c05f5c ["INT_ADD", "register:40f0:8", ["const:c05f5c:8", "const:4:8"]]
+ 00c05f5c ["CALLIND", null, ["register:0:8"]]
- 00c05cd8 bytes 00013fd6
+ 00c05f5c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b43cdc2172af2579fc5b112dea941d76"></a>

### [`00c05d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05d3c.md) → [`00c05fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05fc0.md) _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEOS5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f510.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 1件 [`00c5f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7a0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c05df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05d3c.md#insn-00c05df4) · [`00c05ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05d3c.md#insn-00c05ebc) · [`00c05ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05d3c.md#insn-00c05ed0)
- 新版 [`00c06078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05fc0.md#insn-00c06078) · [`00c06140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05fc0.md#insn-00c06140) · [`00c06154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c05/00c05fc0.md#insn-00c06154)

~~~diff
- 00c05df4 ["INT_ADD", "register:40f0:8", ["const:c05df4:8", "const:4:8"]]
- 00c05df4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00c06078 ["INT_ADD", "register:40f0:8", ["const:c06078:8", "const:4:8"]]
+ 00c06078 ["CALL", null, ["callee:00c591e0:8"]]
- 00c05df4 bytes 574c0194
+ 00c06078 bytes 5a4c0194
- 00c05ebc ["INT_ADD", "register:40f0:8", ["const:c05ebc:8", "const:4:8"]]
- 00c05ebc ["CALL", null, ["callee:00c5bb00:8"]]
+ 00c06140 ["INT_ADD", "register:40f0:8", ["const:c06140:8", "const:4:8"]]
+ 00c06140 ["CALL", null, ["callee:00c5bb00:8"]]
- 00c05ebc bytes 6d560194
+ 00c06140 bytes 70560194
- 00c05ed0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c05ed0 ["INT_ADD", "register:40f0:8", ["const:c05ed0:8", "const:4:8"]]
- 00c05ed0 ["CALLIND", null, ["register:0:8"]]
+ 00c06154 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c06154 ["INT_ADD", "register:40f0:8", ["const:c06154:8", "const:4:8"]]
+ 00c06154 ["CALLIND", null, ["register:0:8"]]
- 00c05ed0 bytes 00013fd6
+ 00c06154 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bd4748787353b850f3b1b0e7334b750f"></a>

### [`00c05f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05f38.md) → [`00c061bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c061bc.md) _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE4swapERS5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0616c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05f38.md#insn-00c0616c) · [`00c06178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05f38.md#insn-00c06178) · [`00c0618c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c05/00c05f38.md#insn-00c0618c)
- 新版 [`00c063f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c061bc.md#insn-00c063f0) · [`00c063fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c061bc.md#insn-00c063fc) · [`00c06410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c061bc.md#insn-00c06410)

~~~diff
- 00c0616c ["INT_ADD", "register:40f0:8", ["const:c0616c:8", "const:4:8"]]
- 00c0616c ["CALL", null, ["callee:00c5bb00:8"]]
+ 00c063f0 ["INT_ADD", "register:40f0:8", ["const:c063f0:8", "const:4:8"]]
+ 00c063f0 ["CALL", null, ["callee:00c5bb00:8"]]
- 00c0616c bytes c1550194
+ 00c063f0 bytes c4550194
- 00c06178 ["INT_ADD", "register:40f0:8", ["const:c06178:8", "const:4:8"]]
- 00c06178 ["CALL", null, ["callee:00c5bb00:8"]]
+ 00c063fc ["INT_ADD", "register:40f0:8", ["const:c063fc:8", "const:4:8"]]
+ 00c063fc ["CALL", null, ["callee:00c5bb00:8"]]
- 00c06178 bytes be550194
+ 00c063fc bytes c1550194
- 00c0618c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0618c ["INT_ADD", "register:40f0:8", ["const:c0618c:8", "const:4:8"]]
- 00c0618c ["CALLIND", null, ["register:0:8"]]
+ 00c06410 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c06410 ["INT_ADD", "register:40f0:8", ["const:c06410:8", "const:4:8"]]
+ 00c06410 ["CALLIND", null, ["register:0:8"]]
- 00c0618c bytes 00013fd6
+ 00c06410 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15013c0cfbd2a3c11129bb9f4efb73cb"></a>

### [`00c06210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06210.md) → [`00c06494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md) _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strERKNS_12basic_stringIcS2_S4_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005485b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00548/005485b8.md) [`00bf3238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf3238.md) [`00bf32ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bf3/00bf32ec.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005485c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00548/005485c8.md) [`00bf34bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf34bc.md) [`00bf3570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bf3/00bf3570.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0626c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06210.md#insn-00c0626c) · [`00c06284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06210.md#insn-00c06284)
- 新版 [`00c064f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md#insn-00c064f0) · [`00c06508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06494.md#insn-00c06508)

~~~diff
- 00c0626c ["INT_ADD", "register:40f0:8", ["const:c0626c:8", "const:4:8"]]
- 00c0626c ["CALL", null, ["callee:00bf3570:8"]]
+ 00c064f0 ["INT_ADD", "register:40f0:8", ["const:c064f0:8", "const:4:8"]]
+ 00c064f0 ["CALL", null, ["callee:00bf3570:8"]]
- 00c0626c bytes 20b4ff97
+ 00c064f0 bytes 20b4ff97
- 00c06284 ["INT_ADD", "register:40f0:8", ["const:c06284:8", "const:4:8"]]
- 00c06284 ["CALL", null, ["callee:00bf34bc:8"]]
+ 00c06508 ["INT_ADD", "register:40f0:8", ["const:c06508:8", "const:4:8"]]
+ 00c06508 ["CALL", null, ["callee:00bf34bc:8"]]
- 00c06284 bytes edb3ff97
+ 00c06508 bytes edb3ff97
~~~


<a id="compare-48a5cc462d3a7b0db6111e3f35be51a6"></a>

### [`00c0629c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c0629c.md) → [`00c06520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06520.md) _ZNSt6__ndk118basic_stringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEOS5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3c0.md) [`00c5f510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f510.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md) [`00c5f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c062e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c0629c.md#insn-00c062e0) · [`00c0630c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c0629c.md#insn-00c0630c)
- 新版 [`00c06564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06520.md#insn-00c06564) · [`00c06590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06520.md#insn-00c06590)

~~~diff
- 00c062e0 ["INT_ADD", "register:40f0:8", ["const:c062e0:8", "const:4:8"]]
- 00c062e0 ["CALL", null, ["callee:00c5f650:8"]]
+ 00c06564 ["INT_ADD", "register:40f0:8", ["const:c06564:8", "const:4:8"]]
+ 00c06564 ["CALL", null, ["callee:00c5f650:8"]]
- 00c062e0 bytes 38640194
+ 00c06564 bytes 3b640194
- 00c0630c ["INT_ADD", "register:40f0:8", ["const:c0630c:8", "const:4:8"]]
- 00c0630c ["CALL", null, ["callee:00c5f7a0:8"]]
+ 00c06590 ["INT_ADD", "register:40f0:8", ["const:c06590:8", "const:4:8"]]
+ 00c06590 ["CALL", null, ["callee:00c5f7a0:8"]]
- 00c0630c bytes 81640194
+ 00c06590 bytes 84640194
~~~


<a id="compare-7b91512dbd1de1a0409bad0fb6c1c62d"></a>

### [`00c06328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06328.md) → [`00c065ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c065ac.md) _ZNSt6__ndk119basic_ostringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEOS5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3c0.md) [`00c5f510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f510.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md) [`00c5f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0636c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06328.md#insn-00c0636c) · [`00c06398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06328.md#insn-00c06398)
- 新版 [`00c065f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c065ac.md#insn-00c065f0) · [`00c0661c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c065ac.md#insn-00c0661c)

~~~diff
- 00c0636c ["INT_ADD", "register:40f0:8", ["const:c0636c:8", "const:4:8"]]
- 00c0636c ["CALL", null, ["callee:00c5f650:8"]]
+ 00c065f0 ["INT_ADD", "register:40f0:8", ["const:c065f0:8", "const:4:8"]]
+ 00c065f0 ["CALL", null, ["callee:00c5f650:8"]]
- 00c0636c bytes 15640194
+ 00c065f0 bytes 18640194
- 00c06398 ["INT_ADD", "register:40f0:8", ["const:c06398:8", "const:4:8"]]
- 00c06398 ["CALL", null, ["callee:00c5f7a0:8"]]
+ 00c0661c ["INT_ADD", "register:40f0:8", ["const:c0661c:8", "const:4:8"]]
+ 00c0661c ["CALL", null, ["callee:00c5f7a0:8"]]
- 00c06398 bytes 5e640194
+ 00c0661c bytes 61640194
~~~


<a id="compare-a7e23c7084411146a9f289881543955f"></a>

### [`00c063b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c063b8.md) → [`00c0663c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c0663c.md) _ZNSt6__ndk119basic_istringstreamIcNS_11char_traitsIcEENS_9allocatorIcEEEaSEOS5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f3c0.md) [`00c5f510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f510.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f650.md) [`00c5f7a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c063fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c063b8.md#insn-00c063fc) · [`00c06428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c063b8.md#insn-00c06428)
- 新版 [`00c06680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c0663c.md#insn-00c06680) · [`00c066ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c0663c.md#insn-00c066ac)

~~~diff
- 00c063fc ["INT_ADD", "register:40f0:8", ["const:c063fc:8", "const:4:8"]]
- 00c063fc ["CALL", null, ["callee:00c5f650:8"]]
+ 00c06680 ["INT_ADD", "register:40f0:8", ["const:c06680:8", "const:4:8"]]
+ 00c06680 ["CALL", null, ["callee:00c5f650:8"]]
- 00c063fc bytes f1630194
+ 00c06680 bytes f4630194
- 00c06428 ["INT_ADD", "register:40f0:8", ["const:c06428:8", "const:4:8"]]
- 00c06428 ["CALL", null, ["callee:00c5f7a0:8"]]
+ 00c066ac ["INT_ADD", "register:40f0:8", ["const:c066ac:8", "const:4:8"]]
+ 00c066ac ["CALL", null, ["callee:00c5f7a0:8"]]
- 00c06428 bytes 3a640194
+ 00c066ac bytes 3d640194
~~~


<a id="compare-396878448328b5d164da91c75dbaecc5"></a>

### [`00c06444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06444.md) → [`00c066c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c066c8.md) _ZNSt6__ndk114basic_ifstreamIcNS_11char_traitsIcEEE4openEPKcj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c06e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06e5c.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md) [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md) [`00c5b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b130.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0649c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06444.md#insn-00c0649c) · [`00c064ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06444.md#insn-00c064ac) · [`00c064c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06444.md#insn-00c064c8)
- 新版 [`00c06720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c066c8.md#insn-00c06720) · [`00c06730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c066c8.md#insn-00c06730) · [`00c0674c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c066c8.md#insn-00c0674c)

~~~diff
- 00c0649c ["INT_ADD", "register:40f0:8", ["const:c0649c:8", "const:4:8"]]
- 00c0649c ["CALL", null, ["callee:00c070e0:8"]]
+ 00c06720 ["INT_ADD", "register:40f0:8", ["const:c06720:8", "const:4:8"]]
+ 00c06720 ["CALL", null, ["callee:00c070e0:8"]]
- 00c0649c bytes 70020094
+ 00c06720 bytes 70020094
- 00c064ac ["INT_ADD", "register:40f0:8", ["const:c064ac:8", "const:4:8"]]
- 00c064ac ["CALL", null, ["callee:00c5b3c0:8"]]
+ 00c06730 ["INT_ADD", "register:40f0:8", ["const:c06730:8", "const:4:8"]]
+ 00c06730 ["CALL", null, ["callee:00c5b3c0:8"]]
- 00c064ac bytes 21530194
+ 00c06730 bytes 24530194
- 00c064c8 ["INT_ADD", "register:40f0:8", ["const:c064c8:8", "const:4:8"]]
- 00c064c8 ["CALL", null, ["callee:00c5b390:8"]]
+ 00c0674c ["INT_ADD", "register:40f0:8", ["const:c0674c:8", "const:4:8"]]
+ 00c0674c ["CALL", null, ["callee:00c5b390:8"]]
- 00c064c8 bytes 0e530194
+ 00c0674c bytes 11530194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b63fc2f40f673a56891f41a96ee1240c"></a>

### [`00c064f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c064f4.md) → [`00c06778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06778.md) _ZNSt6__ndk114basic_ifstreamIcNS_11char_traitsIcEEE4openERKNS_12basic_stringIcS2_NS_9allocatorIcEEEEj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c06e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06e5c.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md) [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md) [`00c5b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b130.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c064f4.md#insn-00c06558) · [`00c06568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c064f4.md#insn-00c06568) · [`00c06584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c064f4.md#insn-00c06584)
- 新版 [`00c067dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06778.md#insn-00c067dc) · [`00c067ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06778.md#insn-00c067ec) · [`00c06808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06778.md#insn-00c06808)

~~~diff
- 00c06558 ["INT_ADD", "register:40f0:8", ["const:c06558:8", "const:4:8"]]
- 00c06558 ["CALL", null, ["callee:00c070e0:8"]]
+ 00c067dc ["INT_ADD", "register:40f0:8", ["const:c067dc:8", "const:4:8"]]
+ 00c067dc ["CALL", null, ["callee:00c070e0:8"]]
- 00c06558 bytes 41020094
+ 00c067dc bytes 41020094
- 00c06568 ["INT_ADD", "register:40f0:8", ["const:c06568:8", "const:4:8"]]
- 00c06568 ["CALL", null, ["callee:00c5b3c0:8"]]
+ 00c067ec ["INT_ADD", "register:40f0:8", ["const:c067ec:8", "const:4:8"]]
+ 00c067ec ["CALL", null, ["callee:00c5b3c0:8"]]
- 00c06568 bytes f2520194
+ 00c067ec bytes f5520194
- 00c06584 ["INT_ADD", "register:40f0:8", ["const:c06584:8", "const:4:8"]]
- 00c06584 ["CALL", null, ["callee:00c5b390:8"]]
+ 00c06808 ["INT_ADD", "register:40f0:8", ["const:c06808:8", "const:4:8"]]
+ 00c06808 ["CALL", null, ["callee:00c5b390:8"]]
- 00c06584 bytes df520194
+ 00c06808 bytes e2520194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a86b4de68c994438ffa7fa8692246bc"></a>

### [`00c065b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c065b0.md) → [`00c06834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06834.md) _ZNSt6__ndk114basic_ofstreamIcNS_11char_traitsIcEEE4openEPKcj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c06e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06e5c.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md) [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md) [`00c5b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b130.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06608`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c065b0.md#insn-00c06608) · [`00c06618`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c065b0.md#insn-00c06618) · [`00c06634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c065b0.md#insn-00c06634)
- 新版 [`00c0688c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06834.md#insn-00c0688c) · [`00c0689c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06834.md#insn-00c0689c) · [`00c068b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06834.md#insn-00c068b8)

~~~diff
- 00c06608 ["INT_ADD", "register:40f0:8", ["const:c06608:8", "const:4:8"]]
- 00c06608 ["CALL", null, ["callee:00c070e0:8"]]
+ 00c0688c ["INT_ADD", "register:40f0:8", ["const:c0688c:8", "const:4:8"]]
+ 00c0688c ["CALL", null, ["callee:00c070e0:8"]]
- 00c06608 bytes 15020094
+ 00c0688c bytes 15020094
- 00c06618 ["INT_ADD", "register:40f0:8", ["const:c06618:8", "const:4:8"]]
- 00c06618 ["CALL", null, ["callee:00c5b3c0:8"]]
+ 00c0689c ["INT_ADD", "register:40f0:8", ["const:c0689c:8", "const:4:8"]]
+ 00c0689c ["CALL", null, ["callee:00c5b3c0:8"]]
- 00c06618 bytes c6520194
+ 00c0689c bytes c9520194
- 00c06634 ["INT_ADD", "register:40f0:8", ["const:c06634:8", "const:4:8"]]
- 00c06634 ["CALL", null, ["callee:00c5b390:8"]]
+ 00c068b8 ["INT_ADD", "register:40f0:8", ["const:c068b8:8", "const:4:8"]]
+ 00c068b8 ["CALL", null, ["callee:00c5b390:8"]]
- 00c06634 bytes b3520194
+ 00c068b8 bytes b6520194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-364ad1ed12e3b8e4c01a764cc14a82a0"></a>

### [`00c06660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06660.md) → [`00c068e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c068e4.md) _ZNSt6__ndk114basic_ofstreamIcNS_11char_traitsIcEEE4openERKNS_12basic_stringIcS2_NS_9allocatorIcEEEEj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00c06e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06e5c.md) [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md) [`00c5b100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b100.md) [`00c5b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b130.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00c070e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c070e0.md) [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md) [`00c5b390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b390.md) [`00c5b3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c066c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06660.md#insn-00c066c4) · [`00c066d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06660.md#insn-00c066d4) · [`00c066f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06660.md#insn-00c066f0)
- 新版 [`00c06948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c068e4.md#insn-00c06948) · [`00c06958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c068e4.md#insn-00c06958) · [`00c06974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c068e4.md#insn-00c06974)

~~~diff
- 00c066c4 ["INT_ADD", "register:40f0:8", ["const:c066c4:8", "const:4:8"]]
- 00c066c4 ["CALL", null, ["callee:00c070e0:8"]]
+ 00c06948 ["INT_ADD", "register:40f0:8", ["const:c06948:8", "const:4:8"]]
+ 00c06948 ["CALL", null, ["callee:00c070e0:8"]]
- 00c066c4 bytes e6010094
+ 00c06948 bytes e6010094
- 00c066d4 ["INT_ADD", "register:40f0:8", ["const:c066d4:8", "const:4:8"]]
- 00c066d4 ["CALL", null, ["callee:00c5b3c0:8"]]
+ 00c06958 ["INT_ADD", "register:40f0:8", ["const:c06958:8", "const:4:8"]]
+ 00c06958 ["CALL", null, ["callee:00c5b3c0:8"]]
- 00c066d4 bytes 97520194
+ 00c06958 bytes 9a520194
- 00c066f0 ["INT_ADD", "register:40f0:8", ["const:c066f0:8", "const:4:8"]]
- 00c066f0 ["CALL", null, ["callee:00c5b390:8"]]
+ 00c06974 ["INT_ADD", "register:40f0:8", ["const:c06974:8", "const:4:8"]]
+ 00c06974 ["CALL", null, ["callee:00c5b390:8"]]
- 00c066f0 bytes 84520194
+ 00c06974 bytes 87520194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a9698a5a091fcb941c1d242a02c5ff36"></a>

### [`00c06aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06aa8.md) → [`00c06d2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06d2c.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE5closeEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06aa8.md#insn-00c06ad0) · [`00c06adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06aa8.md#insn-00c06adc) · [`00c06b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06aa8.md#insn-00c06b04)
- 新版 [`00c06d54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06d2c.md#insn-00c06d54) · [`00c06d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06d2c.md#insn-00c06d60) · [`00c06d88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06d2c.md#insn-00c06d88)

~~~diff
- 00c06ad0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c06ad0 ["INT_ADD", "register:40f0:8", ["const:c06ad0:8", "const:4:8"]]
- 00c06ad0 ["CALLIND", null, ["register:0:8"]]
+ 00c06d54 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c06d54 ["INT_ADD", "register:40f0:8", ["const:c06d54:8", "const:4:8"]]
+ 00c06d54 ["CALLIND", null, ["register:0:8"]]
- 00c06ad0 bytes 00013fd6
+ 00c06d54 bytes 00013fd6
- 00c06adc ["INT_ADD", "register:40f0:8", ["const:c06adc:8", "const:4:8"]]
- 00c06adc ["CALL", null, ["callee:00c5b330:8"]]
+ 00c06d60 ["INT_ADD", "register:40f0:8", ["const:c06d60:8", "const:4:8"]]
+ 00c06d60 ["CALL", null, ["callee:00c5b330:8"]]
- 00c06adc bytes 71510194
+ 00c06d60 bytes 74510194
- 00c06b04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c06b04 ["INT_ADD", "register:40f0:8", ["const:c06b04:8", "const:4:8"]]
- 00c06b04 ["CALLIND", null, ["register:0:8"]]
+ 00c06d88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c06d88 ["INT_ADD", "register:40f0:8", ["const:c06d88:8", "const:4:8"]]
+ 00c06d88 ["CALLIND", null, ["register:0:8"]]
- 00c06b04 bytes 00013fd6
+ 00c06d88 bytes 00013fd6
~~~


<a id="compare-48094fe94db682ed701dd777771d4c45"></a>

### [`00c06b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06b34.md) → [`00c06db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06db8.md) FUN_00c06db8

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59fc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59fc0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5a250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a250.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06b34.md#insn-00c06b48)
- 新版 [`00c06dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06db8.md#insn-00c06dcc)

~~~diff
- 00c06b48 ["INT_ADD", "register:40f0:8", ["const:c06b48:8", "const:4:8"]]
- 00c06b48 ["CALL", null, ["callee:00c5a250:8"]]
+ 00c06dcc ["INT_ADD", "register:40f0:8", ["const:c06dcc:8", "const:4:8"]]
+ 00c06dcc ["CALL", null, ["callee:00c5a250:8"]]
- 00c06b48 bytes 1e4d0194
+ 00c06dcc bytes 214d0194
~~~


<a id="compare-398214462fef0d6801e2f648e11113ff"></a>

### [`00c06b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06b60.md) → [`00c06de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06de4.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE4swapERS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c59330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59330.md) [`00c5b870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b870.md) [`00c5f380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f380.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c595c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595c0.md) [`00c5bb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb00.md) [`00c5f610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c06b84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06b60.md#insn-00c06b84) · [`00c06b90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06b60.md#insn-00c06b90) · [`00c06b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c06b60.md#insn-00c06b9c)
- 新版 [`00c06e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06de4.md#insn-00c06e08) · [`00c06e14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06de4.md#insn-00c06e14) · [`00c06e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06de4.md#insn-00c06e20)

~~~diff
- 00c06b84 ["INT_ADD", "register:40f0:8", ["const:c06b84:8", "const:4:8"]]
- 00c06b84 ["CALL", null, ["callee:00c5bb00:8"]]
+ 00c06e08 ["INT_ADD", "register:40f0:8", ["const:c06e08:8", "const:4:8"]]
+ 00c06e08 ["CALL", null, ["callee:00c5bb00:8"]]
- 00c06b84 bytes 3b530194
+ 00c06e08 bytes 3e530194
- 00c06b90 ["INT_ADD", "register:40f0:8", ["const:c06b90:8", "const:4:8"]]
- 00c06b90 ["CALL", null, ["callee:00c5f610:8"]]
+ 00c06e14 ["INT_ADD", "register:40f0:8", ["const:c06e14:8", "const:4:8"]]
+ 00c06e14 ["CALL", null, ["callee:00c5f610:8"]]
- 00c06b90 bytes fc610194
+ 00c06e14 bytes ff610194
- 00c06b9c ["INT_ADD", "register:40f0:8", ["const:c06b9c:8", "const:4:8"]]
- 00c06b9c ["CALL", null, ["callee:00c5f610:8"]]
+ 00c06e20 ["INT_ADD", "register:40f0:8", ["const:c06e20:8", "const:4:8"]]
+ 00c06e20 ["CALL", null, ["callee:00c5f610:8"]]
- 00c06b9c bytes f9610194
+ 00c06e20 bytes fc610194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-441e832c8c3a7223d660591d6eeb87c9"></a>

### [`00c078a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c078a0.md) → [`00c07b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b24.md) FUN_00c07b24

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59040.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c078b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c078a0.md#insn-00c078b4)
- 新版 [`00c07b38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07b24.md#insn-00c07b38)

~~~diff
- 00c078b4 ["INT_ADD", "register:40f0:8", ["const:c078b4:8", "const:4:8"]]
- 00c078b4 ["CALL", null, ["callee:00c592d0:8"]]
+ 00c07b38 ["INT_ADD", "register:40f0:8", ["const:c07b38:8", "const:4:8"]]
+ 00c07b38 ["CALL", null, ["callee:00c592d0:8"]]
- 00c078b4 bytes e3450194
+ 00c07b38 bytes e6450194
~~~


<a id="compare-12aaeac785b3cc0f1eee2eb317031b50"></a>

### [`00c07964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07964.md) → [`00c07be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07be8.md) FUN_00c07be8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f540.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c079a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07964.md#insn-00c079a4) · [`00c07a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07964.md#insn-00c07a04) · [`00c07a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07964.md#insn-00c07a50)
- 新版 [`00c07c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07be8.md#insn-00c07c28) · [`00c07c88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07be8.md#insn-00c07c88) · [`00c07cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07be8.md#insn-00c07cd4)

~~~diff
- 00c079a4 ["INT_ADD", "register:40f0:8", ["const:c079a4:8", "const:4:8"]]
- 00c079a4 ["CALL", null, ["callee:00c5f7d0:8"]]
+ 00c07c28 ["INT_ADD", "register:40f0:8", ["const:c07c28:8", "const:4:8"]]
+ 00c07c28 ["CALL", null, ["callee:00c5f7d0:8"]]
- 00c079a4 bytes e75e0194
+ 00c07c28 bytes ea5e0194
- 00c07a04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c07a04 ["INT_ADD", "register:40f0:8", ["const:c07a04:8", "const:4:8"]]
- 00c07a04 ["CALLIND", null, ["register:0:8"]]
+ 00c07c88 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07c88 ["INT_ADD", "register:40f0:8", ["const:c07c88:8", "const:4:8"]]
+ 00c07c88 ["CALLIND", null, ["register:0:8"]]
- 00c07a04 bytes 00013fd6
+ 00c07c88 bytes 00013fd6
- 00c07a50 ["INT_ADD", "register:40f0:8", ["const:c07a50:8", "const:4:8"]]
- 00c07a50 ["CALL", null, ["callee:00c5f7d0:8"]]
+ 00c07cd4 ["INT_ADD", "register:40f0:8", ["const:c07cd4:8", "const:4:8"]]
+ 00c07cd4 ["CALL", null, ["callee:00c5f7d0:8"]]
- 00c07a50 bytes bc5e0194
+ 00c07cd4 bytes bf5e0194
~~~


<a id="compare-5ea0ed74cce66fb089c7ad96bce854d6"></a>

### [`00c07a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07a8c.md) → [`00c07d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07d10.md) FUN_00c07d10

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c0794c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c0794c.md) [`00c07958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07958.md) · 呼出先 2件 [`00c5f540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f540.md) [`00c5f550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f550.md)
- 新版 呼出元 2件 [`00c07bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07bd0.md) [`00c07bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07bdc.md) · 呼出先 2件 [`00c5f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7d0.md) [`00c5f7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07a8c.md#insn-00c07adc) · [`00c07b10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07a8c.md#insn-00c07b10) · [`00c07b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07a8c.md#insn-00c07b5c)
- 新版 [`00c07d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07d10.md#insn-00c07d60) · [`00c07d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07d10.md#insn-00c07d94) · [`00c07de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07d10.md#insn-00c07de0)

~~~diff
- 00c07adc ["INT_ADD", "register:40f0:8", ["const:c07adc:8", "const:4:8"]]
- 00c07adc ["CALL", null, ["callee:00c5f7e0:8"]]
+ 00c07d60 ["INT_ADD", "register:40f0:8", ["const:c07d60:8", "const:4:8"]]
+ 00c07d60 ["CALL", null, ["callee:00c5f7e0:8"]]
- 00c07adc bytes 9d5e0194
+ 00c07d60 bytes a05e0194
- 00c07b10 ["INT_ADD", "register:40f0:8", ["const:c07b10:8", "const:4:8"]]
- 00c07b10 ["CALL", null, ["callee:00c5f7e0:8"]]
+ 00c07d94 ["INT_ADD", "register:40f0:8", ["const:c07d94:8", "const:4:8"]]
+ 00c07d94 ["CALL", null, ["callee:00c5f7e0:8"]]
- 00c07b10 bytes 905e0194
+ 00c07d94 bytes 935e0194
- 00c07b5c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c07b5c ["INT_ADD", "register:40f0:8", ["const:c07b5c:8", "const:4:8"]]
- 00c07b5c ["CALLIND", null, ["register:0:8"]]
+ 00c07de0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07de0 ["INT_ADD", "register:40f0:8", ["const:c07de0:8", "const:4:8"]]
+ 00c07de0 ["CALLIND", null, ["register:0:8"]]
- 00c07b5c bytes 00013fd6
+ 00c07de0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-db5de32a4746fbe64d4a40724ee8410b"></a>

### [`00c07c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07c34.md) → [`00c07eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07eb8.md) FUN_00c07eb8

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59040.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c592d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07c34.md#insn-00c07c48)
- 新版 [`00c07ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07eb8.md#insn-00c07ecc)

~~~diff
- 00c07c48 ["INT_ADD", "register:40f0:8", ["const:c07c48:8", "const:4:8"]]
- 00c07c48 ["CALL", null, ["callee:00c592d0:8"]]
+ 00c07ecc ["INT_ADD", "register:40f0:8", ["const:c07ecc:8", "const:4:8"]]
+ 00c07ecc ["CALL", null, ["callee:00c592d0:8"]]
- 00c07c48 bytes fe440194
+ 00c07ecc bytes 01450194
~~~


<a id="compare-f15f55711008c45a121c4d57fce3f94e"></a>

### [`00c07cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07cbc.md) → [`00c07f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07f40.md) FUN_00c07f40

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07cf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07cbc.md#insn-00c07cf4) · [`00c07d14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07cbc.md#insn-00c07d14) · [`00c07d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07cbc.md#insn-00c07d3c)
- 新版 [`00c07f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07f40.md#insn-00c07f78) · [`00c07f98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07f40.md#insn-00c07f98) · [`00c07fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07f40.md#insn-00c07fc0)

~~~diff
- 00c07cf4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c07cf4 ["INT_ADD", "register:40f0:8", ["const:c07cf4:8", "const:4:8"]]
- 00c07cf4 ["CALLIND", null, ["register:0:8"]]
+ 00c07f78 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c07f78 ["INT_ADD", "register:40f0:8", ["const:c07f78:8", "const:4:8"]]
+ 00c07f78 ["CALLIND", null, ["register:0:8"]]
- 00c07cf4 bytes 00013fd6
+ 00c07f78 bytes 00013fd6
- 00c07d14 ["INT_ADD", "register:40f0:8", ["const:c07d14:8", "const:4:8"]]
- 00c07d14 ["CALL", null, ["callee:00c5b550:8"]]
+ 00c07f98 ["INT_ADD", "register:40f0:8", ["const:c07f98:8", "const:4:8"]]
+ 00c07f98 ["CALL", null, ["callee:00c5b550:8"]]
- 00c07d14 bytes 6b4d0194
+ 00c07f98 bytes 6e4d0194
- 00c07d3c ["INT_ADD", "register:40f0:8", ["const:c07d3c:8", "const:4:8"]]
- 00c07d3c ["CALL", null, ["callee:00c5b4e0:8"]]
+ 00c07fc0 ["INT_ADD", "register:40f0:8", ["const:c07fc0:8", "const:4:8"]]
+ 00c07fc0 ["CALL", null, ["callee:00c5b4e0:8"]]
- 00c07d3c bytes 454d0194
+ 00c07fc0 bytes 484d0194
~~~


<a id="compare-a73e97142d7dd3dac862e573e65a690a"></a>

### [`00c07d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07d60.md) → [`00c07fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07fe4.md) FUN_00c07fe4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07dc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07d60.md#insn-00c07dc8)
- 新版 [`00c0804c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c07/00c07fe4.md#insn-00c0804c)

~~~diff
- 00c07dc8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c07dc8 ["INT_ADD", "register:40f0:8", ["const:c07dc8:8", "const:4:8"]]
- 00c07dc8 ["CALLIND", null, ["register:0:8"]]
+ 00c0804c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0804c ["INT_ADD", "register:40f0:8", ["const:c0804c:8", "const:4:8"]]
+ 00c0804c ["CALLIND", null, ["register:0:8"]]
- 00c07dc8 bytes 00013fd6
+ 00c0804c bytes 00013fd6
~~~


<a id="compare-5410dc9155395563e7054b7e9382289f"></a>

### [`00c07e04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07e04.md) → [`00c08088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08088.md) FUN_00c08088

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07e04.md#insn-00c07e50) · [`00c07e9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07e04.md#insn-00c07e9c) · [`00c07ed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07e04.md#insn-00c07ed8)
- 新版 [`00c080d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08088.md#insn-00c080d4) · [`00c08120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08088.md#insn-00c08120) · [`00c0815c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08088.md#insn-00c0815c)

~~~diff
- 00c07e50 ["INT_ADD", "register:40f0:8", ["const:c07e50:8", "const:4:8"]]
- 00c07e50 ["CALL", null, ["callee:00c5b550:8"]]
+ 00c080d4 ["INT_ADD", "register:40f0:8", ["const:c080d4:8", "const:4:8"]]
+ 00c080d4 ["CALL", null, ["callee:00c5b550:8"]]
- 00c07e50 bytes 1c4d0194
+ 00c080d4 bytes 1f4d0194
- 00c07e9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c07e9c ["INT_ADD", "register:40f0:8", ["const:c07e9c:8", "const:4:8"]]
- 00c07e9c ["CALLIND", null, ["register:0:8"]]
+ 00c08120 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c08120 ["INT_ADD", "register:40f0:8", ["const:c08120:8", "const:4:8"]]
+ 00c08120 ["CALLIND", null, ["register:0:8"]]
- 00c07e9c bytes 00013fd6
+ 00c08120 bytes 00013fd6
- 00c07ed8 ["INT_ADD", "register:40f0:8", ["const:c07ed8:8", "const:4:8"]]
- 00c07ed8 ["CALL", null, ["callee:00c5b550:8"]]
+ 00c0815c ["INT_ADD", "register:40f0:8", ["const:c0815c:8", "const:4:8"]]
+ 00c0815c ["CALL", null, ["callee:00c5b550:8"]]
- 00c07ed8 bytes fa4c0194
+ 00c0815c bytes fd4c0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0ed0244d970122a809f0d7569ec8dbf"></a>

### [`00c07f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07f34.md) → [`00c081b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c081b8.md) FUN_00c081b8

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f460.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c07f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07f34.md#insn-00c07f48)
- 新版 [`00c081cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c081b8.md#insn-00c081cc)

~~~diff
- 00c07f48 ["INT_ADD", "register:40f0:8", ["const:c07f48:8", "const:4:8"]]
- 00c07f48 ["CALL", null, ["callee:00c5f6f0:8"]]
+ 00c081cc ["INT_ADD", "register:40f0:8", ["const:c081cc:8", "const:4:8"]]
+ 00c081cc ["CALL", null, ["callee:00c5f6f0:8"]]
- 00c07f48 bytes 465d0194
+ 00c081cc bytes 495d0194
~~~


<a id="compare-f31a3af2c096aa07b4f51be07beccef3"></a>

### [`00c07ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07ff8.md) → [`00c0827c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c0827c.md) FUN_00c0827c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f540.md) [`00c5f560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f560.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7d0.md) [`00c5f7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07ff8.md#insn-00c08038) · [`00c08098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07ff8.md#insn-00c08098) · [`00c080e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07ff8.md#insn-00c080e4)
- 新版 [`00c082bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c0827c.md#insn-00c082bc) · [`00c0831c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c0827c.md#insn-00c0831c) · [`00c08368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c0827c.md#insn-00c08368)

~~~diff
- 00c08038 ["INT_ADD", "register:40f0:8", ["const:c08038:8", "const:4:8"]]
- 00c08038 ["CALL", null, ["callee:00c5f7f0:8"]]
+ 00c082bc ["INT_ADD", "register:40f0:8", ["const:c082bc:8", "const:4:8"]]
+ 00c082bc ["CALL", null, ["callee:00c5f7f0:8"]]
- 00c08038 bytes 4a5d0194
+ 00c082bc bytes 4d5d0194
- 00c08098 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c08098 ["INT_ADD", "register:40f0:8", ["const:c08098:8", "const:4:8"]]
- 00c08098 ["CALLIND", null, ["register:0:8"]]
+ 00c0831c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0831c ["INT_ADD", "register:40f0:8", ["const:c0831c:8", "const:4:8"]]
+ 00c0831c ["CALLIND", null, ["register:0:8"]]
- 00c08098 bytes 00013fd6
+ 00c0831c bytes 00013fd6
- 00c080e4 ["INT_ADD", "register:40f0:8", ["const:c080e4:8", "const:4:8"]]
- 00c080e4 ["CALL", null, ["callee:00c5f7d0:8"]]
+ 00c08368 ["INT_ADD", "register:40f0:8", ["const:c08368:8", "const:4:8"]]
+ 00c08368 ["CALL", null, ["callee:00c5f7d0:8"]]
- 00c080e4 bytes 175d0194
+ 00c08368 bytes 1a5d0194
~~~


<a id="compare-fce49880f6b6b7d05b2d367a37123e23"></a>

### [`00c08120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08120.md) → [`00c083a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c083a4.md) FUN_00c083a4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00c07fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07fe0.md) [`00c07fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c07/00c07fec.md) · 呼出先 4件 [`00c5f540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f540.md) [`00c5f550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f550.md) [`00c5f560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f560.md) [`00c5f570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f570.md)
- 新版 呼出元 2件 [`00c08264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08264.md) [`00c08270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08270.md) · 呼出先 4件 [`00c5f7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7d0.md) [`00c5f7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7e0.md) [`00c5f7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f7f0.md) [`00c5f800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f800.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08120.md#insn-00c08170) · [`00c081a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08120.md#insn-00c081a0) · [`00c081ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08120.md#insn-00c081ec)
- 新版 [`00c083f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c083a4.md#insn-00c083f4) · [`00c08424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c083a4.md#insn-00c08424) · [`00c08470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c083a4.md#insn-00c08470)

~~~diff
- 00c08170 ["INT_ADD", "register:40f0:8", ["const:c08170:8", "const:4:8"]]
- 00c08170 ["CALL", null, ["callee:00c5f800:8"]]
+ 00c083f4 ["INT_ADD", "register:40f0:8", ["const:c083f4:8", "const:4:8"]]
+ 00c083f4 ["CALL", null, ["callee:00c5f800:8"]]
- 00c08170 bytes 005d0194
+ 00c083f4 bytes 035d0194
- 00c081a0 ["INT_ADD", "register:40f0:8", ["const:c081a0:8", "const:4:8"]]
- 00c081a0 ["CALL", null, ["callee:00c5f7e0:8"]]
+ 00c08424 ["INT_ADD", "register:40f0:8", ["const:c08424:8", "const:4:8"]]
+ 00c08424 ["CALL", null, ["callee:00c5f7e0:8"]]
- 00c081a0 bytes ec5c0194
+ 00c08424 bytes ef5c0194
- 00c081ec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c081ec ["INT_ADD", "register:40f0:8", ["const:c081ec:8", "const:4:8"]]
- 00c081ec ["CALLIND", null, ["register:0:8"]]
+ 00c08470 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c08470 ["INT_ADD", "register:40f0:8", ["const:c08470:8", "const:4:8"]]
+ 00c08470 ["CALLIND", null, ["register:0:8"]]
- 00c081ec bytes 00013fd6
+ 00c08470 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0ea7f4c8079074c05c3f90bc5076d51c"></a>

### [`00c082c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c082c0.md) → [`00c08544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08544.md) FUN_00c08544

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f460`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f460.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f6f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c082d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c082c0.md#insn-00c082d4)
- 新版 [`00c08558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08544.md#insn-00c08558)

~~~diff
- 00c082d4 ["INT_ADD", "register:40f0:8", ["const:c082d4:8", "const:4:8"]]
- 00c082d4 ["CALL", null, ["callee:00c5f6f0:8"]]
+ 00c08558 ["INT_ADD", "register:40f0:8", ["const:c08558:8", "const:4:8"]]
+ 00c08558 ["CALL", null, ["callee:00c5f6f0:8"]]
- 00c082d4 bytes 635c0194
+ 00c08558 bytes 665c0194
~~~


<a id="compare-cf623b8894cb7fbae8bb86b357baafce"></a>

### [`00c08348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08348.md) → [`00c085cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c085cc.md) FUN_00c085cc

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08348.md#insn-00c08380) · [`00c083a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08348.md#insn-00c083a0) · [`00c083c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08348.md#insn-00c083c8)
- 新版 [`00c08604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c085cc.md#insn-00c08604) · [`00c08624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c085cc.md#insn-00c08624) · [`00c0864c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c085cc.md#insn-00c0864c)

~~~diff
- 00c08380 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c08380 ["INT_ADD", "register:40f0:8", ["const:c08380:8", "const:4:8"]]
- 00c08380 ["CALLIND", null, ["register:0:8"]]
+ 00c08604 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c08604 ["INT_ADD", "register:40f0:8", ["const:c08604:8", "const:4:8"]]
+ 00c08604 ["CALLIND", null, ["register:0:8"]]
- 00c08380 bytes 00013fd6
+ 00c08604 bytes 00013fd6
- 00c083a0 ["INT_ADD", "register:40f0:8", ["const:c083a0:8", "const:4:8"]]
- 00c083a0 ["CALL", null, ["callee:00c5b550:8"]]
+ 00c08624 ["INT_ADD", "register:40f0:8", ["const:c08624:8", "const:4:8"]]
+ 00c08624 ["CALL", null, ["callee:00c5b550:8"]]
- 00c083a0 bytes c84b0194
+ 00c08624 bytes cb4b0194
- 00c083c8 ["INT_ADD", "register:40f0:8", ["const:c083c8:8", "const:4:8"]]
- 00c083c8 ["CALL", null, ["callee:00c5b4e0:8"]]
+ 00c0864c ["INT_ADD", "register:40f0:8", ["const:c0864c:8", "const:4:8"]]
+ 00c0864c ["CALL", null, ["callee:00c5b4e0:8"]]
- 00c083c8 bytes a24b0194
+ 00c0864c bytes a54b0194
~~~


<a id="compare-f6f99bd786f67b371059bd07a3123955"></a>

### [`00c083ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c083ec.md) → [`00c08670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08670.md) FUN_00c08670

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c083ec.md#insn-00c08454)
- 新版 [`00c086d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08670.md#insn-00c086d8)

~~~diff
- 00c08454 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c08454 ["INT_ADD", "register:40f0:8", ["const:c08454:8", "const:4:8"]]
- 00c08454 ["CALLIND", null, ["register:0:8"]]
+ 00c086d8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c086d8 ["INT_ADD", "register:40f0:8", ["const:c086d8:8", "const:4:8"]]
+ 00c086d8 ["CALLIND", null, ["register:0:8"]]
- 00c08454 bytes 00013fd6
+ 00c086d8 bytes 00013fd6
~~~


<a id="compare-c617f45bb32fe24575e8916340fc3009"></a>

### [`00c08490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08490.md) → [`00c08714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08714.md) FUN_00c08714

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md) [`00c5f580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f580.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md) [`00c5f810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f810.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c084d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08490.md#insn-00c084d0) · [`00c0851c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08490.md#insn-00c0851c) · [`00c08558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08490.md#insn-00c08558)
- 新版 [`00c08754`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08714.md#insn-00c08754) · [`00c087a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08714.md#insn-00c087a0) · [`00c087dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08714.md#insn-00c087dc)

~~~diff
- 00c084d0 ["INT_ADD", "register:40f0:8", ["const:c084d0:8", "const:4:8"]]
- 00c084d0 ["CALL", null, ["callee:00c5f810:8"]]
+ 00c08754 ["INT_ADD", "register:40f0:8", ["const:c08754:8", "const:4:8"]]
+ 00c08754 ["CALL", null, ["callee:00c5f810:8"]]
- 00c084d0 bytes 2c5c0194
+ 00c08754 bytes 2f5c0194
- 00c0851c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0851c ["INT_ADD", "register:40f0:8", ["const:c0851c:8", "const:4:8"]]
- 00c0851c ["CALLIND", null, ["register:0:8"]]
+ 00c087a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c087a0 ["INT_ADD", "register:40f0:8", ["const:c087a0:8", "const:4:8"]]
+ 00c087a0 ["CALLIND", null, ["register:0:8"]]
- 00c0851c bytes 00013fd6
+ 00c087a0 bytes 00013fd6
- 00c08558 ["INT_ADD", "register:40f0:8", ["const:c08558:8", "const:4:8"]]
- 00c08558 ["CALL", null, ["callee:00c5b550:8"]]
+ 00c087dc ["INT_ADD", "register:40f0:8", ["const:c087dc:8", "const:4:8"]]
+ 00c087dc ["CALL", null, ["callee:00c5b550:8"]]
- 00c08558 bytes 5a4b0194
+ 00c087dc bytes 5d4b0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e21d74a5792dd5883fff8d72783ac51e"></a>

### [`00c08600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08600.md) → [`00c08884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08884.md) _ZNSt6__ndk17collateIcED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5a0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f830.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08614`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08600.md#insn-00c08614)
- 新版 [`00c08898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08884.md#insn-00c08898)

~~~diff
- 00c08614 ["INT_ADD", "register:40f0:8", ["const:c08614:8", "const:4:8"]]
- 00c08614 ["CALL", null, ["callee:00c5f830:8"]]
+ 00c08898 ["INT_ADD", "register:40f0:8", ["const:c08898:8", "const:4:8"]]
+ 00c08898 ["CALL", null, ["callee:00c5f830:8"]]
- 00c08614 bytes e35b0194
+ 00c08898 bytes e65b0194
~~~


<a id="compare-6bc56706a3210e8bf25d5b4baa05e81f"></a>

### [`00c08690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08690.md) → [`00c08914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08914.md) _ZNKSt6__ndk17collateIcE12do_transformEPKcS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c086f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08690.md#insn-00c086f8) · [`00c08720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08690.md#insn-00c08720) · [`00c08748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08690.md#insn-00c08748)
- 新版 [`00c0897c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08914.md#insn-00c0897c) · [`00c089a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08914.md#insn-00c089a4) · [`00c089cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08914.md#insn-00c089cc)

~~~diff
- 00c086f8 ["INT_ADD", "register:40f0:8", ["const:c086f8:8", "const:4:8"]]
- 00c086f8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c0897c ["INT_ADD", "register:40f0:8", ["const:c0897c:8", "const:4:8"]]
+ 00c0897c ["CALL", null, ["callee:00c591c0:8"]]
- 00c086f8 bytes 0e420194
+ 00c0897c bytes 11420194
- 00c08720 ["INT_ADD", "register:40f0:8", ["const:c08720:8", "const:4:8"]]
- 00c08720 ["CALL", null, ["callee:00c59330:8"]]
+ 00c089a4 ["INT_ADD", "register:40f0:8", ["const:c089a4:8", "const:4:8"]]
+ 00c089a4 ["CALL", null, ["callee:00c59330:8"]]
- 00c08720 bytes 60420194
+ 00c089a4 bytes 63420194
- 00c08748 ["INT_ADD", "register:40f0:8", ["const:c08748:8", "const:4:8"]]
- 00c08748 ["CALL", null, ["callee:0043bad4:8"]]
+ 00c089cc ["INT_ADD", "register:40f0:8", ["const:c089cc:8", "const:4:8"]]
+ 00c089cc ["CALL", null, ["callee:0043bad4:8"]]
- 00c08748 bytes dfcce097
+ 00c089cc bytes 42cce097
~~~


<a id="compare-0f3b4f418fb300c1ca72401dc43a6947"></a>

### [`00c0878c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c0878c.md) → [`00c08a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a10.md) _ZNSt6__ndk17collateIwED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5f840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f840.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c087a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c0878c.md#insn-00c087a0)
- 新版 [`00c08a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a10.md#insn-00c08a24)

~~~diff
- 00c087a0 ["INT_ADD", "register:40f0:8", ["const:c087a0:8", "const:4:8"]]
- 00c087a0 ["CALL", null, ["callee:00c5f840:8"]]
+ 00c08a24 ["INT_ADD", "register:40f0:8", ["const:c08a24:8", "const:4:8"]]
+ 00c08a24 ["CALL", null, ["callee:00c5f840:8"]]
- 00c087a0 bytes 845b0194
+ 00c08a24 bytes 875b0194
~~~


<a id="compare-3b3aec1ea5d36b81708c95aa49f59f03"></a>

### [`00c08810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08810.md) → [`00c08a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a94.md) _ZNKSt6__ndk17collateIwE12do_transformEPKwS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08884`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08810.md#insn-00c08884) · [`00c088b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08810.md#insn-00c088b8) · [`00c088e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08810.md#insn-00c088e0)
- 新版 [`00c08b08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a94.md#insn-00c08b08) · [`00c08b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a94.md#insn-00c08b3c) · [`00c08b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08a94.md#insn-00c08b64)

~~~diff
- 00c08884 ["INT_ADD", "register:40f0:8", ["const:c08884:8", "const:4:8"]]
- 00c08884 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c08b08 ["INT_ADD", "register:40f0:8", ["const:c08b08:8", "const:4:8"]]
+ 00c08b08 ["CALL", null, ["callee:00c591c0:8"]]
- 00c08884 bytes ab410194
+ 00c08b08 bytes ae410194
- 00c088b8 ["INT_ADD", "register:40f0:8", ["const:c088b8:8", "const:4:8"]]
- 00c088b8 ["CALL", null, ["callee:00c59330:8"]]
+ 00c08b3c ["INT_ADD", "register:40f0:8", ["const:c08b3c:8", "const:4:8"]]
+ 00c08b3c ["CALL", null, ["callee:00c59330:8"]]
- 00c088b8 bytes fa410194
+ 00c08b3c bytes fd410194
- 00c088e0 ["INT_ADD", "register:40f0:8", ["const:c088e0:8", "const:4:8"]]
- 00c088e0 ["CALL", null, ["callee:006d7ab4:8"]]
+ 00c08b64 ["INT_ADD", "register:40f0:8", ["const:c08b64:8", "const:4:8"]]
+ 00c08b64 ["CALL", null, ["callee:006d7ab4:8"]]
- 00c088e0 bytes 723ceb97
+ 00c08b64 bytes d43beb97
~~~


<a id="compare-141842df9ef6d08b2ab4813412a1fb70"></a>

### [`00c08ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08ba8.md) → [`00c08e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md) FUN_00c08e2c

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 7件 [`00c0891c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c0891c.md) [`00c14508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14508.md) [`00c14660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14660.md) [`00c1471c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c1471c.md) [`00c1486c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c1486c.md) · 呼出先 3件 [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md) [`00c5f020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f020.md)
- 新版 呼出元 7件 [`00c08ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08ba0.md) [`00c1478c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c1478c.md) [`00c148e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c148e4.md) [`00c149a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c149a0.md) [`00c14af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14af0.md) · 呼出先 3件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5f2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c08c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08ba8.md#insn-00c08c08) · [`00c08c14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08ba8.md#insn-00c08c14) · [`00c08cb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08ba8.md#insn-00c08cb8)
- 新版 [`00c08e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md#insn-00c08e8c) · [`00c08e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md#insn-00c08e98) · [`00c08f3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md#insn-00c08f3c)

~~~diff
- 00c08c08 ["INT_ADD", "register:40f0:8", ["const:c08c08:8", "const:4:8"]]
- 00c08c08 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c08e8c ["INT_ADD", "register:40f0:8", ["const:c08e8c:8", "const:4:8"]]
+ 00c08e8c ["CALL", null, ["callee:00c5b350:8"]]
- 00c08c08 bytes 2e490194
+ 00c08e8c bytes 31490194
- 00c08c14 ["INT_ADD", "register:40f0:8", ["const:c08c14:8", "const:4:8"]]
- 00c08c14 ["CALL", null, ["callee:00c5f2b0:8"]]
+ 00c08e98 ["INT_ADD", "register:40f0:8", ["const:c08e98:8", "const:4:8"]]
+ 00c08e98 ["CALL", null, ["callee:00c5f2b0:8"]]
- 00c08c14 bytes 03590194
+ 00c08e98 bytes 06590194
- 00c08cb8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c08cb8 ["INT_ADD", "register:40f0:8", ["const:c08cb8:8", "const:4:8"]]
- 00c08cb8 ["CALLIND", null, ["register:0:8"]]
+ 00c08f3c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c08f3c ["INT_ADD", "register:40f0:8", ["const:c08f3c:8", "const:4:8"]]
+ 00c08f3c ["CALLIND", null, ["register:0:8"]]
- 00c08cb8 bytes 00013fd6
+ 00c08f3c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd705095131fae0fa7fabdf827402aaf"></a>

### [`00c0901c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c0901c.md) → [`00c092a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md) FUN_00c092a0

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c09014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09014.md) · 呼出先 6件 [`00c371fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c371fc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5c0.md) [`00c5f5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5d0.md)
- 新版 呼出元 1件 [`00c09298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09298.md) · 呼出先 6件 [`00c37480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c090a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c0901c.md#insn-00c090a4) · [`00c090c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c0901c.md#insn-00c090c0) · [`00c09144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c0901c.md#insn-00c09144)
- 新版 [`00c09328`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md#insn-00c09328) · [`00c09344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md#insn-00c09344) · [`00c093c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c092a0.md#insn-00c093c8)

~~~diff
- 00c090a4 ["INT_ADD", "register:40f0:8", ["const:c090a4:8", "const:4:8"]]
- 00c090a4 ["CALL", null, ["callee:00c5f850:8"]]
+ 00c09328 ["INT_ADD", "register:40f0:8", ["const:c09328:8", "const:4:8"]]
+ 00c09328 ["CALL", null, ["callee:00c5f850:8"]]
- 00c090a4 bytes 47590194
+ 00c09328 bytes 4a590194
- 00c090c0 ["INT_ADD", "register:40f0:8", ["const:c090c0:8", "const:4:8"]]
- 00c090c0 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c09344 ["INT_ADD", "register:40f0:8", ["const:c09344:8", "const:4:8"]]
+ 00c09344 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c090c0 bytes 944f0194
+ 00c09344 bytes 974f0194
- 00c09144 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c09144 ["INT_ADD", "register:40f0:8", ["const:c09144:8", "const:4:8"]]
- 00c09144 ["CALLIND", null, ["register:0:8"]]
+ 00c093c8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c093c8 ["INT_ADD", "register:40f0:8", ["const:c093c8:8", "const:4:8"]]
+ 00c093c8 ["CALLIND", null, ["register:0:8"]]
- 00c09144 bytes 00013fd6
+ 00c093c8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9424669e7440566acf49ccd86d1fd02d"></a>

### [`00c09458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09458.md) → [`00c096dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md) FUN_00c096dc

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c09450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09450.md) · 呼出先 6件 [`00c37324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37324.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5c0.md) [`00c5f5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5d0.md)
- 新版 呼出元 1件 [`00c096d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096d4.md) · 呼出先 6件 [`00c375a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c094e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09458.md#insn-00c094e0) · [`00c094fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09458.md#insn-00c094fc) · [`00c09580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09458.md#insn-00c09580)
- 新版 [`00c09764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md#insn-00c09764) · [`00c09780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md#insn-00c09780) · [`00c09804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c096dc.md#insn-00c09804)

~~~diff
- 00c094e0 ["INT_ADD", "register:40f0:8", ["const:c094e0:8", "const:4:8"]]
- 00c094e0 ["CALL", null, ["callee:00c5f850:8"]]
+ 00c09764 ["INT_ADD", "register:40f0:8", ["const:c09764:8", "const:4:8"]]
+ 00c09764 ["CALL", null, ["callee:00c5f850:8"]]
- 00c094e0 bytes 38580194
+ 00c09764 bytes 3b580194
- 00c094fc ["INT_ADD", "register:40f0:8", ["const:c094fc:8", "const:4:8"]]
- 00c094fc ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c09780 ["INT_ADD", "register:40f0:8", ["const:c09780:8", "const:4:8"]]
+ 00c09780 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c094fc bytes 854e0194
+ 00c09780 bytes 884e0194
- 00c09580 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c09580 ["INT_ADD", "register:40f0:8", ["const:c09580:8", "const:4:8"]]
- 00c09580 ["CALLIND", null, ["register:0:8"]]
+ 00c09804 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c09804 ["INT_ADD", "register:40f0:8", ["const:c09804:8", "const:4:8"]]
+ 00c09804 ["CALLIND", null, ["register:0:8"]]
- 00c09580 bytes 00013fd6
+ 00c09804 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5766b57a747df9091ed160c6cccfa1f"></a>

### [`00c09894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09894.md) → [`00c09b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md) FUN_00c09b18

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0988c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c0988c.md) · 呼出先 6件 [`00c3744c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3744c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5c0.md) [`00c5f5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5d0.md)
- 新版 呼出元 1件 [`00c09b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b10.md) · 呼出先 6件 [`00c376d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0991c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09894.md#insn-00c0991c) · [`00c09938`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09894.md#insn-00c09938) · [`00c099bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09894.md#insn-00c099bc)
- 新版 [`00c09ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md#insn-00c09ba0) · [`00c09bbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md#insn-00c09bbc) · [`00c09c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09b18.md#insn-00c09c40)

~~~diff
- 00c0991c ["INT_ADD", "register:40f0:8", ["const:c0991c:8", "const:4:8"]]
- 00c0991c ["CALL", null, ["callee:00c5f850:8"]]
+ 00c09ba0 ["INT_ADD", "register:40f0:8", ["const:c09ba0:8", "const:4:8"]]
+ 00c09ba0 ["CALL", null, ["callee:00c5f850:8"]]
- 00c0991c bytes 29570194
+ 00c09ba0 bytes 2c570194
- 00c09938 ["INT_ADD", "register:40f0:8", ["const:c09938:8", "const:4:8"]]
- 00c09938 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c09bbc ["INT_ADD", "register:40f0:8", ["const:c09bbc:8", "const:4:8"]]
+ 00c09bbc ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c09938 bytes 764d0194
+ 00c09bbc bytes 794d0194
- 00c099bc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c099bc ["INT_ADD", "register:40f0:8", ["const:c099bc:8", "const:4:8"]]
- 00c099bc ["CALLIND", null, ["register:0:8"]]
+ 00c09c40 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c09c40 ["INT_ADD", "register:40f0:8", ["const:c09c40:8", "const:4:8"]]
+ 00c09c40 ["CALLIND", null, ["register:0:8"]]
- 00c099bc bytes 00013fd6
+ 00c09c40 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fe7752628b36cc2c0fc099aaaa9377d"></a>

### [`00c09cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09cd0.md) → [`00c09f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md) FUN_00c09f54

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c09cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09cc8.md) · 呼出先 6件 [`00c375a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c375a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5c0.md) [`00c5f5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5d0.md)
- 新版 呼出元 1件 [`00c09f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f4c.md) · 呼出先 6件 [`00c37828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c09d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09cd0.md#insn-00c09d58) · [`00c09d74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09cd0.md#insn-00c09d74) · [`00c09df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c09/00c09cd0.md#insn-00c09df8)
- 新版 [`00c09fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md#insn-00c09fdc) · [`00c09ff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md#insn-00c09ff8) · [`00c0a07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c09/00c09f54.md#insn-00c0a07c)

~~~diff
- 00c09d58 ["INT_ADD", "register:40f0:8", ["const:c09d58:8", "const:4:8"]]
- 00c09d58 ["CALL", null, ["callee:00c5f850:8"]]
+ 00c09fdc ["INT_ADD", "register:40f0:8", ["const:c09fdc:8", "const:4:8"]]
+ 00c09fdc ["CALL", null, ["callee:00c5f850:8"]]
- 00c09d58 bytes 1a560194
+ 00c09fdc bytes 1d560194
- 00c09d74 ["INT_ADD", "register:40f0:8", ["const:c09d74:8", "const:4:8"]]
- 00c09d74 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c09ff8 ["INT_ADD", "register:40f0:8", ["const:c09ff8:8", "const:4:8"]]
+ 00c09ff8 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c09d74 bytes 674c0194
+ 00c09ff8 bytes 6a4c0194
- 00c09df8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c09df8 ["INT_ADD", "register:40f0:8", ["const:c09df8:8", "const:4:8"]]
- 00c09df8 ["CALLIND", null, ["register:0:8"]]
+ 00c0a07c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0a07c ["INT_ADD", "register:40f0:8", ["const:c0a07c:8", "const:4:8"]]
+ 00c0a07c ["CALLIND", null, ["register:0:8"]]
- 00c09df8 bytes 00013fd6
+ 00c0a07c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-41b5a56e3b1c736180f81d44a0fcd383"></a>

### [`00c0a10c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a10c.md) → [`00c0a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md) FUN_00c0a390

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0a104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a104.md) · 呼出先 6件 [`00c376f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c376f8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5c0.md) [`00c5f5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5d0.md)
- 新版 呼出元 1件 [`00c0a388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a388.md) · 呼出先 6件 [`00c3797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0a194`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a10c.md#insn-00c0a194) · [`00c0a1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a10c.md#insn-00c0a1b0) · [`00c0a234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a10c.md#insn-00c0a234)
- 新版 [`00c0a418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md#insn-00c0a418) · [`00c0a434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md#insn-00c0a434) · [`00c0a4b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a390.md#insn-00c0a4b8)

~~~diff
- 00c0a194 ["INT_ADD", "register:40f0:8", ["const:c0a194:8", "const:4:8"]]
- 00c0a194 ["CALL", null, ["callee:00c5f850:8"]]
+ 00c0a418 ["INT_ADD", "register:40f0:8", ["const:c0a418:8", "const:4:8"]]
+ 00c0a418 ["CALL", null, ["callee:00c5f850:8"]]
- 00c0a194 bytes 0b550194
+ 00c0a418 bytes 0e550194
- 00c0a1b0 ["INT_ADD", "register:40f0:8", ["const:c0a1b0:8", "const:4:8"]]
- 00c0a1b0 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0a434 ["INT_ADD", "register:40f0:8", ["const:c0a434:8", "const:4:8"]]
+ 00c0a434 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0a1b0 bytes 584b0194
+ 00c0a434 bytes 5b4b0194
- 00c0a234 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0a234 ["INT_ADD", "register:40f0:8", ["const:c0a234:8", "const:4:8"]]
- 00c0a234 ["CALLIND", null, ["register:0:8"]]
+ 00c0a4b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0a4b8 ["INT_ADD", "register:40f0:8", ["const:c0a4b8:8", "const:4:8"]]
+ 00c0a4b8 ["CALLIND", null, ["register:0:8"]]
- 00c0a234 bytes 00013fd6
+ 00c0a4b8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-99c47611cdc76e7a4e1b01b53ad1e438"></a>

### [`00c0a548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a548.md) → [`00c0a7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md) FUN_00c0a7cc

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0a540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a540.md) · 呼出先 6件 [`00c37840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37840.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5c0.md) [`00c5f5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5d0.md)
- 新版 呼出元 1件 [`00c0a7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7c4.md) · 呼出先 6件 [`00c37ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f850.md) [`00c5f860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f860.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0a5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a548.md#insn-00c0a5d0) · [`00c0a5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a548.md#insn-00c0a5ec) · [`00c0a670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a548.md#insn-00c0a670)
- 新版 [`00c0a854`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md#insn-00c0a854) · [`00c0a870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md#insn-00c0a870) · [`00c0a8f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0a7cc.md#insn-00c0a8f4)

~~~diff
- 00c0a5d0 ["INT_ADD", "register:40f0:8", ["const:c0a5d0:8", "const:4:8"]]
- 00c0a5d0 ["CALL", null, ["callee:00c5f850:8"]]
+ 00c0a854 ["INT_ADD", "register:40f0:8", ["const:c0a854:8", "const:4:8"]]
+ 00c0a854 ["CALL", null, ["callee:00c5f850:8"]]
- 00c0a5d0 bytes fc530194
+ 00c0a854 bytes ff530194
- 00c0a5ec ["INT_ADD", "register:40f0:8", ["const:c0a5ec:8", "const:4:8"]]
- 00c0a5ec ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0a870 ["INT_ADD", "register:40f0:8", ["const:c0a870:8", "const:4:8"]]
+ 00c0a870 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0a5ec bytes 494a0194
+ 00c0a870 bytes 4c4a0194
- 00c0a670 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0a670 ["INT_ADD", "register:40f0:8", ["const:c0a670:8", "const:4:8"]]
- 00c0a670 ["CALLIND", null, ["register:0:8"]]
+ 00c0a8f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0a8f4 ["INT_ADD", "register:40f0:8", ["const:c0a8f4:8", "const:4:8"]]
+ 00c0a8f4 ["CALLIND", null, ["register:0:8"]]
- 00c0a670 bytes 00013fd6
+ 00c0a8f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-585d185e4b121e0d505afb3caf75fa67"></a>

### [`00c0a984`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a984.md) → [`00c0ac08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md) FUN_00c0ac08

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0a97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a97c.md) · 呼出先 6件 [`00c37988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37988.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5f0.md)
- 新版 呼出元 1件 [`00c0ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac00.md) · 呼出先 6件 [`00c37c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f880.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0a9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a984.md#insn-00c0a9d0) · [`00c0a9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a984.md#insn-00c0a9ec) · [`00c0aa7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0a984.md#insn-00c0aa7c)
- 新版 [`00c0ac54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md#insn-00c0ac54) · [`00c0ac70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md#insn-00c0ac70) · [`00c0ad00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0a/00c0ac08.md#insn-00c0ad00)

~~~diff
- 00c0a9d0 ["INT_ADD", "register:40f0:8", ["const:c0a9d0:8", "const:4:8"]]
- 00c0a9d0 ["CALL", null, ["callee:00c5f880:8"]]
+ 00c0ac54 ["INT_ADD", "register:40f0:8", ["const:c0ac54:8", "const:4:8"]]
+ 00c0ac54 ["CALL", null, ["callee:00c5f880:8"]]
- 00c0a9d0 bytes 08530194
+ 00c0ac54 bytes 0b530194
- 00c0a9ec ["INT_ADD", "register:40f0:8", ["const:c0a9ec:8", "const:4:8"]]
- 00c0a9ec ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0ac70 ["INT_ADD", "register:40f0:8", ["const:c0ac70:8", "const:4:8"]]
+ 00c0ac70 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0a9ec bytes 49490194
+ 00c0ac70 bytes 4c490194
- 00c0aa7c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0aa7c ["INT_ADD", "register:40f0:8", ["const:c0aa7c:8", "const:4:8"]]
- 00c0aa7c ["CALLIND", null, ["register:0:8"]]
+ 00c0ad00 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0ad00 ["INT_ADD", "register:40f0:8", ["const:c0ad00:8", "const:4:8"]]
+ 00c0ad00 ["CALLIND", null, ["register:0:8"]]
- 00c0aa7c bytes 00013fd6
+ 00c0ad00 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fde65134867ccd274a90e502f8c51d32"></a>

### [`00c0ad9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0ad9c.md) → [`00c0b020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md) FUN_00c0b020

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0ad94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0ad94.md) · 呼出先 6件 [`00c37aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37aa0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5f0.md)
- 新版 呼出元 1件 [`00c0b018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b018.md) · 呼出先 6件 [`00c37d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f880.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0ade8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0ad9c.md#insn-00c0ade8) · [`00c0ae04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0ad9c.md#insn-00c0ae04) · [`00c0ae94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0a/00c0ad9c.md#insn-00c0ae94)
- 新版 [`00c0b06c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md#insn-00c0b06c) · [`00c0b088`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md#insn-00c0b088) · [`00c0b118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b020.md#insn-00c0b118)

~~~diff
- 00c0ade8 ["INT_ADD", "register:40f0:8", ["const:c0ade8:8", "const:4:8"]]
- 00c0ade8 ["CALL", null, ["callee:00c5f880:8"]]
+ 00c0b06c ["INT_ADD", "register:40f0:8", ["const:c0b06c:8", "const:4:8"]]
+ 00c0b06c ["CALL", null, ["callee:00c5f880:8"]]
- 00c0ade8 bytes 02520194
+ 00c0b06c bytes 05520194
- 00c0ae04 ["INT_ADD", "register:40f0:8", ["const:c0ae04:8", "const:4:8"]]
- 00c0ae04 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0b088 ["INT_ADD", "register:40f0:8", ["const:c0b088:8", "const:4:8"]]
+ 00c0b088 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0ae04 bytes 43480194
+ 00c0b088 bytes 46480194
- 00c0ae94 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0ae94 ["INT_ADD", "register:40f0:8", ["const:c0ae94:8", "const:4:8"]]
- 00c0ae94 ["CALLIND", null, ["register:0:8"]]
+ 00c0b118 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0b118 ["INT_ADD", "register:40f0:8", ["const:c0b118:8", "const:4:8"]]
+ 00c0b118 ["CALLIND", null, ["register:0:8"]]
- 00c0ae94 bytes 00013fd6
+ 00c0b118 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a85d942232aa98928633294a70673a94"></a>

### [`00c0b1b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0b1b4.md) → [`00c0b438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md) FUN_00c0b438

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0b1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0b1ac.md) · 呼出先 6件 [`00c37bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37bb8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5f0.md)
- 新版 呼出元 1件 [`00c0b430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b430.md) · 呼出先 6件 [`00c37e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f880`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f880.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0b200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0b1b4.md#insn-00c0b200) · [`00c0b21c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0b1b4.md#insn-00c0b21c) · [`00c0b2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0b1b4.md#insn-00c0b2ac)
- 新版 [`00c0b484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md#insn-00c0b484) · [`00c0b4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md#insn-00c0b4a0) · [`00c0b530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b438.md#insn-00c0b530)

~~~diff
- 00c0b200 ["INT_ADD", "register:40f0:8", ["const:c0b200:8", "const:4:8"]]
- 00c0b200 ["CALL", null, ["callee:00c5f880:8"]]
+ 00c0b484 ["INT_ADD", "register:40f0:8", ["const:c0b484:8", "const:4:8"]]
+ 00c0b484 ["CALL", null, ["callee:00c5f880:8"]]
- 00c0b200 bytes fc500194
+ 00c0b484 bytes ff500194
- 00c0b21c ["INT_ADD", "register:40f0:8", ["const:c0b21c:8", "const:4:8"]]
- 00c0b21c ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0b4a0 ["INT_ADD", "register:40f0:8", ["const:c0b4a0:8", "const:4:8"]]
+ 00c0b4a0 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0b21c bytes 3d470194
+ 00c0b4a0 bytes 40470194
- 00c0b2ac ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0b2ac ["INT_ADD", "register:40f0:8", ["const:c0b2ac:8", "const:4:8"]]
- 00c0b2ac ["CALLIND", null, ["register:0:8"]]
+ 00c0b530 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0b530 ["INT_ADD", "register:40f0:8", ["const:c0b530:8", "const:4:8"]]
+ 00c0b530 ["CALLIND", null, ["register:0:8"]]
- 00c0b2ac bytes 00013fd6
+ 00c0b530 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eded785a8bbac71f1930e670d88c8ae9"></a>

### [`00c0bcb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0bcb8.md) → [`00c0bf3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md) FUN_00c0bf3c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c0b5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0b5c4.md) [`00c0ea38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0ea38.md) · 呼出先 2件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5f620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f620.md)
- 新版 呼出元 2件 [`00c0b848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0b848.md) [`00c0ecbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0ecbc.md) · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5f8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0bd1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0bcb8.md#insn-00c0bd1c) · [`00c0bd38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0bcb8.md#insn-00c0bd38) · [`00c0bd48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0bcb8.md#insn-00c0bd48)
- 新版 [`00c0bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md#insn-00c0bfa0) · [`00c0bfbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md#insn-00c0bfbc) · [`00c0bfcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0b/00c0bf3c.md#insn-00c0bfcc)

~~~diff
- 00c0bd1c ["INT_ADD", "register:40f0:8", ["const:c0bd1c:8", "const:4:8"]]
- 00c0bd1c ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c0bfa0 ["INT_ADD", "register:40f0:8", ["const:c0bfa0:8", "const:4:8"]]
+ 00c0bfa0 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c0bd1c bytes 3d4e0194
+ 00c0bfa0 bytes 404e0194
- 00c0bd38 ["INT_ADD", "register:40f0:8", ["const:c0bd38:8", "const:4:8"]]
- 00c0bd38 ["CALL", null, ["callee:00c5f8b0:8"]]
+ 00c0bfbc ["INT_ADD", "register:40f0:8", ["const:c0bfbc:8", "const:4:8"]]
+ 00c0bfbc ["CALL", null, ["callee:00c5f8b0:8"]]
- 00c0bd38 bytes 3a4e0194
+ 00c0bfbc bytes 3d4e0194
- 00c0bd48 ["INT_ADD", "register:40f0:8", ["const:c0bd48:8", "const:4:8"]]
- 00c0bd48 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c0bfcc ["INT_ADD", "register:40f0:8", ["const:c0bfcc:8", "const:4:8"]]
+ 00c0bfcc ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c0bd48 bytes 324e0194
+ 00c0bfcc bytes 354e0194
~~~


<a id="compare-1dd829d558fd421310096ed6f8547940"></a>

### [`00c0c080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c080.md) → [`00c0c304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md) FUN_00c0c304

採用 · 移動量 `+0x284` · 根拠 `instruction_blocks_cfg_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 7件 [`00c0bdf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0b/00c0bdf4.md) [`00c16250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16250.md) [`00c163a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c163a8.md) [`00c16464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16464.md) [`00c165b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c165b4.md) · 呼出先 3件 [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5b0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b0c0.md) [`00c5f020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f020.md)
- 新版 呼出元 7件 [`00c0c078`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c078.md) [`00c164d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c164d4.md) [`00c1662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c1662c.md) [`00c166e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c166e8.md) [`00c16838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16838.md) · 呼出先 3件 [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5b350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b350.md) [`00c5f2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0c0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c080.md#insn-00c0c0e0) · [`00c0c0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c080.md#insn-00c0c0ec) · [`00c0c188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c080.md#insn-00c0c188)
- 新版 [`00c0c364`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md#insn-00c0c364) · [`00c0c370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md#insn-00c0c370) · [`00c0c40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md#insn-00c0c40c)

~~~diff
- 00c0c0e0 ["INT_ADD", "register:40f0:8", ["const:c0c0e0:8", "const:4:8"]]
- 00c0c0e0 ["CALL", null, ["callee:00c5b350:8"]]
+ 00c0c364 ["INT_ADD", "register:40f0:8", ["const:c0c364:8", "const:4:8"]]
+ 00c0c364 ["CALL", null, ["callee:00c5b350:8"]]
- 00c0c0e0 bytes f83b0194
+ 00c0c364 bytes fb3b0194
- 00c0c0ec ["INT_ADD", "register:40f0:8", ["const:c0c0ec:8", "const:4:8"]]
- 00c0c0ec ["CALL", null, ["callee:00c5f2b0:8"]]
+ 00c0c370 ["INT_ADD", "register:40f0:8", ["const:c0c370:8", "const:4:8"]]
+ 00c0c370 ["CALL", null, ["callee:00c5f2b0:8"]]
- 00c0c0ec bytes cd4b0194
+ 00c0c370 bytes d04b0194
- 00c0c188 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0c188 ["INT_ADD", "register:40f0:8", ["const:c0c188:8", "const:4:8"]]
- 00c0c188 ["CALLIND", null, ["register:0:8"]]
+ 00c0c40c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0c40c ["INT_ADD", "register:40f0:8", ["const:c0c40c:8", "const:4:8"]]
+ 00c0c40c ["CALLIND", null, ["register:0:8"]]
- 00c0c188 bytes 00013fd6
+ 00c0c40c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-17241bc3dfb599b3be4e52ad3b8851d2"></a>

### [`00c0c4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c4fc.md) → [`00c0c780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md) FUN_00c0c780

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0c4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c4f4.md) · 呼出先 6件 [`00c371fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c371fc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f630.md)
- 新版 呼出元 1件 [`00c0c778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c778.md) · 呼出先 6件 [`00c37480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37480.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0c584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c4fc.md#insn-00c0c584) · [`00c0c5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c4fc.md#insn-00c0c5a0) · [`00c0c610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c4fc.md#insn-00c0c610)
- 新版 [`00c0c808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md#insn-00c0c808) · [`00c0c824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md#insn-00c0c824) · [`00c0c894`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c780.md#insn-00c0c894)

~~~diff
- 00c0c584 ["INT_ADD", "register:40f0:8", ["const:c0c584:8", "const:4:8"]]
- 00c0c584 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00c0c808 ["INT_ADD", "register:40f0:8", ["const:c0c808:8", "const:4:8"]]
+ 00c0c808 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00c0c584 bytes 2b4c0194
+ 00c0c808 bytes 2e4c0194
- 00c0c5a0 ["INT_ADD", "register:40f0:8", ["const:c0c5a0:8", "const:4:8"]]
- 00c0c5a0 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0c824 ["INT_ADD", "register:40f0:8", ["const:c0c824:8", "const:4:8"]]
+ 00c0c824 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0c5a0 bytes 5c420194
+ 00c0c824 bytes 5f420194
- 00c0c610 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0c610 ["INT_ADD", "register:40f0:8", ["const:c0c610:8", "const:4:8"]]
- 00c0c610 ["CALLIND", null, ["register:0:8"]]
+ 00c0c894 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0c894 ["INT_ADD", "register:40f0:8", ["const:c0c894:8", "const:4:8"]]
+ 00c0c894 ["CALLIND", null, ["register:0:8"]]
- 00c0c610 bytes 00013fd6
+ 00c0c894 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-655c64ad0bb26093774eb542c8c09662"></a>

### [`00c0c92c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c92c.md) → [`00c0cbb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md) FUN_00c0cbb0

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0c924`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c924.md) · 呼出先 6件 [`00c37324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37324.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f630.md)
- 新版 呼出元 1件 [`00c0cba8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cba8.md) · 呼出先 6件 [`00c375a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c375a8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0c9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c92c.md#insn-00c0c9b4) · [`00c0c9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c92c.md#insn-00c0c9d0) · [`00c0ca40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c92c.md#insn-00c0ca40)
- 新版 [`00c0cc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md#insn-00c0cc38) · [`00c0cc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md#insn-00c0cc54) · [`00c0ccc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cbb0.md#insn-00c0ccc4)

~~~diff
- 00c0c9b4 ["INT_ADD", "register:40f0:8", ["const:c0c9b4:8", "const:4:8"]]
- 00c0c9b4 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00c0cc38 ["INT_ADD", "register:40f0:8", ["const:c0cc38:8", "const:4:8"]]
+ 00c0cc38 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00c0c9b4 bytes 1f4b0194
+ 00c0cc38 bytes 224b0194
- 00c0c9d0 ["INT_ADD", "register:40f0:8", ["const:c0c9d0:8", "const:4:8"]]
- 00c0c9d0 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0cc54 ["INT_ADD", "register:40f0:8", ["const:c0cc54:8", "const:4:8"]]
+ 00c0cc54 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0c9d0 bytes 50410194
+ 00c0cc54 bytes 53410194
- 00c0ca40 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0ca40 ["INT_ADD", "register:40f0:8", ["const:c0ca40:8", "const:4:8"]]
- 00c0ca40 ["CALLIND", null, ["register:0:8"]]
+ 00c0ccc4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0ccc4 ["INT_ADD", "register:40f0:8", ["const:c0ccc4:8", "const:4:8"]]
+ 00c0ccc4 ["CALLIND", null, ["register:0:8"]]
- 00c0ca40 bytes 00013fd6
+ 00c0ccc4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09b538588f93bde92092c718e8d0b80c"></a>

### [`00c0cd5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0cd5c.md) → [`00c0cfe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md) FUN_00c0cfe0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0cd54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0cd54.md) · 呼出先 6件 [`00c3744c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c3744c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f630.md)
- 新版 呼出元 1件 [`00c0cfd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfd8.md) · 呼出先 6件 [`00c376d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c376d0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0cde4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0cd5c.md#insn-00c0cde4) · [`00c0ce00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0cd5c.md#insn-00c0ce00) · [`00c0ce70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0cd5c.md#insn-00c0ce70)
- 新版 [`00c0d068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md#insn-00c0d068) · [`00c0d084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md#insn-00c0d084) · [`00c0d0f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0cfe0.md#insn-00c0d0f4)

~~~diff
- 00c0cde4 ["INT_ADD", "register:40f0:8", ["const:c0cde4:8", "const:4:8"]]
- 00c0cde4 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00c0d068 ["INT_ADD", "register:40f0:8", ["const:c0d068:8", "const:4:8"]]
+ 00c0d068 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00c0cde4 bytes 134a0194
+ 00c0d068 bytes 164a0194
- 00c0ce00 ["INT_ADD", "register:40f0:8", ["const:c0ce00:8", "const:4:8"]]
- 00c0ce00 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0d084 ["INT_ADD", "register:40f0:8", ["const:c0d084:8", "const:4:8"]]
+ 00c0d084 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0ce00 bytes 44400194
+ 00c0d084 bytes 47400194
- 00c0ce70 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0ce70 ["INT_ADD", "register:40f0:8", ["const:c0ce70:8", "const:4:8"]]
- 00c0ce70 ["CALLIND", null, ["register:0:8"]]
+ 00c0d0f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0d0f4 ["INT_ADD", "register:40f0:8", ["const:c0d0f4:8", "const:4:8"]]
+ 00c0d0f4 ["CALLIND", null, ["register:0:8"]]
- 00c0ce70 bytes 00013fd6
+ 00c0d0f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-386df739b2dbb09af602454a0534b83a"></a>

### [`00c0d18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d18c.md) → [`00c0d410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md) FUN_00c0d410

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0d184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d184.md) · 呼出先 6件 [`00c375a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c375a4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f630.md)
- 新版 呼出元 1件 [`00c0d408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d408.md) · 呼出先 6件 [`00c37828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37828.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0d214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d18c.md#insn-00c0d214) · [`00c0d230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d18c.md#insn-00c0d230) · [`00c0d2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d18c.md#insn-00c0d2a0)
- 新版 [`00c0d498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md#insn-00c0d498) · [`00c0d4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md#insn-00c0d4b4) · [`00c0d524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d410.md#insn-00c0d524)

~~~diff
- 00c0d214 ["INT_ADD", "register:40f0:8", ["const:c0d214:8", "const:4:8"]]
- 00c0d214 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00c0d498 ["INT_ADD", "register:40f0:8", ["const:c0d498:8", "const:4:8"]]
+ 00c0d498 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00c0d214 bytes 07490194
+ 00c0d498 bytes 0a490194
- 00c0d230 ["INT_ADD", "register:40f0:8", ["const:c0d230:8", "const:4:8"]]
- 00c0d230 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0d4b4 ["INT_ADD", "register:40f0:8", ["const:c0d4b4:8", "const:4:8"]]
+ 00c0d4b4 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0d230 bytes 383f0194
+ 00c0d4b4 bytes 3b3f0194
- 00c0d2a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0d2a0 ["INT_ADD", "register:40f0:8", ["const:c0d2a0:8", "const:4:8"]]
- 00c0d2a0 ["CALLIND", null, ["register:0:8"]]
+ 00c0d524 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0d524 ["INT_ADD", "register:40f0:8", ["const:c0d524:8", "const:4:8"]]
+ 00c0d524 ["CALLIND", null, ["register:0:8"]]
- 00c0d2a0 bytes 00013fd6
+ 00c0d524 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3108da01bfd308c615709f468a205bf3"></a>

### [`00c0d5bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d5bc.md) → [`00c0d840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md) FUN_00c0d840

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0d5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d5b4.md) · 呼出先 6件 [`00c376f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c376f8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f630.md)
- 新版 呼出元 1件 [`00c0d838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d838.md) · 呼出先 6件 [`00c3797c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c3797c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0d644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d5bc.md#insn-00c0d644) · [`00c0d660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d5bc.md#insn-00c0d660) · [`00c0d6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d5bc.md#insn-00c0d6d0)
- 新版 [`00c0d8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md#insn-00c0d8c8) · [`00c0d8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md#insn-00c0d8e4) · [`00c0d954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0d840.md#insn-00c0d954)

~~~diff
- 00c0d644 ["INT_ADD", "register:40f0:8", ["const:c0d644:8", "const:4:8"]]
- 00c0d644 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00c0d8c8 ["INT_ADD", "register:40f0:8", ["const:c0d8c8:8", "const:4:8"]]
+ 00c0d8c8 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00c0d644 bytes fb470194
+ 00c0d8c8 bytes fe470194
- 00c0d660 ["INT_ADD", "register:40f0:8", ["const:c0d660:8", "const:4:8"]]
- 00c0d660 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0d8e4 ["INT_ADD", "register:40f0:8", ["const:c0d8e4:8", "const:4:8"]]
+ 00c0d8e4 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0d660 bytes 2c3e0194
+ 00c0d8e4 bytes 2f3e0194
- 00c0d6d0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0d6d0 ["INT_ADD", "register:40f0:8", ["const:c0d6d0:8", "const:4:8"]]
- 00c0d6d0 ["CALLIND", null, ["register:0:8"]]
+ 00c0d954 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0d954 ["INT_ADD", "register:40f0:8", ["const:c0d954:8", "const:4:8"]]
+ 00c0d954 ["CALLIND", null, ["register:0:8"]]
- 00c0d6d0 bytes 00013fd6
+ 00c0d954 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-036a5732b7a9bcde7cb01e183283f8a7"></a>

### [`00c0d9ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d9ec.md) → [`00c0dc70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md) FUN_00c0dc70

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0d9e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d9e4.md) · 呼出先 6件 [`00c37840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37840.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f630.md)
- 新版 呼出元 1件 [`00c0dc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc68.md) · 呼出先 6件 [`00c37ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37ac4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0da74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d9ec.md#insn-00c0da74) · [`00c0da90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d9ec.md#insn-00c0da90) · [`00c0db00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0d9ec.md#insn-00c0db00)
- 新版 [`00c0dcf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md#insn-00c0dcf8) · [`00c0dd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md#insn-00c0dd14) · [`00c0dd84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0d/00c0dc70.md#insn-00c0dd84)

~~~diff
- 00c0da74 ["INT_ADD", "register:40f0:8", ["const:c0da74:8", "const:4:8"]]
- 00c0da74 ["CALL", null, ["callee:00c5f8c0:8"]]
+ 00c0dcf8 ["INT_ADD", "register:40f0:8", ["const:c0dcf8:8", "const:4:8"]]
+ 00c0dcf8 ["CALL", null, ["callee:00c5f8c0:8"]]
- 00c0da74 bytes ef460194
+ 00c0dcf8 bytes f2460194
- 00c0da90 ["INT_ADD", "register:40f0:8", ["const:c0da90:8", "const:4:8"]]
- 00c0da90 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0dd14 ["INT_ADD", "register:40f0:8", ["const:c0dd14:8", "const:4:8"]]
+ 00c0dd14 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0da90 bytes 203d0194
+ 00c0dd14 bytes 233d0194
- 00c0db00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0db00 ["INT_ADD", "register:40f0:8", ["const:c0db00:8", "const:4:8"]]
- 00c0db00 ["CALLIND", null, ["register:0:8"]]
+ 00c0dd84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0dd84 ["INT_ADD", "register:40f0:8", ["const:c0dd84:8", "const:4:8"]]
+ 00c0dd84 ["CALLIND", null, ["register:0:8"]]
- 00c0db00 bytes 00013fd6
+ 00c0dd84 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1a33369f4de534d0436de4efcc888e02"></a>

### [`00c0de1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0de1c.md) → [`00c0e0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md) FUN_00c0e0a0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0de14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0de14.md) · 呼出先 6件 [`00c37988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37988.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f650.md)
- 新版 呼出元 1件 [`00c0e098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e098.md) · 呼出先 6件 [`00c37c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37c0c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0de68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0de1c.md#insn-00c0de68) · [`00c0de84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0de1c.md#insn-00c0de84) · [`00c0df04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0d/00c0de1c.md#insn-00c0df04)
- 新版 [`00c0e0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md#insn-00c0e0ec) · [`00c0e108`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md#insn-00c0e108) · [`00c0e188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e0a0.md#insn-00c0e188)

~~~diff
- 00c0de68 ["INT_ADD", "register:40f0:8", ["const:c0de68:8", "const:4:8"]]
- 00c0de68 ["CALL", null, ["callee:00c5f8e0:8"]]
+ 00c0e0ec ["INT_ADD", "register:40f0:8", ["const:c0e0ec:8", "const:4:8"]]
+ 00c0e0ec ["CALL", null, ["callee:00c5f8e0:8"]]
- 00c0de68 bytes fa450194
+ 00c0e0ec bytes fd450194
- 00c0de84 ["INT_ADD", "register:40f0:8", ["const:c0de84:8", "const:4:8"]]
- 00c0de84 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0e108 ["INT_ADD", "register:40f0:8", ["const:c0e108:8", "const:4:8"]]
+ 00c0e108 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0de84 bytes 233c0194
+ 00c0e108 bytes 263c0194
- 00c0df04 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0df04 ["INT_ADD", "register:40f0:8", ["const:c0df04:8", "const:4:8"]]
- 00c0df04 ["CALLIND", null, ["register:0:8"]]
+ 00c0e188 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0e188 ["INT_ADD", "register:40f0:8", ["const:c0e188:8", "const:4:8"]]
+ 00c0e188 ["CALLIND", null, ["register:0:8"]]
- 00c0df04 bytes 00013fd6
+ 00c0e188 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1dd9864cf5d2ea68ca108292deca4501"></a>

### [`00c0e228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e228.md) → [`00c0e4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md) FUN_00c0e4ac

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0e220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e220.md) · 呼出先 6件 [`00c37aa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37aa0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f650.md)
- 新版 呼出元 1件 [`00c0e4a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4a4.md) · 呼出先 6件 [`00c37d24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37d24.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0e274`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e228.md#insn-00c0e274) · [`00c0e290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e228.md#insn-00c0e290) · [`00c0e310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e228.md#insn-00c0e310)
- 新版 [`00c0e4f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md#insn-00c0e4f8) · [`00c0e514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md#insn-00c0e514) · [`00c0e594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e4ac.md#insn-00c0e594)

~~~diff
- 00c0e274 ["INT_ADD", "register:40f0:8", ["const:c0e274:8", "const:4:8"]]
- 00c0e274 ["CALL", null, ["callee:00c5f8e0:8"]]
+ 00c0e4f8 ["INT_ADD", "register:40f0:8", ["const:c0e4f8:8", "const:4:8"]]
+ 00c0e4f8 ["CALL", null, ["callee:00c5f8e0:8"]]
- 00c0e274 bytes f7440194
+ 00c0e4f8 bytes fa440194
- 00c0e290 ["INT_ADD", "register:40f0:8", ["const:c0e290:8", "const:4:8"]]
- 00c0e290 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0e514 ["INT_ADD", "register:40f0:8", ["const:c0e514:8", "const:4:8"]]
+ 00c0e514 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0e290 bytes 203b0194
+ 00c0e514 bytes 233b0194
- 00c0e310 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0e310 ["INT_ADD", "register:40f0:8", ["const:c0e310:8", "const:4:8"]]
- 00c0e310 ["CALLIND", null, ["register:0:8"]]
+ 00c0e594 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0e594 ["INT_ADD", "register:40f0:8", ["const:c0e594:8", "const:4:8"]]
+ 00c0e594 ["CALLIND", null, ["register:0:8"]]
- 00c0e310 bytes 00013fd6
+ 00c0e594 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7ad3ed358ed4efeabd148db6d89a45cb"></a>

### [`00c0e634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e634.md) → [`00c0e8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md) FUN_00c0e8b8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c0e62c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e62c.md) · 呼出先 6件 [`00c37bb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c37/00c37bb8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) [`00c5f5e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f5e0.md) [`00c5f650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f650.md)
- 新版 呼出元 1件 [`00c0e8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b0.md) · 呼出先 6件 [`00c37e3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c37/00c37e3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) [`00c5f870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f870.md) [`00c5f8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c0e680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e634.md#insn-00c0e680) · [`00c0e69c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e634.md#insn-00c0e69c) · [`00c0e71c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0e/00c0e634.md#insn-00c0e71c)
- 新版 [`00c0e904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md#insn-00c0e904) · [`00c0e920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md#insn-00c0e920) · [`00c0e9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0e/00c0e8b8.md#insn-00c0e9a0)

~~~diff
- 00c0e680 ["INT_ADD", "register:40f0:8", ["const:c0e680:8", "const:4:8"]]
- 00c0e680 ["CALL", null, ["callee:00c5f8e0:8"]]
+ 00c0e904 ["INT_ADD", "register:40f0:8", ["const:c0e904:8", "const:4:8"]]
+ 00c0e904 ["CALL", null, ["callee:00c5f8e0:8"]]
- 00c0e680 bytes f4430194
+ 00c0e904 bytes f7430194
- 00c0e69c ["INT_ADD", "register:40f0:8", ["const:c0e69c:8", "const:4:8"]]
- 00c0e69c ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00c0e920 ["INT_ADD", "register:40f0:8", ["const:c0e920:8", "const:4:8"]]
+ 00c0e920 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00c0e69c bytes 1d3a0194
+ 00c0e920 bytes 203a0194
- 00c0e71c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c0e71c ["INT_ADD", "register:40f0:8", ["const:c0e71c:8", "const:4:8"]]
- 00c0e71c ["CALLIND", null, ["register:0:8"]]
+ 00c0e9a0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c0e9a0 ["INT_ADD", "register:40f0:8", ["const:c0e9a0:8", "const:4:8"]]
+ 00c0e9a0 ["CALLIND", null, ["register:0:8"]]
- 00c0e71c bytes 00013fd6
+ 00c0e9a0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-520c977aa533a08408325203fd4f1652"></a>

### [`00c11234`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c11234.md) → [`00c114b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md) FUN_00c114b8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 14件 [`00c0fe10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0f/00c0fe10.md) [`00c1005c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c10/00c1005c.md) [`00c102a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c10/00c102a8.md) [`00c104d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c10/00c104d8.md) [`00c10708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c10/00c10708.md) · 呼出先 2件 [`00c5c1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1f0.md) [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md)
- 新版 呼出元 14件 [`00c10094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10094.md) [`00c102e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c102e0.md) [`00c1052c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1052c.md) [`00c1075c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1075c.md) [`00c1098c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1098c.md) · 呼出先 2件 [`00c5c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c480.md) [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1129c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c11234.md#insn-00c1129c) · [`00c112bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c11234.md#insn-00c112bc) · [`00c112cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c11234.md#insn-00c112cc)
- 新版 [`00c11520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md#insn-00c11520) · [`00c11540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md#insn-00c11540) · [`00c11550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c114b8.md#insn-00c11550)

~~~diff
- 00c1129c ["INT_ADD", "register:40f0:8", ["const:c1129c:8", "const:4:8"]]
- 00c1129c ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c11520 ["INT_ADD", "register:40f0:8", ["const:c11520:8", "const:4:8"]]
+ 00c11520 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c1129c bytes dd380194
+ 00c11520 bytes e0380194
- 00c112bc ["INT_ADD", "register:40f0:8", ["const:c112bc:8", "const:4:8"]]
- 00c112bc ["CALL", null, ["callee:00c5c480:8"]]
+ 00c11540 ["INT_ADD", "register:40f0:8", ["const:c11540:8", "const:4:8"]]
+ 00c11540 ["CALL", null, ["callee:00c5c480:8"]]
- 00c112bc bytes cd2b0194
+ 00c11540 bytes d02b0194
- 00c112cc ["INT_ADD", "register:40f0:8", ["const:c112cc:8", "const:4:8"]]
- 00c112cc ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c11550 ["INT_ADD", "register:40f0:8", ["const:c11550:8", "const:4:8"]]
+ 00c11550 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c112cc bytes d1380194
+ 00c11550 bytes d4380194
~~~


<a id="compare-35a743547e4f75bdfe56bab8d9cc77f2"></a>

### [`00c12974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c12/00c12974.md) → [`00c12bf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md) FUN_00c12bf8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 9件 [`00c11544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c11544.md) [`00c11790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c11790.md) [`00c119dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c119dc.md) [`00c11c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c11c0c.md) [`00c11e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c11e3c.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 9件 [`00c117c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c117c8.md) [`00c11a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11a14.md) [`00c11c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11c60.md) [`00c11e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c11/00c11e90.md) [`00c120c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c120c0.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c129e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c12/00c12974.md#insn-00c129e0) · [`00c12a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c12/00c12974.md#insn-00c12a44) · [`00c12acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c12/00c12974.md#insn-00c12acc)
- 新版 [`00c12c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md#insn-00c12c64) · [`00c12cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md#insn-00c12cc8) · [`00c12d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12bf8.md#insn-00c12d50)

~~~diff
- 00c129e0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c129e0 ["INT_ADD", "register:40f0:8", ["const:c129e0:8", "const:4:8"]]
- 00c129e0 ["CALLIND", null, ["register:0:8"]]
+ 00c12c64 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c12c64 ["INT_ADD", "register:40f0:8", ["const:c12c64:8", "const:4:8"]]
+ 00c12c64 ["CALLIND", null, ["register:0:8"]]
- 00c129e0 bytes 00013fd6
+ 00c12c64 bytes 00013fd6
- 00c12a44 ["INT_ADD", "register:40f0:8", ["const:c12a44:8", "const:4:8"]]
- 00c12a44 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c12cc8 ["INT_ADD", "register:40f0:8", ["const:c12cc8:8", "const:4:8"]]
+ 00c12cc8 ["CALL", null, ["callee:00c591c0:8"]]
- 00c12a44 bytes 3b190194
+ 00c12cc8 bytes 3e190194
- 00c12acc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c12acc ["INT_ADD", "register:40f0:8", ["const:c12acc:8", "const:4:8"]]
- 00c12acc ["CALLIND", null, ["register:0:8"]]
+ 00c12d50 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c12d50 ["INT_ADD", "register:40f0:8", ["const:c12d50:8", "const:4:8"]]
+ 00c12d50 ["CALLIND", null, ["register:0:8"]]
- 00c12acc bytes 00013fd6
+ 00c12d50 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

