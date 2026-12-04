# v16.0.3 → v16.0.4 · 要調査の変更候補 (40)

[一覧の目次](README.md)

<a id="compare-e75d52b78bc5e4e7793c8eeb95e491ed"></a>

### [`00bb065c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb065c.md) → [`00bb08e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb08e0.md) _ZNSt6__ndk118__insertion_sort_3IRPFbPKN11flatbuffers8FieldDefES4_EPPS2_EEvT0_SA_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5dc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc90.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5df20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df20.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb068c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb065c.md#insn-00bb068c) · [`00bb06a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb065c.md#insn-00bb06a8) · [`00bb06e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb065c.md#insn-00bb06e4)
- 新版 [`00bb0910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb08e0.md#insn-00bb0910) · [`00bb092c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb08e0.md#insn-00bb092c) · [`00bb0968`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb08e0.md#insn-00bb0968)

~~~diff
- 00bb068c ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb068c ["INT_ADD", "register:40f0:8", ["const:bb068c:8", "const:4:8"]]
- 00bb068c ["CALLIND", null, ["register:0:8"]]
+ 00bb0910 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb0910 ["INT_ADD", "register:40f0:8", ["const:bb0910:8", "const:4:8"]]
+ 00bb0910 ["CALLIND", null, ["register:0:8"]]
- 00bb068c bytes 20013fd6
+ 00bb0910 bytes 20013fd6
- 00bb06a8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb06a8 ["INT_ADD", "register:40f0:8", ["const:bb06a8:8", "const:4:8"]]
- 00bb06a8 ["CALLIND", null, ["register:0:8"]]
+ 00bb092c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb092c ["INT_ADD", "register:40f0:8", ["const:bb092c:8", "const:4:8"]]
+ 00bb092c ["CALLIND", null, ["register:0:8"]]
- 00bb06a8 bytes 20013fd6
+ 00bb092c bytes 20013fd6
- 00bb06e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb06e4 ["INT_ADD", "register:40f0:8", ["const:bb06e4:8", "const:4:8"]]
- 00bb06e4 ["CALLIND", null, ["register:0:8"]]
+ 00bb0968 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb0968 ["INT_ADD", "register:40f0:8", ["const:bb0968:8", "const:4:8"]]
+ 00bb0968 ["CALLIND", null, ["register:0:8"]]
- 00bb06e4 bytes 00013fd6
+ 00bb0968 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09d4dc9abc4a53092ed0575d952b9488"></a>

### [`00bb0a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0a68.md) → [`00bb0cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0cec.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers10ServiceDefEEENS_19__map_val

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df10.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1a0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb0b00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0a68.md#insn-00bb0b00) · [`00bb0b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0a68.md#insn-00bb0b48)
- 新版 [`00bb0d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0cec.md#insn-00bb0d84) · [`00bb0dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0cec.md#insn-00bb0dcc)

~~~diff
- 00bb0b00 ["INT_ADD", "register:40f0:8", ["const:bb0b00:8", "const:4:8"]]
- 00bb0b00 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb0d84 ["INT_ADD", "register:40f0:8", ["const:bb0d84:8", "const:4:8"]]
+ 00bb0d84 ["CALL", null, ["callee:00c59380:8"]]
- 00bb0b00 bytes 7ca10294
+ 00bb0d84 bytes 7fa10294
- 00bb0b48 ["INT_ADD", "register:40f0:8", ["const:bb0b48:8", "const:4:8"]]
- 00bb0b48 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb0dcc ["INT_ADD", "register:40f0:8", ["const:bb0dcc:8", "const:4:8"]]
+ 00bb0dcc ["CALL", null, ["callee:00c59380:8"]]
- 00bb0b48 bytes 6aa10294
+ 00bb0dcc bytes 6da10294
~~~


<a id="compare-596ece2306a6fe3f971c154ca3f4b3e8"></a>

### [`00bb0b7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0b7c.md) → [`00bb0e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0e00.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers10ServiceDefEEENS_19__map_val

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df00.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e190.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb0c18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0b7c.md#insn-00bb0c18) · [`00bb0c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0b7c.md#insn-00bb0c58)
- 新版 [`00bb0e9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0e00.md#insn-00bb0e9c) · [`00bb0edc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0e00.md#insn-00bb0edc)

~~~diff
- 00bb0c18 ["INT_ADD", "register:40f0:8", ["const:bb0c18:8", "const:4:8"]]
- 00bb0c18 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb0e9c ["INT_ADD", "register:40f0:8", ["const:bb0e9c:8", "const:4:8"]]
+ 00bb0e9c ["CALL", null, ["callee:00c59380:8"]]
- 00bb0c18 bytes 36a10294
+ 00bb0e9c bytes 39a10294
- 00bb0c58 ["INT_ADD", "register:40f0:8", ["const:bb0c58:8", "const:4:8"]]
- 00bb0c58 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb0edc ["INT_ADD", "register:40f0:8", ["const:bb0edc:8", "const:4:8"]]
+ 00bb0edc ["CALL", null, ["callee:00c59380:8"]]
- 00bb0c58 bytes 26a10294
+ 00bb0edc bytes 29a10294
~~~


<a id="compare-24c6bae931f65f3fba8942bb155fc44a"></a>

### [`00bb0c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0c9c.md) → [`00bb0f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0f20.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7RPCCallEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dfd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dfd0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e260.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb0d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0c9c.md#insn-00bb0d34) · [`00bb0d7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0c9c.md#insn-00bb0d7c)
- 新版 [`00bb0fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0f20.md#insn-00bb0fb8) · [`00bb1000`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb0/00bb0f20.md#insn-00bb1000)

~~~diff
- 00bb0d34 ["INT_ADD", "register:40f0:8", ["const:bb0d34:8", "const:4:8"]]
- 00bb0d34 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb0fb8 ["INT_ADD", "register:40f0:8", ["const:bb0fb8:8", "const:4:8"]]
+ 00bb0fb8 ["CALL", null, ["callee:00c59380:8"]]
- 00bb0d34 bytes efa00294
+ 00bb0fb8 bytes f2a00294
- 00bb0d7c ["INT_ADD", "register:40f0:8", ["const:bb0d7c:8", "const:4:8"]]
- 00bb0d7c ["CALL", null, ["callee:00c59380:8"]]
+ 00bb1000 ["INT_ADD", "register:40f0:8", ["const:bb1000:8", "const:4:8"]]
+ 00bb1000 ["CALL", null, ["callee:00c59380:8"]]
- 00bb0d7c bytes dda00294
+ 00bb1000 bytes e0a00294
~~~


<a id="compare-b938fdc52c6ae066fc4278ab29ec5cf9"></a>

### [`00bb0db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0db0.md) → [`00bb1034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1034.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7RPCCallEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dfc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dfc0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e250.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb0e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0db0.md#insn-00bb0e4c) · [`00bb0e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0db0.md#insn-00bb0e8c)
- 新版 [`00bb10d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1034.md#insn-00bb10d0) · [`00bb1110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1034.md#insn-00bb1110)

~~~diff
- 00bb0e4c ["INT_ADD", "register:40f0:8", ["const:bb0e4c:8", "const:4:8"]]
- 00bb0e4c ["CALL", null, ["callee:00c59380:8"]]
+ 00bb10d0 ["INT_ADD", "register:40f0:8", ["const:bb10d0:8", "const:4:8"]]
+ 00bb10d0 ["CALL", null, ["callee:00c59380:8"]]
- 00bb0e4c bytes a9a00294
+ 00bb10d0 bytes aca00294
- 00bb0e8c ["INT_ADD", "register:40f0:8", ["const:bb0e8c:8", "const:4:8"]]
- 00bb0e8c ["CALL", null, ["callee:00c59380:8"]]
+ 00bb1110 ["INT_ADD", "register:40f0:8", ["const:bb1110:8", "const:4:8"]]
+ 00bb1110 ["CALL", null, ["callee:00c59380:8"]]
- 00bb0e8c bytes 99a00294
+ 00bb1110 bytes 9ca00294
~~~


<a id="compare-1757f78f057afb507d5927ea2bc0cac1"></a>

### [`00bb0ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0ed0.md) → [`00bb1154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1154.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumDefEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df90.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e220.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb0f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0ed0.md#insn-00bb0f68) · [`00bb0fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0ed0.md#insn-00bb0fb0)
- 新版 [`00bb11ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1154.md#insn-00bb11ec) · [`00bb1234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1154.md#insn-00bb1234)

~~~diff
- 00bb0f68 ["INT_ADD", "register:40f0:8", ["const:bb0f68:8", "const:4:8"]]
- 00bb0f68 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb11ec ["INT_ADD", "register:40f0:8", ["const:bb11ec:8", "const:4:8"]]
+ 00bb11ec ["CALL", null, ["callee:00c59380:8"]]
- 00bb0f68 bytes 62a00294
+ 00bb11ec bytes 65a00294
- 00bb0fb0 ["INT_ADD", "register:40f0:8", ["const:bb0fb0:8", "const:4:8"]]
- 00bb0fb0 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb1234 ["INT_ADD", "register:40f0:8", ["const:bb1234:8", "const:4:8"]]
+ 00bb1234 ["CALL", null, ["callee:00c59380:8"]]
- 00bb0fb0 bytes 50a00294
+ 00bb1234 bytes 53a00294
~~~


<a id="compare-c328b770a2aff326de29997af2fbac79"></a>

### [`00bb0fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0fe4.md) → [`00bb1268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1268.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumDefEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df60.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e1f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e1f0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb1080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0fe4.md#insn-00bb1080) · [`00bb10c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb0/00bb0fe4.md#insn-00bb10c0)
- 新版 [`00bb1304`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1268.md#insn-00bb1304) · [`00bb1344`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1268.md#insn-00bb1344)

~~~diff
- 00bb1080 ["INT_ADD", "register:40f0:8", ["const:bb1080:8", "const:4:8"]]
- 00bb1080 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb1304 ["INT_ADD", "register:40f0:8", ["const:bb1304:8", "const:4:8"]]
+ 00bb1304 ["CALL", null, ["callee:00c59380:8"]]
- 00bb1080 bytes 1ca00294
+ 00bb1304 bytes 1fa00294
- 00bb10c0 ["INT_ADD", "register:40f0:8", ["const:bb10c0:8", "const:4:8"]]
- 00bb10c0 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb1344 ["INT_ADD", "register:40f0:8", ["const:bb1344:8", "const:4:8"]]
+ 00bb1344 ["CALL", null, ["callee:00c59380:8"]]
- 00bb10c0 bytes 0ca00294
+ 00bb1344 bytes 0fa00294
~~~


<a id="compare-46bff39fe712b6cec13908d085420842"></a>

### [`00bb1104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1104.md) → [`00bb1388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1388.md) _ZN11flexbuffers7Builder3KeyEPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d960.md) · 呼出先 6件 [`00b9a97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a97c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c700.md) [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md) [`00c5e080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e080.md)
- 新版 呼出元 1件 [`00c5dbf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dbf0.md) · 呼出先 6件 [`00b9ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c990.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md) [`00c5e310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e310.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb114c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1104.md#insn-00bb114c) · [`00bb1184`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1104.md#insn-00bb1184) · [`00bb11b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1104.md#insn-00bb11b0)
- 新版 [`00bb13d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1388.md#insn-00bb13d0) · [`00bb1408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1388.md#insn-00bb1408) · [`00bb1434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1388.md#insn-00bb1434)

~~~diff
- 00bb114c ["INT_ADD", "register:40f0:8", ["const:bb114c:8", "const:4:8"]]
- 00bb114c ["CALL", null, ["callee:00c5e3b0:8"]]
+ 00bb13d0 ["INT_ADD", "register:40f0:8", ["const:bb13d0:8", "const:4:8"]]
+ 00bb13d0 ["CALL", null, ["callee:00c5e3b0:8"]]
- 00bb114c bytes f5b30294
+ 00bb13d0 bytes f8b30294
- 00bb1184 ["INT_ADD", "register:40f0:8", ["const:bb1184:8", "const:4:8"]]
- 00bb1184 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00bb1408 ["INT_ADD", "register:40f0:8", ["const:bb1408:8", "const:4:8"]]
+ 00bb1408 ["CALL", null, ["callee:00c5cb80:8"]]
- 00bb1184 bytes dbad0294
+ 00bb1408 bytes dead0294
- 00bb11b0 ["INT_ADD", "register:40f0:8", ["const:bb11b0:8", "const:4:8"]]
- 00bb11b0 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00bb1434 ["INT_ADD", "register:40f0:8", ["const:bb1434:8", "const:4:8"]]
+ 00bb1434 ["CALL", null, ["callee:00c5cb80:8"]]
- 00bb11b0 bytes d0ad0294
+ 00bb1434 bytes d3ad0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73d0f7dd65548f390d06de424c645c13"></a>

### [`00bb1254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1254.md) → [`00bb14d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb14d8.md) _ZNSt6__ndk16__treeImN11flexbuffers7Builder16KeyOffsetCompareENS_9allocatorImEEE25__emplace_unique_key_argsImJRKmEEENS_4pairINS_15__tree_ite

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e080.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md) [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c5e310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e310.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb12a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1254.md#insn-00bb12a4) · [`00bb12c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1254.md#insn-00bb12c8) · [`00bb1308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1254.md#insn-00bb1308)
- 新版 [`00bb1528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb14d8.md#insn-00bb1528) · [`00bb154c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb14d8.md#insn-00bb154c) · [`00bb158c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb14d8.md#insn-00bb158c)

~~~diff
- 00bb12a4 ["INT_ADD", "register:40f0:8", ["const:bb12a4:8", "const:4:8"]]
- 00bb12a4 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00bb1528 ["INT_ADD", "register:40f0:8", ["const:bb1528:8", "const:4:8"]]
+ 00bb1528 ["CALL", null, ["callee:00c5cb80:8"]]
- 00bb12a4 bytes 93ad0294
+ 00bb1528 bytes 96ad0294
- 00bb12c8 ["INT_ADD", "register:40f0:8", ["const:bb12c8:8", "const:4:8"]]
- 00bb12c8 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00bb154c ["INT_ADD", "register:40f0:8", ["const:bb154c:8", "const:4:8"]]
+ 00bb154c ["CALL", null, ["callee:00c5cb80:8"]]
- 00bb12c8 bytes 8aad0294
+ 00bb154c bytes 8dad0294
- 00bb1308 ["INT_ADD", "register:40f0:8", ["const:bb1308:8", "const:4:8"]]
- 00bb1308 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb158c ["INT_ADD", "register:40f0:8", ["const:bb158c:8", "const:4:8"]]
+ 00bb158c ["CALL", null, ["callee:00c591c0:8"]]
- 00bb1308 bytes 0a9f0294
+ 00bb158c bytes 0d9f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-374a7b3f6a22d5259e2a10e4d1371114"></a>

### [`00bb1374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1374.md) → [`00bb15f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb15f8.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9StructDefEEENS_19__map_value

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e030.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2c0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb140c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1374.md#insn-00bb140c) · [`00bb1454`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1374.md#insn-00bb1454)
- 新版 [`00bb1690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb15f8.md#insn-00bb1690) · [`00bb16d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb15f8.md#insn-00bb16d8)

~~~diff
- 00bb140c ["INT_ADD", "register:40f0:8", ["const:bb140c:8", "const:4:8"]]
- 00bb140c ["CALL", null, ["callee:00c59380:8"]]
+ 00bb1690 ["INT_ADD", "register:40f0:8", ["const:bb1690:8", "const:4:8"]]
+ 00bb1690 ["CALL", null, ["callee:00c59380:8"]]
- 00bb140c bytes 399f0294
+ 00bb1690 bytes 3c9f0294
- 00bb1454 ["INT_ADD", "register:40f0:8", ["const:bb1454:8", "const:4:8"]]
- 00bb1454 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb16d8 ["INT_ADD", "register:40f0:8", ["const:bb16d8:8", "const:4:8"]]
+ 00bb16d8 ["CALL", null, ["callee:00c59380:8"]]
- 00bb1454 bytes 279f0294
+ 00bb16d8 bytes 2a9f0294
~~~


<a id="compare-893396abd99813d7ecdbb843e1264375"></a>

### [`00bb1488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1488.md) → [`00bb170c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb170c.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS_3setIN11flatbuffers12IncludedFileENS_4les

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5def0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5def0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e180.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb1524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1488.md#insn-00bb1524) · [`00bb1564`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1488.md#insn-00bb1564)
- 新版 [`00bb17a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb170c.md#insn-00bb17a8) · [`00bb17e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb170c.md#insn-00bb17e8)

~~~diff
- 00bb1524 ["INT_ADD", "register:40f0:8", ["const:bb1524:8", "const:4:8"]]
- 00bb1524 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb17a8 ["INT_ADD", "register:40f0:8", ["const:bb17a8:8", "const:4:8"]]
+ 00bb17a8 ["CALL", null, ["callee:00c59380:8"]]
- 00bb1524 bytes f39e0294
+ 00bb17a8 bytes f69e0294
- 00bb1564 ["INT_ADD", "register:40f0:8", ["const:bb1564:8", "const:4:8"]]
- 00bb1564 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb17e8 ["INT_ADD", "register:40f0:8", ["const:bb17e8:8", "const:4:8"]]
+ 00bb17e8 ["CALL", null, ["callee:00c59380:8"]]
- 00bb1564 bytes e39e0294
+ 00bb17e8 bytes e69e0294
~~~


<a id="compare-5d90078a3e0f69a5035d12dc73704e58"></a>

### [`00bb15a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb15a8.md) → [`00bb182c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb182c.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE24__emplace_back_slow_pathIJRS6_EEEvDpOT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0c0.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md)
- 新版 呼出元 1件 [`00c5e350`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e350.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb1628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb15a8.md#insn-00bb1628) · [`00bb1640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb15a8.md#insn-00bb1640) · [`00bb16bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb15a8.md#insn-00bb16bc)
- 新版 [`00bb18ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb182c.md#insn-00bb18ac) · [`00bb18c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb182c.md#insn-00bb18c4) · [`00bb1940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb182c.md#insn-00bb1940)

~~~diff
- 00bb1628 ["INT_ADD", "register:40f0:8", ["const:bb1628:8", "const:4:8"]]
- 00bb1628 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb18ac ["INT_ADD", "register:40f0:8", ["const:bb18ac:8", "const:4:8"]]
+ 00bb18ac ["CALL", null, ["callee:00c591c0:8"]]
- 00bb1628 bytes 429e0294
+ 00bb18ac bytes 459e0294
- 00bb1640 ["INT_ADD", "register:40f0:8", ["const:bb1640:8", "const:4:8"]]
- 00bb1640 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00bb18c4 ["INT_ADD", "register:40f0:8", ["const:bb18c4:8", "const:4:8"]]
+ 00bb18c4 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00bb1640 bytes 04ac0294
+ 00bb18c4 bytes 07ac0294
- 00bb16bc ["INT_ADD", "register:40f0:8", ["const:bb16bc:8", "const:4:8"]]
- 00bb16bc ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb1940 ["INT_ADD", "register:40f0:8", ["const:bb1940:8", "const:4:8"]]
+ 00bb1940 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb16bc bytes 259e0294
+ 00bb1940 bytes 289e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f9058d0ac8cc3d49617b201c6266877a"></a>

### [`00bb16f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb16f8.md) → [`00bb197c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb197c.md) _ZNSt6__ndk16__treeIN11flatbuffers12IncludedFileENS_4lessIS2_EENS_9allocatorIS2_EEE25__emplace_unique_key_argsIS2_JRKS2_EEENS_4pairINS_15__t

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ded0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5ded0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md) [`00c5dec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dec0.md)
- 新版 呼出元 1件 [`00c5e160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e160.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5e150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e150.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb172c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb16f8.md#insn-00bb172c) · [`00bb1748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb16f8.md#insn-00bb1748) · [`00bb1758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb16f8.md#insn-00bb1758)
- 新版 [`00bb19b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb197c.md#insn-00bb19b0) · [`00bb19cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb197c.md#insn-00bb19cc) · [`00bb19dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb197c.md#insn-00bb19dc)

~~~diff
- 00bb172c ["INT_ADD", "register:40f0:8", ["const:bb172c:8", "const:4:8"]]
- 00bb172c ["CALL", null, ["callee:00c5e150:8"]]
+ 00bb19b0 ["INT_ADD", "register:40f0:8", ["const:bb19b0:8", "const:4:8"]]
+ 00bb19b0 ["CALL", null, ["callee:00c5e150:8"]]
- 00bb172c bytes e5b10294
+ 00bb19b0 bytes e8b10294
- 00bb1748 ["INT_ADD", "register:40f0:8", ["const:bb1748:8", "const:4:8"]]
- 00bb1748 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb19cc ["INT_ADD", "register:40f0:8", ["const:bb19cc:8", "const:4:8"]]
+ 00bb19cc ["CALL", null, ["callee:00c591c0:8"]]
- 00bb1748 bytes fa9d0294
+ 00bb19cc bytes fd9d0294
- 00bb1758 ["INT_ADD", "register:40f0:8", ["const:bb1758:8", "const:4:8"]]
- 00bb1758 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00bb19dc ["INT_ADD", "register:40f0:8", ["const:bb19dc:8", "const:4:8"]]
+ 00bb19dc ["CALL", null, ["callee:00c5c8e0:8"]]
- 00bb1758 bytes beab0294
+ 00bb19dc bytes c1ab0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-62d556637dc6c1a2837f0e3d177afd79"></a>

### [`00bb17dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb17dc.md) → [`00bb1a60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1a60.md) _ZNSt6__ndk16__treeIN11flatbuffers12IncludedFileENS_4lessIS2_EENS_9allocatorIS2_EEE12__find_equalIS2_EERPNS_16__tree_node_baseIPvEERPNS_15__

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dec0.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5e150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e150.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb187c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb17dc.md#insn-00bb187c) · [`00bb18bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb17dc.md#insn-00bb18bc)
- 新版 [`00bb1b00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1a60.md#insn-00bb1b00) · [`00bb1b40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1a60.md#insn-00bb1b40)

~~~diff
- 00bb187c ["INT_ADD", "register:40f0:8", ["const:bb187c:8", "const:4:8"]]
- 00bb187c ["CALL", null, ["callee:00c59380:8"]]
+ 00bb1b00 ["INT_ADD", "register:40f0:8", ["const:bb1b00:8", "const:4:8"]]
+ 00bb1b00 ["CALL", null, ["callee:00c59380:8"]]
- 00bb187c bytes 1d9e0294
+ 00bb1b00 bytes 209e0294
- 00bb18bc ["INT_ADD", "register:40f0:8", ["const:bb18bc:8", "const:4:8"]]
- 00bb18bc ["CALL", null, ["callee:00c59380:8"]]
+ 00bb1b40 ["INT_ADD", "register:40f0:8", ["const:bb1b40:8", "const:4:8"]]
+ 00bb1b40 ["CALL", null, ["callee:00c59380:8"]]
- 00bb18bc bytes 0d9e0294
+ 00bb1b40 bytes 109e0294
~~~


<a id="compare-baf843fc462331d7769069f7960e8439"></a>

### [`00bb1900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1900.md) → [`00bb1b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1b84.md) _ZNSt6__ndk16__treeINS_12__value_typeImNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEEENS_19__map_value_compareImS8_NS_4lessImEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e040.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c670.md)
- 新版 呼出元 1件 [`00c5e2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2d0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c900.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb19c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1900.md#insn-00bb19c0) · [`00bb19d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1900.md#insn-00bb19d0) · [`00bb19d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1900.md#insn-00bb19d8)
- 新版 [`00bb1c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1b84.md#insn-00bb1c44) · [`00bb1c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1b84.md#insn-00bb1c54) · [`00bb1c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1b84.md#insn-00bb1c5c)

~~~diff
- 00bb19c0 ["INT_ADD", "register:40f0:8", ["const:bb19c0:8", "const:4:8"]]
- 00bb19c0 ["CALL", null, ["callee:00c5c900:8"]]
+ 00bb1c44 ["INT_ADD", "register:40f0:8", ["const:bb1c44:8", "const:4:8"]]
+ 00bb1c44 ["CALL", null, ["callee:00c5c900:8"]]
- 00bb19c0 bytes 2cab0294
+ 00bb1c44 bytes 2fab0294
- 00bb19d0 ["INT_ADD", "register:40f0:8", ["const:bb19d0:8", "const:4:8"]]
- 00bb19d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb1c54 ["INT_ADD", "register:40f0:8", ["const:bb1c54:8", "const:4:8"]]
+ 00bb1c54 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb19d0 bytes 609d0294
+ 00bb1c54 bytes 639d0294
- 00bb19d8 ["INT_ADD", "register:40f0:8", ["const:bb19d8:8", "const:4:8"]]
- 00bb19d8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb1c5c ["INT_ADD", "register:40f0:8", ["const:bb1c5c:8", "const:4:8"]]
+ 00bb1c5c ["CALL", null, ["callee:00c591e0:8"]]
- 00bb19d8 bytes 5e9d0294
+ 00bb1c5c bytes 619d0294
~~~


<a id="compare-9ca9b859c9e7ffeef99cdc32ba36e080"></a>

### [`00bb19ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb19ec.md) → [`00bb1c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1c70.md) FUN_00bb1c70

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b8f16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8f16c.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dae0.md)
- 新版 呼出元 1件 [`00b8f3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8f/00b8f3f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb1a30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb19ec.md#insn-00bb1a30) · [`00bb1a48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb19ec.md#insn-00bb1a48) · [`00bb1aa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb19ec.md#insn-00bb1aa4)
- 新版 [`00bb1cb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1c70.md#insn-00bb1cb4) · [`00bb1ccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1c70.md#insn-00bb1ccc) · [`00bb1d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1c70.md#insn-00bb1d28)

~~~diff
- 00bb1a30 ["INT_ADD", "register:40f0:8", ["const:bb1a30:8", "const:4:8"]]
- 00bb1a30 ["CALL", null, ["callee:00c5dd70:8"]]
+ 00bb1cb4 ["INT_ADD", "register:40f0:8", ["const:bb1cb4:8", "const:4:8"]]
+ 00bb1cb4 ["CALL", null, ["callee:00c5dd70:8"]]
- 00bb1a30 bytes 2cb00294
+ 00bb1cb4 bytes 2fb00294
- 00bb1a48 ["INT_ADD", "register:40f0:8", ["const:bb1a48:8", "const:4:8"]]
- 00bb1a48 ["CALL", null, ["callee:00c5dd70:8"]]
+ 00bb1ccc ["INT_ADD", "register:40f0:8", ["const:bb1ccc:8", "const:4:8"]]
+ 00bb1ccc ["CALL", null, ["callee:00c5dd70:8"]]
- 00bb1a48 bytes 26b00294
+ 00bb1ccc bytes 29b00294
- 00bb1aa4 ["INT_ADD", "register:40f0:8", ["const:bb1aa4:8", "const:4:8"]]
- 00bb1aa4 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb1d28 ["INT_ADD", "register:40f0:8", ["const:bb1d28:8", "const:4:8"]]
+ 00bb1d28 ["CALL", null, ["callee:00c59380:8"]]
- 00bb1aa4 bytes 939d0294
+ 00bb1d28 bytes 969d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfc2800c3153c2b0643557076ce3dd12"></a>

### [`00bb2038`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2038.md) → [`00bb22bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb22bc.md) _ZNSt6__ndk17__sort4IRPFbPKN11flatbuffers9StructDefES4_EPPS2_EEjT0_SA_SA_SA_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e160.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5e3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3f0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb206c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2038.md#insn-00bb206c) · [`00bb2084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2038.md#insn-00bb2084) · [`00bb20c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2038.md#insn-00bb20c8)
- 新版 [`00bb22f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb22bc.md#insn-00bb22f0) · [`00bb2308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb22bc.md#insn-00bb2308) · [`00bb234c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb22bc.md#insn-00bb234c)

~~~diff
- 00bb206c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb206c ["INT_ADD", "register:40f0:8", ["const:bb206c:8", "const:4:8"]]
- 00bb206c ["CALLIND", null, ["register:0:8"]]
+ 00bb22f0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb22f0 ["INT_ADD", "register:40f0:8", ["const:bb22f0:8", "const:4:8"]]
+ 00bb22f0 ["CALLIND", null, ["register:0:8"]]
- 00bb206c bytes 00013fd6
+ 00bb22f0 bytes 00013fd6
- 00bb2084 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2084 ["INT_ADD", "register:40f0:8", ["const:bb2084:8", "const:4:8"]]
- 00bb2084 ["CALLIND", null, ["register:0:8"]]
+ 00bb2308 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb2308 ["INT_ADD", "register:40f0:8", ["const:bb2308:8", "const:4:8"]]
+ 00bb2308 ["CALLIND", null, ["register:0:8"]]
- 00bb2084 bytes 20013fd6
+ 00bb2308 bytes 20013fd6
- 00bb20c8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb20c8 ["INT_ADD", "register:40f0:8", ["const:bb20c8:8", "const:4:8"]]
- 00bb20c8 ["CALLIND", null, ["register:0:8"]]
+ 00bb234c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb234c ["INT_ADD", "register:40f0:8", ["const:bb234c:8", "const:4:8"]]
+ 00bb234c ["CALLIND", null, ["register:0:8"]]
- 00bb20c8 bytes 00013fd6
+ 00bb234c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d97023e8c5be20a9277c4f3b5186da93"></a>

### [`00bb21bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb21bc.md) → [`00bb2440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md) FUN_00bb2440

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00bb1b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1b20.md) [`00bb2420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2420.md) · 呼出先 1件 [`00c5e160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e160.md)
- 新版 呼出元 2件 [`00bb1da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1da4.md) [`00bb26a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb26a4.md) · 呼出先 1件 [`00c5e3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb21f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb21bc.md#insn-00bb21f0) · [`00bb2208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb21bc.md#insn-00bb2208) · [`00bb222c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb21bc.md#insn-00bb222c)
- 新版 [`00bb2474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md#insn-00bb2474) · [`00bb248c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md#insn-00bb248c) · [`00bb24b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2440.md#insn-00bb24b0)

~~~diff
- 00bb21f0 ["INT_ADD", "register:40f0:8", ["const:bb21f0:8", "const:4:8"]]
- 00bb21f0 ["CALL", null, ["callee:00c5e3f0:8"]]
+ 00bb2474 ["INT_ADD", "register:40f0:8", ["const:bb2474:8", "const:4:8"]]
+ 00bb2474 ["CALL", null, ["callee:00c5e3f0:8"]]
- 00bb21f0 bytes dcaf0294
+ 00bb2474 bytes dfaf0294
- 00bb2208 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2208 ["INT_ADD", "register:40f0:8", ["const:bb2208:8", "const:4:8"]]
- 00bb2208 ["CALLIND", null, ["register:0:8"]]
+ 00bb248c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb248c ["INT_ADD", "register:40f0:8", ["const:bb248c:8", "const:4:8"]]
+ 00bb248c ["CALLIND", null, ["register:0:8"]]
- 00bb2208 bytes 20013fd6
+ 00bb248c bytes 20013fd6
- 00bb222c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb222c ["INT_ADD", "register:40f0:8", ["const:bb222c:8", "const:4:8"]]
- 00bb222c ["CALLIND", null, ["register:0:8"]]
+ 00bb24b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb24b0 ["INT_ADD", "register:40f0:8", ["const:bb24b0:8", "const:4:8"]]
+ 00bb24b0 ["CALLIND", null, ["register:0:8"]]
- 00bb222c bytes 00013fd6
+ 00bb24b0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a39ccfa4dad44477557adf83e2f99fc9"></a>

### [`00bb22c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb22c4.md) → [`00bb2548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2548.md) _ZNSt6__ndk118__insertion_sort_3IRPFbPKN11flatbuffers9StructDefES4_EPPS2_EEvT0_SA_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5dca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dca0.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5df30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df30.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb22f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb22c4.md#insn-00bb22f4) · [`00bb2310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb22c4.md#insn-00bb2310) · [`00bb234c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb22c4.md#insn-00bb234c)
- 新版 [`00bb2578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2548.md#insn-00bb2578) · [`00bb2594`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2548.md#insn-00bb2594) · [`00bb25d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2548.md#insn-00bb25d0)

~~~diff
- 00bb22f4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb22f4 ["INT_ADD", "register:40f0:8", ["const:bb22f4:8", "const:4:8"]]
- 00bb22f4 ["CALLIND", null, ["register:0:8"]]
+ 00bb2578 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb2578 ["INT_ADD", "register:40f0:8", ["const:bb2578:8", "const:4:8"]]
+ 00bb2578 ["CALLIND", null, ["register:0:8"]]
- 00bb22f4 bytes 20013fd6
+ 00bb2578 bytes 20013fd6
- 00bb2310 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2310 ["INT_ADD", "register:40f0:8", ["const:bb2310:8", "const:4:8"]]
- 00bb2310 ["CALLIND", null, ["register:0:8"]]
+ 00bb2594 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb2594 ["INT_ADD", "register:40f0:8", ["const:bb2594:8", "const:4:8"]]
+ 00bb2594 ["CALLIND", null, ["register:0:8"]]
- 00bb2310 bytes 20013fd6
+ 00bb2594 bytes 20013fd6
- 00bb234c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb234c ["INT_ADD", "register:40f0:8", ["const:bb234c:8", "const:4:8"]]
- 00bb234c ["CALLIND", null, ["register:0:8"]]
+ 00bb25d0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb25d0 ["INT_ADD", "register:40f0:8", ["const:bb25d0:8", "const:4:8"]]
+ 00bb25d0 ["CALLIND", null, ["register:0:8"]]
- 00bb234c bytes 00013fd6
+ 00bb25d0 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c1c50cfbfa39919c866df3074b780cd2"></a>

### [`00bb26d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb26d0.md) → [`00bb2954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2954.md) FUN_00bb2954

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b8f16c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8f16c.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5dae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dae0.md)
- 新版 呼出元 1件 [`00b8f3f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8f/00b8f3f0.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5dd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd70.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb2714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb26d0.md#insn-00bb2714) · [`00bb272c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb26d0.md#insn-00bb272c) · [`00bb2788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb26d0.md#insn-00bb2788)
- 新版 [`00bb2998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2954.md#insn-00bb2998) · [`00bb29b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2954.md#insn-00bb29b0) · [`00bb2a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2954.md#insn-00bb2a0c)

~~~diff
- 00bb2714 ["INT_ADD", "register:40f0:8", ["const:bb2714:8", "const:4:8"]]
- 00bb2714 ["CALL", null, ["callee:00c5dd70:8"]]
+ 00bb2998 ["INT_ADD", "register:40f0:8", ["const:bb2998:8", "const:4:8"]]
+ 00bb2998 ["CALL", null, ["callee:00c5dd70:8"]]
- 00bb2714 bytes f3ac0294
+ 00bb2998 bytes f6ac0294
- 00bb272c ["INT_ADD", "register:40f0:8", ["const:bb272c:8", "const:4:8"]]
- 00bb272c ["CALL", null, ["callee:00c5dd70:8"]]
+ 00bb29b0 ["INT_ADD", "register:40f0:8", ["const:bb29b0:8", "const:4:8"]]
+ 00bb29b0 ["CALL", null, ["callee:00c5dd70:8"]]
- 00bb272c bytes edac0294
+ 00bb29b0 bytes f0ac0294
- 00bb2788 ["INT_ADD", "register:40f0:8", ["const:bb2788:8", "const:4:8"]]
- 00bb2788 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb2a0c ["INT_ADD", "register:40f0:8", ["const:bb2a0c:8", "const:4:8"]]
+ 00bb2a0c ["CALL", null, ["callee:00c59380:8"]]
- 00bb2788 bytes 5a9a0294
+ 00bb2a0c bytes 5d9a0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-abff2b11448ca1aa2aa8c35eab52947d"></a>

### [`00bb2d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2d1c.md) → [`00bb2fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2fa0.md) _ZNSt6__ndk17__sort4IRPFbPKN11flatbuffers7EnumDefES4_EPPS2_EEjT0_SA_SA_SA_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e140.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5e3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3d0.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb2d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2d1c.md#insn-00bb2d50) · [`00bb2d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2d1c.md#insn-00bb2d68) · [`00bb2dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2d1c.md#insn-00bb2dac)
- 新版 [`00bb2fd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2fa0.md#insn-00bb2fd4) · [`00bb2fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2fa0.md#insn-00bb2fec) · [`00bb3030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2fa0.md#insn-00bb3030)

~~~diff
- 00bb2d50 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb2d50 ["INT_ADD", "register:40f0:8", ["const:bb2d50:8", "const:4:8"]]
- 00bb2d50 ["CALLIND", null, ["register:0:8"]]
+ 00bb2fd4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb2fd4 ["INT_ADD", "register:40f0:8", ["const:bb2fd4:8", "const:4:8"]]
+ 00bb2fd4 ["CALLIND", null, ["register:0:8"]]
- 00bb2d50 bytes 00013fd6
+ 00bb2fd4 bytes 00013fd6
- 00bb2d68 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2d68 ["INT_ADD", "register:40f0:8", ["const:bb2d68:8", "const:4:8"]]
- 00bb2d68 ["CALLIND", null, ["register:0:8"]]
+ 00bb2fec ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb2fec ["INT_ADD", "register:40f0:8", ["const:bb2fec:8", "const:4:8"]]
+ 00bb2fec ["CALLIND", null, ["register:0:8"]]
- 00bb2d68 bytes 20013fd6
+ 00bb2fec bytes 20013fd6
- 00bb2dac ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb2dac ["INT_ADD", "register:40f0:8", ["const:bb2dac:8", "const:4:8"]]
- 00bb2dac ["CALLIND", null, ["register:0:8"]]
+ 00bb3030 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb3030 ["INT_ADD", "register:40f0:8", ["const:bb3030:8", "const:4:8"]]
+ 00bb3030 ["CALLIND", null, ["register:0:8"]]
- 00bb2dac bytes 00013fd6
+ 00bb3030 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-448d7158491647d1633ea6bdb8cef754"></a>

### [`00bb2ea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2ea0.md) → [`00bb3124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3124.md) FUN_00bb3124

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`00bb2804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2804.md) [`00bb3104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3104.md) · 呼出先 1件 [`00c5e140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e140.md)
- 新版 呼出元 2件 [`00bb2a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb2/00bb2a88.md) [`00bb3388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3388.md) · 呼出先 1件 [`00c5e3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb2ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2ea0.md#insn-00bb2ed4) · [`00bb2eec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2ea0.md#insn-00bb2eec) · [`00bb2f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2ea0.md#insn-00bb2f10)
- 新版 [`00bb3158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3124.md#insn-00bb3158) · [`00bb3170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3124.md#insn-00bb3170) · [`00bb3194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3124.md#insn-00bb3194)

~~~diff
- 00bb2ed4 ["INT_ADD", "register:40f0:8", ["const:bb2ed4:8", "const:4:8"]]
- 00bb2ed4 ["CALL", null, ["callee:00c5e3d0:8"]]
+ 00bb3158 ["INT_ADD", "register:40f0:8", ["const:bb3158:8", "const:4:8"]]
+ 00bb3158 ["CALL", null, ["callee:00c5e3d0:8"]]
- 00bb2ed4 bytes 9bac0294
+ 00bb3158 bytes 9eac0294
- 00bb2eec ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2eec ["INT_ADD", "register:40f0:8", ["const:bb2eec:8", "const:4:8"]]
- 00bb2eec ["CALLIND", null, ["register:0:8"]]
+ 00bb3170 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb3170 ["INT_ADD", "register:40f0:8", ["const:bb3170:8", "const:4:8"]]
+ 00bb3170 ["CALLIND", null, ["register:0:8"]]
- 00bb2eec bytes 20013fd6
+ 00bb3170 bytes 20013fd6
- 00bb2f10 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb2f10 ["INT_ADD", "register:40f0:8", ["const:bb2f10:8", "const:4:8"]]
- 00bb2f10 ["CALLIND", null, ["register:0:8"]]
+ 00bb3194 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb3194 ["INT_ADD", "register:40f0:8", ["const:bb3194:8", "const:4:8"]]
+ 00bb3194 ["CALLIND", null, ["register:0:8"]]
- 00bb2f10 bytes 00013fd6
+ 00bb3194 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5bffc08c54edf35131ff5c0565b69c54"></a>

### [`00bb2fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2fa8.md) → [`00bb322c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb322c.md) _ZNSt6__ndk118__insertion_sort_3IRPFbPKN11flatbuffers7EnumDefES4_EPPS2_EEvT0_SA_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5dc80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dc80.md) · 呼出先 0件 
- 新版 呼出元 1件 [`00c5df10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df10.md) · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb2fd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2fa8.md#insn-00bb2fd8) · [`00bb2ff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2fa8.md#insn-00bb2ff4) · [`00bb3030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb2/00bb2fa8.md#insn-00bb3030)
- 新版 [`00bb325c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb322c.md#insn-00bb325c) · [`00bb3278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb322c.md#insn-00bb3278) · [`00bb32b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb322c.md#insn-00bb32b4)

~~~diff
- 00bb2fd8 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2fd8 ["INT_ADD", "register:40f0:8", ["const:bb2fd8:8", "const:4:8"]]
- 00bb2fd8 ["CALLIND", null, ["register:0:8"]]
+ 00bb325c ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb325c ["INT_ADD", "register:40f0:8", ["const:bb325c:8", "const:4:8"]]
+ 00bb325c ["CALLIND", null, ["register:0:8"]]
- 00bb2fd8 bytes 20013fd6
+ 00bb325c bytes 20013fd6
- 00bb2ff4 ["COPY", "register:0:8", ["register:4048:8"]]
- 00bb2ff4 ["INT_ADD", "register:40f0:8", ["const:bb2ff4:8", "const:4:8"]]
- 00bb2ff4 ["CALLIND", null, ["register:0:8"]]
+ 00bb3278 ["COPY", "register:0:8", ["register:4048:8"]]
+ 00bb3278 ["INT_ADD", "register:40f0:8", ["const:bb3278:8", "const:4:8"]]
+ 00bb3278 ["CALLIND", null, ["register:0:8"]]
- 00bb2ff4 bytes 20013fd6
+ 00bb3278 bytes 20013fd6
- 00bb3030 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb3030 ["INT_ADD", "register:40f0:8", ["const:bb3030:8", "const:4:8"]]
- 00bb3030 ["CALLIND", null, ["register:0:8"]]
+ 00bb32b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb32b4 ["INT_ADD", "register:40f0:8", ["const:bb32b4:8", "const:4:8"]]
+ 00bb32b4 ["CALLIND", null, ["register:0:8"]]
- 00bb3030 bytes 00013fd6
+ 00bb32b4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-19937070f45eb0fca37180de86ab0cee"></a>

### [`00bb33b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb33b4.md) → [`00bb3638`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3638.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE21CreateVectorOfStringsINSt6__ndk111__wrap_iterIPKNS3_12basic_stringIcNS3_11char_traitsIcEENS3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d360.md) · 呼出先 4件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md) [`00c5d320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d320.md) [`00c5d340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d340.md)
- 新版 呼出元 1件 [`00c5d5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5f0.md) · 呼出先 4件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md) [`00c5d5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5b0.md) [`00c5d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb340c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb33b4.md#insn-00bb340c) · [`00bb3450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb33b4.md#insn-00bb3450) · [`00bb3474`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb33b4.md#insn-00bb3474)
- 新版 [`00bb3690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3638.md#insn-00bb3690) · [`00bb36d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3638.md#insn-00bb36d4) · [`00bb36f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3638.md#insn-00bb36f8)

~~~diff
- 00bb340c ["INT_ADD", "register:40f0:8", ["const:bb340c:8", "const:4:8"]]
- 00bb340c ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00bb3690 ["INT_ADD", "register:40f0:8", ["const:bb3690:8", "const:4:8"]]
+ 00bb3690 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00bb340c bytes 8da70294
+ 00bb3690 bytes 90a70294
- 00bb3450 ["INT_ADD", "register:40f0:8", ["const:bb3450:8", "const:4:8"]]
- 00bb3450 ["CALL", null, ["callee:00c5d5d0:8"]]
+ 00bb36d4 ["INT_ADD", "register:40f0:8", ["const:bb36d4:8", "const:4:8"]]
+ 00bb36d4 ["CALL", null, ["callee:00c5d5d0:8"]]
- 00bb3450 bytes bca70294
+ 00bb36d4 bytes bfa70294
- 00bb3474 ["INT_ADD", "register:40f0:8", ["const:bb3474:8", "const:4:8"]]
- 00bb3474 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00bb36f8 ["INT_ADD", "register:40f0:8", ["const:bb36f8:8", "const:4:8"]]
+ 00bb36f8 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00bb3474 bytes 73a70294
+ 00bb36f8 bytes 76a70294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b9560f8f23841300ae353a7b6237a41a"></a>

### [`00bb3584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3584.md) → [`00bb3808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3808.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers9NamespaceEEENS_19__map_value

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e010.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e010.md)
- 新版 呼出元 1件 [`00c5e2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2a0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb35a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3584.md#insn-00bb35a0) · [`00bb35ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3584.md#insn-00bb35ac) · [`00bb35bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3584.md#insn-00bb35bc)
- 新版 [`00bb3824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3808.md#insn-00bb3824) · [`00bb3830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3808.md#insn-00bb3830) · [`00bb3840`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3808.md#insn-00bb3840)

~~~diff
- 00bb35a0 ["INT_ADD", "register:40f0:8", ["const:bb35a0:8", "const:4:8"]]
- 00bb35a0 ["CALL", null, ["callee:00c5e2a0:8"]]
+ 00bb3824 ["INT_ADD", "register:40f0:8", ["const:bb3824:8", "const:4:8"]]
+ 00bb3824 ["CALL", null, ["callee:00c5e2a0:8"]]
- 00bb35a0 bytes 9caa0294
+ 00bb3824 bytes 9faa0294
- 00bb35ac ["INT_ADD", "register:40f0:8", ["const:bb35ac:8", "const:4:8"]]
- 00bb35ac ["CALL", null, ["callee:00c5e2a0:8"]]
+ 00bb3830 ["INT_ADD", "register:40f0:8", ["const:bb3830:8", "const:4:8"]]
+ 00bb3830 ["CALL", null, ["callee:00c5e2a0:8"]]
- 00bb35ac bytes 99aa0294
+ 00bb3830 bytes 9caa0294
- 00bb35bc ["INT_ADD", "register:40f0:8", ["const:bb35bc:8", "const:4:8"]]
- 00bb35bc ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb3840 ["INT_ADD", "register:40f0:8", ["const:bb3840:8", "const:4:8"]]
+ 00bb3840 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb35bc bytes 65960294
+ 00bb3840 bytes 68960294
~~~


<a id="compare-d875562dd170b5e030043e0a109b81be"></a>

### [`00bb35d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb35d4.md) → [`00bb3858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3858.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumDefEEENS_19__map_value_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db20.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5ddb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ddb0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb366c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb35d4.md#insn-00bb366c) · [`00bb36b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb35d4.md#insn-00bb36b4)
- 新版 [`00bb38f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3858.md#insn-00bb38f0) · [`00bb3938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb3858.md#insn-00bb3938)

~~~diff
- 00bb366c ["INT_ADD", "register:40f0:8", ["const:bb366c:8", "const:4:8"]]
- 00bb366c ["CALL", null, ["callee:00c59380:8"]]
+ 00bb38f0 ["INT_ADD", "register:40f0:8", ["const:bb38f0:8", "const:4:8"]]
+ 00bb38f0 ["CALL", null, ["callee:00c59380:8"]]
- 00bb366c bytes a1960294
+ 00bb38f0 bytes a4960294
- 00bb36b4 ["INT_ADD", "register:40f0:8", ["const:bb36b4:8", "const:4:8"]]
- 00bb36b4 ["CALL", null, ["callee:00c59380:8"]]
+ 00bb3938 ["INT_ADD", "register:40f0:8", ["const:bb3938:8", "const:4:8"]]
+ 00bb3938 ["CALL", null, ["callee:00c59380:8"]]
- 00bb36b4 bytes 8f960294
+ 00bb3938 bytes 92960294
~~~


<a id="compare-2f7297721ecf84d1f62d3b2fb73c2aec"></a>

### [`00bb36e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb36e8.md) → [`00bb396c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb396c.md) _ZNSt6__ndk16__treeIPN11flatbuffers8FieldDefENS_4lessIS3_EENS_9allocatorIS3_EEE7destroyEPNS_11__tree_nodeIS3_PvEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e070.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e070.md)
- 新版 呼出元 1件 [`00c5e300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e300.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e300.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb3704`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb36e8.md#insn-00bb3704) · [`00bb3710`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb36e8.md#insn-00bb3710)
- 新版 [`00bb3988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb396c.md#insn-00bb3988) · [`00bb3994`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb396c.md#insn-00bb3994)

~~~diff
- 00bb3704 ["INT_ADD", "register:40f0:8", ["const:bb3704:8", "const:4:8"]]
- 00bb3704 ["CALL", null, ["callee:00c5e300:8"]]
+ 00bb3988 ["INT_ADD", "register:40f0:8", ["const:bb3988:8", "const:4:8"]]
+ 00bb3988 ["CALL", null, ["callee:00c5e300:8"]]
- 00bb3704 bytes 5baa0294
+ 00bb3988 bytes 5eaa0294
- 00bb3710 ["INT_ADD", "register:40f0:8", ["const:bb3710:8", "const:4:8"]]
- 00bb3710 ["CALL", null, ["callee:00c5e300:8"]]
+ 00bb3994 ["INT_ADD", "register:40f0:8", ["const:bb3994:8", "const:4:8"]]
+ 00bb3994 ["CALL", null, ["callee:00c5e300:8"]]
- 00bb3710 bytes 58aa0294
+ 00bb3994 bytes 5baa0294
~~~


<a id="compare-9b06cd3acfdfdeea57b004e3a551e848"></a>

### [`00bb3744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3744.md) → [`00bb39c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb39c8.md) _ZN11flatbuffers9DirExistsEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5a900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a900.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5ab90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb3754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3744.md#insn-00bb3754)
- 新版 [`00bb39d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb3/00bb39c8.md#insn-00bb39d8)

~~~diff
- 00bb3754 ["INT_ADD", "register:40f0:8", ["const:bb3754:8", "const:4:8"]]
- 00bb3754 ["CALL", null, ["callee:00c5ab90:8"]]
+ 00bb39d8 ["INT_ADD", "register:40f0:8", ["const:bb39d8:8", "const:4:8"]]
+ 00bb39d8 ["CALL", null, ["callee:00c5ab90:8"]]
- 00bb3754 bytes 6b9c0294
+ 00bb39d8 bytes 6e9c0294
~~~


<a id="compare-cc910cc0c88f21e01d9b6d8498192d6b"></a>

### [`00bb3e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3e74.md) → [`00bb40f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb40f8.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5writeEPKcl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59d10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59d10.md) · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f90.md) [`00c5e190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e190.md)
- 新版 呼出元 1件 [`00c59fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59fa0.md) · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md) [`00c5e420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb3ec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3e74.md#insn-00bb3ec0) · [`00bb3ee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3e74.md#insn-00bb3ee0) · [`00bb3f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb3/00bb3e74.md#insn-00bb3f00)
- 新版 [`00bb4144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb40f8.md#insn-00bb4144) · [`00bb4164`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb40f8.md#insn-00bb4164) · [`00bb4184`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb40f8.md#insn-00bb4184)

~~~diff
- 00bb3ec0 ["INT_ADD", "register:40f0:8", ["const:bb3ec0:8", "const:4:8"]]
- 00bb3ec0 ["CALL", null, ["callee:00c5e420:8"]]
+ 00bb4144 ["INT_ADD", "register:40f0:8", ["const:bb4144:8", "const:4:8"]]
+ 00bb4144 ["CALL", null, ["callee:00c5e420:8"]]
- 00bb3ec0 bytes b4a80294
+ 00bb4144 bytes b7a80294
- 00bb3ee0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb3ee0 ["INT_ADD", "register:40f0:8", ["const:bb3ee0:8", "const:4:8"]]
- 00bb3ee0 ["CALLIND", null, ["register:0:8"]]
+ 00bb4164 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb4164 ["INT_ADD", "register:40f0:8", ["const:bb4164:8", "const:4:8"]]
+ 00bb4164 ["CALLIND", null, ["register:0:8"]]
- 00bb3ee0 bytes 00013fd6
+ 00bb4164 bytes 00013fd6
- 00bb3f00 ["INT_ADD", "register:40f0:8", ["const:bb3f00:8", "const:4:8"]]
- 00bb3f00 ["CALL", null, ["callee:00c595d0:8"]]
+ 00bb4184 ["INT_ADD", "register:40f0:8", ["const:bb4184:8", "const:4:8"]]
+ 00bb4184 ["CALL", null, ["callee:00c595d0:8"]]
- 00bb3f00 bytes 10950294
+ 00bb4184 bytes 13950294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b02df99d7fc5cf5abc34c9f5e1328ec8"></a>

### [`00bb41bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb41bc.md) → [`00bb4440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4440.md) _ZN11flatbuffers11StripPrefixERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md) [`00c5c890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c890.md) [`00c5e1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e1d0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5cb20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb20.md) [`00c5e460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e460.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb4200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb41bc.md#insn-00bb4200)
- 新版 [`00bb4484`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4440.md#insn-00bb4484)

~~~diff
- 00bb4200 ["INT_ADD", "register:40f0:8", ["const:bb4200:8", "const:4:8"]]
- 00bb4200 ["CALL", null, ["callee:00c5e460:8"]]
+ 00bb4484 ["INT_ADD", "register:40f0:8", ["const:bb4484:8", "const:4:8"]]
+ 00bb4484 ["CALL", null, ["callee:00c5e460:8"]]
- 00bb4200 bytes f4a70294
+ 00bb4484 bytes f7a70294
~~~


<a id="compare-8a15d9216d41249abe9c1070d6d9d667"></a>

### [`00bb4244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4244.md) → [`00bb44c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb44c8.md) _ZN11flatbuffers18ConCatPathFileNameERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEES8_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d7e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d7e0.md) · 呼出先 4件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md)
- 新版 呼出元 1件 [`00c5da70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da70.md) · 呼出先 4件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb4264`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4244.md#insn-00bb4264) · [`00bb42f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4244.md#insn-00bb42f8) · [`00bb4348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4244.md#insn-00bb4348)
- 新版 [`00bb44e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb44c8.md#insn-00bb44e8) · [`00bb457c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb44c8.md#insn-00bb457c) · [`00bb45cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb44c8.md#insn-00bb45cc)

~~~diff
- 00bb4264 ["INT_ADD", "register:40f0:8", ["const:bb4264:8", "const:4:8"]]
- 00bb4264 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00bb44e8 ["INT_ADD", "register:40f0:8", ["const:bb44e8:8", "const:4:8"]]
+ 00bb44e8 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00bb4264 bytes fba00294
+ 00bb44e8 bytes fea00294
- 00bb42f8 ["INT_ADD", "register:40f0:8", ["const:bb42f8:8", "const:4:8"]]
- 00bb42f8 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00bb457c ["INT_ADD", "register:40f0:8", ["const:bb457c:8", "const:4:8"]]
+ 00bb457c ["CALL", null, ["callee:00c5bc10:8"]]
- 00bb42f8 bytes a29d0294
+ 00bb457c bytes a59d0294
- 00bb4348 ["INT_ADD", "register:40f0:8", ["const:bb4348:8", "const:4:8"]]
- 00bb4348 ["CALL", null, ["callee:00c592b0:8"]]
+ 00bb45cc ["INT_ADD", "register:40f0:8", ["const:bb45cc:8", "const:4:8"]]
+ 00bb45cc ["CALL", null, ["callee:00c592b0:8"]]
- 00bb4348 bytes 36930294
+ 00bb45cc bytes 39930294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-74f802ceda33c1bd13758da6e2f2d958"></a>

### [`00bb43d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb43d4.md) → [`00bb4658`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4658.md) _ZN11flatbuffers9PosixPathEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d910.md) · 呼出先 1件 [`00c5c660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c660.md)
- 新版 呼出元 1件 [`00c5dba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dba0.md) · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb43ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb43d4.md#insn-00bb43ec)
- 新版 [`00bb4670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4658.md#insn-00bb4670)

~~~diff
- 00bb43ec ["INT_ADD", "register:40f0:8", ["const:bb43ec:8", "const:4:8"]]
- 00bb43ec ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00bb4670 ["INT_ADD", "register:40f0:8", ["const:bb4670:8", "const:4:8"]]
+ 00bb4670 ["CALL", null, ["callee:00c5c8f0:8"]]
- 00bb43ec bytes 9da00294
+ 00bb4670 bytes a0a00294
~~~


<a id="compare-e0a499f9a028a5e60d66cf7f79a57121"></a>

### [`00bb4528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4528.md) → [`00bb47ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb47ac.md) _ZN11flatbuffers9PosixPathERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5c660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c660.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb454c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4528.md#insn-00bb454c)
- 新版 [`00bb47d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb47ac.md#insn-00bb47d0)

~~~diff
- 00bb454c ["INT_ADD", "register:40f0:8", ["const:bb454c:8", "const:4:8"]]
- 00bb454c ["CALL", null, ["callee:00c5c8f0:8"]]
+ 00bb47d0 ["INT_ADD", "register:40f0:8", ["const:bb47d0:8", "const:4:8"]]
+ 00bb47d0 ["CALL", null, ["callee:00c5c8f0:8"]]
- 00bb454c bytes 45a00294
+ 00bb47d0 bytes 48a00294
~~~


<a id="compare-fa83b60828919f5e5bed6757f500498c"></a>

### [`00bb47ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb47ac.md) → [`00bb4a30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4a30.md) _ZN11flatbuffers12AbsolutePathERKNSt6__ndk112basic_stringIcNS0_11char_traitsIcEENS0_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d7c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d7c0.md) · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c59700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59700.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5da50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da50.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59990.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb47e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb47ac.md#insn-00bb47e8) · [`00bb4800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb47ac.md#insn-00bb4800) · [`00bb4810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb47ac.md#insn-00bb4810)
- 新版 [`00bb4a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4a30.md#insn-00bb4a6c) · [`00bb4a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4a30.md#insn-00bb4a84) · [`00bb4a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb4/00bb4a30.md#insn-00bb4a94)

~~~diff
- 00bb47e8 ["INT_ADD", "register:40f0:8", ["const:bb47e8:8", "const:4:8"]]
- 00bb47e8 ["CALL", null, ["callee:00c5e560:8"]]
+ 00bb4a6c ["INT_ADD", "register:40f0:8", ["const:bb4a6c:8", "const:4:8"]]
+ 00bb4a6c ["CALL", null, ["callee:00c5e560:8"]]
- 00bb47e8 bytes baa60294
+ 00bb4a6c bytes bda60294
- 00bb4800 ["INT_ADD", "register:40f0:8", ["const:bb4800:8", "const:4:8"]]
- 00bb4800 ["CALL", null, ["callee:00c59310:8"]]
+ 00bb4a84 ["INT_ADD", "register:40f0:8", ["const:bb4a84:8", "const:4:8"]]
+ 00bb4a84 ["CALL", null, ["callee:00c59310:8"]]
- 00bb4800 bytes 20920294
+ 00bb4a84 bytes 23920294
- 00bb4810 ["INT_ADD", "register:40f0:8", ["const:bb4810:8", "const:4:8"]]
- 00bb4810 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb4a94 ["INT_ADD", "register:40f0:8", ["const:bb4a94:8", "const:4:8"]]
+ 00bb4a94 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb4810 bytes 509e0294
+ 00bb4a94 bytes 539e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3ff8ef0a0cc0d6c0d0d1943287415beb"></a>

### [`00bb4ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4ea8.md) → [`00bb512c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb512c.md) _ZN11flatbuffers19SetGlobalTestLocaleEPKcPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb4ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4ea8.md#insn-00bb4ecc) · [`00bb4ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4ea8.md#insn-00bb4ee4) · [`00bb4f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4ea8.md#insn-00bb4f20)
- 新版 [`00bb5150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb512c.md#insn-00bb5150) · [`00bb5168`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb512c.md#insn-00bb5168) · [`00bb51a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb512c.md#insn-00bb51a4)

~~~diff
- 00bb4ecc ["INT_ADD", "register:40f0:8", ["const:bb4ecc:8", "const:4:8"]]
- 00bb4ecc ["CALL", null, ["callee:00c5e570:8"]]
+ 00bb5150 ["INT_ADD", "register:40f0:8", ["const:bb5150:8", "const:4:8"]]
+ 00bb5150 ["CALL", null, ["callee:00c5e570:8"]]
- 00bb4ecc bytes 05a50294
+ 00bb5150 bytes 08a50294
- 00bb4ee4 ["INT_ADD", "register:40f0:8", ["const:bb4ee4:8", "const:4:8"]]
- 00bb4ee4 ["CALL", null, ["callee:00c59310:8"]]
+ 00bb5168 ["INT_ADD", "register:40f0:8", ["const:bb5168:8", "const:4:8"]]
+ 00bb5168 ["CALL", null, ["callee:00c59310:8"]]
- 00bb4ee4 bytes 67900294
+ 00bb5168 bytes 6a900294
- 00bb4f20 ["INT_ADD", "register:40f0:8", ["const:bb4f20:8", "const:4:8"]]
- 00bb4f20 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb51a4 ["INT_ADD", "register:40f0:8", ["const:bb51a4:8", "const:4:8"]]
+ 00bb51a4 ["CALL", null, ["callee:00c591c0:8"]]
- 00bb4f20 bytes 04900294
+ 00bb51a4 bytes 07900294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a2ee117609849d3fc336880accf95c06"></a>

### [`00bb4fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4fa8.md) → [`00bb522c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb522c.md) _ZN11flatbuffers23ReadEnvironmentVariableEPKcPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 6件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5a940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a940.md)
- 新版 呼出元 0件  · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5abd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5abd0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb4fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4fa8.md#insn-00bb4fc4) · [`00bb4fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4fa8.md#insn-00bb4fdc) · [`00bb5018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb4/00bb4fa8.md#insn-00bb5018)
- 新版 [`00bb5248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb522c.md#insn-00bb5248) · [`00bb5260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb522c.md#insn-00bb5260) · [`00bb529c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb522c.md#insn-00bb529c)

~~~diff
- 00bb4fc4 ["INT_ADD", "register:40f0:8", ["const:bb4fc4:8", "const:4:8"]]
- 00bb4fc4 ["CALL", null, ["callee:00c5abd0:8"]]
+ 00bb5248 ["INT_ADD", "register:40f0:8", ["const:bb5248:8", "const:4:8"]]
+ 00bb5248 ["CALL", null, ["callee:00c5abd0:8"]]
- 00bb4fc4 bytes 5f960294
+ 00bb5248 bytes 62960294
- 00bb4fdc ["INT_ADD", "register:40f0:8", ["const:bb4fdc:8", "const:4:8"]]
- 00bb4fdc ["CALL", null, ["callee:00c59310:8"]]
+ 00bb5260 ["INT_ADD", "register:40f0:8", ["const:bb5260:8", "const:4:8"]]
+ 00bb5260 ["CALL", null, ["callee:00c59310:8"]]
- 00bb4fdc bytes 29900294
+ 00bb5260 bytes 2c900294
- 00bb5018 ["INT_ADD", "register:40f0:8", ["const:bb5018:8", "const:4:8"]]
- 00bb5018 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bb529c ["INT_ADD", "register:40f0:8", ["const:bb529c:8", "const:4:8"]]
+ 00bb529c ["CALL", null, ["callee:00c591c0:8"]]
- 00bb5018 bytes c68f0294
+ 00bb529c bytes c98f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d34bf869a690c31b79159551f4c5be3"></a>

### [`00bb5e14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb5e14.md) → [`00bb6098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6098.md) FUN_00bb6098

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bb50a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md) · 呼出先 3件 [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md) [`00c5e2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2f0.md) [`00c5e300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e300.md)
- 新版 呼出元 1件 [`00bb5324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md) · 呼出先 3件 [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5e580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e580.md) [`00c5e590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e590.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb5ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb5e14.md#insn-00bb5ef0) · [`00bb5f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb5e14.md#insn-00bb5f8c) · [`00bb5fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb5e14.md#insn-00bb5fac)
- 新版 [`00bb6174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6098.md#insn-00bb6174) · [`00bb6210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6098.md#insn-00bb6210) · [`00bb6230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6098.md#insn-00bb6230)

~~~diff
- 00bb5ef0 ["INT_ADD", "register:40f0:8", ["const:bb5ef0:8", "const:4:8"]]
- 00bb5ef0 ["CALL", null, ["callee:00c5e590:8"]]
+ 00bb6174 ["INT_ADD", "register:40f0:8", ["const:bb6174:8", "const:4:8"]]
+ 00bb6174 ["CALL", null, ["callee:00c5e590:8"]]
- 00bb5ef0 bytes 04a10294
+ 00bb6174 bytes 07a10294
- 00bb5f8c ["INT_ADD", "register:40f0:8", ["const:bb5f8c:8", "const:4:8"]]
- 00bb5f8c ["CALL", null, ["callee:00c5bc10:8"]]
+ 00bb6210 ["INT_ADD", "register:40f0:8", ["const:bb6210:8", "const:4:8"]]
+ 00bb6210 ["CALL", null, ["callee:00c5bc10:8"]]
- 00bb5f8c bytes 7d960294
+ 00bb6210 bytes 80960294
- 00bb5fac ["INT_ADD", "register:40f0:8", ["const:bb5fac:8", "const:4:8"]]
- 00bb5fac ["CALL", null, ["callee:00c5e590:8"]]
+ 00bb6230 ["INT_ADD", "register:40f0:8", ["const:bb6230:8", "const:4:8"]]
+ 00bb6230 ["CALL", null, ["callee:00c5e590:8"]]
- 00bb5fac bytes d5a00294
+ 00bb6230 bytes d8a00294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-54b6ed314cc0bd5f8988c7911542db38"></a>

### [`00bb61e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb61e0.md) → [`00bb6464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6464.md) _ZN11flatbuffers11CharToUpperEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bb50a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md) · 呼出先 1件 [`00c5e300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e300.md)
- 新版 呼出元 1件 [`00bb5324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md) · 呼出先 1件 [`00c5e590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e590.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb61ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb61e0.md#insn-00bb61ec)
- 新版 [`00bb6470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6464.md#insn-00bb6470)

~~~diff
- 00bb61ec ["INT_ADD", "register:40f0:8", ["const:bb61ec:8", "const:4:8"]]
- 00bb61ec ["CALL", null, ["callee:00c5e590:8"]]
+ 00bb6470 ["INT_ADD", "register:40f0:8", ["const:bb6470:8", "const:4:8"]]
+ 00bb6470 ["CALL", null, ["callee:00c5e590:8"]]
- 00bb61ec bytes 45a00294
+ 00bb6470 bytes 48a00294
~~~


<a id="compare-4e9504f96e725c757488900523869655"></a>

### [`00bb61f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb61f8.md) → [`00bb647c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb647c.md) _ZN11flatbuffers11CharToLowerEc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bb50a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb5/00bb50a0.md) · 呼出先 1件 [`00c5e2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e2f0.md)
- 新版 呼出元 1件 [`00bb5324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb5/00bb5324.md) · 呼出先 1件 [`00c5e580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb6204`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb61f8.md#insn-00bb6204)
- 新版 [`00bb6488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb647c.md#insn-00bb6488)

~~~diff
- 00bb6204 ["INT_ADD", "register:40f0:8", ["const:bb6204:8", "const:4:8"]]
- 00bb6204 ["CALL", null, ["callee:00c5e580:8"]]
+ 00bb6488 ["INT_ADD", "register:40f0:8", ["const:bb6488:8", "const:4:8"]]
+ 00bb6488 ["CALL", null, ["callee:00c5e580:8"]]
- 00bb6204 bytes 3ba00294
+ 00bb6488 bytes 3ea00294
~~~


<a id="compare-c29125df9ab583ac20422a0bbcb9d536"></a>

### [`00bb6210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6210.md) → [`00bb6494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6494.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE5seekgExNS_8ios_base7seekdirE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a890.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f90.md)
- 新版 呼出元 1件 [`00c5ab20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab20.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb6244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6210.md#insn-00bb6244) · [`00bb626c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6210.md#insn-00bb626c) · [`00bb62a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6210.md#insn-00bb62a0)
- 新版 [`00bb64c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6494.md#insn-00bb64c8) · [`00bb64f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6494.md#insn-00bb64f0) · [`00bb6524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6494.md#insn-00bb6524)

~~~diff
- 00bb6244 ["INT_ADD", "register:40f0:8", ["const:bb6244:8", "const:4:8"]]
- 00bb6244 ["CALL", null, ["callee:00c595d0:8"]]
+ 00bb64c8 ["INT_ADD", "register:40f0:8", ["const:bb64c8:8", "const:4:8"]]
+ 00bb64c8 ["CALL", null, ["callee:00c595d0:8"]]
- 00bb6244 bytes 3f8c0294
+ 00bb64c8 bytes 428c0294
- 00bb626c ["INT_ADD", "register:40f0:8", ["const:bb626c:8", "const:4:8"]]
- 00bb626c ["CALL", null, ["callee:00c5a220:8"]]
+ 00bb64f0 ["INT_ADD", "register:40f0:8", ["const:bb64f0:8", "const:4:8"]]
+ 00bb64f0 ["CALL", null, ["callee:00c5a220:8"]]
- 00bb626c bytes 498f0294
+ 00bb64f0 bytes 4c8f0294
- 00bb62a0 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb62a0 ["INT_ADD", "register:40f0:8", ["const:bb62a0:8", "const:4:8"]]
- 00bb62a0 ["CALLIND", null, ["register:0:8"]]
+ 00bb6524 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb6524 ["INT_ADD", "register:40f0:8", ["const:bb6524:8", "const:4:8"]]
+ 00bb6524 ["CALLIND", null, ["register:0:8"]]
- 00bb62a0 bytes 00013fd6
+ 00bb6524 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8e06c4ae16e6a5c467ca3c934af70003"></a>

### [`00bb62dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb62dc.md) → [`00bb6560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6560.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEE5tellgEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5a880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a880.md) · 呼出先 2件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f90.md)
- 新版 呼出元 1件 [`00c5ab10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5ab10.md) · 呼出先 2件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb6304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb62dc.md#insn-00bb6304) · [`00bb631c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb62dc.md#insn-00bb631c) · [`00bb6350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb62dc.md#insn-00bb6350)
- 新版 [`00bb6588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6560.md#insn-00bb6588) · [`00bb65a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6560.md#insn-00bb65a0) · [`00bb65d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6560.md#insn-00bb65d4)

~~~diff
- 00bb6304 ["INT_ADD", "register:40f0:8", ["const:bb6304:8", "const:4:8"]]
- 00bb6304 ["CALL", null, ["callee:00c595d0:8"]]
+ 00bb6588 ["INT_ADD", "register:40f0:8", ["const:bb6588:8", "const:4:8"]]
+ 00bb6588 ["CALL", null, ["callee:00c595d0:8"]]
- 00bb6304 bytes 0f8c0294
+ 00bb6588 bytes 128c0294
- 00bb631c ["INT_ADD", "register:40f0:8", ["const:bb631c:8", "const:4:8"]]
- 00bb631c ["CALL", null, ["callee:00c5a220:8"]]
+ 00bb65a0 ["INT_ADD", "register:40f0:8", ["const:bb65a0:8", "const:4:8"]]
+ 00bb65a0 ["CALL", null, ["callee:00c5a220:8"]]
- 00bb631c bytes 1d8f0294
+ 00bb65a0 bytes 208f0294
- 00bb6350 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb6350 ["INT_ADD", "register:40f0:8", ["const:bb6350:8", "const:4:8"]]
- 00bb6350 ["CALLIND", null, ["register:0:8"]]
+ 00bb65d4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb65d4 ["INT_ADD", "register:40f0:8", ["const:bb65d4:8", "const:4:8"]]
+ 00bb65d4 ["CALLIND", null, ["register:0:8"]]
- 00bb6350 bytes 00013fd6
+ 00bb65d4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4418c4090cd720f281243443c7341f9e"></a>

### [`00bb6388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6388.md) → [`00bb660c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb660c.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEElsEPNS_15basic_streambufIcS2_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e260.md) · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f90.md) [`00c5e190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e190.md)
- 新版 呼出元 1件 [`00c5e4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4f0.md) · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md) [`00c5e420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb63bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6388.md#insn-00bb63bc) · [`00bb63e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6388.md#insn-00bb63e8) · [`00bb6408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6388.md#insn-00bb6408)
- 新版 [`00bb6640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb660c.md#insn-00bb6640) · [`00bb666c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb660c.md#insn-00bb666c) · [`00bb668c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb660c.md#insn-00bb668c)

~~~diff
- 00bb63bc ["INT_ADD", "register:40f0:8", ["const:bb63bc:8", "const:4:8"]]
- 00bb63bc ["CALL", null, ["callee:00c5a220:8"]]
+ 00bb6640 ["INT_ADD", "register:40f0:8", ["const:bb6640:8", "const:4:8"]]
+ 00bb6640 ["CALL", null, ["callee:00c5a220:8"]]
- 00bb63bc bytes f58e0294
+ 00bb6640 bytes f88e0294
- 00bb63e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb63e8 ["INT_ADD", "register:40f0:8", ["const:bb63e8:8", "const:4:8"]]
- 00bb63e8 ["CALLIND", null, ["register:0:8"]]
+ 00bb666c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb666c ["INT_ADD", "register:40f0:8", ["const:bb666c:8", "const:4:8"]]
+ 00bb666c ["CALLIND", null, ["register:0:8"]]
- 00bb63e8 bytes 00013fd6
+ 00bb666c bytes 00013fd6
- 00bb6408 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb6408 ["INT_ADD", "register:40f0:8", ["const:bb6408:8", "const:4:8"]]
- 00bb6408 ["CALLIND", null, ["register:0:8"]]
+ 00bb668c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb668c ["INT_ADD", "register:40f0:8", ["const:bb668c:8", "const:4:8"]]
+ 00bb668c ["CALLIND", null, ["register:0:8"]]
- 00bb6408 bytes 00013fd6
+ 00bb668c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-04e05fcac004a872624e6adf6366c184"></a>

### [`00bb693c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb693c.md) → [`00bb6bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6bc0.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e250.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb694c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb693c.md#insn-00bb694c)
- 新版 [`00bb6bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6bc0.md#insn-00bb6bd0)

~~~diff
- 00bb694c ["INT_ADD", "register:40f0:8", ["const:bb694c:8", "const:4:8"]]
- 00bb694c ["CALL", null, ["callee:00c5e4e0:8"]]
+ 00bb6bd0 ["INT_ADD", "register:40f0:8", ["const:bb6bd0:8", "const:4:8"]]
+ 00bb6bd0 ["CALL", null, ["callee:00c5e4e0:8"]]
- 00bb694c bytes 419e0294
+ 00bb6bd0 bytes 449e0294
~~~


<a id="compare-fd376033d6dc67ad36069059d2ecdaec"></a>

### [`00bb6a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6a50.md) → [`00bb6cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6cd4.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE6setbufEPcl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00bb6578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6578.md) [`00bb68a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb68a0.md) [`00c0671c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c0671c.md) [`00c069d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c06/00c069d4.md) · 呼出先 2件 [`00c5cee0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cee0.md) [`00c5cef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cef0.md)
- 新版 呼出元 4件 [`00bb67fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb67fc.md) [`00bb6b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6b24.md) [`00c069a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c069a0.md) [`00c06c58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c06/00c06c58.md) · 呼出先 2件 [`00c5d170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d170.md) [`00c5d180`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d180.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb6a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6a50.md#insn-00bb6a88) · [`00bb6a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6a50.md#insn-00bb6a9c) · [`00bb6af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6a50.md#insn-00bb6af0)
- 新版 [`00bb6d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6cd4.md#insn-00bb6d0c) · [`00bb6d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6cd4.md#insn-00bb6d20) · [`00bb6d74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6cd4.md#insn-00bb6d74)

~~~diff
- 00bb6a88 ["INT_ADD", "register:40f0:8", ["const:bb6a88:8", "const:4:8"]]
- 00bb6a88 ["CALL", null, ["callee:00c5d170:8"]]
+ 00bb6d0c ["INT_ADD", "register:40f0:8", ["const:bb6d0c:8", "const:4:8"]]
+ 00bb6d0c ["CALL", null, ["callee:00c5d170:8"]]
- 00bb6a88 bytes 16990294
+ 00bb6d0c bytes 19990294
- 00bb6a9c ["INT_ADD", "register:40f0:8", ["const:bb6a9c:8", "const:4:8"]]
- 00bb6a9c ["CALL", null, ["callee:00c5d170:8"]]
+ 00bb6d20 ["INT_ADD", "register:40f0:8", ["const:bb6d20:8", "const:4:8"]]
+ 00bb6d20 ["CALL", null, ["callee:00c5d170:8"]]
- 00bb6a9c bytes 11990294
+ 00bb6d20 bytes 14990294
- 00bb6af0 ["INT_ADD", "register:40f0:8", ["const:bb6af0:8", "const:4:8"]]
- 00bb6af0 ["CALL", null, ["callee:00c5d180:8"]]
+ 00bb6d74 ["INT_ADD", "register:40f0:8", ["const:bb6d74:8", "const:4:8"]]
+ 00bb6d74 ["CALL", null, ["callee:00c5d180:8"]]
- 00bb6af0 bytes 00990294
+ 00bb6d74 bytes 03990294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8bb31318ce9f92c471647cc4111aa90d"></a>

### [`00bb6b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6b48.md) → [`00bb6dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6dcc.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE7seekoffExNS_8ios_base7seekdirEj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bb737c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb737c.md) [`00c5e280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e280.md) [`00c5e290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e290.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bb7600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md) [`00c5e510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e510.md) [`00c5e520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e520.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb6b74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6b48.md#insn-00bb6b74) · [`00bb6b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6b48.md#insn-00bb6b9c) · [`00bb6bcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6b48.md#insn-00bb6bcc)
- 新版 [`00bb6df8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6dcc.md#insn-00bb6df8) · [`00bb6e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6dcc.md#insn-00bb6e20) · [`00bb6e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6dcc.md#insn-00bb6e50)

~~~diff
- 00bb6b74 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb6b74 ["INT_ADD", "register:40f0:8", ["const:bb6b74:8", "const:4:8"]]
- 00bb6b74 ["CALLIND", null, ["register:0:8"]]
+ 00bb6df8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb6df8 ["INT_ADD", "register:40f0:8", ["const:bb6df8:8", "const:4:8"]]
+ 00bb6df8 ["CALLIND", null, ["register:0:8"]]
- 00bb6b74 bytes 00013fd6
+ 00bb6df8 bytes 00013fd6
- 00bb6b9c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb6b9c ["INT_ADD", "register:40f0:8", ["const:bb6b9c:8", "const:4:8"]]
- 00bb6b9c ["CALLIND", null, ["register:0:8"]]
+ 00bb6e20 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb6e20 ["INT_ADD", "register:40f0:8", ["const:bb6e20:8", "const:4:8"]]
+ 00bb6e20 ["CALLIND", null, ["register:0:8"]]
- 00bb6b9c bytes 00013fd6
+ 00bb6e20 bytes 00013fd6
- 00bb6bcc ["INT_ADD", "register:40f0:8", ["const:bb6bcc:8", "const:4:8"]]
- 00bb6bcc ["CALL", null, ["callee:00c5e510:8"]]
+ 00bb6e50 ["INT_ADD", "register:40f0:8", ["const:bb6e50:8", "const:4:8"]]
+ 00bb6e50 ["CALL", null, ["callee:00c5e510:8"]]
- 00bb6bcc bytes ad9d0294
+ 00bb6e50 bytes b09d0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec46ba0d136a7501ac74755b276be973"></a>

### [`00bb6c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6c08.md) → [`00bb6e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6e8c.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE7seekposENS_4fposI9mbstate_tEEj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e280.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb6c34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6c08.md#insn-00bb6c34) · [`00bb6c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6c08.md#insn-00bb6c48)
- 新版 [`00bb6eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6e8c.md#insn-00bb6eb8) · [`00bb6ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6e8c.md#insn-00bb6ecc)

~~~diff
- 00bb6c34 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb6c34 ["INT_ADD", "register:40f0:8", ["const:bb6c34:8", "const:4:8"]]
- 00bb6c34 ["CALLIND", null, ["register:0:8"]]
+ 00bb6eb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb6eb8 ["INT_ADD", "register:40f0:8", ["const:bb6eb8:8", "const:4:8"]]
+ 00bb6eb8 ["CALLIND", null, ["register:0:8"]]
- 00bb6c34 bytes 00013fd6
+ 00bb6eb8 bytes 00013fd6
- 00bb6c48 ["INT_ADD", "register:40f0:8", ["const:bb6c48:8", "const:4:8"]]
- 00bb6c48 ["CALL", null, ["callee:00c5e510:8"]]
+ 00bb6ecc ["INT_ADD", "register:40f0:8", ["const:bb6ecc:8", "const:4:8"]]
+ 00bb6ecc ["CALL", null, ["callee:00c5e510:8"]]
- 00bb6c48 bytes 8e9d0294
+ 00bb6ecc bytes 919d0294
~~~


<a id="compare-a7b6f00d813af2726a3ed3b132308db9"></a>

### [`00bb6c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6c78.md) → [`00bb6efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6efc.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE4syncEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c5e230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e230.md) · 呼出先 5件 [`00bb737c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb737c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b250.md) [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md) [`00c5e280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e280.md)
- 新版 呼出元 1件 [`00c5e4c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e4c0.md) · 呼出先 5件 [`00bb7600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b4e0.md) [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md) [`00c5e510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e510.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb6cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6c78.md#insn-00bb6cfc) · [`00bb6d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6c78.md#insn-00bb6d2c) · [`00bb6d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6c78.md#insn-00bb6d4c)
- 新版 [`00bb6f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6efc.md#insn-00bb6f80) · [`00bb6fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6efc.md#insn-00bb6fb0) · [`00bb6fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6efc.md#insn-00bb6fd0)

~~~diff
- 00bb6cfc ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb6cfc ["INT_ADD", "register:40f0:8", ["const:bb6cfc:8", "const:4:8"]]
- 00bb6cfc ["CALLIND", null, ["register:0:8"]]
+ 00bb6f80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb6f80 ["INT_ADD", "register:40f0:8", ["const:bb6f80:8", "const:4:8"]]
+ 00bb6f80 ["CALLIND", null, ["register:0:8"]]
- 00bb6cfc bytes 00013fd6
+ 00bb6f80 bytes 00013fd6
- 00bb6d2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb6d2c ["INT_ADD", "register:40f0:8", ["const:bb6d2c:8", "const:4:8"]]
- 00bb6d2c ["CALLIND", null, ["register:0:8"]]
+ 00bb6fb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb6fb0 ["INT_ADD", "register:40f0:8", ["const:bb6fb0:8", "const:4:8"]]
+ 00bb6fb0 ["CALLIND", null, ["register:0:8"]]
- 00bb6d2c bytes 00013fd6
+ 00bb6fb0 bytes 00013fd6
- 00bb6d4c ["INT_ADD", "register:40f0:8", ["const:bb6d4c:8", "const:4:8"]]
- 00bb6d4c ["CALL", null, ["callee:00c5b550:8"]]
+ 00bb6fd0 ["INT_ADD", "register:40f0:8", ["const:bb6fd0:8", "const:4:8"]]
+ 00bb6fd0 ["CALL", null, ["callee:00c5b550:8"]]
- 00bb6d4c bytes 5d910294
+ 00bb6fd0 bytes 60910294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dad089ddaf1163f29901301859c58e8e"></a>

### [`00bb6e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6e68.md) → [`00bb70ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb70ec.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE9underflowEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 4件 [`00bb737c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb737c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5b120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b120.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00bb7600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5b3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b3b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb6f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6e68.md#insn-00bb6f64) · [`00bb6f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6e68.md#insn-00bb6f8c) · [`00bb6fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6e68.md#insn-00bb6fbc)
- 新版 [`00bb71e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb70ec.md#insn-00bb71e8) · [`00bb7210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb70ec.md#insn-00bb7210) · [`00bb7240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb70ec.md#insn-00bb7240)

~~~diff
- 00bb6f64 ["INT_ADD", "register:40f0:8", ["const:bb6f64:8", "const:4:8"]]
- 00bb6f64 ["CALL", null, ["callee:00c59270:8"]]
+ 00bb71e8 ["INT_ADD", "register:40f0:8", ["const:bb71e8:8", "const:4:8"]]
+ 00bb71e8 ["CALL", null, ["callee:00c59270:8"]]
- 00bb6f64 bytes 1f880294
+ 00bb71e8 bytes 22880294
- 00bb6f8c ["INT_ADD", "register:40f0:8", ["const:bb6f8c:8", "const:4:8"]]
- 00bb6f8c ["CALL", null, ["callee:00c5b3b0:8"]]
+ 00bb7210 ["INT_ADD", "register:40f0:8", ["const:bb7210:8", "const:4:8"]]
+ 00bb7210 ["CALL", null, ["callee:00c5b3b0:8"]]
- 00bb6f8c bytes 65900294
+ 00bb7210 bytes 68900294
- 00bb6fbc ["INT_ADD", "register:40f0:8", ["const:bb6fbc:8", "const:4:8"]]
- 00bb6fbc ["CALL", null, ["callee:00c59270:8"]]
+ 00bb7240 ["INT_ADD", "register:40f0:8", ["const:bb7240:8", "const:4:8"]]
+ 00bb7240 ["CALL", null, ["callee:00c59270:8"]]
- 00bb6fbc bytes 09880294
+ 00bb7240 bytes 0c880294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b1f76f3a7a9a15dd6b8574fcf09c9d57"></a>

### [`00bb7144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7144.md) → [`00bb73c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb73c8.md) _ZNSt6__ndk113basic_filebufIcNS_11char_traitsIcEEE8overflowEi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 3件 [`00bb737c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb737c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b2c0.md)
- 新版 呼出元 0件  · 呼出先 3件 [`00bb7600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5b550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5b550.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb7238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7144.md#insn-00bb7238) · [`00bb7288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7144.md#insn-00bb7288) · [`00bb72c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7144.md#insn-00bb72c8)
- 新版 [`00bb74bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb73c8.md#insn-00bb74bc) · [`00bb750c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb73c8.md#insn-00bb750c) · [`00bb754c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb73c8.md#insn-00bb754c)

~~~diff
- 00bb7238 ["INT_ADD", "register:40f0:8", ["const:bb7238:8", "const:4:8"]]
- 00bb7238 ["CALL", null, ["callee:00c5b550:8"]]
+ 00bb74bc ["INT_ADD", "register:40f0:8", ["const:bb74bc:8", "const:4:8"]]
+ 00bb74bc ["CALL", null, ["callee:00c5b550:8"]]
- 00bb7238 bytes 22900294
+ 00bb74bc bytes 25900294
- 00bb7288 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bb7288 ["INT_ADD", "register:40f0:8", ["const:bb7288:8", "const:4:8"]]
- 00bb7288 ["CALLIND", null, ["register:0:8"]]
+ 00bb750c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bb750c ["INT_ADD", "register:40f0:8", ["const:bb750c:8", "const:4:8"]]
+ 00bb750c ["CALLIND", null, ["register:0:8"]]
- 00bb7288 bytes 00013fd6
+ 00bb750c bytes 00013fd6
- 00bb72c8 ["INT_ADD", "register:40f0:8", ["const:bb72c8:8", "const:4:8"]]
- 00bb72c8 ["CALL", null, ["callee:00c5b550:8"]]
+ 00bb754c ["INT_ADD", "register:40f0:8", ["const:bb754c:8", "const:4:8"]]
+ 00bb754c ["CALL", null, ["callee:00c5b550:8"]]
- 00bb72c8 bytes fe8f0294
+ 00bb754c bytes 01900294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-3b346c814e1a69281b208f81d015012a"></a>

### [`00bb737c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb737c.md) → [`00bb7600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md) FUN_00bb7600

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00bb6b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6b48.md) [`00bb6c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6c78.md) [`00bb6e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb6/00bb6e68.md) [`00bb7144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7144.md) · 呼出先 1件 [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 4件 [`00bb6dcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6dcc.md) [`00bb6efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb6/00bb6efc.md) [`00bb70ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb70ec.md) [`00bb73c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb73c8.md) · 呼出先 1件 [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb7384`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb737c.md#insn-00bb7384)
- 新版 [`00bb7608`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7600.md#insn-00bb7608)

~~~diff
- 00bb7384 ["INT_ADD", "register:40f0:8", ["const:bb7384:8", "const:4:8"]]
- 00bb7384 ["CALL", null, ["callee:00c5c470:8"]]
+ 00bb7608 ["INT_ADD", "register:40f0:8", ["const:bb7608:8", "const:4:8"]]
+ 00bb7608 ["CALL", null, ["callee:00c5c470:8"]]
- 00bb7384 bytes 97930294
+ 00bb7608 bytes 9a930294
~~~


<a id="compare-1ed6fa6479fbab2b6c0a1de261b71944"></a>

### [`00bb7390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7390.md) → [`00bb7614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7614.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb73a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7390.md#insn-00bb73a4)
- 新版 [`00bb7628`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7614.md#insn-00bb7628)

~~~diff
- 00bb73a4 ["INT_ADD", "register:40f0:8", ["const:bb73a4:8", "const:4:8"]]
- 00bb73a4 ["CALL", null, ["callee:00c5e410:8"]]
+ 00bb7628 ["INT_ADD", "register:40f0:8", ["const:bb7628:8", "const:4:8"]]
+ 00bb7628 ["CALL", null, ["callee:00c5e410:8"]]
- 00bb73a4 bytes 779b0294
+ 00bb7628 bytes 7a9b0294
~~~


<a id="compare-61da6287a05affcb887fece0e41e1f53"></a>

### [`00bb73cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb73cc.md) → [`00bb7650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7650.md) _ZTv0_n24_NSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb73e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb73cc.md#insn-00bb73e8)
- 新版 [`00bb766c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7650.md#insn-00bb766c)

~~~diff
- 00bb73e8 ["INT_ADD", "register:40f0:8", ["const:bb73e8:8", "const:4:8"]]
- 00bb73e8 ["CALL", null, ["callee:00c5e410:8"]]
+ 00bb766c ["INT_ADD", "register:40f0:8", ["const:bb766c:8", "const:4:8"]]
+ 00bb766c ["CALL", null, ["callee:00c5e410:8"]]
- 00bb73e8 bytes 669b0294
+ 00bb766c bytes 699b0294
~~~


<a id="compare-073d253c4fc9aa7c715558f287417ae9"></a>

### [`00bb7734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7734.md) → [`00bb79b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79b8.md) FUN_00bb79b8

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bb9c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9c6c.md) · 呼出先 2件 [`00c5bb70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb70.md) [`00c5bd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd00.md)
- 新版 呼出元 1件 [`00bb9ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md) · 呼出先 2件 [`00c5be00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5be00.md) [`00c5bf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb7744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7734.md#insn-00bb7744)
- 新版 [`00bb79c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79b8.md#insn-00bb79c8)

~~~diff
- 00bb7744 ["INT_ADD", "register:40f0:8", ["const:bb7744:8", "const:4:8"]]
- 00bb7744 ["CALL", null, ["callee:00c5bf90:8"]]
+ 00bb79c8 ["INT_ADD", "register:40f0:8", ["const:bb79c8:8", "const:4:8"]]
+ 00bb79c8 ["CALL", null, ["callee:00c5bf90:8"]]
- 00bb7744 bytes 6f910294
+ 00bb79c8 bytes 72910294
~~~


<a id="compare-65d44c6ff7ade90de77b9ac3d946de97"></a>

### [`00bb7774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7774.md) → [`00bb79f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79f8.md) FUN_00bb79f8

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bb9c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9c6c.md) · 呼出先 2件 [`00c5bd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd00.md) [`00c5e4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4e0.md)
- 新版 呼出元 1件 [`00bb9ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9ef0.md) · 呼出先 2件 [`00c5bf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf90.md) [`00c5e770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e770.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb7784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7774.md#insn-00bb7784)
- 新版 [`00bb7a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb79f8.md#insn-00bb7a08)

~~~diff
- 00bb7784 ["INT_ADD", "register:40f0:8", ["const:bb7784:8", "const:4:8"]]
- 00bb7784 ["CALL", null, ["callee:00c5bf90:8"]]
+ 00bb7a08 ["INT_ADD", "register:40f0:8", ["const:bb7a08:8", "const:4:8"]]
+ 00bb7a08 ["CALL", null, ["callee:00c5bf90:8"]]
- 00bb7784 bytes 5f910294
+ 00bb7a08 bytes 62910294
~~~


<a id="compare-ccd00fcc5959866feed90cfaeb24d0c3"></a>

### [`00bb77e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb77e8.md) → [`00bb7a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7a6c.md) _ZN8firebase9messaging8internal38UnregisterTerminateOnDefaultAppDestroyEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e4d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4d0.md) · 呼出先 5件 [`00c5bc70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc70.md) [`00c5bc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bc90.md) [`00c5bcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcb0.md) [`00c5bd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd00.md) [`00c5e4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4b0.md)
- 新版 呼出元 1件 [`00c5e760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e760.md) · 呼出先 5件 [`00c5bf00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf00.md) [`00c5bf20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf20.md) [`00c5bf40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf40.md) [`00c5bf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf90.md) [`00c5e740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e740.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb77f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb77e8.md#insn-00bb77f8) · [`00bb7800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb77e8.md#insn-00bb7800) · [`00bb7808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb77e8.md#insn-00bb7808)
- 新版 [`00bb7a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7a6c.md#insn-00bb7a7c) · [`00bb7a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7a6c.md#insn-00bb7a84) · [`00bb7a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7a6c.md#insn-00bb7a8c)

~~~diff
- 00bb77f8 ["INT_ADD", "register:40f0:8", ["const:bb77f8:8", "const:4:8"]]
- 00bb77f8 ["CALL", null, ["callee:00c5bf00:8"]]
+ 00bb7a7c ["INT_ADD", "register:40f0:8", ["const:bb7a7c:8", "const:4:8"]]
+ 00bb7a7c ["CALL", null, ["callee:00c5bf00:8"]]
- 00bb77f8 bytes 1e910294
+ 00bb7a7c bytes 21910294
- 00bb7800 ["INT_ADD", "register:40f0:8", ["const:bb7800:8", "const:4:8"]]
- 00bb7800 ["CALL", null, ["callee:00c5e740:8"]]
+ 00bb7a84 ["INT_ADD", "register:40f0:8", ["const:bb7a84:8", "const:4:8"]]
+ 00bb7a84 ["CALL", null, ["callee:00c5e740:8"]]
- 00bb7800 bytes 2c9b0294
+ 00bb7a84 bytes 2f9b0294
- 00bb7808 ["INT_ADD", "register:40f0:8", ["const:bb7808:8", "const:4:8"]]
- 00bb7808 ["CALL", null, ["callee:00c5bf90:8"]]
+ 00bb7a8c ["INT_ADD", "register:40f0:8", ["const:bb7a8c:8", "const:4:8"]]
+ 00bb7a8c ["CALL", null, ["callee:00c5bf90:8"]]
- 00bb7808 bytes 3e910294
+ 00bb7a8c bytes 41910294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c4bad0fdad08588090498aaa17ea61d4"></a>

### [`00bb7e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7e8c.md) → [`00bb8110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8110.md) _ZN8firebase9messaging20PollableListenerImplD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e420.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb40.md) [`00c5e500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e500.md)
- 新版 呼出元 1件 [`00c5e6b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6b0.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md) [`00c5e790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e790.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb7ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7e8c.md#insn-00bb7ea8) · [`00bb7ebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7e8c.md#insn-00bb7ebc) · [`00bb7ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7e8c.md#insn-00bb7ef0)
- 新版 [`00bb812c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8110.md#insn-00bb812c) · [`00bb8140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8110.md#insn-00bb8140) · [`00bb8174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8110.md#insn-00bb8174)

~~~diff
- 00bb7ea8 ["INT_ADD", "register:40f0:8", ["const:bb7ea8:8", "const:4:8"]]
- 00bb7ea8 ["CALL", null, ["callee:00c5e790:8"]]
+ 00bb812c ["INT_ADD", "register:40f0:8", ["const:bb812c:8", "const:4:8"]]
+ 00bb812c ["CALL", null, ["callee:00c5e790:8"]]
- 00bb7ea8 bytes 96990294
+ 00bb812c bytes 99990294
- 00bb7ebc ["INT_ADD", "register:40f0:8", ["const:bb7ebc:8", "const:4:8"]]
- 00bb7ebc ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb8140 ["INT_ADD", "register:40f0:8", ["const:bb8140:8", "const:4:8"]]
+ 00bb8140 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb7ebc bytes 25840294
+ 00bb8140 bytes 28840294
- 00bb7ef0 ["INT_ADD", "register:40f0:8", ["const:bb7ef0:8", "const:4:8"]]
- 00bb7ef0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb8174 ["INT_ADD", "register:40f0:8", ["const:bb8174:8", "const:4:8"]]
+ 00bb8174 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb7ef0 bytes 18840294
+ 00bb8174 bytes 1b840294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97451c94bcdf873d01901fa2c5e13fed"></a>

### [`00bb7fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7fa4.md) → [`00bb8228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8228.md) _ZN8firebase9messaging20PollableListenerImpl9OnMessageERKNS0_7MessageE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e410.md) · 呼出先 6件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5e480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e480.md) [`00c5e490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e490.md)
- 新版 呼出元 1件 [`00c5e6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e6a0.md) · 呼出先 6件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e710.md) [`00c5e720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e720.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb7fcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7fa4.md#insn-00bb7fcc) · [`00bb7fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7fa4.md#insn-00bb7fd4) · [`00bb8000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb7fa4.md#insn-00bb8000)
- 新版 [`00bb8250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8228.md#insn-00bb8250) · [`00bb8258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8228.md#insn-00bb8258) · [`00bb8284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8228.md#insn-00bb8284)

~~~diff
- 00bb7fcc ["INT_ADD", "register:40f0:8", ["const:bb7fcc:8", "const:4:8"]]
- 00bb7fcc ["CALL", null, ["callee:00c5e710:8"]]
+ 00bb8250 ["INT_ADD", "register:40f0:8", ["const:bb8250:8", "const:4:8"]]
+ 00bb8250 ["CALL", null, ["callee:00c5e710:8"]]
- 00bb7fcc bytes 2d990294
+ 00bb8250 bytes 30990294
- 00bb7fd4 ["INT_ADD", "register:40f0:8", ["const:bb7fd4:8", "const:4:8"]]
- 00bb7fd4 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb8258 ["INT_ADD", "register:40f0:8", ["const:bb8258:8", "const:4:8"]]
+ 00bb8258 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb7fd4 bytes b38e0294
+ 00bb8258 bytes b68e0294
- 00bb8000 ["INT_ADD", "register:40f0:8", ["const:bb8000:8", "const:4:8"]]
- 00bb8000 ["CALL", null, ["callee:00c5e7e0:8"]]
+ 00bb8284 ["INT_ADD", "register:40f0:8", ["const:bb8284:8", "const:4:8"]]
+ 00bb8284 ["CALL", null, ["callee:00c5e7e0:8"]]
- 00bb8000 bytes 54990294
+ 00bb8284 bytes 57990294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-761dc39f8b50c3d92bb8f9c19216ce74"></a>

### [`00bb80b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb80b8.md) → [`00bb833c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb833c.md) _ZN8firebase9messaging20PollableListenerImpl15OnTokenReceivedEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e3b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e3b0.md) · 呼出先 4件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5e640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e640.md) · 呼出先 4件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb80d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb80b8.md#insn-00bb80d0) · [`00bb80dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb80b8.md#insn-00bb80dc) · [`00bb80ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb80b8.md#insn-00bb80ec)
- 新版 [`00bb8354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb833c.md#insn-00bb8354) · [`00bb8360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb833c.md#insn-00bb8360) · [`00bb8370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb833c.md#insn-00bb8370)

~~~diff
- 00bb80d0 ["INT_ADD", "register:40f0:8", ["const:bb80d0:8", "const:4:8"]]
- 00bb80d0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb8354 ["INT_ADD", "register:40f0:8", ["const:bb8354:8", "const:4:8"]]
+ 00bb8354 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb80d0 bytes 748e0294
+ 00bb8354 bytes 778e0294
- 00bb80dc ["INT_ADD", "register:40f0:8", ["const:bb80dc:8", "const:4:8"]]
- 00bb80dc ["CALL", null, ["callee:00c59310:8"]]
+ 00bb8360 ["INT_ADD", "register:40f0:8", ["const:bb8360:8", "const:4:8"]]
+ 00bb8360 ["CALL", null, ["callee:00c59310:8"]]
- 00bb80dc bytes e9830294
+ 00bb8360 bytes ec830294
- 00bb80ec ["INT_ADD", "register:40f0:8", ["const:bb80ec:8", "const:4:8"]]
- 00bb80ec ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb8370 ["INT_ADD", "register:40f0:8", ["const:bb8370:8", "const:4:8"]]
+ 00bb8370 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb80ec bytes 19900294
+ 00bb8370 bytes 1c900294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-602653494a0525296c651fae4bab6369"></a>

### [`00bb812c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb812c.md) → [`00bb83b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83b0.md) _ZN8firebase9messaging20PollableListenerImpl22OnRegistrationReceivedEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e3f0.md) · 呼出先 4件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5e680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e680.md) · 呼出先 4件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb812c.md#insn-00bb8144) · [`00bb8150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb812c.md#insn-00bb8150) · [`00bb8160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb812c.md#insn-00bb8160)
- 新版 [`00bb83c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83b0.md#insn-00bb83c8) · [`00bb83d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83b0.md#insn-00bb83d4) · [`00bb83e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb83b0.md#insn-00bb83e4)

~~~diff
- 00bb8144 ["INT_ADD", "register:40f0:8", ["const:bb8144:8", "const:4:8"]]
- 00bb8144 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb83c8 ["INT_ADD", "register:40f0:8", ["const:bb83c8:8", "const:4:8"]]
+ 00bb83c8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb8144 bytes 578e0294
+ 00bb83c8 bytes 5a8e0294
- 00bb8150 ["INT_ADD", "register:40f0:8", ["const:bb8150:8", "const:4:8"]]
- 00bb8150 ["CALL", null, ["callee:00c59310:8"]]
+ 00bb83d4 ["INT_ADD", "register:40f0:8", ["const:bb83d4:8", "const:4:8"]]
+ 00bb83d4 ["CALL", null, ["callee:00c59310:8"]]
- 00bb8150 bytes cc830294
+ 00bb83d4 bytes cf830294
- 00bb8160 ["INT_ADD", "register:40f0:8", ["const:bb8160:8", "const:4:8"]]
- 00bb8160 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb83e4 ["INT_ADD", "register:40f0:8", ["const:bb83e4:8", "const:4:8"]]
+ 00bb83e4 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb8160 bytes fc8f0294
+ 00bb83e4 bytes ff8f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6d0d2329bcdf29b862072c9a0c81ef23"></a>

### [`00bb81a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb81a0.md) → [`00bb8424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8424.md) _ZN8firebase9messaging20PollableListenerImpl24OnUnregistrationReceivedEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e400.md) · 呼出先 4件 [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5e690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e690.md) · 呼出先 4件 [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb81b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb81a0.md#insn-00bb81b8) · [`00bb81c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb81a0.md#insn-00bb81c4) · [`00bb81d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb81a0.md#insn-00bb81d4)
- 新版 [`00bb843c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8424.md#insn-00bb843c) · [`00bb8448`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8424.md#insn-00bb8448) · [`00bb8458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8424.md#insn-00bb8458)

~~~diff
- 00bb81b8 ["INT_ADD", "register:40f0:8", ["const:bb81b8:8", "const:4:8"]]
- 00bb81b8 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb843c ["INT_ADD", "register:40f0:8", ["const:bb843c:8", "const:4:8"]]
+ 00bb843c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb81b8 bytes 3a8e0294
+ 00bb843c bytes 3d8e0294
- 00bb81c4 ["INT_ADD", "register:40f0:8", ["const:bb81c4:8", "const:4:8"]]
- 00bb81c4 ["CALL", null, ["callee:00c59310:8"]]
+ 00bb8448 ["INT_ADD", "register:40f0:8", ["const:bb8448:8", "const:4:8"]]
+ 00bb8448 ["CALL", null, ["callee:00c59310:8"]]
- 00bb81c4 bytes af830294
+ 00bb8448 bytes b2830294
- 00bb81d4 ["INT_ADD", "register:40f0:8", ["const:bb81d4:8", "const:4:8"]]
- 00bb81d4 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb8458 ["INT_ADD", "register:40f0:8", ["const:bb8458:8", "const:4:8"]]
+ 00bb8458 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb81d4 bytes df8f0294
+ 00bb8458 bytes e28f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-108148f9a985c7181159c23a94f44f73"></a>

### [`00bb8214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8214.md) → [`00bb8498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8498.md) _ZN8firebase9messaging20PollableListenerImpl11PollMessageEPNS0_7MessageE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e3a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e3a0.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5e490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e490.md) [`00c5e4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4a0.md)
- 新版 呼出元 1件 [`00c5e630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e630.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5e720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e720.md) [`00c5e730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e730.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8214.md#insn-00bb8228) · [`00bb8258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8214.md#insn-00bb8258) · [`00bb827c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8214.md#insn-00bb827c)
- 新版 [`00bb84ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8498.md#insn-00bb84ac) · [`00bb84dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8498.md#insn-00bb84dc) · [`00bb8500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8498.md#insn-00bb8500)

~~~diff
- 00bb8228 ["INT_ADD", "register:40f0:8", ["const:bb8228:8", "const:4:8"]]
- 00bb8228 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb84ac ["INT_ADD", "register:40f0:8", ["const:bb84ac:8", "const:4:8"]]
+ 00bb84ac ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb8228 bytes 1e8e0294
+ 00bb84ac bytes 218e0294
- 00bb8258 ["INT_ADD", "register:40f0:8", ["const:bb8258:8", "const:4:8"]]
- 00bb8258 ["CALL", null, ["callee:00c5e730:8"]]
+ 00bb84dc ["INT_ADD", "register:40f0:8", ["const:bb84dc:8", "const:4:8"]]
+ 00bb84dc ["CALL", null, ["callee:00c5e730:8"]]
- 00bb8258 bytes 92980294
+ 00bb84dc bytes 95980294
- 00bb827c ["INT_ADD", "register:40f0:8", ["const:bb827c:8", "const:4:8"]]
- 00bb827c ["CALL", null, ["callee:00c5e720:8"]]
+ 00bb8500 ["INT_ADD", "register:40f0:8", ["const:bb8500:8", "const:4:8"]]
+ 00bb8500 ["CALL", null, ["callee:00c5e720:8"]]
- 00bb827c bytes 85980294
+ 00bb8500 bytes 88980294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a722a422070f2f65a4c37ffa95adf109"></a>

### [`00bb8304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8304.md) → [`00bb8588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8588.md) _ZN8firebase9messaging16PollableListener21PollRegistrationTokenEPb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e3e0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e670.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8304.md#insn-00bb8328)
- 新版 [`00bb85ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8588.md#insn-00bb85ac)

~~~diff
- 00bb8328 ["INT_ADD", "register:40f0:8", ["const:bb8328:8", "const:4:8"]]
- 00bb8328 ["CALL", null, ["callee:00c5e670:8"]]
+ 00bb85ac ["INT_ADD", "register:40f0:8", ["const:bb85ac:8", "const:4:8"]]
+ 00bb85ac ["CALL", null, ["callee:00c5e670:8"]]
- 00bb8328 bytes 2e980294
+ 00bb85ac bytes 31980294
~~~


<a id="compare-1859314055e3d7777b4653ce1a29e453"></a>

### [`00bb835c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb835c.md) → [`00bb85e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb85e0.md) _ZN8firebase9messaging20PollableListenerImpl21PollRegistrationTokenEPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e3e0.md) · 呼出先 3件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5e670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e670.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb835c.md#insn-00bb8374) · [`00bb83ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb835c.md#insn-00bb83ac) · [`00bb83e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb835c.md#insn-00bb83e4)
- 新版 [`00bb85f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb85e0.md#insn-00bb85f8) · [`00bb8630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb85e0.md#insn-00bb8630) · [`00bb8668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb85e0.md#insn-00bb8668)

~~~diff
- 00bb8374 ["INT_ADD", "register:40f0:8", ["const:bb8374:8", "const:4:8"]]
- 00bb8374 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb85f8 ["INT_ADD", "register:40f0:8", ["const:bb85f8:8", "const:4:8"]]
+ 00bb85f8 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb8374 bytes cb8d0294
+ 00bb85f8 bytes ce8d0294
- 00bb83ac ["INT_ADD", "register:40f0:8", ["const:bb83ac:8", "const:4:8"]]
- 00bb83ac ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb8630 ["INT_ADD", "register:40f0:8", ["const:bb8630:8", "const:4:8"]]
+ 00bb8630 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb83ac bytes 698f0294
+ 00bb8630 bytes 6c8f0294
- 00bb83e4 ["INT_ADD", "register:40f0:8", ["const:bb83e4:8", "const:4:8"]]
- 00bb83e4 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bb8668 ["INT_ADD", "register:40f0:8", ["const:bb8668:8", "const:4:8"]]
+ 00bb8668 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bb83e4 bytes b38d0294
+ 00bb8668 bytes b68d0294
~~~


<a id="compare-861e638775e5a15204e7f4aef609c4df"></a>

### [`00bb8418`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8418.md) → [`00bb869c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb869c.md) _ZN8firebase9messaging16PollableListener16PollRegistrationEPb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e3c0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e650.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb843c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8418.md#insn-00bb843c)
- 新版 [`00bb86c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb869c.md#insn-00bb86c0)

~~~diff
- 00bb843c ["INT_ADD", "register:40f0:8", ["const:bb843c:8", "const:4:8"]]
- 00bb843c ["CALL", null, ["callee:00c5e650:8"]]
+ 00bb86c0 ["INT_ADD", "register:40f0:8", ["const:bb86c0:8", "const:4:8"]]
+ 00bb86c0 ["CALL", null, ["callee:00c5e650:8"]]
- 00bb843c bytes e1970294
+ 00bb86c0 bytes e4970294
~~~


<a id="compare-40d81d9b1ee9ecc46d93ec51e2cc72ee"></a>

### [`00bb8470`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8470.md) → [`00bb86f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb86f4.md) _ZN8firebase9messaging20PollableListenerImpl16PollRegistrationEPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e3c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e3c0.md) · 呼出先 3件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5e650`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e650.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8470.md#insn-00bb8488) · [`00bb84c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8470.md#insn-00bb84c0) · [`00bb84f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8470.md#insn-00bb84f8)
- 新版 [`00bb870c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb86f4.md#insn-00bb870c) · [`00bb8744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb86f4.md#insn-00bb8744) · [`00bb877c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb86f4.md#insn-00bb877c)

~~~diff
- 00bb8488 ["INT_ADD", "register:40f0:8", ["const:bb8488:8", "const:4:8"]]
- 00bb8488 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb870c ["INT_ADD", "register:40f0:8", ["const:bb870c:8", "const:4:8"]]
+ 00bb870c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb8488 bytes 868d0294
+ 00bb870c bytes 898d0294
- 00bb84c0 ["INT_ADD", "register:40f0:8", ["const:bb84c0:8", "const:4:8"]]
- 00bb84c0 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb8744 ["INT_ADD", "register:40f0:8", ["const:bb8744:8", "const:4:8"]]
+ 00bb8744 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb84c0 bytes 248f0294
+ 00bb8744 bytes 278f0294
- 00bb84f8 ["INT_ADD", "register:40f0:8", ["const:bb84f8:8", "const:4:8"]]
- 00bb84f8 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bb877c ["INT_ADD", "register:40f0:8", ["const:bb877c:8", "const:4:8"]]
+ 00bb877c ["CALL", null, ["callee:00c5bd40:8"]]
- 00bb84f8 bytes 6e8d0294
+ 00bb877c bytes 718d0294
~~~


<a id="compare-cde756472aafa15d0403a992ce268254"></a>

### [`00bb852c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb852c.md) → [`00bb87b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb87b0.md) _ZN8firebase9messaging16PollableListener18PollUnregistrationEPb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e3d0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e660.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb852c.md#insn-00bb8550)
- 新版 [`00bb87d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb87b0.md#insn-00bb87d4)

~~~diff
- 00bb8550 ["INT_ADD", "register:40f0:8", ["const:bb8550:8", "const:4:8"]]
- 00bb8550 ["CALL", null, ["callee:00c5e660:8"]]
+ 00bb87d4 ["INT_ADD", "register:40f0:8", ["const:bb87d4:8", "const:4:8"]]
+ 00bb87d4 ["CALL", null, ["callee:00c5e660:8"]]
- 00bb8550 bytes a0970294
+ 00bb87d4 bytes a3970294
~~~


<a id="compare-8fe7ac885de0eb487101a75bd315229a"></a>

### [`00bb8584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8584.md) → [`00bb8808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8808.md) _ZN8firebase9messaging20PollableListenerImpl18PollUnregistrationEPNSt6__ndk112basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e3d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e3d0.md) · 呼出先 3件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5e660`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e660.md) · 呼出先 3件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb859c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8584.md#insn-00bb859c) · [`00bb85d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8584.md#insn-00bb85d4) · [`00bb860c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8584.md#insn-00bb860c)
- 新版 [`00bb8820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8808.md#insn-00bb8820) · [`00bb8858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8808.md#insn-00bb8858) · [`00bb8890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8808.md#insn-00bb8890)

~~~diff
- 00bb859c ["INT_ADD", "register:40f0:8", ["const:bb859c:8", "const:4:8"]]
- 00bb859c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bb8820 ["INT_ADD", "register:40f0:8", ["const:bb8820:8", "const:4:8"]]
+ 00bb8820 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bb859c bytes 418d0294
+ 00bb8820 bytes 448d0294
- 00bb85d4 ["INT_ADD", "register:40f0:8", ["const:bb85d4:8", "const:4:8"]]
- 00bb85d4 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb8858 ["INT_ADD", "register:40f0:8", ["const:bb8858:8", "const:4:8"]]
+ 00bb8858 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb85d4 bytes df8e0294
+ 00bb8858 bytes e28e0294
- 00bb860c ["INT_ADD", "register:40f0:8", ["const:bb860c:8", "const:4:8"]]
- 00bb860c ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bb8890 ["INT_ADD", "register:40f0:8", ["const:bb8890:8", "const:4:8"]]
+ 00bb8890 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bb860c bytes 298d0294
+ 00bb8890 bytes 2c8d0294
~~~


<a id="compare-d3ab16a1bf42119aa83c617cf2c3da05"></a>

### [`00bb86dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb86dc.md) → [`00bb8960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8960.md) FUN_00bb8960

採用 · 移動量 `+0x284` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bb77a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb7/00bb77a8.md) · 呼出先 3件 [`00c5bd40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd40.md) [`00c5e4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4b0.md) [`00c5e4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4e0.md)
- 新版 呼出元 1件 [`00bb7a2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb7/00bb7a2c.md) · 呼出先 3件 [`00c5bfd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfd0.md) [`00c5e740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e740.md) [`00c5e770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e770.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb86ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb86dc.md#insn-00bb86ec) · [`00bb86f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb86dc.md#insn-00bb86f0)
- 新版 [`00bb8970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8960.md#insn-00bb8970) · [`00bb8974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8960.md#insn-00bb8974)

~~~diff
- 00bb86ec ["INT_ADD", "register:40f0:8", ["const:bb86ec:8", "const:4:8"]]
- 00bb86ec ["CALL", null, ["callee:00c5bfd0:8"]]
+ 00bb8970 ["INT_ADD", "register:40f0:8", ["const:bb8970:8", "const:4:8"]]
+ 00bb8970 ["CALL", null, ["callee:00c5bfd0:8"]]
- 00bb86ec bytes 958d0294
+ 00bb8970 bytes 988d0294
- 00bb86f0 ["INT_ADD", "register:40f0:8", ["const:bb86f0:8", "const:4:8"]]
- 00bb86f0 ["CALL", null, ["callee:00c5e740:8"]]
+ 00bb8974 ["INT_ADD", "register:40f0:8", ["const:bb8974:8", "const:4:8"]]
+ 00bb8974 ["CALL", null, ["callee:00c5e740:8"]]
- 00bb86f0 bytes 70970294
+ 00bb8974 bytes 73970294
~~~


<a id="compare-0ff91cfb6fdd8fce1e06cb71b56b0777"></a>

### [`00bb8708`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8708.md) → [`00bb898c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb898c.md) _ZNSt6__ndk112__deque_baseIN8firebase9messaging7MessageENS_9allocatorIS3_EEE5clearEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e500`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e500.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e490.md)
- 新版 呼出元 1件 [`00c5e790`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e790.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e720.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8708.md#insn-00bb8788) · [`00bb87cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8708.md#insn-00bb87cc)
- 新版 [`00bb8a0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb898c.md#insn-00bb8a0c) · [`00bb8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb898c.md#insn-00bb8a50)

~~~diff
- 00bb8788 ["INT_ADD", "register:40f0:8", ["const:bb8788:8", "const:4:8"]]
- 00bb8788 ["CALL", null, ["callee:00c5e720:8"]]
+ 00bb8a0c ["INT_ADD", "register:40f0:8", ["const:bb8a0c:8", "const:4:8"]]
+ 00bb8a0c ["CALL", null, ["callee:00c5e720:8"]]
- 00bb8788 bytes 42970294
+ 00bb8a0c bytes 45970294
- 00bb87cc ["INT_ADD", "register:40f0:8", ["const:bb87cc:8", "const:4:8"]]
- 00bb87cc ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb8a50 ["INT_ADD", "register:40f0:8", ["const:bb8a50:8", "const:4:8"]]
+ 00bb8a50 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb87cc bytes e1810294
+ 00bb8a50 bytes e4810294
~~~


<a id="compare-fdd2cfaf88d613cd5ef3134a5de851e1"></a>

### [`00bb8820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8820.md) → [`00bb8aa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8aa4.md) _ZN8firebase9messaging7MessageD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e490.md) · 呼出先 3件 [`0046d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046d/0046d7f0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e370.md)
- 新版 呼出元 1件 [`00c5e720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e720.md) · 呼出先 3件 [`0046d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046d/0046d800.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e600.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb883c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8820.md#insn-00bb883c) · [`00bb8844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8820.md#insn-00bb8844) · [`00bb888c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8820.md#insn-00bb888c)
- 新版 [`00bb8ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8aa4.md#insn-00bb8ac0) · [`00bb8ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8aa4.md#insn-00bb8ac8) · [`00bb8b10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8aa4.md#insn-00bb8b10)

~~~diff
- 00bb883c ["INT_ADD", "register:40f0:8", ["const:bb883c:8", "const:4:8"]]
- 00bb883c ["CALL", null, ["callee:00c5e600:8"]]
+ 00bb8ac0 ["INT_ADD", "register:40f0:8", ["const:bb8ac0:8", "const:4:8"]]
+ 00bb8ac0 ["CALL", null, ["callee:00c5e600:8"]]
- 00bb883c bytes cd960294
+ 00bb8ac0 bytes d0960294
- 00bb8844 ["INT_ADD", "register:40f0:8", ["const:bb8844:8", "const:4:8"]]
- 00bb8844 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb8ac8 ["INT_ADD", "register:40f0:8", ["const:bb8ac8:8", "const:4:8"]]
+ 00bb8ac8 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb8844 bytes c3810294
+ 00bb8ac8 bytes c6810294
- 00bb888c ["INT_ADD", "register:40f0:8", ["const:bb888c:8", "const:4:8"]]
- 00bb888c ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb8b10 ["INT_ADD", "register:40f0:8", ["const:bb8b10:8", "const:4:8"]]
+ 00bb8b10 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb888c bytes b1810294
+ 00bb8b10 bytes b4810294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-73d29dba6ce7ce43d0fb38bd4c3bf523"></a>

### [`00bb8964`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8964.md) → [`00bb8be8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8be8.md) _ZN8firebase9messaging12NotificationD2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e370.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00c5e600`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e600.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb898c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8964.md#insn-00bb898c) · [`00bb8994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8964.md#insn-00bb8994) · [`00bb89d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8964.md#insn-00bb89d0)
- 新版 [`00bb8c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8be8.md#insn-00bb8c10) · [`00bb8c18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8be8.md#insn-00bb8c18) · [`00bb8c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8be8.md#insn-00bb8c54)

~~~diff
- 00bb898c ["INT_ADD", "register:40f0:8", ["const:bb898c:8", "const:4:8"]]
- 00bb898c ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb8c10 ["INT_ADD", "register:40f0:8", ["const:bb8c10:8", "const:4:8"]]
+ 00bb8c10 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb898c bytes 71810294
+ 00bb8c10 bytes 74810294
- 00bb8994 ["INT_ADD", "register:40f0:8", ["const:bb8994:8", "const:4:8"]]
- 00bb8994 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb8c18 ["INT_ADD", "register:40f0:8", ["const:bb8c18:8", "const:4:8"]]
+ 00bb8c18 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb8994 bytes 6f810294
+ 00bb8c18 bytes 72810294
- 00bb89d0 ["INT_ADD", "register:40f0:8", ["const:bb89d0:8", "const:4:8"]]
- 00bb89d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb8c54 ["INT_ADD", "register:40f0:8", ["const:bb8c54:8", "const:4:8"]]
+ 00bb8c54 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb89d0 bytes 60810294
+ 00bb8c54 bytes 63810294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aea055107d3b348fb3ac1ed0e61ab03f"></a>

### [`00bb8b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8b3c.md) → [`00bb8dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8dc0.md) _ZN8firebase9messaging7MessageC2ERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e480`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e480.md) · 呼出先 1件 [`00c5e4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4a0.md)
- 新版 呼出元 1件 [`00c5e710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e710.md) · 呼出先 1件 [`00c5e730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e730.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8bac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8b3c.md#insn-00bb8bac)
- 新版 [`00bb8e30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8dc0.md#insn-00bb8e30)

~~~diff
- 00bb8bac ["INT_ADD", "register:40f0:8", ["const:bb8bac:8", "const:4:8"]]
- 00bb8bac ["CALL", null, ["callee:00c5e730:8"]]
+ 00bb8e30 ["INT_ADD", "register:40f0:8", ["const:bb8e30:8", "const:4:8"]]
+ 00bb8e30 ["CALL", null, ["callee:00c5e730:8"]]
- 00bb8bac bytes 3d960294
+ 00bb8e30 bytes 40960294
~~~


<a id="compare-d23193bb67a4cf1289267647119ea0b1"></a>

### [`00bb8ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8ce0.md) → [`00bb8f64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8f64.md) _ZN8firebase9messaging7MessageaSERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e4a0.md) · 呼出先 7件 [`0053badc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0053b/0053badc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5e360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e360.md)
- 新版 呼出元 1件 [`00c5e730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e730.md) · 呼出先 7件 [`0053baec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0053b/0053baec.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5e5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e5f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8ce0.md#insn-00bb8d1c) · [`00bb8d40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8ce0.md#insn-00bb8d40) · [`00bb8d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8ce0.md#insn-00bb8d64)
- 新版 [`00bb8fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8f64.md#insn-00bb8fa0) · [`00bb8fc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8f64.md#insn-00bb8fc4) · [`00bb8fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb8/00bb8f64.md#insn-00bb8fe8)

~~~diff
- 00bb8d1c ["INT_ADD", "register:40f0:8", ["const:bb8d1c:8", "const:4:8"]]
- 00bb8d1c ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb8fa0 ["INT_ADD", "register:40f0:8", ["const:bb8fa0:8", "const:4:8"]]
+ 00bb8fa0 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb8d1c bytes 0d8d0294
+ 00bb8fa0 bytes 108d0294
- 00bb8d40 ["INT_ADD", "register:40f0:8", ["const:bb8d40:8", "const:4:8"]]
- 00bb8d40 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb8fc4 ["INT_ADD", "register:40f0:8", ["const:bb8fc4:8", "const:4:8"]]
+ 00bb8fc4 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb8d40 bytes 048d0294
+ 00bb8fc4 bytes 078d0294
- 00bb8d64 ["INT_ADD", "register:40f0:8", ["const:bb8d64:8", "const:4:8"]]
- 00bb8d64 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb8fe8 ["INT_ADD", "register:40f0:8", ["const:bb8fe8:8", "const:4:8"]]
+ 00bb8fe8 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb8d64 bytes fb8c0294
+ 00bb8fe8 bytes fe8c0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8377f4ebba7a38009c82ab8b0a086f45"></a>

### [`00bb8f10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8f10.md) → [`00bb9194`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9194.md) _ZN8firebase9messaging12NotificationC2ERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e360.md) · 呼出先 1件 [`00c5e380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e380.md)
- 新版 呼出元 1件 [`00c5e5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e5f0.md) · 呼出先 1件 [`00c5e610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb8f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb8/00bb8f10.md#insn-00bb8f50)
- 新版 [`00bb91d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9194.md#insn-00bb91d4)

~~~diff
- 00bb8f50 ["INT_ADD", "register:40f0:8", ["const:bb8f50:8", "const:4:8"]]
- 00bb8f50 ["CALL", null, ["callee:00c5e610:8"]]
+ 00bb91d4 ["INT_ADD", "register:40f0:8", ["const:bb91d4:8", "const:4:8"]]
+ 00bb91d4 ["CALL", null, ["callee:00c5e610:8"]]
- 00bb8f50 bytes 0c950294
+ 00bb91d4 bytes 0f950294
~~~


<a id="compare-f30ec08e59afde076206ae45ebfef5f6"></a>

### [`00bb9100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9100.md) → [`00bb9384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9384.md) _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6assignIPhEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIhNS_15iterator_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e560.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md)
- 新版 呼出元 1件 [`00c5e7f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e7f0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb9144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9100.md#insn-00bb9144) · [`00bb91a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9100.md#insn-00bb91a0) · [`00bb91c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9100.md#insn-00bb91c8)
- 新版 [`00bb93c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9384.md#insn-00bb93c8) · [`00bb9424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9384.md#insn-00bb9424) · [`00bb944c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb9384.md#insn-00bb944c)

~~~diff
- 00bb9144 ["INT_ADD", "register:40f0:8", ["const:bb9144:8", "const:4:8"]]
- 00bb9144 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bb93c8 ["INT_ADD", "register:40f0:8", ["const:bb93c8:8", "const:4:8"]]
+ 00bb93c8 ["CALL", null, ["callee:00c591e0:8"]]
- 00bb9144 bytes 837f0294
+ 00bb93c8 bytes 867f0294
- 00bb91a0 ["INT_ADD", "register:40f0:8", ["const:bb91a0:8", "const:4:8"]]
- 00bb91a0 ["CALL", null, ["callee:00c59270:8"]]
+ 00bb9424 ["INT_ADD", "register:40f0:8", ["const:bb9424:8", "const:4:8"]]
+ 00bb9424 ["CALL", null, ["callee:00c59270:8"]]
- 00bb91a0 bytes 907f0294
+ 00bb9424 bytes 937f0294
- 00bb91c8 ["INT_ADD", "register:40f0:8", ["const:bb91c8:8", "const:4:8"]]
- 00bb91c8 ["CALL", null, ["callee:00c59330:8"]]
+ 00bb944c ["INT_ADD", "register:40f0:8", ["const:bb944c:8", "const:4:8"]]
+ 00bb944c ["CALL", null, ["callee:00c59330:8"]]
- 00bb91c8 bytes b67f0294
+ 00bb944c bytes b97f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4ec5d052f9b22e88191a36aa8d0b11ac"></a>

### [`00bb9230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9230.md) → [`00bb94b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb94b4.md) _ZN8firebase9messaging12NotificationaSERKS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e380.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md) [`00c5e0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0d0.md)
- 新版 呼出元 1件 [`00c5e610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e610.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e360.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bb926c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9230.md#insn-00bb926c) · [`00bb9290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9230.md#insn-00bb9290) · [`00bb92b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb9/00bb9230.md#insn-00bb92b4)
- 新版 [`00bb94f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb94b4.md#insn-00bb94f0) · [`00bb9514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb94b4.md#insn-00bb9514) · [`00bb9538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb9/00bb94b4.md#insn-00bb9538)

~~~diff
- 00bb926c ["INT_ADD", "register:40f0:8", ["const:bb926c:8", "const:4:8"]]
- 00bb926c ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb94f0 ["INT_ADD", "register:40f0:8", ["const:bb94f0:8", "const:4:8"]]
+ 00bb94f0 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb926c bytes b98b0294
+ 00bb94f0 bytes bc8b0294
- 00bb9290 ["INT_ADD", "register:40f0:8", ["const:bb9290:8", "const:4:8"]]
- 00bb9290 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb9514 ["INT_ADD", "register:40f0:8", ["const:bb9514:8", "const:4:8"]]
+ 00bb9514 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb9290 bytes b08b0294
+ 00bb9514 bytes b38b0294
- 00bb92b4 ["INT_ADD", "register:40f0:8", ["const:bb92b4:8", "const:4:8"]]
- 00bb92b4 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00bb9538 ["INT_ADD", "register:40f0:8", ["const:bb9538:8", "const:4:8"]]
+ 00bb9538 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00bb92b4 bytes a78b0294
+ 00bb9538 bytes aa8b0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7d8123bfdc9f497dd2a4fcad603a345c"></a>

### [`00bba6c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba6c8.md) → [`00bba94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba94c.md) _ZN8firebase9messaging10FileLockerC2EPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e620.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bba6e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bba/00bba6c8.md#insn-00bba6e8)
- 新版 [`00bba96c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bba/00bba94c.md#insn-00bba96c)

~~~diff
- 00bba6e8 ["INT_ADD", "register:40f0:8", ["const:bba6e8:8", "const:4:8"]]
- 00bba6e8 ["CALL", null, ["callee:00c5e8b0:8"]]
+ 00bba96c ["INT_ADD", "register:40f0:8", ["const:bba96c:8", "const:4:8"]]
+ 00bba96c ["CALL", null, ["callee:00c5e8b0:8"]]
- 00bba6e8 bytes ce8f0294
+ 00bba96c bytes d18f0294
~~~


<a id="compare-35fd7b8838c9cb1095ced81f3e1887dc"></a>

### [`00bbe4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe4f0.md) → [`00bbe774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md) FUN_00bbe774

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bbc72c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbc72c.md) [`00bbccd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbc/00bbccd0.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5be40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be40.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 2件 [`00bbc9b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbc9b0.md) [`00bbcf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbc/00bbcf54.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c0d0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bbe528`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe4f0.md#insn-00bbe528) · [`00bbe538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe4f0.md#insn-00bbe538) · [`00bbe550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe4f0.md#insn-00bbe550)
- 新版 [`00bbe7ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md#insn-00bbe7ac) · [`00bbe7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md#insn-00bbe7bc) · [`00bbe7d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe774.md#insn-00bbe7d4)

~~~diff
- 00bbe528 ["INT_ADD", "register:40f0:8", ["const:bbe528:8", "const:4:8"]]
- 00bbe528 ["CALL", null, ["callee:00c5e5a0:8"]]
+ 00bbe7ac ["INT_ADD", "register:40f0:8", ["const:bbe7ac:8", "const:4:8"]]
+ 00bbe7ac ["CALL", null, ["callee:00c5e5a0:8"]]
- 00bbe528 bytes 7a7f0294
+ 00bbe7ac bytes 7d7f0294
- 00bbe538 ["INT_ADD", "register:40f0:8", ["const:bbe538:8", "const:4:8"]]
- 00bbe538 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bbe7bc ["INT_ADD", "register:40f0:8", ["const:bbe7bc:8", "const:4:8"]]
+ 00bbe7bc ["CALL", null, ["callee:00c5c130:8"]]
- 00bbe538 bytes 5a760294
+ 00bbe7bc bytes 5d760294
- 00bbe550 ["INT_ADD", "register:40f0:8", ["const:bbe550:8", "const:4:8"]]
- 00bbe550 ["CALL", null, ["callee:00c5c0d0:8"]]
+ 00bbe7d4 ["INT_ADD", "register:40f0:8", ["const:bbe7d4:8", "const:4:8"]]
+ 00bbe7d4 ["CALL", null, ["callee:00c5c0d0:8"]]
- 00bbe550 bytes 3c760294
+ 00bbe7d4 bytes 3f760294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c04a5920dda03f0d1112d476355a6df2"></a>

### [`00bbe5ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe5ac.md) → [`00bbe830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe830.md) _ZNSt6__ndk16vectorINS_4pairINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEN8firebase16SafeFutureHandleIvEEEENS5_ISB_EEE21__push

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e670.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md) [`00c5cd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cd00.md)
- 新版 呼出元 1件 [`00c5e900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e900.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md) [`00c5cf90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cf90.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bbe634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe5ac.md#insn-00bbe634) · [`00bbe664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe5ac.md#insn-00bbe664) · [`00bbe6a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbe/00bbe5ac.md#insn-00bbe6a8)
- 新版 [`00bbe8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe830.md#insn-00bbe8b8) · [`00bbe8e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe830.md#insn-00bbe8e8) · [`00bbe92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbe/00bbe830.md#insn-00bbe92c)

~~~diff
- 00bbe634 ["INT_ADD", "register:40f0:8", ["const:bbe634:8", "const:4:8"]]
- 00bbe634 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bbe8b8 ["INT_ADD", "register:40f0:8", ["const:bbe8b8:8", "const:4:8"]]
+ 00bbe8b8 ["CALL", null, ["callee:00c591c0:8"]]
- 00bbe634 bytes 3f6a0294
+ 00bbe8b8 bytes 426a0294
- 00bbe664 ["INT_ADD", "register:40f0:8", ["const:bbe664:8", "const:4:8"]]
- 00bbe664 ["CALL", null, ["callee:00c5cf90:8"]]
+ 00bbe8e8 ["INT_ADD", "register:40f0:8", ["const:bbe8e8:8", "const:4:8"]]
+ 00bbe8e8 ["CALL", null, ["callee:00c5cf90:8"]]
- 00bbe664 bytes a7790294
+ 00bbe8e8 bytes aa790294
- 00bbe6a8 ["INT_ADD", "register:40f0:8", ["const:bbe6a8:8", "const:4:8"]]
- 00bbe6a8 ["CALL", null, ["callee:00c5cf90:8"]]
+ 00bbe92c ["INT_ADD", "register:40f0:8", ["const:bbe92c:8", "const:4:8"]]
+ 00bbe92c ["CALL", null, ["callee:00c5cf90:8"]]
- 00bbe6a8 bytes 96790294
+ 00bbe92c bytes 99790294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7e4a941d8d61257d1986534787fc6ca7"></a>

### [`00bbfa4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbf/00bbfa4c.md) → [`00bbfcd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbf/00bbfcd0.md) _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6assignIN11flatbuffers14VectorIteratorIhhPKhjEEEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valu

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e610.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md)
- 新版 呼出元 1件 [`00c5e8a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e8a0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bbfa90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbf/00bbfa4c.md#insn-00bbfa90) · [`00bbfaf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbf/00bbfa4c.md#insn-00bbfaf4) · [`00bbfca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbf/00bbfa4c.md#insn-00bbfca8)
- 新版 [`00bbfd14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbf/00bbfcd0.md#insn-00bbfd14) · [`00bbfd78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbf/00bbfcd0.md#insn-00bbfd78) · [`00bbff2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bbf/00bbfcd0.md#insn-00bbff2c)

~~~diff
- 00bbfa90 ["INT_ADD", "register:40f0:8", ["const:bbfa90:8", "const:4:8"]]
- 00bbfa90 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bbfd14 ["INT_ADD", "register:40f0:8", ["const:bbfd14:8", "const:4:8"]]
+ 00bbfd14 ["CALL", null, ["callee:00c591e0:8"]]
- 00bbfa90 bytes 30650294
+ 00bbfd14 bytes 33650294
- 00bbfaf4 ["INT_ADD", "register:40f0:8", ["const:bbfaf4:8", "const:4:8"]]
- 00bbfaf4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bbfd78 ["INT_ADD", "register:40f0:8", ["const:bbfd78:8", "const:4:8"]]
+ 00bbfd78 ["CALL", null, ["callee:00c591c0:8"]]
- 00bbfaf4 bytes 0f650294
+ 00bbfd78 bytes 12650294
- 00bbfca8 ["INT_ADD", "register:40f0:8", ["const:bbfca8:8", "const:4:8"]]
- 00bbfca8 ["CALL", null, ["callee:00c5c040:8"]]
+ 00bbff2c ["INT_ADD", "register:40f0:8", ["const:bbff2c:8", "const:4:8"]]
+ 00bbff2c ["CALL", null, ["callee:00c5c040:8"]]
- 00bbfca8 bytes 42700294
+ 00bbff2c bytes 45700294
~~~


<a id="compare-a3451c9faf90ad1e79a9050e1af4fbe1"></a>

### [`00bbfebc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbf/00bbfebc.md) → [`00bc0140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc0/00bc0140.md) _ZNK3com6google8firebase9messaging3cpp17SerializedMessage6VerifyERN11flatbuffers16VerifierTemplateILb0EEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e580.md) · 呼出先 2件 [`00c5e590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e590.md) [`00c5e5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e5d0.md)
- 新版 呼出元 1件 [`00c5e810`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e810.md) · 呼出先 2件 [`00c5e820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e820.md) [`00c5e860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e860.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc0328`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbf/00bbfebc.md#insn-00bc0328) · [`00bc09b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bbf/00bbfebc.md#insn-00bc09b8)
- 新版 [`00bc05ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc0/00bc0140.md#insn-00bc05ac) · [`00bc0c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc0/00bc0140.md#insn-00bc0c3c)

~~~diff
- 00bc0328 ["INT_ADD", "register:40f0:8", ["const:bc0328:8", "const:4:8"]]
- 00bc0328 ["CALL", null, ["callee:00c5e860:8"]]
+ 00bc05ac ["INT_ADD", "register:40f0:8", ["const:bc05ac:8", "const:4:8"]]
+ 00bc05ac ["CALL", null, ["callee:00c5e860:8"]]
- 00bc0328 bytes aa780294
+ 00bc05ac bytes ad780294
- 00bc09b8 ["INT_ADD", "register:40f0:8", ["const:bc09b8:8", "const:4:8"]]
- 00bc09b8 ["CALL", null, ["callee:00c5e820:8"]]
+ 00bc0c3c ["INT_ADD", "register:40f0:8", ["const:bc0c3c:8", "const:4:8"]]
+ 00bc0c3c ["CALL", null, ["callee:00c5e820:8"]]
- 00bc09b8 bytes f6760294
+ 00bc0c3c bytes f9760294
~~~


<a id="compare-0503bd33e1923c19178f08d6b229b4d0"></a>

### [`00bc2134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2134.md) → [`00bc23b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc23b8.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEE8__appendEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e600.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md)
- 新版 呼出元 1件 [`00c5e890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e890.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc21d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2134.md#insn-00bc21d0) · [`00bc22bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2134.md#insn-00bc22bc) · [`00bc22f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2134.md#insn-00bc22f8)
- 新版 [`00bc2454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc23b8.md#insn-00bc2454) · [`00bc2540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc23b8.md#insn-00bc2540) · [`00bc257c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc23b8.md#insn-00bc257c)

~~~diff
- 00bc21d0 ["INT_ADD", "register:40f0:8", ["const:bc21d0:8", "const:4:8"]]
- 00bc21d0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bc2454 ["INT_ADD", "register:40f0:8", ["const:bc2454:8", "const:4:8"]]
+ 00bc2454 ["CALL", null, ["callee:00c591c0:8"]]
- 00bc21d0 bytes 585b0294
+ 00bc2454 bytes 5b5b0294
- 00bc22bc ["INT_ADD", "register:40f0:8", ["const:bc22bc:8", "const:4:8"]]
- 00bc22bc ["CALL", null, ["callee:00c591e0:8"]]
+ 00bc2540 ["INT_ADD", "register:40f0:8", ["const:bc2540:8", "const:4:8"]]
+ 00bc2540 ["CALL", null, ["callee:00c591e0:8"]]
- 00bc22bc bytes 255b0294
+ 00bc2540 bytes 285b0294
- 00bc22f8 ["INT_ADD", "register:40f0:8", ["const:bc22f8:8", "const:4:8"]]
- 00bc22f8 ["CALL", null, ["callee:00c5c040:8"]]
+ 00bc257c ["INT_ADD", "register:40f0:8", ["const:bc257c:8", "const:4:8"]]
+ 00bc257c ["CALL", null, ["callee:00c5c040:8"]]
- 00bc22f8 bytes ae660294
+ 00bc257c bytes b1660294
~~~


<a id="compare-f2e972a97fa02aa1f484db4678b807bb"></a>

### [`00bc2878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2878.md) → [`00bc2afc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2afc.md) _ZN8firebase13remote_config12RemoteConfigD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5e750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e750.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5e9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e9e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc2880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2878.md#insn-00bc2880)
- 新版 [`00bc2b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2afc.md#insn-00bc2b04)

~~~diff
- 00bc2880 ["INT_ADD", "register:40f0:8", ["const:bc2880:8", "const:4:8"]]
- 00bc2880 ["CALL", null, ["callee:00c5e9e0:8"]]
+ 00bc2b04 ["INT_ADD", "register:40f0:8", ["const:bc2b04:8", "const:4:8"]]
+ 00bc2b04 ["CALL", null, ["callee:00c5e9e0:8"]]
- 00bc2880 bytes b46f0294
+ 00bc2b04 bytes b76f0294
~~~


<a id="compare-067769ae91c32c394f818a7b5f0e8642"></a>

### [`00bc28c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc28c0.md) → [`00bc2b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2b44.md) _ZN8firebase13remote_config12RemoteConfig5FetchEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5e7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e7f0.md) [`00c5e880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e880.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5ea80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea80.md) [`00c5eb10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eb10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc28d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc28c0.md#insn-00bc28d8)
- 新版 [`00bc2b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2b44.md#insn-00bc2b5c)

~~~diff
- 00bc28d8 ["INT_ADD", "register:40f0:8", ["const:bc28d8:8", "const:4:8"]]
- 00bc28d8 ["CALL", null, ["callee:00c5ea80:8"]]
+ 00bc2b5c ["INT_ADD", "register:40f0:8", ["const:bc2b5c:8", "const:4:8"]]
+ 00bc2b5c ["CALL", null, ["callee:00c5ea80:8"]]
- 00bc28d8 bytes c66f0294
+ 00bc2b5c bytes c96f0294
~~~


<a id="compare-d1782cb050f9a9e247224e772285fc8b"></a>

### [`00bc29e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc29e8.md) → [`00bc2c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2c6c.md) _ZN8firebase13remote_config12RemoteConfig25AddOnConfigUpdateListenerENSt6__ndk18functionIFvONS0_12ConfigUpdateENS0_17RemoteConfigErrorEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5e830`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e830.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5eac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eac0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc2a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc29e8.md#insn-00bc2a2c) · [`00bc2a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc29e8.md#insn-00bc2a54) · [`00bc2a68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc29e8.md#insn-00bc2a68)
- 新版 [`00bc2cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2c6c.md#insn-00bc2cb0) · [`00bc2cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2c6c.md#insn-00bc2cd8) · [`00bc2cec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2c6c.md#insn-00bc2cec)

~~~diff
- 00bc2a2c ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc2a2c ["INT_ADD", "register:40f0:8", ["const:bc2a2c:8", "const:4:8"]]
- 00bc2a2c ["CALLIND", null, ["register:0:8"]]
+ 00bc2cb0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc2cb0 ["INT_ADD", "register:40f0:8", ["const:bc2cb0:8", "const:4:8"]]
+ 00bc2cb0 ["CALLIND", null, ["register:0:8"]]
- 00bc2a2c bytes 00013fd6
+ 00bc2cb0 bytes 00013fd6
- 00bc2a54 ["COPY", "register:0:8", ["register:4040:8"]]
- 00bc2a54 ["INT_ADD", "register:40f0:8", ["const:bc2a54:8", "const:4:8"]]
- 00bc2a54 ["CALLIND", null, ["register:0:8"]]
+ 00bc2cd8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00bc2cd8 ["INT_ADD", "register:40f0:8", ["const:bc2cd8:8", "const:4:8"]]
+ 00bc2cd8 ["CALLIND", null, ["register:0:8"]]
- 00bc2a54 bytes 00013fd6
+ 00bc2cd8 bytes 00013fd6
- 00bc2a68 ["INT_ADD", "register:40f0:8", ["const:bc2a68:8", "const:4:8"]]
- 00bc2a68 ["CALL", null, ["callee:00c5eac0:8"]]
+ 00bc2cec ["INT_ADD", "register:40f0:8", ["const:bc2cec:8", "const:4:8"]]
+ 00bc2cec ["CALL", null, ["callee:00c5eac0:8"]]
- 00bc2a68 bytes 726f0294
+ 00bc2cec bytes 756f0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9d47938afe7f3367dd145592433c38a4"></a>

### [`00bc2b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2b28.md) → [`00bc2dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dac.md) _ZNSt6__ndk16__treeINS_12__value_typeIPN8firebase3AppEPNS2_13remote_config12RemoteConfigEEENS_19__map_value_compareIS4_S8_NS_4lessIS4_EELb1E

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e950.md) · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e950.md)
- 新版 呼出元 1件 [`00c5ebe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ebe0.md) · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5ebe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ebe0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc2b44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2b28.md#insn-00bc2b44) · [`00bc2b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc2/00bc2b28.md#insn-00bc2b50)
- 新版 [`00bc2dc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dac.md#insn-00bc2dc8) · [`00bc2dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc2/00bc2dac.md#insn-00bc2dd4)

~~~diff
- 00bc2b44 ["INT_ADD", "register:40f0:8", ["const:bc2b44:8", "const:4:8"]]
- 00bc2b44 ["CALL", null, ["callee:00c5ebe0:8"]]
+ 00bc2dc8 ["INT_ADD", "register:40f0:8", ["const:bc2dc8:8", "const:4:8"]]
+ 00bc2dc8 ["CALL", null, ["callee:00c5ebe0:8"]]
- 00bc2b44 bytes 836f0294
+ 00bc2dc8 bytes 866f0294
- 00bc2b50 ["INT_ADD", "register:40f0:8", ["const:bc2b50:8", "const:4:8"]]
- 00bc2b50 ["CALL", null, ["callee:00c5ebe0:8"]]
+ 00bc2dd4 ["INT_ADD", "register:40f0:8", ["const:bc2dd4:8", "const:4:8"]]
+ 00bc2dd4 ["CALL", null, ["callee:00c5ebe0:8"]]
- 00bc2b50 bytes 806f0294
+ 00bc2dd4 bytes 836f0294
~~~


<a id="compare-4753c5f814943334713d0f7dc2f6a77c"></a>

### [`00bc5894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5894.md) → [`00bc5b18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b18.md) _ZNSt6__ndk16vectorIN8firebase8internal12EmbeddedFileENS_9allocatorIS3_EEEC2ERKS6_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ea10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea10.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md)
- 新版 呼出元 1件 [`00c5eca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eca0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc58e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5894.md#insn-00bc58e4) · [`00bc5920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5894.md#insn-00bc5920) · [`00bc5944`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5894.md#insn-00bc5944)
- 新版 [`00bc5b68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b18.md#insn-00bc5b68) · [`00bc5ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b18.md#insn-00bc5ba4) · [`00bc5bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5b18.md#insn-00bc5bc8)

~~~diff
- 00bc58e4 ["INT_ADD", "register:40f0:8", ["const:bc58e4:8", "const:4:8"]]
- 00bc58e4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bc5b68 ["INT_ADD", "register:40f0:8", ["const:bc5b68:8", "const:4:8"]]
+ 00bc5b68 ["CALL", null, ["callee:00c591c0:8"]]
- 00bc58e4 bytes 934d0294
+ 00bc5b68 bytes 964d0294
- 00bc5920 ["INT_ADD", "register:40f0:8", ["const:bc5920:8", "const:4:8"]]
- 00bc5920 ["CALL", null, ["callee:00c59330:8"]]
+ 00bc5ba4 ["INT_ADD", "register:40f0:8", ["const:bc5ba4:8", "const:4:8"]]
+ 00bc5ba4 ["CALL", null, ["callee:00c59330:8"]]
- 00bc5920 bytes e04d0294
+ 00bc5ba4 bytes e34d0294
- 00bc5944 ["INT_ADD", "register:40f0:8", ["const:bc5944:8", "const:4:8"]]
- 00bc5944 ["CALL", null, ["callee:00c5c040:8"]]
+ 00bc5bc8 ["INT_ADD", "register:40f0:8", ["const:bc5bc8:8", "const:4:8"]]
+ 00bc5bc8 ["CALL", null, ["callee:00c5c040:8"]]
- 00bc5944 bytes 1b590294
+ 00bc5bc8 bytes 1e590294
~~~


<a id="compare-4c7259fab17c61c62d795be787379c31"></a>

### [`00bc5968`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5968.md) → [`00bc5bec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5bec.md) _ZN8firebase8internal18ReferenceCountLockINS0_14ReferenceCountEED2Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e9d0.md) · 呼出先 2件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md)
- 新版 呼出元 1件 [`00c5ec60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ec60.md) · 呼出先 2件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc5988`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5968.md#insn-00bc5988) · [`00bc59a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5968.md#insn-00bc59a0) · [`00bc59a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5968.md#insn-00bc59a8)
- 新版 [`00bc5c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5bec.md#insn-00bc5c0c) · [`00bc5c24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5bec.md#insn-00bc5c24) · [`00bc5c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5bec.md#insn-00bc5c2c)

~~~diff
- 00bc5988 ["INT_ADD", "register:40f0:8", ["const:bc5988:8", "const:4:8"]]
- 00bc5988 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc5c0c ["INT_ADD", "register:40f0:8", ["const:bc5c0c:8", "const:4:8"]]
+ 00bc5c0c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc5988 bytes 46580294
+ 00bc5c0c bytes 49580294
- 00bc59a0 ["INT_ADD", "register:40f0:8", ["const:bc59a0:8", "const:4:8"]]
- 00bc59a0 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc5c24 ["INT_ADD", "register:40f0:8", ["const:bc5c24:8", "const:4:8"]]
+ 00bc5c24 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc59a0 bytes 44580294
+ 00bc5c24 bytes 47580294
- 00bc59a8 ["INT_ADD", "register:40f0:8", ["const:bc59a8:8", "const:4:8"]]
- 00bc59a8 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc5c2c ["INT_ADD", "register:40f0:8", ["const:bc5c2c:8", "const:4:8"]]
+ 00bc5c2c ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc59a8 bytes 42580294
+ 00bc5c2c bytes 45580294
~~~


<a id="compare-e29a19712b9df22c23987921bec7b7c2"></a>

### [`00bc59d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc59d8.md) → [`00bc5c5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5c5c.md) FUN_00bc5c5c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc5a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc59d8.md#insn-00bc5a24)
- 新版 [`00bc5ca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5c5c.md#insn-00bc5ca8)

~~~diff
- 00bc5a24 ["INT_ADD", "register:40f0:8", ["const:bc5a24:8", "const:4:8"]]
- 00bc5a24 ["CALL", null, ["callee:00c591e0:8"]]
+ 00bc5ca8 ["INT_ADD", "register:40f0:8", ["const:bc5ca8:8", "const:4:8"]]
+ 00bc5ca8 ["CALL", null, ["callee:00c591e0:8"]]
- 00bc5a24 bytes 4b4d0294
+ 00bc5ca8 bytes 4e4d0294
~~~


<a id="compare-b4023a5cddb0a9e57512a5fee1c138b2"></a>

### [`00bc5a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5a5c.md) → [`00bc5ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5ce0.md) _ZN8firebase13remote_config8internal20RemoteConfigInternalD1Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e920`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e920.md) · 呼出先 7件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5bb40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb40.md) [`00c5bcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcd0.md) [`00c5bcf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bcf0.md) [`00c5bfa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bfa0.md)
- 新版 呼出元 1件 [`00c5ebb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ebb0.md) · 呼出先 7件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5bdd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdd0.md) [`00c5bf60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf60.md) [`00c5bf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bf80.md) [`00c5c230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c230.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc5a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5a5c.md#insn-00bc5a78) · [`00bc5a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5a5c.md#insn-00bc5a80) · [`00bc5a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5a5c.md#insn-00bc5a9c)
- 新版 [`00bc5cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5ce0.md#insn-00bc5cfc) · [`00bc5d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5ce0.md#insn-00bc5d04) · [`00bc5d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc5/00bc5ce0.md#insn-00bc5d20)

~~~diff
- 00bc5a78 ["INT_ADD", "register:40f0:8", ["const:bc5a78:8", "const:4:8"]]
- 00bc5a78 ["CALL", null, ["callee:00c5cac0:8"]]
+ 00bc5cfc ["INT_ADD", "register:40f0:8", ["const:bc5cfc:8", "const:4:8"]]
+ 00bc5cfc ["CALL", null, ["callee:00c5cac0:8"]]
- 00bc5a78 bytes 6e5b0294
+ 00bc5cfc bytes 715b0294
- 00bc5a80 ["INT_ADD", "register:40f0:8", ["const:bc5a80:8", "const:4:8"]]
- 00bc5a80 ["CALL", null, ["callee:00c5c3b0:8"]]
+ 00bc5d04 ["INT_ADD", "register:40f0:8", ["const:bc5d04:8", "const:4:8"]]
+ 00bc5d04 ["CALL", null, ["callee:00c5c3b0:8"]]
- 00bc5a80 bytes a8590294
+ 00bc5d04 bytes ab590294
- 00bc5a9c ["INT_ADD", "register:40f0:8", ["const:bc5a9c:8", "const:4:8"]]
- 00bc5a9c ["CALL", null, ["callee:00c5c230:8"]]
+ 00bc5d20 ["INT_ADD", "register:40f0:8", ["const:bc5d20:8", "const:4:8"]]
+ 00bc5d20 ["CALL", null, ["callee:00c5c230:8"]]
- 00bc5a9c bytes 41590294
+ 00bc5d20 bytes 44590294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b3bebb3cf96138ad8bb3961186d83582"></a>

### [`00bc5fbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5fbc.md) → [`00bc6240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md) _ZN8firebase13remote_config8internal25EnsureInitializedCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00bc6764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6764.md) · 呼出先 6件 [`00bc60ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc60ec.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 1件 [`00bc69e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc69e8.md) · 呼出先 6件 [`00bc6370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6370.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc5ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5fbc.md#insn-00bc5ff8) · [`00bc6014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5fbc.md#insn-00bc6014) · [`00bc603c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc5/00bc5fbc.md#insn-00bc603c)
- 新版 [`00bc627c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md#insn-00bc627c) · [`00bc6298`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md#insn-00bc6298) · [`00bc62c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6240.md#insn-00bc62c0)

~~~diff
- 00bc5ff8 ["INT_ADD", "register:40f0:8", ["const:bc5ff8:8", "const:4:8"]]
- 00bc5ff8 ["CALL", null, ["callee:00bc6370:8"]]
+ 00bc627c ["INT_ADD", "register:40f0:8", ["const:bc627c:8", "const:4:8"]]
+ 00bc627c ["CALL", null, ["callee:00bc6370:8"]]
- 00bc5ff8 bytes 3d000094
+ 00bc627c bytes 3d000094
- 00bc6014 ["INT_ADD", "register:40f0:8", ["const:bc6014:8", "const:4:8"]]
- 00bc6014 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bc6298 ["INT_ADD", "register:40f0:8", ["const:bc6298:8", "const:4:8"]]
+ 00bc6298 ["CALL", null, ["callee:00c5c130:8"]]
- 00bc6014 bytes a3570294
+ 00bc6298 bytes a6570294
- 00bc603c ["INT_ADD", "register:40f0:8", ["const:bc603c:8", "const:4:8"]]
- 00bc603c ["CALL", null, ["callee:00c5ec00:8"]]
+ 00bc62c0 ["INT_ADD", "register:40f0:8", ["const:bc62c0:8", "const:4:8"]]
+ 00bc62c0 ["CALL", null, ["callee:00c5ec00:8"]]
- 00bc603c bytes 4d620294
+ 00bc62c0 bytes 50620294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0f7a91b2e1f9c903b6f22bf58131c56f"></a>

### [`00bc61b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc61b0.md) → [`00bc6434`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md) _ZN8firebase13remote_config8internal18BoolResultCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00bc6a90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6a90.md) [`00bc6dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6dbc.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md) [`00c5c380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c380.md)
- 新版 呼出元 2件 [`00bc6d14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6d14.md) [`00bc7040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7040.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md) [`00c5c610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c610.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc61f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc61b0.md#insn-00bc61f0) · [`00bc6210`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc61b0.md#insn-00bc6210) · [`00bc622c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc61b0.md#insn-00bc622c)
- 新版 [`00bc6474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md#insn-00bc6474) · [`00bc6494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md#insn-00bc6494) · [`00bc64b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6434.md#insn-00bc64b0)

~~~diff
- 00bc61f0 ["INT_ADD", "register:40f0:8", ["const:bc61f0:8", "const:4:8"]]
- 00bc61f0 ["CALL", null, ["callee:00c5c610:8"]]
+ 00bc6474 ["INT_ADD", "register:40f0:8", ["const:bc6474:8", "const:4:8"]]
+ 00bc6474 ["CALL", null, ["callee:00c5c610:8"]]
- 00bc61f0 bytes 64580294
+ 00bc6474 bytes 67580294
- 00bc6210 ["INT_ADD", "register:40f0:8", ["const:bc6210:8", "const:4:8"]]
- 00bc6210 ["CALL", null, ["callee:00c5c130:8"]]
+ 00bc6494 ["INT_ADD", "register:40f0:8", ["const:bc6494:8", "const:4:8"]]
+ 00bc6494 ["CALL", null, ["callee:00c5c130:8"]]
- 00bc6210 bytes 24570294
+ 00bc6494 bytes 27570294
- 00bc622c ["INT_ADD", "register:40f0:8", ["const:bc622c:8", "const:4:8"]]
- 00bc622c ["CALL", null, ["callee:00c5ec10:8"]]
+ 00bc64b0 ["INT_ADD", "register:40f0:8", ["const:bc64b0:8", "const:4:8"]]
+ 00bc64b0 ["CALL", null, ["callee:00c5ec10:8"]]
- 00bc622c bytes d5610294
+ 00bc64b0 bytes d8610294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff1a97947c44b827939cfc4b8f95ec2f"></a>

### [`00bc62e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc62e0.md) → [`00bc6564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md) _ZN8firebase13remote_config8internal20CompleteVoidCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00bc8378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc8378.md) [`00bc87cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc87cc.md) [`00c5e960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e960.md) · 呼出先 5件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bb30.md) [`00c5be40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5be40.md) [`00c5bea0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bea0.md)
- 新版 呼出元 3件 [`00bc85fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc85fc.md) [`00bc8a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8a50.md) [`00c5ebf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ebf0.md) · 呼出先 5件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bdc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bdc0.md) [`00c5c0d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c0d0.md) [`00c5c130`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c130.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc631c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc62e0.md#insn-00bc631c) · [`00bc6338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc62e0.md#insn-00bc6338) · [`00bc6340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc62e0.md#insn-00bc6340)
- 新版 [`00bc65a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md#insn-00bc65a0) · [`00bc65bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md#insn-00bc65bc) · [`00bc65c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6564.md#insn-00bc65c4)

~~~diff
- 00bc631c ["INT_ADD", "register:40f0:8", ["const:bc631c:8", "const:4:8"]]
- 00bc631c ["CALL", null, ["callee:00c5c130:8"]]
+ 00bc65a0 ["INT_ADD", "register:40f0:8", ["const:bc65a0:8", "const:4:8"]]
+ 00bc65a0 ["CALL", null, ["callee:00c5c130:8"]]
- 00bc631c bytes e1560294
+ 00bc65a0 bytes e4560294
- 00bc6338 ["INT_ADD", "register:40f0:8", ["const:bc6338:8", "const:4:8"]]
- 00bc6338 ["CALL", null, ["callee:00c5c0d0:8"]]
+ 00bc65bc ["INT_ADD", "register:40f0:8", ["const:bc65bc:8", "const:4:8"]]
+ 00bc65bc ["CALL", null, ["callee:00c5c0d0:8"]]
- 00bc6338 bytes c2560294
+ 00bc65bc bytes c5560294
- 00bc6340 ["INT_ADD", "register:40f0:8", ["const:bc6340:8", "const:4:8"]]
- 00bc6340 ["CALL", null, ["callee:00c5bdc0:8"]]
+ 00bc65c4 ["INT_ADD", "register:40f0:8", ["const:bc65c4:8", "const:4:8"]]
+ 00bc65c4 ["CALL", null, ["callee:00c5bdc0:8"]]
- 00bc6340 bytes fc550294
+ 00bc65c4 bytes ff550294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f025bfdfe8b2de13ede0f4045c7e7ffc"></a>

### [`00bc6468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6468.md) → [`00bc66ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc66ec.md) _ZN8firebase13remote_config8internal19SetDefaultsCallbackEP7_JNIEnvP8_jobjectNS_4util12FutureResultEPKcPv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00bc7410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7410.md) [`00bc76a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc76a8.md) [`00bc7dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7dbc.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5e960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e960.md)
- 新版 呼出元 3件 [`00bc7694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7694.md) [`00bc792c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc792c.md) [`00bc8040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc8040.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5ebf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ebf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc64a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6468.md#insn-00bc64a4) · [`00bc64f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6468.md#insn-00bc64f0) · [`00bc64fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6468.md#insn-00bc64fc)
- 新版 [`00bc6728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc66ec.md#insn-00bc6728) · [`00bc6774`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc66ec.md#insn-00bc6774) · [`00bc6780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc66ec.md#insn-00bc6780)

~~~diff
- 00bc64a4 ["INT_ADD", "register:40f0:8", ["const:bc64a4:8", "const:4:8"]]
- 00bc64a4 ["CALL", null, ["callee:00c5ebf0:8"]]
+ 00bc6728 ["INT_ADD", "register:40f0:8", ["const:bc6728:8", "const:4:8"]]
+ 00bc6728 ["CALL", null, ["callee:00c5ebf0:8"]]
- 00bc64a4 bytes 2f610294
+ 00bc6728 bytes 32610294
- 00bc64f0 ["INT_ADD", "register:40f0:8", ["const:bc64f0:8", "const:4:8"]]
- 00bc64f0 ["CALL", null, ["callee:00c5ecb0:8"]]
+ 00bc6774 ["INT_ADD", "register:40f0:8", ["const:bc6774:8", "const:4:8"]]
+ 00bc6774 ["CALL", null, ["callee:00c5ecb0:8"]]
- 00bc64f0 bytes 4c610294
+ 00bc6774 bytes 4f610294
- 00bc64fc ["INT_ADD", "register:40f0:8", ["const:bc64fc:8", "const:4:8"]]
- 00bc64fc ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc6780 ["INT_ADD", "register:40f0:8", ["const:bc6780:8", "const:4:8"]]
+ 00bc6780 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc64fc bytes 69550294
+ 00bc6780 bytes 6c550294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-779a5f9c333354380f5d716ea6ecf8df"></a>

### [`00bc6640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6640.md) → [`00bc68c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc68c4.md) _ZNSt6__ndk16vectorINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEENS4_IS6_EEEC2ERKS8_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5ea20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5ea20.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5bdb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdb0.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md)
- 新版 呼出元 1件 [`00c5ecb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ecb0.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c040`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c040.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc6690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6640.md#insn-00bc6690) · [`00bc66bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6640.md#insn-00bc66bc) · [`00bc66e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6640.md#insn-00bc66e8)
- 新版 [`00bc6914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc68c4.md#insn-00bc6914) · [`00bc6940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc68c4.md#insn-00bc6940) · [`00bc696c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc68c4.md#insn-00bc696c)

~~~diff
- 00bc6690 ["INT_ADD", "register:40f0:8", ["const:bc6690:8", "const:4:8"]]
- 00bc6690 ["CALL", null, ["callee:00c591c0:8"]]
+ 00bc6914 ["INT_ADD", "register:40f0:8", ["const:bc6914:8", "const:4:8"]]
+ 00bc6914 ["CALL", null, ["callee:00c591c0:8"]]
- 00bc6690 bytes 284a0294
+ 00bc6914 bytes 2b4a0294
- 00bc66bc ["INT_ADD", "register:40f0:8", ["const:bc66bc:8", "const:4:8"]]
- 00bc66bc ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00bc6940 ["INT_ADD", "register:40f0:8", ["const:bc6940:8", "const:4:8"]]
+ 00bc6940 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00bc66bc bytes e5570294
+ 00bc6940 bytes e8570294
- 00bc66e8 ["INT_ADD", "register:40f0:8", ["const:bc66e8:8", "const:4:8"]]
- 00bc66e8 ["CALL", null, ["callee:00c5c040:8"]]
+ 00bc696c ["INT_ADD", "register:40f0:8", ["const:bc696c:8", "const:4:8"]]
+ 00bc696c ["CALL", null, ["callee:00c5c040:8"]]
- 00bc66e8 bytes b2550294
+ 00bc696c bytes b5550294
~~~


<a id="compare-116863c8d53c4cd34f2ddab8ca05b308"></a>

### [`00bc6a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6a00.md) → [`00bc6c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6c84.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal27EnsureInitializedLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e860.md) · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 1件 [`00c5eaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eaf0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc6a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6a00.md#insn-00bc6a20) · [`00bc6a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6a00.md#insn-00bc6a2c) · [`00bc6a38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6a00.md#insn-00bc6a38)
- 新版 [`00bc6ca4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6c84.md#insn-00bc6ca4) · [`00bc6cb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6c84.md#insn-00bc6cb0) · [`00bc6cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6c84.md#insn-00bc6cbc)

~~~diff
- 00bc6a20 ["INT_ADD", "register:40f0:8", ["const:bc6a20:8", "const:4:8"]]
- 00bc6a20 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc6ca4 ["INT_ADD", "register:40f0:8", ["const:bc6ca4:8", "const:4:8"]]
+ 00bc6ca4 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc6a20 bytes 20540294
+ 00bc6ca4 bytes 23540294
- 00bc6a2c ["INT_ADD", "register:40f0:8", ["const:bc6a2c:8", "const:4:8"]]
- 00bc6a2c ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc6cb0 ["INT_ADD", "register:40f0:8", ["const:bc6cb0:8", "const:4:8"]]
+ 00bc6cb0 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc6a2c bytes 21540294
+ 00bc6cb0 bytes 24540294
- 00bc6a38 ["INT_ADD", "register:40f0:8", ["const:bc6a38:8", "const:4:8"]]
- 00bc6a38 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bc6cbc ["INT_ADD", "register:40f0:8", ["const:bc6cbc:8", "const:4:8"]]
+ 00bc6cbc ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bc6a38 bytes b6540294
+ 00bc6cbc bytes b9540294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6b3ea96825d853e1b9297afcbfbe3ac"></a>

### [`00bc6d2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6d2c.md) → [`00bc6fb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6fb0.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal18ActivateLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e810.md) · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 1件 [`00c5eaa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eaa0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc6d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6d2c.md#insn-00bc6d4c) · [`00bc6d58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6d2c.md#insn-00bc6d58) · [`00bc6d64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc6/00bc6d2c.md#insn-00bc6d64)
- 新版 [`00bc6fd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6fb0.md#insn-00bc6fd0) · [`00bc6fdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6fb0.md#insn-00bc6fdc) · [`00bc6fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc6/00bc6fb0.md#insn-00bc6fe8)

~~~diff
- 00bc6d4c ["INT_ADD", "register:40f0:8", ["const:bc6d4c:8", "const:4:8"]]
- 00bc6d4c ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc6fd0 ["INT_ADD", "register:40f0:8", ["const:bc6fd0:8", "const:4:8"]]
+ 00bc6fd0 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc6d4c bytes 55530294
+ 00bc6fd0 bytes 58530294
- 00bc6d58 ["INT_ADD", "register:40f0:8", ["const:bc6d58:8", "const:4:8"]]
- 00bc6d58 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc6fdc ["INT_ADD", "register:40f0:8", ["const:bc6fdc:8", "const:4:8"]]
+ 00bc6fdc ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc6d58 bytes 56530294
+ 00bc6fdc bytes 59530294
- 00bc6d64 ["INT_ADD", "register:40f0:8", ["const:bc6d64:8", "const:4:8"]]
- 00bc6d64 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bc6fe8 ["INT_ADD", "register:40f0:8", ["const:bc6fe8:8", "const:4:8"]]
+ 00bc6fe8 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bc6d64 bytes eb530294
+ 00bc6fe8 bytes ee530294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4c5fd9fbdabb8ddef6fe59dd6993b0b6"></a>

### [`00bc7058`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7058.md) → [`00bc72dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc72dc.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal26FetchAndActivateLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e840.md) · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 1件 [`00c5ead0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ead0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc7078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7058.md#insn-00bc7078) · [`00bc7084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7058.md#insn-00bc7084) · [`00bc7090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7058.md#insn-00bc7090)
- 新版 [`00bc72fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc72dc.md#insn-00bc72fc) · [`00bc7308`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc72dc.md#insn-00bc7308) · [`00bc7314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc72dc.md#insn-00bc7314)

~~~diff
- 00bc7078 ["INT_ADD", "register:40f0:8", ["const:bc7078:8", "const:4:8"]]
- 00bc7078 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc72fc ["INT_ADD", "register:40f0:8", ["const:bc72fc:8", "const:4:8"]]
+ 00bc72fc ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc7078 bytes 8a520294
+ 00bc72fc bytes 8d520294
- 00bc7084 ["INT_ADD", "register:40f0:8", ["const:bc7084:8", "const:4:8"]]
- 00bc7084 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc7308 ["INT_ADD", "register:40f0:8", ["const:bc7308:8", "const:4:8"]]
+ 00bc7308 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc7084 bytes 8b520294
+ 00bc7308 bytes 8e520294
- 00bc7090 ["INT_ADD", "register:40f0:8", ["const:bc7090:8", "const:4:8"]]
- 00bc7090 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bc7314 ["INT_ADD", "register:40f0:8", ["const:bc7314:8", "const:4:8"]]
+ 00bc7314 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bc7090 bytes 20530294
+ 00bc7314 bytes 23530294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2dc7893cd8baba3e843ed2111477e39d"></a>

### [`00bc7380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7380.md) → [`00bc7604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7604.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal15FetchLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e7a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e7a0.md) · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 1件 [`00c5ea30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5ea30.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc73a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7380.md#insn-00bc73a0) · [`00bc73ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7380.md#insn-00bc73ac) · [`00bc73b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc7/00bc7380.md#insn-00bc73b8)
- 新版 [`00bc7624`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7604.md#insn-00bc7624) · [`00bc7630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7604.md#insn-00bc7630) · [`00bc763c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc7/00bc7604.md#insn-00bc763c)

~~~diff
- 00bc73a0 ["INT_ADD", "register:40f0:8", ["const:bc73a0:8", "const:4:8"]]
- 00bc73a0 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc7624 ["INT_ADD", "register:40f0:8", ["const:bc7624:8", "const:4:8"]]
+ 00bc7624 ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc73a0 bytes c0510294
+ 00bc7624 bytes c3510294
- 00bc73ac ["INT_ADD", "register:40f0:8", ["const:bc73ac:8", "const:4:8"]]
- 00bc73ac ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc7630 ["INT_ADD", "register:40f0:8", ["const:bc7630:8", "const:4:8"]]
+ 00bc7630 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc73ac bytes c1510294
+ 00bc7630 bytes c4510294
- 00bc73b8 ["INT_ADD", "register:40f0:8", ["const:bc73b8:8", "const:4:8"]]
- 00bc73b8 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bc763c ["INT_ADD", "register:40f0:8", ["const:bc763c:8", "const:4:8"]]
+ 00bc763c ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bc73b8 bytes 56520294
+ 00bc763c bytes 59520294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e1d8873eb2356a39f33437716d1c22fa"></a>

### [`00bc82e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc82e8.md) → [`00bc856c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc856c.md) _ZN8firebase13remote_config8internal20RemoteConfigInternal21SetDefaultsLastResultEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e820`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e820.md) · 呼出先 5件 [`00c5baa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5baa0.md) [`00c5bab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bab0.md) [`00c5bd10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bd10.md) [`00c5bdf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5bdf0.md) [`00c5beb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5beb0.md)
- 新版 呼出元 1件 [`00c5eab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5eab0.md) · 呼出先 5件 [`00c5bd30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd30.md) [`00c5bd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bd40.md) [`00c5bfa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bfa0.md) [`00c5c080`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c080.md) [`00c5c140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c140.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00bc8308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc82e8.md#insn-00bc8308) · [`00bc8314`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc82e8.md#insn-00bc8314) · [`00bc8320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bc8/00bc82e8.md#insn-00bc8320)
- 新版 [`00bc858c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc856c.md#insn-00bc858c) · [`00bc8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc856c.md#insn-00bc8598) · [`00bc85a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bc8/00bc856c.md#insn-00bc85a4)

~~~diff
- 00bc8308 ["INT_ADD", "register:40f0:8", ["const:bc8308:8", "const:4:8"]]
- 00bc8308 ["CALL", null, ["callee:00c5bd30:8"]]
+ 00bc858c ["INT_ADD", "register:40f0:8", ["const:bc858c:8", "const:4:8"]]
+ 00bc858c ["CALL", null, ["callee:00c5bd30:8"]]
- 00bc8308 bytes e64d0294
+ 00bc858c bytes e94d0294
- 00bc8314 ["INT_ADD", "register:40f0:8", ["const:bc8314:8", "const:4:8"]]
- 00bc8314 ["CALL", null, ["callee:00c5bd40:8"]]
+ 00bc8598 ["INT_ADD", "register:40f0:8", ["const:bc8598:8", "const:4:8"]]
+ 00bc8598 ["CALL", null, ["callee:00c5bd40:8"]]
- 00bc8314 bytes e74d0294
+ 00bc8598 bytes ea4d0294
- 00bc8320 ["INT_ADD", "register:40f0:8", ["const:bc8320:8", "const:4:8"]]
- 00bc8320 ["CALL", null, ["callee:00c5bfa0:8"]]
+ 00bc85a4 ["INT_ADD", "register:40f0:8", ["const:bc85a4:8", "const:4:8"]]
+ 00bc85a4 ["CALL", null, ["callee:00c5bfa0:8"]]
- 00bc8320 bytes 7c4e0294
+ 00bc85a4 bytes 7f4e0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

