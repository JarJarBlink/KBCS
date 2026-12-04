# v16.0.3 → v16.0.4 · 要調査の変更候補 (45)

[一覧の目次](README.md)

<a id="compare-2e1bb45a8696d51cfaf042171f44735a"></a>

### [`00c14438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14438.md) → [`00c146bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c146bc.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE11do_get_timeES4_S4_RNS_8ios_baseERjP2tm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b810.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5baa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5baa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c14468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14438.md#insn-00c14468)
- 新版 [`00c146ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c146bc.md#insn-00c146ec)

~~~diff
- 00c14468 ["INT_ADD", "register:40f0:8", ["const:c14468:8", "const:4:8"]]
- 00c14468 ["CALL", null, ["callee:00c5baa0:8"]]
+ 00c146ec ["INT_ADD", "register:40f0:8", ["const:c146ec:8", "const:4:8"]]
+ 00c146ec ["CALL", null, ["callee:00c5baa0:8"]]
- 00c14468 bytes ea1c0194
+ 00c146ec bytes ed1c0194
~~~


<a id="compare-a479a40b8de08340e25b58fb06e20090"></a>

### [`00c1447c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c1447c.md) → [`00c14700`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14700.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE11do_get_dateES4_S4_RNS_8ios_baseERjP2tm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5b810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b810.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5baa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5baa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c144b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c1447c.md#insn-00c144b4)
- 新版 [`00c14738`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14700.md#insn-00c14738)

~~~diff
- 00c144b4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c144b4 ["INT_ADD", "register:40f0:8", ["const:c144b4:8", "const:4:8"]]
- 00c144b4 ["CALLIND", null, ["register:0:8"]]
+ 00c14738 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c14738 ["INT_ADD", "register:40f0:8", ["const:c14738:8", "const:4:8"]]
+ 00c14738 ["CALLIND", null, ["register:0:8"]]
- 00c144b4 bytes 00013fd6
+ 00c14738 bytes 00013fd6
~~~


<a id="compare-81c74d1076f96486d3ef638bcf5661df"></a>

### [`00c14660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14660.md) → [`00c148e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c148e4.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE17__get_weekdaynameERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c08ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08ba8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c08e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c14694`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14660.md#insn-00c14694) · [`00c146b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14660.md#insn-00c146b8)
- 新版 [`00c14918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c148e4.md#insn-00c14918) · [`00c1493c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c148e4.md#insn-00c1493c)

~~~diff
- 00c14694 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c14694 ["INT_ADD", "register:40f0:8", ["const:c14694:8", "const:4:8"]]
- 00c14694 ["CALLIND", null, ["register:0:8"]]
+ 00c14918 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c14918 ["INT_ADD", "register:40f0:8", ["const:c14918:8", "const:4:8"]]
+ 00c14918 ["CALLIND", null, ["register:0:8"]]
- 00c14694 bytes 00013fd6
+ 00c14918 bytes 00013fd6
- 00c146b8 ["INT_ADD", "register:40f0:8", ["const:c146b8:8", "const:4:8"]]
- 00c146b8 ["CALL", null, ["callee:00c08e2c:8"]]
+ 00c1493c ["INT_ADD", "register:40f0:8", ["const:c1493c:8", "const:4:8"]]
+ 00c1493c ["CALL", null, ["callee:00c08e2c:8"]]
- 00c146b8 bytes 3cd1ff97
+ 00c1493c bytes 3cd1ff97
~~~


<a id="compare-667d55aadf5ca31b19ded57da4df1822"></a>

### [`00c1486c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c1486c.md) → [`00c14af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14af0.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE15__get_monthnameERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c08ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08ba8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c08e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c148a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c1486c.md#insn-00c148a0) · [`00c148c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c1486c.md#insn-00c148c4)
- 新版 [`00c14b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14af0.md#insn-00c14b24) · [`00c14b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14af0.md#insn-00c14b48)

~~~diff
- 00c148a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c148a0 ["INT_ADD", "register:40f0:8", ["const:c148a0:8", "const:4:8"]]
- 00c148a0 ["CALLIND", null, ["register:0:8"]]
+ 00c14b24 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c14b24 ["INT_ADD", "register:40f0:8", ["const:c14b24:8", "const:4:8"]]
+ 00c14b24 ["CALLIND", null, ["register:0:8"]]
- 00c148a0 bytes 00013fd6
+ 00c14b24 bytes 00013fd6
- 00c148c4 ["INT_ADD", "register:40f0:8", ["const:c148c4:8", "const:4:8"]]
- 00c148c4 ["CALL", null, ["callee:00c08e2c:8"]]
+ 00c14b48 ["INT_ADD", "register:40f0:8", ["const:c14b48:8", "const:4:8"]]
+ 00c14b48 ["CALL", null, ["callee:00c08e2c:8"]]
- 00c148c4 bytes b9d0ff97
+ 00c14b48 bytes b9d0ff97
~~~


<a id="compare-74239fde14caf1a2cfd1608e74c2097b"></a>

### [`00c14a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14a3c.md) → [`00c14cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14cc0.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE10__get_yearERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c14a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14a3c.md#insn-00c14a68)
- 新版 [`00c14cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14cc0.md#insn-00c14cec)

~~~diff
- 00c14a68 ["INT_ADD", "register:40f0:8", ["const:c14a68:8", "const:4:8"]]
- 00c14a68 ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c14cec ["INT_ADD", "register:40f0:8", ["const:c14cec:8", "const:4:8"]]
+ 00c14cec ["CALL", null, ["callee:00c15bc0:8"]]
- 00c14a68 bytes b5030094
+ 00c14cec bytes b5030094
~~~


<a id="compare-1a38b893e72981db4c89e77b411f75c9"></a>

### [`00c15124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15124.md) → [`00c153a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c153a8.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE9__get_dayERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c15150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15124.md#insn-00c15150)
- 新版 [`00c153d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c153a8.md#insn-00c153d4)

~~~diff
- 00c15150 ["INT_ADD", "register:40f0:8", ["const:c15150:8", "const:4:8"]]
- 00c15150 ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c153d4 ["INT_ADD", "register:40f0:8", ["const:c153d4:8", "const:4:8"]]
+ 00c153d4 ["CALL", null, ["callee:00c15bc0:8"]]
- 00c15150 bytes fb010094
+ 00c153d4 bytes fb010094
~~~


<a id="compare-a8d991c054e700f1ee95dc2dd1bcb5ed"></a>

### [`00c15188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15188.md) → [`00c1540c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c1540c.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE10__get_hourERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c151b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15188.md#insn-00c151b4)
- 新版 [`00c15438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c1540c.md#insn-00c15438)

~~~diff
- 00c151b4 ["INT_ADD", "register:40f0:8", ["const:c151b4:8", "const:4:8"]]
- 00c151b4 ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c15438 ["INT_ADD", "register:40f0:8", ["const:c15438:8", "const:4:8"]]
+ 00c15438 ["CALL", null, ["callee:00c15bc0:8"]]
- 00c151b4 bytes e2010094
+ 00c15438 bytes e2010094
~~~


<a id="compare-5e6956da40e999b7d2633b214403b687"></a>

### [`00c151e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c151e8.md) → [`00c1546c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c1546c.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE13__get_12_hourERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c15214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c151e8.md#insn-00c15214)
- 新版 [`00c15498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c1546c.md#insn-00c15498)

~~~diff
- 00c15214 ["INT_ADD", "register:40f0:8", ["const:c15214:8", "const:4:8"]]
- 00c15214 ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c15498 ["INT_ADD", "register:40f0:8", ["const:c15498:8", "const:4:8"]]
+ 00c15498 ["CALL", null, ["callee:00c15bc0:8"]]
- 00c15214 bytes ca010094
+ 00c15498 bytes ca010094
~~~


<a id="compare-a9977a67aff3a9483e478fa1598223b8"></a>

### [`00c1524c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1524c.md) → [`00c154d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c154d0.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE18__get_day_year_numERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c15278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1524c.md#insn-00c15278)
- 新版 [`00c154fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c154d0.md#insn-00c154fc)

~~~diff
- 00c15278 ["INT_ADD", "register:40f0:8", ["const:c15278:8", "const:4:8"]]
- 00c15278 ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c154fc ["INT_ADD", "register:40f0:8", ["const:c154fc:8", "const:4:8"]]
+ 00c154fc ["CALL", null, ["callee:00c15bc0:8"]]
- 00c15278 bytes b1010094
+ 00c154fc bytes b1010094
~~~


<a id="compare-f4578362e8e23c3ae8db1e20193441c0"></a>

### [`00c152ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c152ac.md) → [`00c15530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15530.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE11__get_monthERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c152d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c152ac.md#insn-00c152d8)
- 新版 [`00c1555c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15530.md#insn-00c1555c)

~~~diff
- 00c152d8 ["INT_ADD", "register:40f0:8", ["const:c152d8:8", "const:4:8"]]
- 00c152d8 ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c1555c ["INT_ADD", "register:40f0:8", ["const:c1555c:8", "const:4:8"]]
+ 00c1555c ["CALL", null, ["callee:00c15bc0:8"]]
- 00c152d8 bytes 99010094
+ 00c1555c bytes 99010094
~~~


<a id="compare-103d3621bab9308b51de607bb3dbb65d"></a>

### [`00c15310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15310.md) → [`00c15594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15594.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE12__get_minuteERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1533c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15310.md#insn-00c1533c)
- 新版 [`00c155c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15594.md#insn-00c155c0)

~~~diff
- 00c1533c ["INT_ADD", "register:40f0:8", ["const:c1533c:8", "const:4:8"]]
- 00c1533c ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c155c0 ["INT_ADD", "register:40f0:8", ["const:c155c0:8", "const:4:8"]]
+ 00c155c0 ["CALL", null, ["callee:00c15bc0:8"]]
- 00c1533c bytes 80010094
+ 00c155c0 bytes 80010094
~~~


<a id="compare-caf969fde5c23d038c26fdfea962eccb"></a>

### [`00c15370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15370.md) → [`00c155f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c155f4.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE17__get_white_spaceERS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f6b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f6b0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5f940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f940.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c153d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15370.md#insn-00c153d4) · [`00c15428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15370.md#insn-00c15428) · [`00c15468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15370.md#insn-00c15468)
- 新版 [`00c15658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c155f4.md#insn-00c15658) · [`00c156ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c155f4.md#insn-00c156ac) · [`00c156ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c155f4.md#insn-00c156ec)

~~~diff
- 00c153d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c153d4 ["INT_ADD", "register:40f0:8", ["const:c153d4:8", "const:4:8"]]
- 00c153d4 ["CALLIND", null, ["register:0:8"]]
+ 00c15658 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c15658 ["INT_ADD", "register:40f0:8", ["const:c15658:8", "const:4:8"]]
+ 00c15658 ["CALLIND", null, ["register:0:8"]]
- 00c153d4 bytes 00013fd6
+ 00c15658 bytes 00013fd6
- 00c15428 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c15428 ["INT_ADD", "register:40f0:8", ["const:c15428:8", "const:4:8"]]
- 00c15428 ["CALLIND", null, ["register:0:8"]]
+ 00c156ac ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c156ac ["INT_ADD", "register:40f0:8", ["const:c156ac:8", "const:4:8"]]
+ 00c156ac ["CALLIND", null, ["register:0:8"]]
- 00c15428 bytes 00013fd6
+ 00c156ac bytes 00013fd6
- 00c15468 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c15468 ["INT_ADD", "register:40f0:8", ["const:c15468:8", "const:4:8"]]
- 00c15468 ["CALLIND", null, ["register:0:8"]]
+ 00c156ec ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c156ec ["INT_ADD", "register:40f0:8", ["const:c156ec:8", "const:4:8"]]
+ 00c156ec ["CALLIND", null, ["register:0:8"]]
- 00c15468 bytes 00013fd6
+ 00c156ec bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9da6ee50996ee5f827353226c7cdef21"></a>

### [`00c15558`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15558.md) → [`00c157dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c157dc.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE11__get_am_pmERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c08ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c08/00c08ba8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c08e2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c08/00c08e2c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1558c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15558.md#insn-00c1558c) · [`00c155f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15558.md#insn-00c155f0)
- 新版 [`00c15810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c157dc.md#insn-00c15810) · [`00c15874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c157dc.md#insn-00c15874)

~~~diff
- 00c1558c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c1558c ["INT_ADD", "register:40f0:8", ["const:c1558c:8", "const:4:8"]]
- 00c1558c ["CALLIND", null, ["register:0:8"]]
+ 00c15810 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c15810 ["INT_ADD", "register:40f0:8", ["const:c15810:8", "const:4:8"]]
+ 00c15810 ["CALLIND", null, ["register:0:8"]]
- 00c1558c bytes 00013fd6
+ 00c15810 bytes 00013fd6
- 00c155f0 ["INT_ADD", "register:40f0:8", ["const:c155f0:8", "const:4:8"]]
- 00c155f0 ["CALL", null, ["callee:00c08e2c:8"]]
+ 00c15874 ["INT_ADD", "register:40f0:8", ["const:c15874:8", "const:4:8"]]
+ 00c15874 ["CALL", null, ["callee:00c08e2c:8"]]
- 00c155f0 bytes 6ecdff97
+ 00c15874 bytes 6ecdff97
~~~


<a id="compare-9476ee546d4a3caed2e40cf549ec5445"></a>

### [`00c15640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15640.md) → [`00c158c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c158c4.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE12__get_secondERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1566c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15640.md#insn-00c1566c)
- 新版 [`00c158f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c158c4.md#insn-00c158f0)

~~~diff
- 00c1566c ["INT_ADD", "register:40f0:8", ["const:c1566c:8", "const:4:8"]]
- 00c1566c ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c158f0 ["INT_ADD", "register:40f0:8", ["const:c158f0:8", "const:4:8"]]
+ 00c158f0 ["CALL", null, ["callee:00c15bc0:8"]]
- 00c1566c bytes b4000094
+ 00c158f0 bytes b4000094
~~~


<a id="compare-ffc747410af450fef1814fe3aaa84be5"></a>

### [`00c156a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c156a0.md) → [`00c15924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15924.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE13__get_weekdayERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c156cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c156a0.md#insn-00c156cc)
- 新版 [`00c15950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15924.md#insn-00c15950)

~~~diff
- 00c156cc ["INT_ADD", "register:40f0:8", ["const:c156cc:8", "const:4:8"]]
- 00c156cc ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c15950 ["INT_ADD", "register:40f0:8", ["const:c15950:8", "const:4:8"]]
+ 00c15950 ["CALL", null, ["callee:00c15bc0:8"]]
- 00c156cc bytes 9c000094
+ 00c15950 bytes 9c000094
~~~


<a id="compare-802739af7534c47ca7d2e7d99a36a7c1"></a>

### [`00c15700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15700.md) → [`00c15984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15984.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE11__get_year4ERiRS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1572c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15700.md#insn-00c1572c)
- 新版 [`00c159b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15984.md#insn-00c159b0)

~~~diff
- 00c1572c ["INT_ADD", "register:40f0:8", ["const:c1572c:8", "const:4:8"]]
- 00c1572c ["CALL", null, ["callee:00c15bc0:8"]]
+ 00c159b0 ["INT_ADD", "register:40f0:8", ["const:c159b0:8", "const:4:8"]]
+ 00c159b0 ["CALL", null, ["callee:00c15bc0:8"]]
- 00c1572c bytes 84000094
+ 00c159b0 bytes 84000094
~~~


<a id="compare-2a8f57b875938fab7bf6fa208e2552cf"></a>

### [`00c15750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15750.md) → [`00c159d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c159d4.md) _ZNKSt6__ndk18time_getIcNS_19istreambuf_iteratorIcNS_11char_traitsIcEEEEE13__get_percentERS4_S4_RjRKNS_5ctypeIcEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f6c0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5f950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f950.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c157a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15750.md#insn-00c157a8) · [`00c15808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15750.md#insn-00c15808) · [`00c15830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15750.md#insn-00c15830)
- 新版 [`00c15a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c159d4.md#insn-00c15a2c) · [`00c15a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c159d4.md#insn-00c15a8c) · [`00c15ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c159d4.md#insn-00c15ab4)

~~~diff
- 00c157a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c157a8 ["INT_ADD", "register:40f0:8", ["const:c157a8:8", "const:4:8"]]
- 00c157a8 ["CALLIND", null, ["register:0:8"]]
+ 00c15a2c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c15a2c ["INT_ADD", "register:40f0:8", ["const:c15a2c:8", "const:4:8"]]
+ 00c15a2c ["CALLIND", null, ["register:0:8"]]
- 00c157a8 bytes 00013fd6
+ 00c15a2c bytes 00013fd6
- 00c15808 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c15808 ["INT_ADD", "register:40f0:8", ["const:c15808:8", "const:4:8"]]
- 00c15808 ["CALLIND", null, ["register:0:8"]]
+ 00c15a8c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c15a8c ["INT_ADD", "register:40f0:8", ["const:c15a8c:8", "const:4:8"]]
+ 00c15a8c ["CALLIND", null, ["register:0:8"]]
- 00c15808 bytes 00013fd6
+ 00c15a8c bytes 00013fd6
- 00c15830 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c15830 ["INT_ADD", "register:40f0:8", ["const:c15830:8", "const:4:8"]]
- 00c15830 ["CALLIND", null, ["register:0:8"]]
+ 00c15ab4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c15ab4 ["INT_ADD", "register:40f0:8", ["const:c15ab4:8", "const:4:8"]]
+ 00c15ab4 ["CALLIND", null, ["register:0:8"]]
- 00c15830 bytes 00013fd6
+ 00c15ab4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2c43effb59c4be109466a59d6fb2ba8b"></a>

### [`00c1593c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md) → [`00c15bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md) FUN_00c15bc0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 12件 [`00c14920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14920.md) [`00c14a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14a3c.md) [`00c14aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c14/00c14aa4.md) [`00c15124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15124.md) [`00c15188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c15188.md) · 呼出先 0件 
- 新版 呼出元 12件 [`00c14ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14ba4.md) [`00c14cc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14cc0.md) [`00c14d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c14/00c14d28.md) [`00c153a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c153a8.md) [`00c1540c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c1540c.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c15994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md#insn-00c15994) · [`00c15a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md#insn-00c15a00) · [`00c15a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c15/00c1593c.md#insn-00c15a2c)
- 新版 [`00c15c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md#insn-00c15c18) · [`00c15c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md#insn-00c15c84) · [`00c15cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c15/00c15bc0.md#insn-00c15cb0)

~~~diff
- 00c15994 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c15994 ["INT_ADD", "register:40f0:8", ["const:c15994:8", "const:4:8"]]
- 00c15994 ["CALLIND", null, ["register:0:8"]]
+ 00c15c18 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c15c18 ["INT_ADD", "register:40f0:8", ["const:c15c18:8", "const:4:8"]]
+ 00c15c18 ["CALLIND", null, ["register:0:8"]]
- 00c15994 bytes 00013fd6
+ 00c15c18 bytes 00013fd6
- 00c15a00 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c15a00 ["INT_ADD", "register:40f0:8", ["const:c15a00:8", "const:4:8"]]
- 00c15a00 ["CALLIND", null, ["register:0:8"]]
+ 00c15c84 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c15c84 ["INT_ADD", "register:40f0:8", ["const:c15c84:8", "const:4:8"]]
+ 00c15c84 ["CALLIND", null, ["register:0:8"]]
- 00c15a00 bytes 00013fd6
+ 00c15c84 bytes 00013fd6
- 00c15a2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c15a2c ["INT_ADD", "register:40f0:8", ["const:c15a2c:8", "const:4:8"]]
- 00c15a2c ["CALLIND", null, ["register:0:8"]]
+ 00c15cb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c15cb0 ["INT_ADD", "register:40f0:8", ["const:c15cb0:8", "const:4:8"]]
+ 00c15cb0 ["CALLIND", null, ["register:0:8"]]
- 00c15a2c bytes 00013fd6
+ 00c15cb0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59b9769bed9b0a119313a1bf93e1c19f"></a>

### [`00c16180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16180.md) → [`00c16404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16404.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE11do_get_timeES4_S4_RNS_8ios_baseERjP2tm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f6d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f960.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c161ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16180.md#insn-00c161ac)
- 新版 [`00c16430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16404.md#insn-00c16430)

~~~diff
- 00c161ac ["INT_ADD", "register:40f0:8", ["const:c161ac:8", "const:4:8"]]
- 00c161ac ["CALL", null, ["callee:00c5f960:8"]]
+ 00c16430 ["INT_ADD", "register:40f0:8", ["const:c16430:8", "const:4:8"]]
+ 00c16430 ["CALL", null, ["callee:00c5f960:8"]]
- 00c161ac bytes 49250194
+ 00c16430 bytes 4c250194
~~~


<a id="compare-1adbb7503fd2d1e585384e6a283b7f3e"></a>

### [`00c161c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c161c0.md) → [`00c16444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16444.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE11do_get_dateES4_S4_RNS_8ios_baseERjP2tm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f6d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f6d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f960.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c161f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c161c0.md#insn-00c161f8)
- 新版 [`00c1647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16444.md#insn-00c1647c)

~~~diff
- 00c161f8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c161f8 ["INT_ADD", "register:40f0:8", ["const:c161f8:8", "const:4:8"]]
- 00c161f8 ["CALLIND", null, ["register:0:8"]]
+ 00c1647c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c1647c ["INT_ADD", "register:40f0:8", ["const:c1647c:8", "const:4:8"]]
+ 00c1647c ["CALLIND", null, ["register:0:8"]]
- 00c161f8 bytes 00013fd6
+ 00c1647c bytes 00013fd6
~~~


<a id="compare-ee5aea8b7cd49367e086e56e4c877051"></a>

### [`00c163a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c163a8.md) → [`00c1662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c1662c.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE17__get_weekdaynameERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c0c080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c080.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c0c304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c163dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c163a8.md#insn-00c163dc) · [`00c16400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c163a8.md#insn-00c16400)
- 新版 [`00c16660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c1662c.md#insn-00c16660) · [`00c16684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c1662c.md#insn-00c16684)

~~~diff
- 00c163dc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c163dc ["INT_ADD", "register:40f0:8", ["const:c163dc:8", "const:4:8"]]
- 00c163dc ["CALLIND", null, ["register:0:8"]]
+ 00c16660 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c16660 ["INT_ADD", "register:40f0:8", ["const:c16660:8", "const:4:8"]]
+ 00c16660 ["CALLIND", null, ["register:0:8"]]
- 00c163dc bytes 00013fd6
+ 00c16660 bytes 00013fd6
- 00c16400 ["INT_ADD", "register:40f0:8", ["const:c16400:8", "const:4:8"]]
- 00c16400 ["CALL", null, ["callee:00c0c304:8"]]
+ 00c16684 ["INT_ADD", "register:40f0:8", ["const:c16684:8", "const:4:8"]]
+ 00c16684 ["CALL", null, ["callee:00c0c304:8"]]
- 00c16400 bytes 20d7ff97
+ 00c16684 bytes 20d7ff97
~~~


<a id="compare-d9c69c09545f40b303c5fb993732ff4e"></a>

### [`00c165b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c165b4.md) → [`00c16838`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16838.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE15__get_monthnameERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c0c080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c080.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c0c304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c165e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c165b4.md#insn-00c165e8) · [`00c1660c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c165b4.md#insn-00c1660c)
- 新版 [`00c1686c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16838.md#insn-00c1686c) · [`00c16890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16838.md#insn-00c16890)

~~~diff
- 00c165e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c165e8 ["INT_ADD", "register:40f0:8", ["const:c165e8:8", "const:4:8"]]
- 00c165e8 ["CALLIND", null, ["register:0:8"]]
+ 00c1686c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c1686c ["INT_ADD", "register:40f0:8", ["const:c1686c:8", "const:4:8"]]
+ 00c1686c ["CALLIND", null, ["register:0:8"]]
- 00c165e8 bytes 00013fd6
+ 00c1686c bytes 00013fd6
- 00c1660c ["INT_ADD", "register:40f0:8", ["const:c1660c:8", "const:4:8"]]
- 00c1660c ["CALL", null, ["callee:00c0c304:8"]]
+ 00c16890 ["INT_ADD", "register:40f0:8", ["const:c16890:8", "const:4:8"]]
+ 00c16890 ["CALL", null, ["callee:00c0c304:8"]]
- 00c1660c bytes 9dd6ff97
+ 00c16890 bytes 9dd6ff97
~~~


<a id="compare-b05c1df993627075ccaeb6a0522ee5ff"></a>

### [`00c16784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16784.md) → [`00c16a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16a08.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE10__get_yearERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c167b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16784.md#insn-00c167b0)
- 新版 [`00c16a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16a08.md#insn-00c16a34)

~~~diff
- 00c167b0 ["INT_ADD", "register:40f0:8", ["const:c167b0:8", "const:4:8"]]
- 00c167b0 ["CALL", null, ["callee:00c17904:8"]]
+ 00c16a34 ["INT_ADD", "register:40f0:8", ["const:c16a34:8", "const:4:8"]]
+ 00c16a34 ["CALL", null, ["callee:00c17904:8"]]
- 00c167b0 bytes b4030094
+ 00c16a34 bytes b4030094
~~~


<a id="compare-8704a992218bd50548e5c38eb97b5ab2"></a>

### [`00c16e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16e5c.md) → [`00c170e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c170e0.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE9__get_dayERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c16e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16e5c.md#insn-00c16e88)
- 新版 [`00c1710c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c170e0.md#insn-00c1710c)

~~~diff
- 00c16e88 ["INT_ADD", "register:40f0:8", ["const:c16e88:8", "const:4:8"]]
- 00c16e88 ["CALL", null, ["callee:00c17904:8"]]
+ 00c1710c ["INT_ADD", "register:40f0:8", ["const:c1710c:8", "const:4:8"]]
+ 00c1710c ["CALL", null, ["callee:00c17904:8"]]
- 00c16e88 bytes fe010094
+ 00c1710c bytes fe010094
~~~


<a id="compare-73a83640de3722b802dccef03a315d50"></a>

### [`00c16ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16ec0.md) → [`00c17144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17144.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE10__get_hourERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c16eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16ec0.md#insn-00c16eec)
- 新版 [`00c17170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17144.md#insn-00c17170)

~~~diff
- 00c16eec ["INT_ADD", "register:40f0:8", ["const:c16eec:8", "const:4:8"]]
- 00c16eec ["CALL", null, ["callee:00c17904:8"]]
+ 00c17170 ["INT_ADD", "register:40f0:8", ["const:c17170:8", "const:4:8"]]
+ 00c17170 ["CALL", null, ["callee:00c17904:8"]]
- 00c16eec bytes e5010094
+ 00c17170 bytes e5010094
~~~


<a id="compare-95f5e8701d125ba27c538abf337c2314"></a>

### [`00c16f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16f20.md) → [`00c171a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c171a4.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE13__get_12_hourERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c16f4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16f20.md#insn-00c16f4c)
- 新版 [`00c171d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c171a4.md#insn-00c171d0)

~~~diff
- 00c16f4c ["INT_ADD", "register:40f0:8", ["const:c16f4c:8", "const:4:8"]]
- 00c16f4c ["CALL", null, ["callee:00c17904:8"]]
+ 00c171d0 ["INT_ADD", "register:40f0:8", ["const:c171d0:8", "const:4:8"]]
+ 00c171d0 ["CALL", null, ["callee:00c17904:8"]]
- 00c16f4c bytes cd010094
+ 00c171d0 bytes cd010094
~~~


<a id="compare-c0987c8d5bdff69276d1652a3f5fec59"></a>

### [`00c16f84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16f84.md) → [`00c17208`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17208.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE18__get_day_year_numERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c16fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16f84.md#insn-00c16fb0)
- 新版 [`00c17234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17208.md#insn-00c17234)

~~~diff
- 00c16fb0 ["INT_ADD", "register:40f0:8", ["const:c16fb0:8", "const:4:8"]]
- 00c16fb0 ["CALL", null, ["callee:00c17904:8"]]
+ 00c17234 ["INT_ADD", "register:40f0:8", ["const:c17234:8", "const:4:8"]]
+ 00c17234 ["CALL", null, ["callee:00c17904:8"]]
- 00c16fb0 bytes b4010094
+ 00c17234 bytes b4010094
~~~


<a id="compare-37b610d7805b4ec36610d23dd35f847e"></a>

### [`00c16fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16fe4.md) → [`00c17268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17268.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE11__get_monthERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c17010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16fe4.md#insn-00c17010)
- 新版 [`00c17294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17268.md#insn-00c17294)

~~~diff
- 00c17010 ["INT_ADD", "register:40f0:8", ["const:c17010:8", "const:4:8"]]
- 00c17010 ["CALL", null, ["callee:00c17904:8"]]
+ 00c17294 ["INT_ADD", "register:40f0:8", ["const:c17294:8", "const:4:8"]]
+ 00c17294 ["CALL", null, ["callee:00c17904:8"]]
- 00c17010 bytes 9c010094
+ 00c17294 bytes 9c010094
~~~


<a id="compare-7e789dd8ddcd2e83d65d422c1361eaff"></a>

### [`00c17048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17048.md) → [`00c172cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c172cc.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE12__get_minuteERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c17074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17048.md#insn-00c17074)
- 新版 [`00c172f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c172cc.md#insn-00c172f8)

~~~diff
- 00c17074 ["INT_ADD", "register:40f0:8", ["const:c17074:8", "const:4:8"]]
- 00c17074 ["CALL", null, ["callee:00c17904:8"]]
+ 00c172f8 ["INT_ADD", "register:40f0:8", ["const:c172f8:8", "const:4:8"]]
+ 00c172f8 ["CALL", null, ["callee:00c17904:8"]]
- 00c17074 bytes 83010094
+ 00c172f8 bytes 83010094
~~~


<a id="compare-34d801543b0cd9605b5a27720a79601a"></a>

### [`00c170a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c170a8.md) → [`00c1732c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1732c.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE17__get_white_spaceERS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f6e0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5f970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f970.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c17124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c170a8.md#insn-00c17124) · [`00c17160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c170a8.md#insn-00c17160) · [`00c171a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c170a8.md#insn-00c171a0)
- 新版 [`00c173a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1732c.md#insn-00c173a8) · [`00c173e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1732c.md#insn-00c173e4) · [`00c17424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1732c.md#insn-00c17424)

~~~diff
- 00c17124 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c17124 ["INT_ADD", "register:40f0:8", ["const:c17124:8", "const:4:8"]]
- 00c17124 ["CALLIND", null, ["register:0:8"]]
+ 00c173a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c173a8 ["INT_ADD", "register:40f0:8", ["const:c173a8:8", "const:4:8"]]
+ 00c173a8 ["CALLIND", null, ["register:0:8"]]
- 00c17124 bytes 00013fd6
+ 00c173a8 bytes 00013fd6
- 00c17160 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c17160 ["INT_ADD", "register:40f0:8", ["const:c17160:8", "const:4:8"]]
- 00c17160 ["CALLIND", null, ["register:0:8"]]
+ 00c173e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c173e4 ["INT_ADD", "register:40f0:8", ["const:c173e4:8", "const:4:8"]]
+ 00c173e4 ["CALLIND", null, ["register:0:8"]]
- 00c17160 bytes 00013fd6
+ 00c173e4 bytes 00013fd6
- 00c171a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c171a0 ["INT_ADD", "register:40f0:8", ["const:c171a0:8", "const:4:8"]]
- 00c171a0 ["CALLIND", null, ["register:0:8"]]
+ 00c17424 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c17424 ["INT_ADD", "register:40f0:8", ["const:c17424:8", "const:4:8"]]
+ 00c17424 ["CALLIND", null, ["register:0:8"]]
- 00c171a0 bytes 00013fd6
+ 00c17424 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5369f451d20eb3c53e134406258fc644"></a>

### [`00c17298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17298.md) → [`00c1751c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1751c.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE11__get_am_pmERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c0c080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c0c/00c0c080.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c0c304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c0c/00c0c304.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c172cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17298.md#insn-00c172cc) · [`00c17330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17298.md#insn-00c17330)
- 新版 [`00c17550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1751c.md#insn-00c17550) · [`00c175b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c1751c.md#insn-00c175b4)

~~~diff
- 00c172cc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c172cc ["INT_ADD", "register:40f0:8", ["const:c172cc:8", "const:4:8"]]
- 00c172cc ["CALLIND", null, ["register:0:8"]]
+ 00c17550 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c17550 ["INT_ADD", "register:40f0:8", ["const:c17550:8", "const:4:8"]]
+ 00c17550 ["CALLIND", null, ["register:0:8"]]
- 00c172cc bytes 00013fd6
+ 00c17550 bytes 00013fd6
- 00c17330 ["INT_ADD", "register:40f0:8", ["const:c17330:8", "const:4:8"]]
- 00c17330 ["CALL", null, ["callee:00c0c304:8"]]
+ 00c175b4 ["INT_ADD", "register:40f0:8", ["const:c175b4:8", "const:4:8"]]
+ 00c175b4 ["CALL", null, ["callee:00c0c304:8"]]
- 00c17330 bytes 54d3ff97
+ 00c175b4 bytes 54d3ff97
~~~


<a id="compare-e9a11cfe74747354ae22dc606329e0a0"></a>

### [`00c17380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17380.md) → [`00c17604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17604.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE12__get_secondERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c173ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17380.md#insn-00c173ac)
- 新版 [`00c17630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17604.md#insn-00c17630)

~~~diff
- 00c173ac ["INT_ADD", "register:40f0:8", ["const:c173ac:8", "const:4:8"]]
- 00c173ac ["CALL", null, ["callee:00c17904:8"]]
+ 00c17630 ["INT_ADD", "register:40f0:8", ["const:c17630:8", "const:4:8"]]
+ 00c17630 ["CALL", null, ["callee:00c17904:8"]]
- 00c173ac bytes b5000094
+ 00c17630 bytes b5000094
~~~


<a id="compare-9c5cbef4bf3b73545cdceedecf5de927"></a>

### [`00c173e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c173e0.md) → [`00c17664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17664.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE13__get_weekdayERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1740c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c173e0.md#insn-00c1740c)
- 新版 [`00c17690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17664.md#insn-00c17690)

~~~diff
- 00c1740c ["INT_ADD", "register:40f0:8", ["const:c1740c:8", "const:4:8"]]
- 00c1740c ["CALL", null, ["callee:00c17904:8"]]
+ 00c17690 ["INT_ADD", "register:40f0:8", ["const:c17690:8", "const:4:8"]]
+ 00c17690 ["CALL", null, ["callee:00c17904:8"]]
- 00c1740c bytes 9d000094
+ 00c17690 bytes 9d000094
~~~


<a id="compare-8b31de2339e4b298fab509f2a492f323"></a>

### [`00c17440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17440.md) → [`00c176c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c176c4.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE11__get_year4ERiRS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1746c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17440.md#insn-00c1746c)
- 新版 [`00c176f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c176c4.md#insn-00c176f0)

~~~diff
- 00c1746c ["INT_ADD", "register:40f0:8", ["const:c1746c:8", "const:4:8"]]
- 00c1746c ["CALL", null, ["callee:00c17904:8"]]
+ 00c176f0 ["INT_ADD", "register:40f0:8", ["const:c176f0:8", "const:4:8"]]
+ 00c176f0 ["CALL", null, ["callee:00c17904:8"]]
- 00c1746c bytes 85000094
+ 00c176f0 bytes 85000094
~~~


<a id="compare-040efd91dbc07927f4b8196b38359677"></a>

### [`00c17490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17490.md) → [`00c17714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17714.md) _ZNKSt6__ndk18time_getIwNS_19istreambuf_iteratorIwNS_11char_traitsIwEEEEE13__get_percentERS4_S4_RjRKNS_5ctypeIwEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f6f0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5f980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f980.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c174fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17490.md#insn-00c174fc) · [`00c17534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17490.md#insn-00c17534) · [`00c17574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17490.md#insn-00c17574)
- 新版 [`00c17780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17714.md#insn-00c17780) · [`00c177b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17714.md#insn-00c177b8) · [`00c177f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17714.md#insn-00c177f8)

~~~diff
- 00c174fc ["COPY", "register:0:8", ["register:4040:8"]]
- 00c174fc ["INT_ADD", "register:40f0:8", ["const:c174fc:8", "const:4:8"]]
- 00c174fc ["CALLIND", null, ["register:0:8"]]
+ 00c17780 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c17780 ["INT_ADD", "register:40f0:8", ["const:c17780:8", "const:4:8"]]
+ 00c17780 ["CALLIND", null, ["register:0:8"]]
- 00c174fc bytes 00013fd6
+ 00c17780 bytes 00013fd6
- 00c17534 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c17534 ["INT_ADD", "register:40f0:8", ["const:c17534:8", "const:4:8"]]
- 00c17534 ["CALLIND", null, ["register:0:8"]]
+ 00c177b8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c177b8 ["INT_ADD", "register:40f0:8", ["const:c177b8:8", "const:4:8"]]
+ 00c177b8 ["CALLIND", null, ["register:0:8"]]
- 00c17534 bytes 00013fd6
+ 00c177b8 bytes 00013fd6
- 00c17574 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c17574 ["INT_ADD", "register:40f0:8", ["const:c17574:8", "const:4:8"]]
- 00c17574 ["CALLIND", null, ["register:0:8"]]
+ 00c177f8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c177f8 ["INT_ADD", "register:40f0:8", ["const:c177f8:8", "const:4:8"]]
+ 00c177f8 ["CALLIND", null, ["register:0:8"]]
- 00c17574 bytes 00013fd6
+ 00c177f8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4f52410dbbbc8de3e02466f7a76ce350"></a>

### [`00c17680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md) → [`00c17904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md) FUN_00c17904

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 12件 [`00c16668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16668.md) [`00c16784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16784.md) [`00c167ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c167ec.md) [`00c16e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16e5c.md) [`00c16ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c16/00c16ec0.md) · 呼出先 0件 
- 新版 呼出元 12件 [`00c168ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c168ec.md) [`00c16a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16a08.md) [`00c16a70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c16/00c16a70.md) [`00c170e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c170e0.md) [`00c17144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17144.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c176f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md#insn-00c176f4) · [`00c1772c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md#insn-00c1772c) · [`00c17770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17680.md#insn-00c17770)
- 新版 [`00c17978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md#insn-00c17978) · [`00c179b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md#insn-00c179b0) · [`00c179f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17904.md#insn-00c179f4)

~~~diff
- 00c176f4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c176f4 ["INT_ADD", "register:40f0:8", ["const:c176f4:8", "const:4:8"]]
- 00c176f4 ["CALLIND", null, ["register:0:8"]]
+ 00c17978 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c17978 ["INT_ADD", "register:40f0:8", ["const:c17978:8", "const:4:8"]]
+ 00c17978 ["CALLIND", null, ["register:0:8"]]
- 00c176f4 bytes 00013fd6
+ 00c17978 bytes 00013fd6
- 00c1772c ["COPY", "register:0:8", ["register:4040:8"]]
- 00c1772c ["INT_ADD", "register:40f0:8", ["const:c1772c:8", "const:4:8"]]
- 00c1772c ["CALLIND", null, ["register:0:8"]]
+ 00c179b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c179b0 ["INT_ADD", "register:40f0:8", ["const:c179b0:8", "const:4:8"]]
+ 00c179b0 ["CALLIND", null, ["register:0:8"]]
- 00c1772c bytes 00013fd6
+ 00c179b0 bytes 00013fd6
- 00c17770 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c17770 ["INT_ADD", "register:40f0:8", ["const:c17770:8", "const:4:8"]]
- 00c17770 ["CALLIND", null, ["register:0:8"]]
+ 00c179f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c179f4 ["INT_ADD", "register:40f0:8", ["const:c179f4:8", "const:4:8"]]
+ 00c179f4 ["CALLIND", null, ["register:0:8"]]
- 00c17770 bytes 00013fd6
+ 00c179f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97273982dc9e89bad391cc84d465e1ac"></a>

### [`00c17c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17c7c.md) → [`00c17f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17f00.md) _ZNKSt6__ndk18time_putIcNS_19ostreambuf_iteratorIcNS_11char_traitsIcEEEEE6do_putES4_RNS_8ios_baseEcPK2tmcc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f700.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c17cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17c7c.md#insn-00c17cd0) · [`00c17cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17c7c.md#insn-00c17cf0)
- 新版 [`00c17f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17f00.md#insn-00c17f54) · [`00c17f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17f00.md#insn-00c17f74)

~~~diff
- 00c17cd0 ["INT_ADD", "register:40f0:8", ["const:c17cd0:8", "const:4:8"]]
- 00c17cd0 ["CALL", null, ["callee:00c5f990:8"]]
+ 00c17f54 ["INT_ADD", "register:40f0:8", ["const:c17f54:8", "const:4:8"]]
+ 00c17f54 ["CALL", null, ["callee:00c5f990:8"]]
- 00c17cd0 bytes 8c1e0194
+ 00c17f54 bytes 8f1e0194
- 00c17cf0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c17cf0 ["INT_ADD", "register:40f0:8", ["const:c17cf0:8", "const:4:8"]]
- 00c17cf0 ["CALLIND", null, ["register:0:8"]]
+ 00c17f74 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c17f74 ["INT_ADD", "register:40f0:8", ["const:c17f74:8", "const:4:8"]]
+ 00c17f74 ["CALLIND", null, ["register:0:8"]]
- 00c17cf0 bytes 00013fd6
+ 00c17f74 bytes 00013fd6
~~~


<a id="compare-d816c112a6c72f8caf84bea21b6f96dc"></a>

### [`00c17d48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17d48.md) → [`00c17fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17fcc.md) _ZNKSt6__ndk110__time_put8__do_putEPcRS1_PK2tmcc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f700.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f990.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c17d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c17/00c17d48.md#insn-00c17d9c)
- 新版 [`00c18020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c17/00c17fcc.md#insn-00c18020)

~~~diff
- 00c17d9c ["INT_ADD", "register:40f0:8", ["const:c17d9c:8", "const:4:8"]]
- 00c17d9c ["CALL", null, ["callee:00c5f990:8"]]
+ 00c18020 ["INT_ADD", "register:40f0:8", ["const:c18020:8", "const:4:8"]]
+ 00c18020 ["CALL", null, ["callee:00c5f990:8"]]
- 00c17d9c bytes 591e0194
+ 00c18020 bytes 5c1e0194
~~~


<a id="compare-9ae9805c145b6f4236f24de570b97803"></a>

### [`00c1806c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c18/00c1806c.md) → [`00c182f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c182f0.md) _ZNKSt6__ndk18time_putIwNS_19ostreambuf_iteratorIwNS_11char_traitsIwEEEEE6do_putES4_RNS_8ios_baseEwPK2tmcc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5f710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f710.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5f9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f9a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c180ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c18/00c1806c.md#insn-00c180ac) · [`00c18100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c18/00c1806c.md#insn-00c18100)
- 新版 [`00c18330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c182f0.md#insn-00c18330) · [`00c18384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c182f0.md#insn-00c18384)

~~~diff
- 00c180ac ["INT_ADD", "register:40f0:8", ["const:c180ac:8", "const:4:8"]]
- 00c180ac ["CALL", null, ["callee:00c5f9a0:8"]]
+ 00c18330 ["INT_ADD", "register:40f0:8", ["const:c18330:8", "const:4:8"]]
+ 00c18330 ["CALL", null, ["callee:00c5f9a0:8"]]
- 00c180ac bytes 991d0194
+ 00c18330 bytes 9c1d0194
- 00c18100 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c18100 ["INT_ADD", "register:40f0:8", ["const:c18100:8", "const:4:8"]]
- 00c18100 ["CALLIND", null, ["register:0:8"]]
+ 00c18384 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c18384 ["INT_ADD", "register:40f0:8", ["const:c18384:8", "const:4:8"]]
+ 00c18384 ["CALLIND", null, ["register:0:8"]]
- 00c18100 bytes 00013fd6
+ 00c18384 bytes 00013fd6
~~~


<a id="compare-7acc246f55f3801d039930bfc1eb6b5a"></a>

### [`00c18128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c18/00c18128.md) → [`00c183ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c183ac.md) _ZNKSt6__ndk110__time_put8__do_putEPwRS1_PK2tmcc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5f710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f710.md) · 呼出先 5件 [`00440f9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00440/00440f9c.md) [`00c5f050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f050.md) [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5f700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f700.md) [`00c5f720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f720.md)
- 新版 呼出元 1件 [`00c5f9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f9a0.md) · 呼出先 5件 [`00440fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00440/00440fac.md) [`00c5f2e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f2e0.md) [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5f990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f990.md) [`00c5f9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f9b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c18188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c18/00c18128.md#insn-00c18188) · [`00c181a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c18/00c18128.md#insn-00c181a0) · [`00c181bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c18/00c18128.md#insn-00c181bc)
- 新版 [`00c1840c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c183ac.md#insn-00c1840c) · [`00c18424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c183ac.md#insn-00c18424) · [`00c18440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c18/00c183ac.md#insn-00c18440)

~~~diff
- 00c18188 ["INT_ADD", "register:40f0:8", ["const:c18188:8", "const:4:8"]]
- 00c18188 ["CALL", null, ["callee:00c5f990:8"]]
+ 00c1840c ["INT_ADD", "register:40f0:8", ["const:c1840c:8", "const:4:8"]]
+ 00c1840c ["CALL", null, ["callee:00c5f990:8"]]
- 00c18188 bytes 5e1d0194
+ 00c1840c bytes 611d0194
- 00c181a0 ["INT_ADD", "register:40f0:8", ["const:c181a0:8", "const:4:8"]]
- 00c181a0 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c18424 ["INT_ADD", "register:40f0:8", ["const:c18424:8", "const:4:8"]]
+ 00c18424 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c181a0 bytes 1c1d0194
+ 00c18424 bytes 1f1d0194
- 00c181bc ["INT_ADD", "register:40f0:8", ["const:c181bc:8", "const:4:8"]]
- 00c181bc ["CALL", null, ["callee:00c5f9b0:8"]]
+ 00c18440 ["INT_ADD", "register:40f0:8", ["const:c18440:8", "const:4:8"]]
+ 00c18440 ["CALL", null, ["callee:00c5f9b0:8"]]
- 00c181bc bytes 591d0194
+ 00c18440 bytes 5c1d0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5cb0092f6d6758af4b3bc5b96bbf094"></a>

### [`00c1a054`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1a/00c1a054.md) → [`00c1a2d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1a/00c1a2d8.md) FUN_00c1a2d8

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c19d94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c19/00c19d94.md) · 呼出先 6件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c1a018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1a/00c1a018.md) · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1a18c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1a/00c1a054.md#insn-00c1a18c) · [`00c1a1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1a/00c1a054.md#insn-00c1a1ac) · [`00c1a208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1a/00c1a054.md#insn-00c1a208)
- 新版 [`00c1a410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1a/00c1a2d8.md#insn-00c1a410) · [`00c1a430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1a/00c1a2d8.md#insn-00c1a430) · [`00c1a48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1a/00c1a2d8.md#insn-00c1a48c)

~~~diff
- 00c1a18c ["INT_ADD", "register:40f0:8", ["const:c1a18c:8", "const:4:8"]]
- 00c1a18c ["CALL", null, ["callee:00c591c0:8"]]
+ 00c1a410 ["INT_ADD", "register:40f0:8", ["const:c1a410:8", "const:4:8"]]
+ 00c1a410 ["CALL", null, ["callee:00c591c0:8"]]
- 00c1a18c bytes 69fb0094
+ 00c1a410 bytes 6cfb0094
- 00c1a1ac ["INT_ADD", "register:40f0:8", ["const:c1a1ac:8", "const:4:8"]]
- 00c1a1ac ["CALL", null, ["callee:00c59330:8"]]
+ 00c1a430 ["INT_ADD", "register:40f0:8", ["const:c1a430:8", "const:4:8"]]
+ 00c1a430 ["CALL", null, ["callee:00c59330:8"]]
- 00c1a1ac bytes bdfb0094
+ 00c1a430 bytes c0fb0094
- 00c1a208 ["INT_ADD", "register:40f0:8", ["const:c1a208:8", "const:4:8"]]
- 00c1a208 ["CALL", null, ["callee:00c5c3d0:8"]]
+ 00c1a48c ["INT_ADD", "register:40f0:8", ["const:c1a48c:8", "const:4:8"]]
+ 00c1a48c ["CALL", null, ["callee:00c5c3d0:8"]]
- 00c1a208 bytes ce070194
+ 00c1a48c bytes d1070194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-14e1e7e097efe9afd57527752af1f503"></a>

### [`00c1c07c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1c07c.md) → [`00c1c300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1c300.md) FUN_00c1c300

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c1bd50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1b/00c1bd50.md) · 呼出先 8件 [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c1bfd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1b/00c1bfd4.md) · 呼出先 8件 [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1c16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1c07c.md#insn-00c1c16c) · [`00c1c1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1c07c.md#insn-00c1c1e8) · [`00c1c218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1c07c.md#insn-00c1c218)
- 新版 [`00c1c3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1c300.md#insn-00c1c3f0) · [`00c1c46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1c300.md#insn-00c1c46c) · [`00c1c49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1c300.md#insn-00c1c49c)

~~~diff
- 00c1c16c ["INT_ADD", "register:40f0:8", ["const:c1c16c:8", "const:4:8"]]
- 00c1c16c ["CALL", null, ["callee:00c5bbd0:8"]]
+ 00c1c3f0 ["INT_ADD", "register:40f0:8", ["const:c1c3f0:8", "const:4:8"]]
+ 00c1c3f0 ["CALL", null, ["callee:00c5bbd0:8"]]
- 00c1c16c bytes f5fd0094
+ 00c1c3f0 bytes f8fd0094
- 00c1c1e8 ["INT_ADD", "register:40f0:8", ["const:c1c1e8:8", "const:4:8"]]
- 00c1c1e8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c1c46c ["INT_ADD", "register:40f0:8", ["const:c1c46c:8", "const:4:8"]]
+ 00c1c46c ["CALL", null, ["callee:00c591c0:8"]]
- 00c1c1e8 bytes 52f30094
+ 00c1c46c bytes 55f30094
- 00c1c218 ["INT_ADD", "register:40f0:8", ["const:c1c218:8", "const:4:8"]]
- 00c1c218 ["CALL", null, ["callee:00c59330:8"]]
+ 00c1c49c ["INT_ADD", "register:40f0:8", ["const:c1c49c:8", "const:4:8"]]
+ 00c1c49c ["CALL", null, ["callee:00c59330:8"]]
- 00c1c218 bytes a2f30094
+ 00c1c49c bytes a5f30094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-71a06c82edb363bb3aad4b151084623e"></a>

### [`00c1ca70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1ca70.md) → [`00c1ccf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1ccf4.md) FUN_00c1ccf4

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`00c10708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c10/00c10708.md) [`00c10b98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c10/00c10b98.md) [`00c11e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c11/00c11e3c.md) [`00c122cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c12/00c122cc.md) [`00c1c5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1c5c4.md) · 呼出先 2件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5f7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f7a0.md)
- 新版 呼出元 6件 [`00c1098c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c1098c.md) [`00c10e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c10/00c10e1c.md) [`00c120c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c120c0.md) [`00c12550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c12/00c12550.md) [`00c1c848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1c848.md) · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fa30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1cad4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1ca70.md#insn-00c1cad4) · [`00c1caf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1ca70.md#insn-00c1caf4) · [`00c1cb04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1ca70.md#insn-00c1cb04)
- 新版 [`00c1cd58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1ccf4.md#insn-00c1cd58) · [`00c1cd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1ccf4.md#insn-00c1cd78) · [`00c1cd88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1ccf4.md#insn-00c1cd88)

~~~diff
- 00c1cad4 ["INT_ADD", "register:40f0:8", ["const:c1cad4:8", "const:4:8"]]
- 00c1cad4 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c1cd58 ["INT_ADD", "register:40f0:8", ["const:c1cd58:8", "const:4:8"]]
+ 00c1cd58 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c1cad4 bytes cf0a0194
+ 00c1cd58 bytes d20a0194
- 00c1caf4 ["INT_ADD", "register:40f0:8", ["const:c1caf4:8", "const:4:8"]]
- 00c1caf4 ["CALL", null, ["callee:00c5fa30:8"]]
+ 00c1cd78 ["INT_ADD", "register:40f0:8", ["const:c1cd78:8", "const:4:8"]]
+ 00c1cd78 ["CALL", null, ["callee:00c5fa30:8"]]
- 00c1caf4 bytes 2b0b0194
+ 00c1cd78 bytes 2e0b0194
- 00c1cb04 ["INT_ADD", "register:40f0:8", ["const:c1cb04:8", "const:4:8"]]
- 00c1cb04 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c1cd88 ["INT_ADD", "register:40f0:8", ["const:c1cd88:8", "const:4:8"]]
+ 00c1cd88 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c1cb04 bytes c30a0194
+ 00c1cd88 bytes c60a0194
~~~


<a id="compare-fcb3d45fb0fe9e5f8e61bf4dcf05ca97"></a>

### [`00c1cd50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1cd50.md) → [`00c1cfd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1cfd4.md) _ZNSt6__ndk111__money_putIcE8__formatEPcRS2_S3_jPKcS5_RKNS_5ctypeIcEEbRKNS_10money_base7patternEccRKNS_12basic_stringIcNS_11char_traitsIcEEN

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f790.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5fa20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa20.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1ceec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1cd50.md#insn-00c1ceec) · [`00c1cf48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1cd50.md#insn-00c1cf48) · [`00c1cfac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1c/00c1cd50.md#insn-00c1cfac)
- 新版 [`00c1d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1cfd4.md#insn-00c1d170) · [`00c1d1cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1cfd4.md#insn-00c1d1cc) · [`00c1d230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1c/00c1cfd4.md#insn-00c1d230)

~~~diff
- 00c1ceec ["COPY", "register:0:8", ["register:4040:8"]]
- 00c1ceec ["INT_ADD", "register:40f0:8", ["const:c1ceec:8", "const:4:8"]]
- 00c1ceec ["CALLIND", null, ["register:0:8"]]
+ 00c1d170 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c1d170 ["INT_ADD", "register:40f0:8", ["const:c1d170:8", "const:4:8"]]
+ 00c1d170 ["CALLIND", null, ["register:0:8"]]
- 00c1ceec bytes 00013fd6
+ 00c1d170 bytes 00013fd6
- 00c1cf48 ["INT_ADD", "register:40f0:8", ["const:c1cf48:8", "const:4:8"]]
- 00c1cf48 ["CALL", null, ["callee:00c59270:8"]]
+ 00c1d1cc ["INT_ADD", "register:40f0:8", ["const:c1d1cc:8", "const:4:8"]]
+ 00c1d1cc ["CALL", null, ["callee:00c59270:8"]]
- 00c1cf48 bytes 26f00094
+ 00c1d1cc bytes 29f00094
- 00c1cfac ["COPY", "register:0:8", ["register:4040:8"]]
- 00c1cfac ["INT_ADD", "register:40f0:8", ["const:c1cfac:8", "const:4:8"]]
- 00c1cfac ["CALLIND", null, ["register:0:8"]]
+ 00c1d230 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c1d230 ["INT_ADD", "register:40f0:8", ["const:c1d230:8", "const:4:8"]]
+ 00c1d230 ["CALLIND", null, ["register:0:8"]]
- 00c1cfac bytes 00013fd6
+ 00c1d230 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1abd9f4bf33af737cb3e0278f871cfb8"></a>

### [`00c1dc0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1d/00c1dc0c.md) → [`00c1de90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1d/00c1de90.md) _ZNSt6__ndk111__money_putIwE8__formatEPwRS2_S3_jPKwS5_RKNS_5ctypeIwEEbRKNS_10money_base7patternEwwRKNS_12basic_stringIcNS_11char_traitsIcEEN

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5f7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f7c0.md) · 呼出先 1件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`00c5fa50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa50.md) · 呼出先 1件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1dd18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1d/00c1dc0c.md#insn-00c1dd18) · [`00c1dda0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1d/00c1dc0c.md#insn-00c1dda0) · [`00c1ddf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1d/00c1dc0c.md#insn-00c1ddf8)
- 新版 [`00c1df9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1d/00c1de90.md#insn-00c1df9c) · [`00c1e024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1d/00c1de90.md#insn-00c1e024) · [`00c1e07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1d/00c1de90.md#insn-00c1e07c)

~~~diff
- 00c1dd18 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c1dd18 ["INT_ADD", "register:40f0:8", ["const:c1dd18:8", "const:4:8"]]
- 00c1dd18 ["CALLIND", null, ["register:0:8"]]
+ 00c1df9c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c1df9c ["INT_ADD", "register:40f0:8", ["const:c1df9c:8", "const:4:8"]]
+ 00c1df9c ["CALLIND", null, ["register:0:8"]]
- 00c1dd18 bytes 00013fd6
+ 00c1df9c bytes 00013fd6
- 00c1dda0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00c1dda0 ["INT_ADD", "register:40f0:8", ["const:c1dda0:8", "const:4:8"]]
- 00c1dda0 ["CALLIND", null, ["register:0:8"]]
+ 00c1e024 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00c1e024 ["INT_ADD", "register:40f0:8", ["const:c1e024:8", "const:4:8"]]
+ 00c1e024 ["CALLIND", null, ["register:0:8"]]
- 00c1dda0 bytes 00013fd6
+ 00c1e024 bytes 00013fd6
- 00c1ddf8 ["INT_ADD", "register:40f0:8", ["const:c1ddf8:8", "const:4:8"]]
- 00c1ddf8 ["CALL", null, ["callee:00c59270:8"]]
+ 00c1e07c ["INT_ADD", "register:40f0:8", ["const:c1e07c:8", "const:4:8"]]
+ 00c1e07c ["CALL", null, ["callee:00c59270:8"]]
- 00c1ddf8 bytes 7aec0094
+ 00c1e07c bytes 7dec0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-272748516f9fc3937f0e966d524b5af7"></a>

### [`00c1e4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e4c0.md) → [`00c1e744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e744.md) _ZNSt6__ndk114codecvt_bynameIcc9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f7e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f7e0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fa70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e4c0.md#insn-00c1e4d4)
- 新版 [`00c1e758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e744.md#insn-00c1e758)

~~~diff
- 00c1e4d4 ["INT_ADD", "register:40f0:8", ["const:c1e4d4:8", "const:4:8"]]
- 00c1e4d4 ["CALL", null, ["callee:00c5fa70:8"]]
+ 00c1e758 ["INT_ADD", "register:40f0:8", ["const:c1e758:8", "const:4:8"]]
+ 00c1e758 ["CALL", null, ["callee:00c5fa70:8"]]
- 00c1e4d4 bytes c3040194
+ 00c1e758 bytes c6040194
~~~


<a id="compare-4bc4dbb09720d52417470c4f779c65c7"></a>

### [`00c1e4f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e4f4.md) → [`00c1e778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e778.md) _ZNSt6__ndk114codecvt_bynameIwc9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f7f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fa80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e508`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e4f4.md#insn-00c1e508)
- 新版 [`00c1e78c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e778.md#insn-00c1e78c)

~~~diff
- 00c1e508 ["INT_ADD", "register:40f0:8", ["const:c1e508:8", "const:4:8"]]
- 00c1e508 ["CALL", null, ["callee:00c5fa80:8"]]
+ 00c1e78c ["INT_ADD", "register:40f0:8", ["const:c1e78c:8", "const:4:8"]]
+ 00c1e78c ["CALL", null, ["callee:00c5fa80:8"]]
- 00c1e508 bytes ba040194
+ 00c1e78c bytes bd040194
~~~


<a id="compare-9086945c804a28445b9b17642edcf573"></a>

### [`00c1e528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e528.md) → [`00c1e7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e7ac.md) _ZNSt6__ndk114codecvt_bynameIDsc9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f810.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5faa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5faa0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e53c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e528.md#insn-00c1e53c)
- 新版 [`00c1e7c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e7ac.md#insn-00c1e7c0)

~~~diff
- 00c1e53c ["INT_ADD", "register:40f0:8", ["const:c1e53c:8", "const:4:8"]]
- 00c1e53c ["CALL", null, ["callee:00c5faa0:8"]]
+ 00c1e7c0 ["INT_ADD", "register:40f0:8", ["const:c1e7c0:8", "const:4:8"]]
+ 00c1e7c0 ["CALL", null, ["callee:00c5faa0:8"]]
- 00c1e53c bytes b5040194
+ 00c1e7c0 bytes b8040194
~~~


<a id="compare-1efc5473c96ee0e6e1f6768100e1d4ea"></a>

### [`00c1e55c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e55c.md) → [`00c1e7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e7e0.md) _ZNSt6__ndk114codecvt_bynameIDic9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f830.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fac0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e55c.md#insn-00c1e570)
- 新版 [`00c1e7f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e7e0.md#insn-00c1e7f4)

~~~diff
- 00c1e570 ["INT_ADD", "register:40f0:8", ["const:c1e570:8", "const:4:8"]]
- 00c1e570 ["CALL", null, ["callee:00c5fac0:8"]]
+ 00c1e7f4 ["INT_ADD", "register:40f0:8", ["const:c1e7f4:8", "const:4:8"]]
+ 00c1e7f4 ["CALL", null, ["callee:00c5fac0:8"]]
- 00c1e570 bytes b0040194
+ 00c1e7f4 bytes b3040194
~~~


<a id="compare-934669ac675eafcd8cdebb8d54d107b5"></a>

### [`00c1e590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e590.md) → [`00c1e814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e814.md) _ZNSt6__ndk114codecvt_bynameIDsDu9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f850.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fae0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fae0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e5a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e590.md#insn-00c1e5a4)
- 新版 [`00c1e828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e814.md#insn-00c1e828)

~~~diff
- 00c1e5a4 ["INT_ADD", "register:40f0:8", ["const:c1e5a4:8", "const:4:8"]]
- 00c1e5a4 ["CALL", null, ["callee:00c5fae0:8"]]
+ 00c1e828 ["INT_ADD", "register:40f0:8", ["const:c1e828:8", "const:4:8"]]
+ 00c1e828 ["CALL", null, ["callee:00c5fae0:8"]]
- 00c1e5a4 bytes ab040194
+ 00c1e828 bytes ae040194
~~~


<a id="compare-568d8d043201a80669684c1be2421aa0"></a>

### [`00c1e5c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e5c4.md) → [`00c1e848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e848.md) _ZNSt6__ndk114codecvt_bynameIDiDu9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f870.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fb00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fb00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e5c4.md#insn-00c1e5d8)
- 新版 [`00c1e85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e848.md#insn-00c1e85c)

~~~diff
- 00c1e5d8 ["INT_ADD", "register:40f0:8", ["const:c1e5d8:8", "const:4:8"]]
- 00c1e5d8 ["CALL", null, ["callee:00c5fb00:8"]]
+ 00c1e85c ["INT_ADD", "register:40f0:8", ["const:c1e85c:8", "const:4:8"]]
+ 00c1e85c ["CALL", null, ["callee:00c5fb00:8"]]
- 00c1e5d8 bytes a6040194
+ 00c1e85c bytes a9040194
~~~


<a id="compare-13478db83a2d6be967fb7a68a3d4e4f4"></a>

### [`00c1e5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e5f0.md) → [`00c1e874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e874.md) FUN_00c1e874

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00c229b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c22/00c229b8.md) [`00c23008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c23/00c23008.md) · 呼出先 2件 [`0043be80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043be80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) · 呼出先 2件 [`0043be90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043be90.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c1e6e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c1e/00c1e5f0.md#insn-00c1e6e0)
- 新版 [`00c1e964`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c1e/00c1e874.md#insn-00c1e964)

~~~diff
- 00c1e6e0 ["INT_ADD", "register:40f0:8", ["const:c1e6e0:8", "const:4:8"]]
- 00c1e6e0 ["CALL", null, ["callee:00c59380:8"]]
+ 00c1e964 ["INT_ADD", "register:40f0:8", ["const:c1e964:8", "const:4:8"]]
+ 00c1e964 ["CALL", null, ["callee:00c59380:8"]]
- 00c1e6e0 bytes 84ea0094
+ 00c1e964 bytes 87ea0094
~~~


<a id="compare-0e4b36c86bce8e32029111d1470cc4cf"></a>

### [`00c25d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c25/00c25d0c.md) → [`00c25f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25f90.md) FUN_00c25f90

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c25c38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c25/00c25c38.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c25ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25ebc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c25d20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c25/00c25d0c.md#insn-00c25d20)
- 新版 [`00c25fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c25/00c25f90.md#insn-00c25fa4)

~~~diff
- 00c25d20 ["INT_ADD", "register:40f0:8", ["const:c25d20:8", "const:4:8"]]
- 00c25d20 ["CALL", null, ["callee:00c25ebc:8"]]
+ 00c25fa4 ["INT_ADD", "register:40f0:8", ["const:c25fa4:8", "const:4:8"]]
+ 00c25fa4 ["CALL", null, ["callee:00c25ebc:8"]]
- 00c25d20 bytes c6ffff97
+ 00c25fa4 bytes c6ffff97
~~~


<a id="compare-b1f455464c26f8ff73f06ee2049e1169"></a>

### [`00c260c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c260c4.md) → [`00c26348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26348.md) _ZNSt6__ndk16localeC1ERKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c2051c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c20/00c2051c.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c207a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c20/00c207a0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c260e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c260c4.md#insn-00c260e4) · [`00c260f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c260c4.md#insn-00c260f4) · [`00c26104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c260c4.md#insn-00c26104)
- 新版 [`00c26368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26348.md#insn-00c26368) · [`00c26378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26348.md#insn-00c26378) · [`00c26388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26348.md#insn-00c26388)

~~~diff
- 00c260e4 ["INT_ADD", "register:40f0:8", ["const:c260e4:8", "const:4:8"]]
- 00c260e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c26368 ["INT_ADD", "register:40f0:8", ["const:c26368:8", "const:4:8"]]
+ 00c26368 ["CALL", null, ["callee:00c591c0:8"]]
- 00c260e4 bytes 93cb0094
+ 00c26368 bytes 96cb0094
- 00c260f4 ["INT_ADD", "register:40f0:8", ["const:c260f4:8", "const:4:8"]]
- 00c260f4 ["CALL", null, ["callee:00c207a0:8"]]
+ 00c26378 ["INT_ADD", "register:40f0:8", ["const:c26378:8", "const:4:8"]]
+ 00c26378 ["CALL", null, ["callee:00c207a0:8"]]
- 00c260f4 bytes 0ae9ff97
+ 00c26378 bytes 0ae9ff97
- 00c26104 ["INT_ADD", "register:40f0:8", ["const:c26104:8", "const:4:8"]]
- 00c26104 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00c26388 ["INT_ADD", "register:40f0:8", ["const:c26388:8", "const:4:8"]]
+ 00c26388 ["CALL", null, ["callee:00c54ff0:8"]]
- 00c26104 bytes 17bb0094
+ 00c26388 bytes 1abb0094
~~~


<a id="compare-ed4b8a546f9702cbc73d665b91685375"></a>

### [`00c26280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26280.md) → [`00c26504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26504.md) _ZNSt6__ndk16localeC1ERKS0_RKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c229b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c22/00c229b8.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c22c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c22/00c22c3c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c262a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26280.md#insn-00c262a8) · [`00c262bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26280.md#insn-00c262bc) · [`00c262cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26280.md#insn-00c262cc)
- 新版 [`00c2652c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26504.md#insn-00c2652c) · [`00c26540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26504.md#insn-00c26540) · [`00c26550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26504.md#insn-00c26550)

~~~diff
- 00c262a8 ["INT_ADD", "register:40f0:8", ["const:c262a8:8", "const:4:8"]]
- 00c262a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c2652c ["INT_ADD", "register:40f0:8", ["const:c2652c:8", "const:4:8"]]
+ 00c2652c ["CALL", null, ["callee:00c591c0:8"]]
- 00c262a8 bytes 22cb0094
+ 00c2652c bytes 25cb0094
- 00c262bc ["INT_ADD", "register:40f0:8", ["const:c262bc:8", "const:4:8"]]
- 00c262bc ["CALL", null, ["callee:00c22c3c:8"]]
+ 00c26540 ["INT_ADD", "register:40f0:8", ["const:c26540:8", "const:4:8"]]
+ 00c26540 ["CALL", null, ["callee:00c22c3c:8"]]
- 00c262bc bytes bff1ff97
+ 00c26540 bytes bff1ff97
- 00c262cc ["INT_ADD", "register:40f0:8", ["const:c262cc:8", "const:4:8"]]
- 00c262cc ["CALL", null, ["callee:00c54ff0:8"]]
+ 00c26550 ["INT_ADD", "register:40f0:8", ["const:c26550:8", "const:4:8"]]
+ 00c26550 ["CALL", null, ["callee:00c54ff0:8"]]
- 00c262cc bytes a5ba0094
+ 00c26550 bytes a8ba0094
~~~


<a id="compare-057b4344af1748cf7ad4510c3253792f"></a>

### [`00c262f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c262f8.md) → [`00c2657c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c2657c.md) _ZNSt6__ndk16localeC1ERKS0_S2_i

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c23008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c23/00c23008.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c2328c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c23/00c2328c.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c262f8.md#insn-00c26320) · [`00c26334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c262f8.md#insn-00c26334) · [`00c26344`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c262f8.md#insn-00c26344)
- 新版 [`00c265a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c2657c.md#insn-00c265a4) · [`00c265b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c2657c.md#insn-00c265b8) · [`00c265c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c2657c.md#insn-00c265c8)

~~~diff
- 00c26320 ["INT_ADD", "register:40f0:8", ["const:c26320:8", "const:4:8"]]
- 00c26320 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c265a4 ["INT_ADD", "register:40f0:8", ["const:c265a4:8", "const:4:8"]]
+ 00c265a4 ["CALL", null, ["callee:00c591c0:8"]]
- 00c26320 bytes 04cb0094
+ 00c265a4 bytes 07cb0094
- 00c26334 ["INT_ADD", "register:40f0:8", ["const:c26334:8", "const:4:8"]]
- 00c26334 ["CALL", null, ["callee:00c2328c:8"]]
+ 00c265b8 ["INT_ADD", "register:40f0:8", ["const:c265b8:8", "const:4:8"]]
+ 00c265b8 ["CALL", null, ["callee:00c2328c:8"]]
- 00c26334 bytes 35f3ff97
+ 00c265b8 bytes 35f3ff97
- 00c26344 ["INT_ADD", "register:40f0:8", ["const:c26344:8", "const:4:8"]]
- 00c26344 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00c265c8 ["INT_ADD", "register:40f0:8", ["const:c265c8:8", "const:4:8"]]
+ 00c265c8 ["CALL", null, ["callee:00c54ff0:8"]]
- 00c26344 bytes 87ba0094
+ 00c265c8 bytes 8aba0094
~~~


<a id="compare-908b28bdb4eb982b73fe9b1ecec753bd"></a>

### [`00c267c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c267c0.md) → [`00c26a44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26a44.md) _ZNKSt6__ndk16localeeqERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2686c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c267c0.md#insn-00c2686c)
- 新版 [`00c26af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26a44.md#insn-00c26af0)

~~~diff
- 00c2686c ["INT_ADD", "register:40f0:8", ["const:c2686c:8", "const:4:8"]]
- 00c2686c ["CALL", null, ["callee:00c59380:8"]]
+ 00c26af0 ["INT_ADD", "register:40f0:8", ["const:c26af0:8", "const:4:8"]]
+ 00c26af0 ["CALL", null, ["callee:00c59380:8"]]
- 00c2686c bytes 21ca0094
+ 00c26af0 bytes 24ca0094
~~~


<a id="compare-8a0ed6d85a1895602e6d58c8143935fe"></a>

### [`00c268b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c268b0.md) → [`00c26b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b34.md) _ZNSt6__ndk16locale5facetD0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f9b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f9b0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c268c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c268b0.md#insn-00c268c4)
- 新版 [`00c26b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b34.md#insn-00c26b48)

~~~diff
- 00c268c4 ["INT_ADD", "register:40f0:8", ["const:c268c4:8", "const:4:8"]]
- 00c268c4 ["CALL", null, ["callee:00c5fc40:8"]]
+ 00c26b48 ["INT_ADD", "register:40f0:8", ["const:c26b48:8", "const:4:8"]]
+ 00c26b48 ["CALL", null, ["callee:00c5fc40:8"]]
- 00c268c4 bytes 3be40094
+ 00c26b48 bytes 3ee40094
~~~


<a id="compare-ef94af8f5a557f563c3b51eadd403758"></a>

### [`00c269c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md) → [`00c26c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md) FUN_00c26c48

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 13件 [`00c268ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c268ec.md) [`00c26f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26f30.md) [`00c28228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28228.md) [`00c287a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c287a0.md) [`00c2933c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c2933c.md) · 呼出先 2件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md)
- 新版 呼出元 13件 [`00c26b70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26b70.md) [`00c271b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c271b4.md) [`00c284ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c284ac.md) [`00c28a24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28a24.md) [`00c295c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c295c0.md) · 呼出先 2件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c269e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md#insn-00c269e4) · [`00c269f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c269c4.md#insn-00c269f8)
- 新版 [`00c26c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md#insn-00c26c68) · [`00c26c7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26c48.md#insn-00c26c7c)

~~~diff
- 00c269e4 ["INT_ADD", "register:40f0:8", ["const:c269e4:8", "const:4:8"]]
- 00c269e4 ["CALL", null, ["callee:00c59310:8"]]
+ 00c26c68 ["INT_ADD", "register:40f0:8", ["const:c26c68:8", "const:4:8"]]
+ 00c26c68 ["CALL", null, ["callee:00c59310:8"]]
- 00c269e4 bytes a7c90094
+ 00c26c68 bytes aac90094
- 00c269f8 ["INT_ADD", "register:40f0:8", ["const:c269f8:8", "const:4:8"]]
- 00c269f8 ["CALL", null, ["callee:00c5a300:8"]]
+ 00c26c7c ["INT_ADD", "register:40f0:8", ["const:c26c7c:8", "const:4:8"]]
+ 00c26c7c ["CALL", null, ["callee:00c5a300:8"]]
- 00c269f8 bytes 9ecd0094
+ 00c26c7c bytes a1cd0094
~~~


<a id="compare-84d7d02d83703eb217d3c6c050385acf"></a>

### [`00c26b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26b30.md) → [`00c26db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26db4.md) _ZNSt6__ndk114collate_bynameIcED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f9c0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26b30.md#insn-00c26b44)
- 新版 [`00c26dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26db4.md#insn-00c26dc8)

~~~diff
- 00c26b44 ["INT_ADD", "register:40f0:8", ["const:c26b44:8", "const:4:8"]]
- 00c26b44 ["CALL", null, ["callee:00c5fc50:8"]]
+ 00c26dc8 ["INT_ADD", "register:40f0:8", ["const:c26dc8:8", "const:4:8"]]
+ 00c26dc8 ["CALL", null, ["callee:00c5fc50:8"]]
- 00c26b44 bytes 9fe30094
+ 00c26dc8 bytes a2e30094
~~~


<a id="compare-f69b7cf7417b53e48f05f6b4f49e2a09"></a>

### [`00c26b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26b5c.md) → [`00c26de0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26de0.md) _ZNKSt6__ndk114collate_bynameIcE10do_compareEPKcS3_S3_S3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5f9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f9d0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5fc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26bdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26b5c.md#insn-00c26bdc) · [`00c26c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26b5c.md#insn-00c26c04) · [`00c26c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26b5c.md#insn-00c26c48)
- 新版 [`00c26e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26de0.md#insn-00c26e60) · [`00c26e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26de0.md#insn-00c26e88) · [`00c26ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26de0.md#insn-00c26ecc)

~~~diff
- 00c26bdc ["INT_ADD", "register:40f0:8", ["const:c26bdc:8", "const:4:8"]]
- 00c26bdc ["CALL", null, ["callee:00c591c0:8"]]
+ 00c26e60 ["INT_ADD", "register:40f0:8", ["const:c26e60:8", "const:4:8"]]
+ 00c26e60 ["CALL", null, ["callee:00c591c0:8"]]
- 00c26bdc bytes d5c80094
+ 00c26e60 bytes d8c80094
- 00c26c04 ["INT_ADD", "register:40f0:8", ["const:c26c04:8", "const:4:8"]]
- 00c26c04 ["CALL", null, ["callee:00c59330:8"]]
+ 00c26e88 ["INT_ADD", "register:40f0:8", ["const:c26e88:8", "const:4:8"]]
+ 00c26e88 ["CALL", null, ["callee:00c59330:8"]]
- 00c26c04 bytes 27c90094
+ 00c26e88 bytes 2ac90094
- 00c26c48 ["INT_ADD", "register:40f0:8", ["const:c26c48:8", "const:4:8"]]
- 00c26c48 ["CALL", null, ["callee:00c59330:8"]]
+ 00c26ecc ["INT_ADD", "register:40f0:8", ["const:c26ecc:8", "const:4:8"]]
+ 00c26ecc ["CALL", null, ["callee:00c59330:8"]]
- 00c26c48 bytes 16c90094
+ 00c26ecc bytes 19c90094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-78084c7bf90c44ba35ef04d0b3bfdd1c"></a>

### [`00c26d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26d34.md) → [`00c26fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26fb8.md) _ZNKSt6__ndk114collate_bynameIcE12do_transformEPKcS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`0043bac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bac4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 0件  · 呼出先 6件 [`0043bad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bad4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c26dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26d34.md#insn-00c26dac) · [`00c26dd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26d34.md#insn-00c26dd4) · [`00c26e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c26/00c26d34.md#insn-00c26e00)
- 新版 [`00c27030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26fb8.md#insn-00c27030) · [`00c27058`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26fb8.md#insn-00c27058) · [`00c27084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c26/00c26fb8.md#insn-00c27084)

~~~diff
- 00c26dac ["INT_ADD", "register:40f0:8", ["const:c26dac:8", "const:4:8"]]
- 00c26dac ["CALL", null, ["callee:00c591c0:8"]]
+ 00c27030 ["INT_ADD", "register:40f0:8", ["const:c27030:8", "const:4:8"]]
+ 00c27030 ["CALL", null, ["callee:00c591c0:8"]]
- 00c26dac bytes 61c80094
+ 00c27030 bytes 64c80094
- 00c26dd4 ["INT_ADD", "register:40f0:8", ["const:c26dd4:8", "const:4:8"]]
- 00c26dd4 ["CALL", null, ["callee:00c59330:8"]]
+ 00c27058 ["INT_ADD", "register:40f0:8", ["const:c27058:8", "const:4:8"]]
+ 00c27058 ["CALL", null, ["callee:00c59330:8"]]
- 00c26dd4 bytes b3c80094
+ 00c27058 bytes b6c80094
- 00c26e00 ["INT_ADD", "register:40f0:8", ["const:c26e00:8", "const:4:8"]]
- 00c26e00 ["CALL", null, ["callee:00c5fc70:8"]]
+ 00c27084 ["INT_ADD", "register:40f0:8", ["const:c27084:8", "const:4:8"]]
+ 00c27084 ["CALL", null, ["callee:00c5fc70:8"]]
- 00c26e00 bytes f8e20094
+ 00c27084 bytes fbe20094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-07c4191e831bb554006f541a9be68080"></a>

### [`00c27110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27110.md) → [`00c27394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27394.md) _ZNSt6__ndk114collate_bynameIwED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5f9f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f9f0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fc80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fc80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c27124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27110.md#insn-00c27124)
- 新版 [`00c273a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27394.md#insn-00c273a8)

~~~diff
- 00c27124 ["INT_ADD", "register:40f0:8", ["const:c27124:8", "const:4:8"]]
- 00c27124 ["CALL", null, ["callee:00c5fc80:8"]]
+ 00c273a8 ["INT_ADD", "register:40f0:8", ["const:c273a8:8", "const:4:8"]]
+ 00c273a8 ["CALL", null, ["callee:00c5fc80:8"]]
- 00c27124 bytes 33e20094
+ 00c273a8 bytes 36e20094
~~~


<a id="compare-768e5f3bef154350c97251840e45dd93"></a>

### [`00c2713c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c2713c.md) → [`00c273c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c273c0.md) _ZNKSt6__ndk114collate_bynameIwE10do_compareEPKwS3_S3_S3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c271d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c2713c.md#insn-00c271d0) · [`00c27204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c2713c.md#insn-00c27204) · [`00c2725c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c2713c.md#insn-00c2725c)
- 新版 [`00c27454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c273c0.md#insn-00c27454) · [`00c27488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c273c0.md#insn-00c27488) · [`00c274e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c273c0.md#insn-00c274e0)

~~~diff
- 00c271d0 ["INT_ADD", "register:40f0:8", ["const:c271d0:8", "const:4:8"]]
- 00c271d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c27454 ["INT_ADD", "register:40f0:8", ["const:c27454:8", "const:4:8"]]
+ 00c27454 ["CALL", null, ["callee:00c591c0:8"]]
- 00c271d0 bytes 58c70094
+ 00c27454 bytes 5bc70094
- 00c27204 ["INT_ADD", "register:40f0:8", ["const:c27204:8", "const:4:8"]]
- 00c27204 ["CALL", null, ["callee:00c59330:8"]]
+ 00c27488 ["INT_ADD", "register:40f0:8", ["const:c27488:8", "const:4:8"]]
+ 00c27488 ["CALL", null, ["callee:00c59330:8"]]
- 00c27204 bytes a7c70094
+ 00c27488 bytes aac70094
- 00c2725c ["INT_ADD", "register:40f0:8", ["const:c2725c:8", "const:4:8"]]
- 00c2725c ["CALL", null, ["callee:00c59330:8"]]
+ 00c274e0 ["INT_ADD", "register:40f0:8", ["const:c274e0:8", "const:4:8"]]
+ 00c274e0 ["CALL", null, ["callee:00c59330:8"]]
- 00c2725c bytes 91c70094
+ 00c274e0 bytes 94c70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2682f1e4de9372315fe7a21cd9008606"></a>

### [`00c27354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27354.md) → [`00c275d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c275d8.md) _ZNKSt6__ndk114collate_bynameIwE12do_transformEPKwS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 7件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`006d7aa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006d7/006d7aa8.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 7件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`006d7ab4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006d7/006d7ab4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c273e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27354.md#insn-00c273e0) · [`00c27414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27354.md#insn-00c27414) · [`00c27444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27354.md#insn-00c27444)
- 新版 [`00c27664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c275d8.md#insn-00c27664) · [`00c27698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c275d8.md#insn-00c27698) · [`00c276c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c275d8.md#insn-00c276c8)

~~~diff
- 00c273e0 ["INT_ADD", "register:40f0:8", ["const:c273e0:8", "const:4:8"]]
- 00c273e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00c27664 ["INT_ADD", "register:40f0:8", ["const:c27664:8", "const:4:8"]]
+ 00c27664 ["CALL", null, ["callee:00c591c0:8"]]
- 00c273e0 bytes d4c60094
+ 00c27664 bytes d7c60094
- 00c27414 ["INT_ADD", "register:40f0:8", ["const:c27414:8", "const:4:8"]]
- 00c27414 ["CALL", null, ["callee:00c59330:8"]]
+ 00c27698 ["INT_ADD", "register:40f0:8", ["const:c27698:8", "const:4:8"]]
+ 00c27698 ["CALL", null, ["callee:00c59330:8"]]
- 00c27414 bytes 23c70094
+ 00c27698 bytes 26c70094
- 00c27444 ["INT_ADD", "register:40f0:8", ["const:c27444:8", "const:4:8"]]
- 00c27444 ["CALL", null, ["callee:00c5fca0:8"]]
+ 00c276c8 ["INT_ADD", "register:40f0:8", ["const:c276c8:8", "const:4:8"]]
+ 00c276c8 ["CALL", null, ["callee:00c5fca0:8"]]
- 00c27444 bytes 73e10094
+ 00c276c8 bytes 76e10094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2923dca35e4dcb0c430d272a73822e01"></a>

### [`00c27588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27588.md) → [`00c2780c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2780c.md) _ZNSt6__ndk15ctypeIwED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fa20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fcb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2759c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27588.md#insn-00c2759c)
- 新版 [`00c27820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c2780c.md#insn-00c27820)

~~~diff
- 00c2759c ["INT_ADD", "register:40f0:8", ["const:c2759c:8", "const:4:8"]]
- 00c2759c ["CALL", null, ["callee:00c5fcb0:8"]]
+ 00c27820 ["INT_ADD", "register:40f0:8", ["const:c27820:8", "const:4:8"]]
+ 00c27820 ["CALL", null, ["callee:00c5fcb0:8"]]
- 00c2759c bytes 21e10094
+ 00c27820 bytes 24e10094
~~~


<a id="compare-3e6ee4af4cd2c1e9103c4e612607246e"></a>

### [`00c27d24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27d24.md) → [`00c27fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fa8.md) _ZNSt6__ndk15ctypeIcED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fa50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fce0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c27d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c27/00c27d24.md#insn-00c27d38)
- 新版 [`00c27fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c27/00c27fa8.md#insn-00c27fbc)

~~~diff
- 00c27d38 ["INT_ADD", "register:40f0:8", ["const:c27d38:8", "const:4:8"]]
- 00c27d38 ["CALL", null, ["callee:00c5fce0:8"]]
+ 00c27fbc ["INT_ADD", "register:40f0:8", ["const:c27fbc:8", "const:4:8"]]
+ 00c27fbc ["CALL", null, ["callee:00c5fce0:8"]]
- 00c27d38 bytes 46df0094
+ 00c27fbc bytes 49df0094
~~~


<a id="compare-fd608c7c7a1b27d3d81afbd28324ad71"></a>

### [`00c283e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c283e4.md) → [`00c28668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28668.md) _ZNSt6__ndk112ctype_bynameIcED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fa80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c283f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c283e4.md#insn-00c283f8)
- 新版 [`00c2867c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28668.md#insn-00c2867c)

~~~diff
- 00c283f8 ["INT_ADD", "register:40f0:8", ["const:c283f8:8", "const:4:8"]]
- 00c283f8 ["CALL", null, ["callee:00c5fd10:8"]]
+ 00c2867c ["INT_ADD", "register:40f0:8", ["const:c2867c:8", "const:4:8"]]
+ 00c2867c ["CALL", null, ["callee:00c5fd10:8"]]
- 00c283f8 bytes a2dd0094
+ 00c2867c bytes a5dd0094
~~~


<a id="compare-2ed69e714a38b14be4bd6ddb26205692"></a>

### [`00c2893c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c2893c.md) → [`00c28bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bc0.md) _ZNSt6__ndk112ctype_bynameIwED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fac0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c2893c.md#insn-00c28950)
- 新版 [`00c28bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bc0.md#insn-00c28bd4)

~~~diff
- 00c28950 ["INT_ADD", "register:40f0:8", ["const:c28950:8", "const:4:8"]]
- 00c28950 ["CALL", null, ["callee:00c5fd50:8"]]
+ 00c28bd4 ["INT_ADD", "register:40f0:8", ["const:c28bd4:8", "const:4:8"]]
+ 00c28bd4 ["CALL", null, ["callee:00c5fd50:8"]]
- 00c28950 bytes 5cdc0094
+ 00c28bd4 bytes 5fdc0094
~~~


<a id="compare-9113ec10aef464954dcf6c068f69cbdb"></a>

### [`00c28968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28968.md) → [`00c28bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bec.md) _ZNKSt6__ndk112ctype_bynameIwE5do_isEmw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`00c5fa30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa30.md) [`00c5fad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fad0.md) [`00c5fae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fae0.md) [`00c5faf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5faf0.md) [`00c5fb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb00.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00c5fcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcc0.md) [`00c5fd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd60.md) [`00c5fd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd70.md) [`00c5fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd80.md) [`00c5fd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c289a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28968.md#insn-00c289a0) · [`00c289b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28968.md#insn-00c289b8) · [`00c289ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28968.md#insn-00c289ec)
- 新版 [`00c28c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bec.md#insn-00c28c24) · [`00c28c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bec.md#insn-00c28c3c) · [`00c28c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28bec.md#insn-00c28c70)

~~~diff
- 00c289a0 ["INT_ADD", "register:40f0:8", ["const:c289a0:8", "const:4:8"]]
- 00c289a0 ["CALL", null, ["callee:00c5fd60:8"]]
+ 00c28c24 ["INT_ADD", "register:40f0:8", ["const:c28c24:8", "const:4:8"]]
+ 00c28c24 ["CALL", null, ["callee:00c5fd60:8"]]
- 00c289a0 bytes 4cdc0094
+ 00c28c24 bytes 4fdc0094
- 00c289b8 ["INT_ADD", "register:40f0:8", ["const:c289b8:8", "const:4:8"]]
- 00c289b8 ["CALL", null, ["callee:00c5fd70:8"]]
+ 00c28c3c ["INT_ADD", "register:40f0:8", ["const:c28c3c:8", "const:4:8"]]
+ 00c28c3c ["CALL", null, ["callee:00c5fd70:8"]]
- 00c289b8 bytes 4adc0094
+ 00c28c3c bytes 4ddc0094
- 00c289ec ["INT_ADD", "register:40f0:8", ["const:c289ec:8", "const:4:8"]]
- 00c289ec ["CALL", null, ["callee:00c5fd80:8"]]
+ 00c28c70 ["INT_ADD", "register:40f0:8", ["const:c28c70:8", "const:4:8"]]
+ 00c28c70 ["CALL", null, ["callee:00c5fd80:8"]]
- 00c289ec bytes 41dc0094
+ 00c28c70 bytes 44dc0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ef10c19cdc9d41b2ad36e06e97b3ae33"></a>

### [`00c28abc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28abc.md) → [`00c28d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28d40.md) _ZNKSt6__ndk112ctype_bynameIwE5do_isEPKwS3_Pm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`00c5fa30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa30.md) [`00c5fad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fad0.md) [`00c5fae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fae0.md) [`00c5faf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5faf0.md) [`00c5fb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb00.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00c5fcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcc0.md) [`00c5fd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd60.md) [`00c5fd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd70.md) [`00c5fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd80.md) [`00c5fd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28abc.md#insn-00c28b28) · [`00c28b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28abc.md#insn-00c28b44) · [`00c28b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28abc.md#insn-00c28b60)
- 新版 [`00c28dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28d40.md#insn-00c28dac) · [`00c28dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28d40.md#insn-00c28dc8) · [`00c28de4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28d40.md#insn-00c28de4)

~~~diff
- 00c28b28 ["INT_ADD", "register:40f0:8", ["const:c28b28:8", "const:4:8"]]
- 00c28b28 ["CALL", null, ["callee:00c5fd60:8"]]
+ 00c28dac ["INT_ADD", "register:40f0:8", ["const:c28dac:8", "const:4:8"]]
+ 00c28dac ["CALL", null, ["callee:00c5fd60:8"]]
- 00c28b28 bytes eadb0094
+ 00c28dac bytes eddb0094
- 00c28b44 ["INT_ADD", "register:40f0:8", ["const:c28b44:8", "const:4:8"]]
- 00c28b44 ["CALL", null, ["callee:00c5fd70:8"]]
+ 00c28dc8 ["INT_ADD", "register:40f0:8", ["const:c28dc8:8", "const:4:8"]]
+ 00c28dc8 ["CALL", null, ["callee:00c5fd70:8"]]
- 00c28b44 bytes e7db0094
+ 00c28dc8 bytes eadb0094
- 00c28b60 ["INT_ADD", "register:40f0:8", ["const:c28b60:8", "const:4:8"]]
- 00c28b60 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c28de4 ["INT_ADD", "register:40f0:8", ["const:c28de4:8", "const:4:8"]]
+ 00c28de4 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c28b60 bytes e8db0094
+ 00c28de4 bytes ebdb0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93cc5d7671377702d441769a348ad19e"></a>

### [`00c28c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28c58.md) → [`00c28edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28edc.md) _ZNKSt6__ndk112ctype_bynameIwE10do_scan_isEmPKwS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`00c5fa30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa30.md) [`00c5fad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fad0.md) [`00c5fae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fae0.md) [`00c5faf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5faf0.md) [`00c5fb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb00.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00c5fcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcc0.md) [`00c5fd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd60.md) [`00c5fd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd70.md) [`00c5fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd80.md) [`00c5fd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28c58.md#insn-00c28ca8) · [`00c28cbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28c58.md#insn-00c28cbc) · [`00c28cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28c58.md#insn-00c28cd0)
- 新版 [`00c28f2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28edc.md#insn-00c28f2c) · [`00c28f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28edc.md#insn-00c28f40) · [`00c28f54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c28/00c28edc.md#insn-00c28f54)

~~~diff
- 00c28ca8 ["INT_ADD", "register:40f0:8", ["const:c28ca8:8", "const:4:8"]]
- 00c28ca8 ["CALL", null, ["callee:00c5fd60:8"]]
+ 00c28f2c ["INT_ADD", "register:40f0:8", ["const:c28f2c:8", "const:4:8"]]
+ 00c28f2c ["CALL", null, ["callee:00c5fd60:8"]]
- 00c28ca8 bytes 8adb0094
+ 00c28f2c bytes 8ddb0094
- 00c28cbc ["INT_ADD", "register:40f0:8", ["const:c28cbc:8", "const:4:8"]]
- 00c28cbc ["CALL", null, ["callee:00c5fd70:8"]]
+ 00c28f40 ["INT_ADD", "register:40f0:8", ["const:c28f40:8", "const:4:8"]]
+ 00c28f40 ["CALL", null, ["callee:00c5fd70:8"]]
- 00c28cbc bytes 89db0094
+ 00c28f40 bytes 8cdb0094
- 00c28cd0 ["INT_ADD", "register:40f0:8", ["const:c28cd0:8", "const:4:8"]]
- 00c28cd0 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c28f54 ["INT_ADD", "register:40f0:8", ["const:c28f54:8", "const:4:8"]]
+ 00c28f54 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c28cd0 bytes 8cdb0094
+ 00c28f54 bytes 8fdb0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d792c3fb1731864de18102fcee68af8"></a>

### [`00c28d88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28d88.md) → [`00c2900c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2900c.md) _ZNKSt6__ndk112ctype_bynameIwE11do_scan_notEmPKwS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`00c5fa30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fa30.md) [`00c5fad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fad0.md) [`00c5fae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fae0.md) [`00c5faf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5faf0.md) [`00c5fb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb00.md)
- 新版 呼出元 0件  · 呼出先 10件 [`00c5fcc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fcc0.md) [`00c5fd60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd60.md) [`00c5fd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd70.md) [`00c5fd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd80.md) [`00c5fd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fd90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28d88.md#insn-00c28dc4) · [`00c28dec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28d88.md#insn-00c28dec) · [`00c28e00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28d88.md#insn-00c28e00)
- 新版 [`00c29048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2900c.md#insn-00c29048) · [`00c29070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2900c.md#insn-00c29070) · [`00c29084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2900c.md#insn-00c29084)

~~~diff
- 00c28dc4 ["INT_ADD", "register:40f0:8", ["const:c28dc4:8", "const:4:8"]]
- 00c28dc4 ["CALL", null, ["callee:00c5fd60:8"]]
+ 00c29048 ["INT_ADD", "register:40f0:8", ["const:c29048:8", "const:4:8"]]
+ 00c29048 ["CALL", null, ["callee:00c5fd60:8"]]
- 00c28dc4 bytes 43db0094
+ 00c29048 bytes 46db0094
- 00c28dec ["INT_ADD", "register:40f0:8", ["const:c28dec:8", "const:4:8"]]
- 00c28dec ["CALL", null, ["callee:00c5fd70:8"]]
+ 00c29070 ["INT_ADD", "register:40f0:8", ["const:c29070:8", "const:4:8"]]
+ 00c29070 ["CALL", null, ["callee:00c5fd70:8"]]
- 00c28dec bytes 3ddb0094
+ 00c29070 bytes 40db0094
- 00c28e00 ["INT_ADD", "register:40f0:8", ["const:c28e00:8", "const:4:8"]]
- 00c28e00 ["CALL", null, ["callee:00c5fd90:8"]]
+ 00c29084 ["INT_ADD", "register:40f0:8", ["const:c29084:8", "const:4:8"]]
+ 00c29084 ["CALL", null, ["callee:00c5fd90:8"]]
- 00c28e00 bytes 40db0094
+ 00c29084 bytes 43db0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-79d4925a823557d0fb2c8a5defad9b88"></a>

### [`00c28ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28ecc.md) → [`00c29150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29150.md) _ZNKSt6__ndk112ctype_bynameIwE10do_toupperEPwPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5fb60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb60.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fdf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fdf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28ecc.md#insn-00c28efc)
- 新版 [`00c29180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29150.md#insn-00c29180)

~~~diff
- 00c28efc ["INT_ADD", "register:40f0:8", ["const:c28efc:8", "const:4:8"]]
- 00c28efc ["CALL", null, ["callee:00c5fdf0:8"]]
+ 00c29180 ["INT_ADD", "register:40f0:8", ["const:c29180:8", "const:4:8"]]
+ 00c29180 ["CALL", null, ["callee:00c5fdf0:8"]]
- 00c28efc bytes 19db0094
+ 00c29180 bytes 1cdb0094
~~~


<a id="compare-4a96baeab0220a2b95bf87593491c1ae"></a>

### [`00c28f3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28f3c.md) → [`00c291c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c291c0.md) _ZNKSt6__ndk112ctype_bynameIwE10do_tolowerEPwPKw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5fb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb70.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5fe00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28f3c.md#insn-00c28f6c)
- 新版 [`00c291f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c291c0.md#insn-00c291f0)

~~~diff
- 00c28f6c ["INT_ADD", "register:40f0:8", ["const:c28f6c:8", "const:4:8"]]
- 00c28f6c ["CALL", null, ["callee:00c5fe00:8"]]
+ 00c291f0 ["INT_ADD", "register:40f0:8", ["const:c291f0:8", "const:4:8"]]
+ 00c291f0 ["CALL", null, ["callee:00c5fe00:8"]]
- 00c28f6c bytes 01db0094
+ 00c291f0 bytes 04db0094
~~~


<a id="compare-f4d90ef434c24fe698bf1a1ffd21cc28"></a>

### [`00c28f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28f98.md) → [`00c2921c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2921c.md) _ZNKSt6__ndk112ctype_bynameIwE8do_widenEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c28fb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28f98.md#insn-00c28fb4) · [`00c28fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28f98.md#insn-00c28fc4) · [`00c28fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c28/00c28f98.md#insn-00c28fd4)
- 新版 [`00c29238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2921c.md#insn-00c29238) · [`00c29248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2921c.md#insn-00c29248) · [`00c29258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2921c.md#insn-00c29258)

~~~diff
- 00c28fb4 ["INT_ADD", "register:40f0:8", ["const:c28fb4:8", "const:4:8"]]
- 00c28fb4 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29238 ["INT_ADD", "register:40f0:8", ["const:c29238:8", "const:4:8"]]
+ 00c29238 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c28fb4 bytes 97d90094
+ 00c29238 bytes 9ad90094
- 00c28fc4 ["INT_ADD", "register:40f0:8", ["const:c28fc4:8", "const:4:8"]]
- 00c28fc4 ["CALL", null, ["callee:00c5fe10:8"]]
+ 00c29248 ["INT_ADD", "register:40f0:8", ["const:c29248:8", "const:4:8"]]
+ 00c29248 ["CALL", null, ["callee:00c5fe10:8"]]
- 00c28fc4 bytes efda0094
+ 00c29248 bytes f2da0094
- 00c28fd4 ["INT_ADD", "register:40f0:8", ["const:c28fd4:8", "const:4:8"]]
- 00c28fd4 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29258 ["INT_ADD", "register:40f0:8", ["const:c29258:8", "const:4:8"]]
+ 00c29258 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c28fd4 bytes 8fd90094
+ 00c29258 bytes 92d90094
~~~


<a id="compare-f95d3e32083e2290fd41dd44b01d43b6"></a>

### [`00c29008`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29008.md) → [`00c2928c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2928c.md) _ZNKSt6__ndk112ctype_bynameIwE8do_widenEPKcS3_Pw

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fb80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb80.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29008.md#insn-00c29058) · [`00c29068`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29008.md#insn-00c29068) · [`00c29078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29008.md#insn-00c29078)
- 新版 [`00c292dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2928c.md#insn-00c292dc) · [`00c292ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2928c.md#insn-00c292ec) · [`00c292fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c2928c.md#insn-00c292fc)

~~~diff
- 00c29058 ["INT_ADD", "register:40f0:8", ["const:c29058:8", "const:4:8"]]
- 00c29058 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c292dc ["INT_ADD", "register:40f0:8", ["const:c292dc:8", "const:4:8"]]
+ 00c292dc ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29058 bytes 6ed90094
+ 00c292dc bytes 71d90094
- 00c29068 ["INT_ADD", "register:40f0:8", ["const:c29068:8", "const:4:8"]]
- 00c29068 ["CALL", null, ["callee:00c5fe10:8"]]
+ 00c292ec ["INT_ADD", "register:40f0:8", ["const:c292ec:8", "const:4:8"]]
+ 00c292ec ["CALL", null, ["callee:00c5fe10:8"]]
- 00c29068 bytes c6da0094
+ 00c292ec bytes c9da0094
- 00c29078 ["INT_ADD", "register:40f0:8", ["const:c29078:8", "const:4:8"]]
- 00c29078 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c292fc ["INT_ADD", "register:40f0:8", ["const:c292fc:8", "const:4:8"]]
+ 00c292fc ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29078 bytes 66d90094
+ 00c292fc bytes 69d90094
~~~


<a id="compare-75eee077b32cb2b82e79aaab256555e8"></a>

### [`00c290bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c290bc.md) → [`00c29340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29340.md) _ZNKSt6__ndk112ctype_bynameIwE9do_narrowEwc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c290dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c290bc.md#insn-00c290dc) · [`00c290ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c290bc.md#insn-00c290ec) · [`00c290fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c290bc.md#insn-00c290fc)
- 新版 [`00c29360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29340.md#insn-00c29360) · [`00c29370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29340.md#insn-00c29370) · [`00c29380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29340.md#insn-00c29380)

~~~diff
- 00c290dc ["INT_ADD", "register:40f0:8", ["const:c290dc:8", "const:4:8"]]
- 00c290dc ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29360 ["INT_ADD", "register:40f0:8", ["const:c29360:8", "const:4:8"]]
+ 00c29360 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c290dc bytes 4dd90094
+ 00c29360 bytes 50d90094
- 00c290ec ["INT_ADD", "register:40f0:8", ["const:c290ec:8", "const:4:8"]]
- 00c290ec ["CALL", null, ["callee:00c5fe20:8"]]
+ 00c29370 ["INT_ADD", "register:40f0:8", ["const:c29370:8", "const:4:8"]]
+ 00c29370 ["CALL", null, ["callee:00c5fe20:8"]]
- 00c290ec bytes a9da0094
+ 00c29370 bytes acda0094
- 00c290fc ["INT_ADD", "register:40f0:8", ["const:c290fc:8", "const:4:8"]]
- 00c290fc ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29380 ["INT_ADD", "register:40f0:8", ["const:c29380:8", "const:4:8"]]
+ 00c29380 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c290fc bytes 45d90094
+ 00c29380 bytes 48d90094
~~~


<a id="compare-59b8bb2412f05826547add4d12d56ccb"></a>

### [`00c29134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29134.md) → [`00c293b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c293b8.md) _ZNKSt6__ndk112ctype_bynameIwE9do_narrowEPKwS3_cPc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fb90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fb90.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29134.md#insn-00c29190) · [`00c291a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29134.md#insn-00c291a0) · [`00c291b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29134.md#insn-00c291b0)
- 新版 [`00c29414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c293b8.md#insn-00c29414) · [`00c29424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c293b8.md#insn-00c29424) · [`00c29434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c293b8.md#insn-00c29434)

~~~diff
- 00c29190 ["INT_ADD", "register:40f0:8", ["const:c29190:8", "const:4:8"]]
- 00c29190 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29414 ["INT_ADD", "register:40f0:8", ["const:c29414:8", "const:4:8"]]
+ 00c29414 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29190 bytes 20d90094
+ 00c29414 bytes 23d90094
- 00c291a0 ["INT_ADD", "register:40f0:8", ["const:c291a0:8", "const:4:8"]]
- 00c291a0 ["CALL", null, ["callee:00c5fe20:8"]]
+ 00c29424 ["INT_ADD", "register:40f0:8", ["const:c29424:8", "const:4:8"]]
+ 00c29424 ["CALL", null, ["callee:00c5fe20:8"]]
- 00c291a0 bytes 7cda0094
+ 00c29424 bytes 7fda0094
- 00c291b0 ["INT_ADD", "register:40f0:8", ["const:c291b0:8", "const:4:8"]]
- 00c291b0 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29434 ["INT_ADD", "register:40f0:8", ["const:c29434:8", "const:4:8"]]
+ 00c29434 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c291b0 bytes 18d90094
+ 00c29434 bytes 1bd90094
~~~


<a id="compare-d95ba755a1d1db82391c482912e8555a"></a>

### [`00c291f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c291f4.md) → [`00c29478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29478.md) _ZNSt6__ndk17codecvtIcc9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fba0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fe30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe30.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c291f4.md#insn-00c29208)
- 新版 [`00c2948c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29478.md#insn-00c2948c)

~~~diff
- 00c29208 ["INT_ADD", "register:40f0:8", ["const:c29208:8", "const:4:8"]]
- 00c29208 ["CALL", null, ["callee:00c5fe30:8"]]
+ 00c2948c ["INT_ADD", "register:40f0:8", ["const:c2948c:8", "const:4:8"]]
+ 00c2948c ["CALL", null, ["callee:00c5fe30:8"]]
- 00c29208 bytes 66da0094
+ 00c2948c bytes 69da0094
~~~


<a id="compare-ffbc2ab1ee0dbb377d65c403e8ed244e"></a>

### [`00c29414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29414.md) → [`00c29698`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29698.md) _ZNSt6__ndk17codecvtIwc9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fbb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fbb0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fe40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29428`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29414.md#insn-00c29428)
- 新版 [`00c296ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29698.md#insn-00c296ac)

~~~diff
- 00c29428 ["INT_ADD", "register:40f0:8", ["const:c29428:8", "const:4:8"]]
- 00c29428 ["CALL", null, ["callee:00c5fe40:8"]]
+ 00c296ac ["INT_ADD", "register:40f0:8", ["const:c296ac:8", "const:4:8"]]
+ 00c296ac ["CALL", null, ["callee:00c5fe40:8"]]
- 00c29428 bytes e2d90094
+ 00c296ac bytes e5d90094
~~~


<a id="compare-5174573ebc287c8ca615db36517568c9"></a>

### [`00c29440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29440.md) → [`00c296c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c296c4.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE6do_outERS1_PKwS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fbc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fbc0.md) [`00c5fbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fbd0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe50.md) [`00c5fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c294f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29440.md#insn-00c294f4) · [`00c29514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29440.md#insn-00c29514) · [`00c29524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29440.md#insn-00c29524)
- 新版 [`00c29778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c296c4.md#insn-00c29778) · [`00c29798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c296c4.md#insn-00c29798) · [`00c297a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c296c4.md#insn-00c297a8)

~~~diff
- 00c294f4 ["INT_ADD", "register:40f0:8", ["const:c294f4:8", "const:4:8"]]
- 00c294f4 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29778 ["INT_ADD", "register:40f0:8", ["const:c29778:8", "const:4:8"]]
+ 00c29778 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c294f4 bytes 47d80094
+ 00c29778 bytes 4ad80094
- 00c29514 ["INT_ADD", "register:40f0:8", ["const:c29514:8", "const:4:8"]]
- 00c29514 ["CALL", null, ["callee:00c5fe50:8"]]
+ 00c29798 ["INT_ADD", "register:40f0:8", ["const:c29798:8", "const:4:8"]]
+ 00c29798 ["CALL", null, ["callee:00c5fe50:8"]]
- 00c29514 bytes abd90094
+ 00c29798 bytes aed90094
- 00c29524 ["INT_ADD", "register:40f0:8", ["const:c29524:8", "const:4:8"]]
- 00c29524 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c297a8 ["INT_ADD", "register:40f0:8", ["const:c297a8:8", "const:4:8"]]
+ 00c297a8 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29524 bytes 3bd80094
+ 00c297a8 bytes 3ed80094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2bc6eab45055aac00536b7d8f35ab4af"></a>

### [`00c29704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29704.md) → [`00c29988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29988.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE5do_inERS1_PKcS5_RS5_PwS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fbe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fbe0.md) [`00c5fbf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fbf0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe70.md) [`00c5fe80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c297a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29704.md#insn-00c297a4) · [`00c297c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29704.md#insn-00c297c4) · [`00c297d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29704.md#insn-00c297d4)
- 新版 [`00c29a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29988.md#insn-00c29a28) · [`00c29a48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29988.md#insn-00c29a48) · [`00c29a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29988.md#insn-00c29a58)

~~~diff
- 00c297a4 ["INT_ADD", "register:40f0:8", ["const:c297a4:8", "const:4:8"]]
- 00c297a4 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29a28 ["INT_ADD", "register:40f0:8", ["const:c29a28:8", "const:4:8"]]
+ 00c29a28 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c297a4 bytes 9bd70094
+ 00c29a28 bytes 9ed70094
- 00c297c4 ["INT_ADD", "register:40f0:8", ["const:c297c4:8", "const:4:8"]]
- 00c297c4 ["CALL", null, ["callee:00c5fe70:8"]]
+ 00c29a48 ["INT_ADD", "register:40f0:8", ["const:c29a48:8", "const:4:8"]]
+ 00c29a48 ["CALL", null, ["callee:00c5fe70:8"]]
- 00c297c4 bytes 07d90094
+ 00c29a48 bytes 0ad90094
- 00c297d4 ["INT_ADD", "register:40f0:8", ["const:c297d4:8", "const:4:8"]]
- 00c297d4 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29a58 ["INT_ADD", "register:40f0:8", ["const:c29a58:8", "const:4:8"]]
+ 00c29a58 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c297d4 bytes 8fd70094
+ 00c29a58 bytes 92d70094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-59423e5960234e9503e58ee79ae4b624"></a>

### [`00c299b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c299b8.md) → [`00c29c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29c3c.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE10do_unshiftERS1_PcS4_RS4_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fbd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fbd0.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c299e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c299b8.md#insn-00c299e4) · [`00c299fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c299b8.md#insn-00c299fc) · [`00c29a0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c299b8.md#insn-00c29a0c)
- 新版 [`00c29c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29c3c.md#insn-00c29c68) · [`00c29c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29c3c.md#insn-00c29c80) · [`00c29c90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29c3c.md#insn-00c29c90)

~~~diff
- 00c299e4 ["INT_ADD", "register:40f0:8", ["const:c299e4:8", "const:4:8"]]
- 00c299e4 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29c68 ["INT_ADD", "register:40f0:8", ["const:c29c68:8", "const:4:8"]]
+ 00c29c68 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c299e4 bytes 0bd70094
+ 00c29c68 bytes 0ed70094
- 00c299fc ["INT_ADD", "register:40f0:8", ["const:c299fc:8", "const:4:8"]]
- 00c299fc ["CALL", null, ["callee:00c5fe60:8"]]
+ 00c29c80 ["INT_ADD", "register:40f0:8", ["const:c29c80:8", "const:4:8"]]
+ 00c29c80 ["CALL", null, ["callee:00c5fe60:8"]]
- 00c299fc bytes 75d80094
+ 00c29c80 bytes 78d80094
- 00c29a0c ["INT_ADD", "register:40f0:8", ["const:c29a0c:8", "const:4:8"]]
- 00c29a0c ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29c90 ["INT_ADD", "register:40f0:8", ["const:c29c90:8", "const:4:8"]]
+ 00c29c90 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29a0c bytes 01d70094
+ 00c29c90 bytes 04d70094
~~~


<a id="compare-10c48cac0908d3261a39be84337e86bd"></a>

### [`00c29a98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29a98.md) → [`00c29d1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29d1c.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE11do_encodingEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fc00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fc00.md) [`00c5fc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fc10.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fe90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fe90.md) [`00c5fea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29ab4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29a98.md#insn-00c29ab4) · [`00c29acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29a98.md#insn-00c29acc) · [`00c29adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29a98.md#insn-00c29adc)
- 新版 [`00c29d38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29d1c.md#insn-00c29d38) · [`00c29d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29d1c.md#insn-00c29d50) · [`00c29d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29d1c.md#insn-00c29d60)

~~~diff
- 00c29ab4 ["INT_ADD", "register:40f0:8", ["const:c29ab4:8", "const:4:8"]]
- 00c29ab4 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29d38 ["INT_ADD", "register:40f0:8", ["const:c29d38:8", "const:4:8"]]
+ 00c29d38 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29ab4 bytes d7d60094
+ 00c29d38 bytes dad60094
- 00c29acc ["INT_ADD", "register:40f0:8", ["const:c29acc:8", "const:4:8"]]
- 00c29acc ["CALL", null, ["callee:00c5fe90:8"]]
+ 00c29d50 ["INT_ADD", "register:40f0:8", ["const:c29d50:8", "const:4:8"]]
+ 00c29d50 ["CALL", null, ["callee:00c5fe90:8"]]
- 00c29acc bytes 4dd80094
+ 00c29d50 bytes 50d80094
- 00c29adc ["INT_ADD", "register:40f0:8", ["const:c29adc:8", "const:4:8"]]
- 00c29adc ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29d60 ["INT_ADD", "register:40f0:8", ["const:c29d60:8", "const:4:8"]]
+ 00c29d60 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29adc bytes cdd60094
+ 00c29d60 bytes d0d60094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c3e92fa1e54da9dd05f409984a44ba0"></a>

### [`00c29b68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29b68.md) → [`00c29dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29dec.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE9do_lengthERS1_PKcS5_m

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fc20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5feb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5feb0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29b68.md#insn-00c29bbc) · [`00c29bd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29b68.md#insn-00c29bd4) · [`00c29be4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29b68.md#insn-00c29be4)
- 新版 [`00c29e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29dec.md#insn-00c29e40) · [`00c29e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29dec.md#insn-00c29e58) · [`00c29e68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29dec.md#insn-00c29e68)

~~~diff
- 00c29bbc ["INT_ADD", "register:40f0:8", ["const:c29bbc:8", "const:4:8"]]
- 00c29bbc ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29e40 ["INT_ADD", "register:40f0:8", ["const:c29e40:8", "const:4:8"]]
+ 00c29e40 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29bbc bytes 95d60094
+ 00c29e40 bytes 98d60094
- 00c29bd4 ["INT_ADD", "register:40f0:8", ["const:c29bd4:8", "const:4:8"]]
- 00c29bd4 ["CALL", null, ["callee:00c5feb0:8"]]
+ 00c29e58 ["INT_ADD", "register:40f0:8", ["const:c29e58:8", "const:4:8"]]
+ 00c29e58 ["CALL", null, ["callee:00c5feb0:8"]]
- 00c29bd4 bytes 13d80094
+ 00c29e58 bytes 16d80094
- 00c29be4 ["INT_ADD", "register:40f0:8", ["const:c29be4:8", "const:4:8"]]
- 00c29be4 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29e68 ["INT_ADD", "register:40f0:8", ["const:c29e68:8", "const:4:8"]]
+ 00c29e68 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29be4 bytes 8bd60094
+ 00c29e68 bytes 8ed60094
~~~


<a id="compare-061a43b742d136c93b59d1094e85e840"></a>

### [`00c29c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29c60.md) → [`00c29ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ee4.md) _ZNKSt6__ndk17codecvtIwc9mbstate_tE13do_max_lengthEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5f610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5f610.md) [`00c5fc10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fc10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5f8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5f8a0.md) [`00c5fea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fea0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29c60.md#insn-00c29c7c) · [`00c29c88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29c60.md#insn-00c29c88) · [`00c29c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29c60.md#insn-00c29c98)
- 新版 [`00c29f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ee4.md#insn-00c29f00) · [`00c29f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ee4.md#insn-00c29f0c) · [`00c29f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ee4.md#insn-00c29f1c)

~~~diff
- 00c29c7c ["INT_ADD", "register:40f0:8", ["const:c29c7c:8", "const:4:8"]]
- 00c29c7c ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29f00 ["INT_ADD", "register:40f0:8", ["const:c29f00:8", "const:4:8"]]
+ 00c29f00 ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29c7c bytes 65d60094
+ 00c29f00 bytes 68d60094
- 00c29c88 ["INT_ADD", "register:40f0:8", ["const:c29c88:8", "const:4:8"]]
- 00c29c88 ["CALL", null, ["callee:00c5fea0:8"]]
+ 00c29f0c ["INT_ADD", "register:40f0:8", ["const:c29f0c:8", "const:4:8"]]
+ 00c29f0c ["CALL", null, ["callee:00c5fea0:8"]]
- 00c29c88 bytes e2d70094
+ 00c29f0c bytes e5d70094
- 00c29c98 ["INT_ADD", "register:40f0:8", ["const:c29c98:8", "const:4:8"]]
- 00c29c98 ["CALL", null, ["callee:00c5f8a0:8"]]
+ 00c29f1c ["INT_ADD", "register:40f0:8", ["const:c29f1c:8", "const:4:8"]]
+ 00c29f1c ["CALL", null, ["callee:00c5f8a0:8"]]
- 00c29c98 bytes 5ed60094
+ 00c29f1c bytes 61d60094
~~~


<a id="compare-f55535ff96567b00e7bffc692690f96d"></a>

### [`00c29cd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29cd8.md) → [`00c29f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29f5c.md) _ZNSt6__ndk17codecvtIDsc9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fc30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fc30.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fec0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29cec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29cd8.md#insn-00c29cec)
- 新版 [`00c29f70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29f5c.md#insn-00c29f70)

~~~diff
- 00c29cec ["INT_ADD", "register:40f0:8", ["const:c29cec:8", "const:4:8"]]
- 00c29cec ["CALL", null, ["callee:00c5fec0:8"]]
+ 00c29f70 ["INT_ADD", "register:40f0:8", ["const:c29f70:8", "const:4:8"]]
+ 00c29f70 ["CALL", null, ["callee:00c5fec0:8"]]
- 00c29cec bytes d1d70094
+ 00c29f70 bytes d4d70094
~~~


<a id="compare-16e735d14d05e6157551a1e73f7c860a"></a>

### [`00c29d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29d04.md) → [`00c29f88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29f88.md) _ZNKSt6__ndk17codecvtIDsc9mbstate_tE6do_outERS1_PKDsS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c29d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29d6c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c29ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c29d48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29d04.md#insn-00c29d48)
- 新版 [`00c29fcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29f88.md#insn-00c29fcc)

~~~diff
- 00c29d48 ["INT_ADD", "register:40f0:8", ["const:c29d48:8", "const:4:8"]]
- 00c29d48 ["CALL", null, ["callee:00c29ff0:8"]]
+ 00c29fcc ["INT_ADD", "register:40f0:8", ["const:c29fcc:8", "const:4:8"]]
+ 00c29fcc ["CALL", null, ["callee:00c29ff0:8"]]
- 00c29d48 bytes 09000094
+ 00c29fcc bytes 09000094
~~~


<a id="compare-5e5a493d533797be2a46a19c52914f30"></a>

### [`00c29fc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29fc8.md) → [`00c2a24c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a24c.md) _ZNKSt6__ndk17codecvtIDsc9mbstate_tE5do_inERS1_PKcS5_RS5_PDsS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a030.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2a2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a2b4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a00c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29fc8.md#insn-00c2a00c)
- 新版 [`00c2a290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a24c.md#insn-00c2a290)

~~~diff
- 00c2a00c ["INT_ADD", "register:40f0:8", ["const:c2a00c:8", "const:4:8"]]
- 00c2a00c ["CALL", null, ["callee:00c2a2b4:8"]]
+ 00c2a290 ["INT_ADD", "register:40f0:8", ["const:c2a290:8", "const:4:8"]]
+ 00c2a290 ["CALL", null, ["callee:00c2a2b4:8"]]
- 00c2a00c bytes 09000094
+ 00c2a290 bytes 09000094
~~~


<a id="compare-ff1359c6f0e04b9b045dcdfeab17a5f1"></a>

### [`00c2a514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a514.md) → [`00c2a798`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a798.md) _ZNSt6__ndk17codecvtIDsDu9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fc40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fc40.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fed0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a514.md#insn-00c2a528)
- 新版 [`00c2a7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a798.md#insn-00c2a7ac)

~~~diff
- 00c2a528 ["INT_ADD", "register:40f0:8", ["const:c2a528:8", "const:4:8"]]
- 00c2a528 ["CALL", null, ["callee:00c5fed0:8"]]
+ 00c2a7ac ["INT_ADD", "register:40f0:8", ["const:c2a7ac:8", "const:4:8"]]
+ 00c2a7ac ["CALL", null, ["callee:00c5fed0:8"]]
- 00c2a528 bytes c6d50094
+ 00c2a7ac bytes c9d50094
~~~


<a id="compare-5e06b333575739f70538a638229c4a9d"></a>

### [`00c2a540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a540.md) → [`00c2a7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a7c4.md) _ZNKSt6__ndk17codecvtIDsDu9mbstate_tE6do_outERS1_PKDsS5_RS5_PDuS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c29d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c29/00c29d6c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c29ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c29/00c29ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a540.md#insn-00c2a584)
- 新版 [`00c2a808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a7c4.md#insn-00c2a808)

~~~diff
- 00c2a584 ["INT_ADD", "register:40f0:8", ["const:c2a584:8", "const:4:8"]]
- 00c2a584 ["CALL", null, ["callee:00c29ff0:8"]]
+ 00c2a808 ["INT_ADD", "register:40f0:8", ["const:c2a808:8", "const:4:8"]]
+ 00c2a808 ["CALL", null, ["callee:00c29ff0:8"]]
- 00c2a584 bytes fafdff97
+ 00c2a808 bytes fafdff97
~~~


<a id="compare-047164d2e265724e632ec1c8c1ce9330"></a>

### [`00c2a5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a5a8.md) → [`00c2a82c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a82c.md) _ZNKSt6__ndk17codecvtIDsDu9mbstate_tE5do_inERS1_PKDuS5_RS5_PDsS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a030.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2a2b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a2b4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a5ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a5a8.md#insn-00c2a5ec)
- 新版 [`00c2a870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a82c.md#insn-00c2a870)

~~~diff
- 00c2a5ec ["INT_ADD", "register:40f0:8", ["const:c2a5ec:8", "const:4:8"]]
- 00c2a5ec ["CALL", null, ["callee:00c2a2b4:8"]]
+ 00c2a870 ["INT_ADD", "register:40f0:8", ["const:c2a870:8", "const:4:8"]]
+ 00c2a870 ["CALL", null, ["callee:00c2a2b4:8"]]
- 00c2a5ec bytes 91feff97
+ 00c2a870 bytes 91feff97
~~~


<a id="compare-73521294458353ac2e17142fcb05398f"></a>

### [`00c2a660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a660.md) → [`00c2a8e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a8e4.md) _ZNSt6__ndk17codecvtIDic9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fc50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fc50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fee0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fee0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a660.md#insn-00c2a674)
- 新版 [`00c2a8f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2a8e4.md#insn-00c2a8f8)

~~~diff
- 00c2a674 ["INT_ADD", "register:40f0:8", ["const:c2a674:8", "const:4:8"]]
- 00c2a674 ["CALL", null, ["callee:00c5fee0:8"]]
+ 00c2a8f8 ["INT_ADD", "register:40f0:8", ["const:c2a8f8:8", "const:4:8"]]
+ 00c2a8f8 ["CALL", null, ["callee:00c5fee0:8"]]
- 00c2a674 bytes 77d50094
+ 00c2a8f8 bytes 7ad50094
~~~


<a id="compare-9adff2676cfb3de8c7a9a17122881b40"></a>

### [`00c2a93c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a93c.md) → [`00c2abc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2abc0.md) _ZNKSt6__ndk17codecvtIDic9mbstate_tE5do_inERS1_PKcS5_RS5_PDiS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a9a4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2ac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2ac28.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2a980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a93c.md#insn-00c2a980)
- 新版 [`00c2ac04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2abc0.md#insn-00c2ac04)

~~~diff
- 00c2a980 ["INT_ADD", "register:40f0:8", ["const:c2a980:8", "const:4:8"]]
- 00c2a980 ["CALL", null, ["callee:00c2ac28:8"]]
+ 00c2ac04 ["INT_ADD", "register:40f0:8", ["const:c2ac04:8", "const:4:8"]]
+ 00c2ac04 ["CALL", null, ["callee:00c2ac28:8"]]
- 00c2a980 bytes 09000094
+ 00c2ac04 bytes 09000094
~~~


<a id="compare-3589b464b651b025587d8177c6f24b65"></a>

### [`00c2ae1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2ae1c.md) → [`00c2b0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b0a0.md) _ZNSt6__ndk17codecvtIDiDu9mbstate_tED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5fc60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5f/00c5fc60.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5fef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5f/00c5fef0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2ae30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2ae1c.md#insn-00c2ae30)
- 新版 [`00c2b0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b0a0.md#insn-00c2b0b4)

~~~diff
- 00c2ae30 ["INT_ADD", "register:40f0:8", ["const:c2ae30:8", "const:4:8"]]
- 00c2ae30 ["CALL", null, ["callee:00c5fef0:8"]]
+ 00c2b0b4 ["INT_ADD", "register:40f0:8", ["const:c2b0b4:8", "const:4:8"]]
+ 00c2b0b4 ["CALL", null, ["callee:00c5fef0:8"]]
- 00c2ae30 bytes 8cd30094
+ 00c2b0b4 bytes 8fd30094
~~~


<a id="compare-b0a1a6d2d17f372e9d19a4d8bb3c9154"></a>

### [`00c2af70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2af70.md) → [`00c2b1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b1f4.md) _ZNKSt6__ndk17codecvtIDiDu9mbstate_tE5do_inERS1_PKDuS5_RS5_PDiS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a9a4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2ac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2ac28.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2afb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2af70.md#insn-00c2afb4)
- 新版 [`00c2b238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b1f4.md#insn-00c2b238)

~~~diff
- 00c2afb4 ["INT_ADD", "register:40f0:8", ["const:c2afb4:8", "const:4:8"]]
- 00c2afb4 ["CALL", null, ["callee:00c2ac28:8"]]
+ 00c2b238 ["INT_ADD", "register:40f0:8", ["const:c2b238:8", "const:4:8"]]
+ 00c2b238 ["CALL", null, ["callee:00c2ac28:8"]]
- 00c2afb4 bytes 7cfeff97
+ 00c2b238 bytes 7cfeff97
~~~


<a id="compare-897840d09645ba8f1023a962a96b9130"></a>

### [`00c2b028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2b/00c2b028.md) → [`00c2b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b2ac.md) _ZNKSt6__ndk114__codecvt_utf8IwE6do_outER9mbstate_tPKwS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a7b4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2aa38.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2b074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2b/00c2b028.md#insn-00c2b074)
- 新版 [`00c2b2f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b2ac.md#insn-00c2b2f8)

~~~diff
- 00c2b074 ["INT_ADD", "register:40f0:8", ["const:c2b074:8", "const:4:8"]]
- 00c2b074 ["CALL", null, ["callee:00c2aa38:8"]]
+ 00c2b2f8 ["INT_ADD", "register:40f0:8", ["const:c2b2f8:8", "const:4:8"]]
+ 00c2b2f8 ["CALL", null, ["callee:00c2aa38:8"]]
- 00c2b074 bytes d0fdff97
+ 00c2b2f8 bytes d0fdff97
~~~


<a id="compare-75e0475216e60f15eb915c06a542af64"></a>

### [`00c2b098`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2b/00c2b098.md) → [`00c2b31c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b31c.md) _ZNKSt6__ndk114__codecvt_utf8IwE5do_inER9mbstate_tPKcS5_RS5_PwS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a9a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a9a4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2ac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2ac28.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2b0e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2b/00c2b098.md#insn-00c2b0e4)
- 新版 [`00c2b368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b31c.md#insn-00c2b368)

~~~diff
- 00c2b0e4 ["INT_ADD", "register:40f0:8", ["const:c2b0e4:8", "const:4:8"]]
- 00c2b0e4 ["CALL", null, ["callee:00c2ac28:8"]]
+ 00c2b368 ["INT_ADD", "register:40f0:8", ["const:c2b368:8", "const:4:8"]]
+ 00c2b368 ["CALL", null, ["callee:00c2ac28:8"]]
- 00c2b0e4 bytes 30feff97
+ 00c2b368 bytes 30feff97
~~~


<a id="compare-b313736b49793fc2a6e7ccff41958878"></a>

### [`00c2b5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2b/00c2b5b8.md) → [`00c2b83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b83c.md) _ZNKSt6__ndk114__codecvt_utf8IDiE6do_outER9mbstate_tPKDiS5_RS5_PcS7_RS7_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c2a7b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2a/00c2a7b4.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c2aa38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2a/00c2aa38.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00c2b604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c2b/00c2b5b8.md#insn-00c2b604)
- 新版 [`00c2b888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c2b/00c2b83c.md#insn-00c2b888)

~~~diff
- 00c2b604 ["INT_ADD", "register:40f0:8", ["const:c2b604:8", "const:4:8"]]
- 00c2b604 ["CALL", null, ["callee:00c2aa38:8"]]
+ 00c2b888 ["INT_ADD", "register:40f0:8", ["const:c2b888:8", "const:4:8"]]
+ 00c2b888 ["CALL", null, ["callee:00c2aa38:8"]]
- 00c2b604 bytes 6cfcff97
+ 00c2b888 bytes 6cfcff97
~~~


