# v16.0.3 → v16.0.4 · 要調査の変更候補 (38)

[一覧の目次](README.md)

<a id="compare-340e09969494f0b4df49c25311026b7f"></a>

### [`00b726ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b726ec.md) → [`00b72970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72970.md) _ZN11flatbuffers6Parser10LookupEnumERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d4f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d4f0.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md)
- 新版 呼出元 1件 [`00c5d780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d780.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7278c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b726ec.md#insn-00b7278c) · [`00b727d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b726ec.md#insn-00b727d8) · [`00b72840`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b726ec.md#insn-00b72840)
- 新版 [`00b72a10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72970.md#insn-00b72a10) · [`00b72a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72970.md#insn-00b72a5c) · [`00b72ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72970.md#insn-00b72ac4)

~~~diff
- 00b7278c ["INT_ADD", "register:40f0:8", ["const:b7278c:8", "const:4:8"]]
- 00b7278c ["CALL", null, ["callee:00c592b0:8"]]
+ 00b72a10 ["INT_ADD", "register:40f0:8", ["const:b72a10:8", "const:4:8"]]
+ 00b72a10 ["CALL", null, ["callee:00c592b0:8"]]
- 00b7278c bytes 259a0394
+ 00b72a10 bytes 289a0394
- 00b727d8 ["INT_ADD", "register:40f0:8", ["const:b727d8:8", "const:4:8"]]
- 00b727d8 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b72a5c ["INT_ADD", "register:40f0:8", ["const:b72a5c:8", "const:4:8"]]
+ 00b72a5c ["CALL", null, ["callee:00c5bc10:8"]]
- 00b727d8 bytes 6aa40394
+ 00b72a5c bytes 6da40394
- 00b72840 ["INT_ADD", "register:40f0:8", ["const:b72840:8", "const:4:8"]]
- 00b72840 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00b72ac4 ["INT_ADD", "register:40f0:8", ["const:b72ac4:8", "const:4:8"]]
+ 00b72ac4 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00b72840 bytes b4a90394
+ 00b72ac4 bytes b7a90394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-bca2945c6cf79c6f711ac713cb8fd470"></a>

### [`00b72990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72990.md) → [`00b72c14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72c14.md) _ZNK11flatbuffers6Parser12LookupStructERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5db50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5dde0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dde0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b729a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72990.md#insn-00b729a4)
- 新版 [`00b72c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72c14.md#insn-00b72c28)

~~~diff
- 00b729a4 ["INT_ADD", "register:40f0:8", ["const:b729a4:8", "const:4:8"]]
- 00b729a4 ["CALL", null, ["callee:00c5dde0:8"]]
+ 00b72c28 ["INT_ADD", "register:40f0:8", ["const:b72c28:8", "const:4:8"]]
+ 00b72c28 ["CALL", null, ["callee:00c5dde0:8"]]
- 00b729a4 bytes 6bac0394
+ 00b72c28 bytes 6eac0394
~~~


<a id="compare-f73361db81a255ac7585b01b03c76d88"></a>

### [`00b729dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b729dc.md) → [`00b72c60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72c60.md) _ZNK11flatbuffers6Parser32LookupStructThruParentNamespacesERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5da80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da80.md) · 呼出先 6件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md)
- 新版 呼出元 1件 [`00c5dd10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd10.md) · 呼出先 6件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b72aac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b729dc.md#insn-00b72aac) · [`00b72af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b729dc.md#insn-00b72af8) · [`00b72b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b729dc.md#insn-00b72b3c)
- 新版 [`00b72d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72c60.md#insn-00b72d30) · [`00b72d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72c60.md#insn-00b72d7c) · [`00b72dc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72c60.md#insn-00b72dc0)

~~~diff
- 00b72aac ["INT_ADD", "register:40f0:8", ["const:b72aac:8", "const:4:8"]]
- 00b72aac ["CALL", null, ["callee:00c592b0:8"]]
+ 00b72d30 ["INT_ADD", "register:40f0:8", ["const:b72d30:8", "const:4:8"]]
+ 00b72d30 ["CALL", null, ["callee:00c592b0:8"]]
- 00b72aac bytes 5d990394
+ 00b72d30 bytes 60990394
- 00b72af8 ["INT_ADD", "register:40f0:8", ["const:b72af8:8", "const:4:8"]]
- 00b72af8 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b72d7c ["INT_ADD", "register:40f0:8", ["const:b72d7c:8", "const:4:8"]]
+ 00b72d7c ["CALL", null, ["callee:00c5bc10:8"]]
- 00b72af8 bytes a2a30394
+ 00b72d7c bytes a5a30394
- 00b72b3c ["INT_ADD", "register:40f0:8", ["const:b72b3c:8", "const:4:8"]]
- 00b72b3c ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00b72dc0 ["INT_ADD", "register:40f0:8", ["const:b72dc0:8", "const:4:8"]]
+ 00b72dc0 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00b72b3c bytes f5a80394
+ 00b72dc0 bytes f8a80394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6971d1a3d68e2a5d3bdfd657436ad453"></a>

### [`00b72c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72c9c.md) → [`00b72f20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72f20.md) _ZN11flatbuffers6Parser14ParseTypeIdentERNS_4TypeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d640.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d8d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d8d0.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b72d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72c9c.md#insn-00b72d34) · [`00b72d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72c9c.md#insn-00b72d54) · [`00b72d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b72/00b72c9c.md#insn-00b72d68)
- 新版 [`00b72fb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72f20.md#insn-00b72fb8) · [`00b72fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72f20.md#insn-00b72fd8) · [`00b72fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b72/00b72f20.md#insn-00b72fec)

~~~diff
- 00b72d34 ["INT_ADD", "register:40f0:8", ["const:b72d34:8", "const:4:8"]]
- 00b72d34 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b72fb8 ["INT_ADD", "register:40f0:8", ["const:b72fb8:8", "const:4:8"]]
+ 00b72fb8 ["CALL", null, ["callee:00c591c0:8"]]
- 00b72d34 bytes 7f980394
+ 00b72fb8 bytes 82980394
- 00b72d54 ["INT_ADD", "register:40f0:8", ["const:b72d54:8", "const:4:8"]]
- 00b72d54 ["CALL", null, ["callee:00c59330:8"]]
+ 00b72fd8 ["INT_ADD", "register:40f0:8", ["const:b72fd8:8", "const:4:8"]]
+ 00b72fd8 ["CALL", null, ["callee:00c59330:8"]]
- 00b72d54 bytes d3980394
+ 00b72fd8 bytes d6980394
- 00b72d68 ["INT_ADD", "register:40f0:8", ["const:b72d68:8", "const:4:8"]]
- 00b72d68 ["CALL", null, ["callee:00c5da80:8"]]
+ 00b72fec ["INT_ADD", "register:40f0:8", ["const:b72fec:8", "const:4:8"]]
+ 00b72fec ["CALL", null, ["callee:00c5da80:8"]]
- 00b72d68 bytes a2aa0394
+ 00b72fec bytes a5aa0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2699e893d74a391b8f71a46e2c56036"></a>

### [`00b73e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73e34.md) → [`00b740b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b740b8.md) _ZN11flatbuffers11SymbolTableINS_8FieldDefEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d140`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d140.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d3d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d3d0.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b73ec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73e34.md#insn-00b73ec4) · [`00b73ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73e34.md#insn-00b73ed0) · [`00b73ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b73/00b73e34.md#insn-00b73ef8)
- 新版 [`00b74148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b740b8.md#insn-00b74148) · [`00b74154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b740b8.md#insn-00b74154) · [`00b7417c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b74/00b740b8.md#insn-00b7417c)

~~~diff
- 00b73ec4 ["INT_ADD", "register:40f0:8", ["const:b73ec4:8", "const:4:8"]]
- 00b73ec4 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b74148 ["INT_ADD", "register:40f0:8", ["const:b74148:8", "const:4:8"]]
+ 00b74148 ["CALL", null, ["callee:00c5c470:8"]]
- 00b73ec4 bytes c7a00394
+ 00b74148 bytes caa00394
- 00b73ed0 ["INT_ADD", "register:40f0:8", ["const:b73ed0:8", "const:4:8"]]
- 00b73ed0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b74154 ["INT_ADD", "register:40f0:8", ["const:b74154:8", "const:4:8"]]
+ 00b74154 ["CALL", null, ["callee:00c591c0:8"]]
- 00b73ed0 bytes 18940394
+ 00b74154 bytes 1b940394
- 00b73ef8 ["INT_ADD", "register:40f0:8", ["const:b73ef8:8", "const:4:8"]]
- 00b73ef8 ["CALL", null, ["callee:00c59330:8"]]
+ 00b7417c ["INT_ADD", "register:40f0:8", ["const:b7417c:8", "const:4:8"]]
+ 00b7417c ["CALL", null, ["callee:00c59330:8"]]
- 00b73ef8 bytes 6a940394
+ 00b7417c bytes 6d940394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f6c0818816b497ce3339340e089241e"></a>

### [`00b77acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77acc.md) → [`00b77d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77d50.md) _ZNK11flatbuffers7EnumDef11FindByValueERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5da90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da90.md) · 呼出先 3件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5d250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d250.md) [`00c5d260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d260.md)
- 新版 呼出元 1件 [`00c5dd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd20.md) · 呼出先 3件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5d4e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4e0.md) [`00c5d4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b77b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77acc.md#insn-00b77b1c) · [`00b77b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77acc.md#insn-00b77b70) · [`00b77c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77acc.md#insn-00b77c00)
- 新版 [`00b77da0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77d50.md#insn-00b77da0) · [`00b77df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77d50.md#insn-00b77df4) · [`00b77e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77d50.md#insn-00b77e84)

~~~diff
- 00b77b1c ["INT_ADD", "register:40f0:8", ["const:b77b1c:8", "const:4:8"]]
- 00b77b1c ["CALL", null, ["callee:00c5d4f0:8"]]
+ 00b77da0 ["INT_ADD", "register:40f0:8", ["const:b77da0:8", "const:4:8"]]
+ 00b77da0 ["CALL", null, ["callee:00c5d4f0:8"]]
- 00b77b1c bytes d1950394
+ 00b77da0 bytes d4950394
- 00b77b70 ["INT_ADD", "register:40f0:8", ["const:b77b70:8", "const:4:8"]]
- 00b77b70 ["CALL", null, ["callee:00c5d4e0:8"]]
+ 00b77df4 ["INT_ADD", "register:40f0:8", ["const:b77df4:8", "const:4:8"]]
+ 00b77df4 ["CALL", null, ["callee:00c5d4e0:8"]]
- 00b77b70 bytes b8950394
+ 00b77df4 bytes bb950394
- 00b77c00 ["INT_ADD", "register:40f0:8", ["const:b77c00:8", "const:4:8"]]
- 00b77c00 ["CALL", null, ["callee:00c59210:8"]]
+ 00b77e84 ["INT_ADD", "register:40f0:8", ["const:b77e84:8", "const:4:8"]]
+ 00b77e84 ["CALL", null, ["callee:00c59210:8"]]
- 00b77c00 bytes e0840394
+ 00b77e84 bytes e3840394
~~~


<a id="compare-5570e48addbe93bbe97e8b1bb095e9c2"></a>

### [`00b77c04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77c04.md) → [`00b77e88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77e88.md) _ZN11flatbuffers11SymbolTableINS_5ValueEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d100.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d390.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b77c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77c04.md#insn-00b77c94) · [`00b77ca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77c04.md#insn-00b77ca0) · [`00b77cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b77/00b77c04.md#insn-00b77cc8)
- 新版 [`00b77f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77e88.md#insn-00b77f18) · [`00b77f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77e88.md#insn-00b77f24) · [`00b77f4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b77/00b77e88.md#insn-00b77f4c)

~~~diff
- 00b77c94 ["INT_ADD", "register:40f0:8", ["const:b77c94:8", "const:4:8"]]
- 00b77c94 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b77f18 ["INT_ADD", "register:40f0:8", ["const:b77f18:8", "const:4:8"]]
+ 00b77f18 ["CALL", null, ["callee:00c5c470:8"]]
- 00b77c94 bytes 53910394
+ 00b77f18 bytes 56910394
- 00b77ca0 ["INT_ADD", "register:40f0:8", ["const:b77ca0:8", "const:4:8"]]
- 00b77ca0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b77f24 ["INT_ADD", "register:40f0:8", ["const:b77f24:8", "const:4:8"]]
+ 00b77f24 ["CALL", null, ["callee:00c591c0:8"]]
- 00b77ca0 bytes a4840394
+ 00b77f24 bytes a7840394
- 00b77cc8 ["INT_ADD", "register:40f0:8", ["const:b77cc8:8", "const:4:8"]]
- 00b77cc8 ["CALL", null, ["callee:00c59330:8"]]
+ 00b77f4c ["INT_ADD", "register:40f0:8", ["const:b77f4c:8", "const:4:8"]]
+ 00b77f4c ["CALL", null, ["callee:00c59330:8"]]
- 00b77cc8 bytes f6840394
+ 00b77f4c bytes f9840394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5f16f54f55dd7195a7702258feaf5252"></a>

### [`00b78220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b78220.md) → [`00b784a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b784a4.md) _ZN11flatbuffers6Parser11ParseStringERNS_5ValueEb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d570`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d570.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d800.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b782c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b78220.md#insn-00b782c0) · [`00b782e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b78220.md#insn-00b782e0) · [`00b782f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b78220.md#insn-00b782f4)
- 新版 [`00b78544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b784a4.md#insn-00b78544) · [`00b78564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b784a4.md#insn-00b78564) · [`00b78578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b784a4.md#insn-00b78578)

~~~diff
- 00b782c0 ["INT_ADD", "register:40f0:8", ["const:b782c0:8", "const:4:8"]]
- 00b782c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b78544 ["INT_ADD", "register:40f0:8", ["const:b78544:8", "const:4:8"]]
+ 00b78544 ["CALL", null, ["callee:00c591c0:8"]]
- 00b782c0 bytes 1c830394
+ 00b78544 bytes 1f830394
- 00b782e0 ["INT_ADD", "register:40f0:8", ["const:b782e0:8", "const:4:8"]]
- 00b782e0 ["CALL", null, ["callee:00c59330:8"]]
+ 00b78564 ["INT_ADD", "register:40f0:8", ["const:b78564:8", "const:4:8"]]
+ 00b78564 ["CALL", null, ["callee:00c59330:8"]]
- 00b782e0 bytes 70830394
+ 00b78564 bytes 73830394
- 00b782f4 ["INT_ADD", "register:40f0:8", ["const:b782f4:8", "const:4:8"]]
- 00b782f4 ["CALL", null, ["callee:00c5da80:8"]]
+ 00b78578 ["INT_ADD", "register:40f0:8", ["const:b78578:8", "const:4:8"]]
+ 00b78578 ["CALL", null, ["callee:00c5da80:8"]]
- 00b782f4 bytes 3f950394
+ 00b78578 bytes 42950394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9513e669471dba268838e4fd1bbb858d"></a>

### [`00b78578`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b78578.md) → [`00b787fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b787fc.md) _ZN11flatbuffers6Parser10ParseCommaEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d7f0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5da80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b78598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b78/00b78578.md#insn-00b78598)
- 新版 [`00b7881c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b78/00b787fc.md#insn-00b7881c)

~~~diff
- 00b78598 ["INT_ADD", "register:40f0:8", ["const:b78598:8", "const:4:8"]]
- 00b78598 ["CALL", null, ["callee:00c5da80:8"]]
+ 00b7881c ["INT_ADD", "register:40f0:8", ["const:b7881c:8", "const:4:8"]]
+ 00b7881c ["CALL", null, ["callee:00c5da80:8"]]
- 00b78598 bytes 96940394
+ 00b7881c bytes 99940394
~~~


<a id="compare-32fb1c610f620e6b9b748c5b7784d67a"></a>

### [`00b7df64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7df64.md) → [`00b7e1e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e1e8.md) _ZN11flatbuffers6Parser15SerializeStructERNS_21FlatBufferBuilderImplILb0EEERKNS_9StructDefERKNS_5ValueE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d660.md) · 呼出先 2件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d8f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d8f0.md) · 呼出先 2件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7dfc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7df64.md#insn-00b7dfc4) · [`00b7e048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7df64.md#insn-00b7e048) · [`00b7e06c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7d/00b7df64.md#insn-00b7e06c)
- 新版 [`00b7e248`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e1e8.md#insn-00b7e248) · [`00b7e2cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e1e8.md#insn-00b7e2cc) · [`00b7e2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e1e8.md#insn-00b7e2f0)

~~~diff
- 00b7dfc4 ["INT_ADD", "register:40f0:8", ["const:b7dfc4:8", "const:4:8"]]
- 00b7dfc4 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7e248 ["INT_ADD", "register:40f0:8", ["const:b7e248:8", "const:4:8"]]
+ 00b7e248 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7dfc4 bytes 9f7c0394
+ 00b7e248 bytes a27c0394
- 00b7e048 ["INT_ADD", "register:40f0:8", ["const:b7e048:8", "const:4:8"]]
- 00b7e048 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7e2cc ["INT_ADD", "register:40f0:8", ["const:b7e2cc:8", "const:4:8"]]
+ 00b7e2cc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7e048 bytes 7e7c0394
+ 00b7e2cc bytes 817c0394
- 00b7e06c ["INT_ADD", "register:40f0:8", ["const:b7e06c:8", "const:4:8"]]
- 00b7e06c ["CALL", null, ["callee:00c59330:8"]]
+ 00b7e2f0 ["INT_ADD", "register:40f0:8", ["const:b7e2f0:8", "const:4:8"]]
+ 00b7e2f0 ["CALL", null, ["callee:00c59330:8"]]
- 00b7e06c bytes 0d6c0394
+ 00b7e2f0 bytes 106c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8fe816cc9758ffcb5bbb443722fdb8f9"></a>

### [`00b7e0dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e0dc.md) → [`00b7e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e360.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE10AddElementIhEEvtT_S3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d280.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d510.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7e134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e0dc.md#insn-00b7e134) · [`00b7e174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e0dc.md#insn-00b7e174)
- 新版 [`00b7e3b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e360.md#insn-00b7e3b8) · [`00b7e3f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e360.md#insn-00b7e3f8)

~~~diff
- 00b7e134 ["INT_ADD", "register:40f0:8", ["const:b7e134:8", "const:4:8"]]
- 00b7e134 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7e3b8 ["INT_ADD", "register:40f0:8", ["const:b7e3b8:8", "const:4:8"]]
+ 00b7e3b8 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7e134 bytes 437c0394
+ 00b7e3b8 bytes 467c0394
- 00b7e174 ["INT_ADD", "register:40f0:8", ["const:b7e174:8", "const:4:8"]]
- 00b7e174 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7e3f8 ["INT_ADD", "register:40f0:8", ["const:b7e3f8:8", "const:4:8"]]
+ 00b7e3f8 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7e174 bytes 337c0394
+ 00b7e3f8 bytes 367c0394
~~~


<a id="compare-0eff29085bab22d927aed4c498feced3"></a>

### [`00b7e634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e634.md) → [`00b7e8b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e8b8.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE10AddElementIaEEvtT_S3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d270.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d500.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7e68c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e634.md#insn-00b7e68c) · [`00b7e6cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7e634.md#insn-00b7e6cc)
- 新版 [`00b7e910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e8b8.md#insn-00b7e910) · [`00b7e950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7e8b8.md#insn-00b7e950)

~~~diff
- 00b7e68c ["INT_ADD", "register:40f0:8", ["const:b7e68c:8", "const:4:8"]]
- 00b7e68c ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7e910 ["INT_ADD", "register:40f0:8", ["const:b7e910:8", "const:4:8"]]
+ 00b7e910 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7e68c bytes ed7a0394
+ 00b7e910 bytes f07a0394
- 00b7e6cc ["INT_ADD", "register:40f0:8", ["const:b7e6cc:8", "const:4:8"]]
- 00b7e6cc ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7e950 ["INT_ADD", "register:40f0:8", ["const:b7e950:8", "const:4:8"]]
+ 00b7e950 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7e6cc bytes dd7a0394
+ 00b7e950 bytes e07a0394
~~~


<a id="compare-884a56e31dcca710a0d435c3ac65be1c"></a>

### [`00b7eb8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eb8c.md) → [`00b7ee10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ee10.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE10AddElementIsEEvtT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d290`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d290.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d520.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7ebe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eb8c.md#insn-00b7ebe4) · [`00b7ec1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eb8c.md#insn-00b7ec1c) · [`00b7ec50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eb8c.md#insn-00b7ec50)
- 新版 [`00b7ee68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ee10.md#insn-00b7ee68) · [`00b7eea0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ee10.md#insn-00b7eea0) · [`00b7eed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ee10.md#insn-00b7eed4)

~~~diff
- 00b7ebe4 ["INT_ADD", "register:40f0:8", ["const:b7ebe4:8", "const:4:8"]]
- 00b7ebe4 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7ee68 ["INT_ADD", "register:40f0:8", ["const:b7ee68:8", "const:4:8"]]
+ 00b7ee68 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7ebe4 bytes 97790394
+ 00b7ee68 bytes 9a790394
- 00b7ec1c ["INT_ADD", "register:40f0:8", ["const:b7ec1c:8", "const:4:8"]]
- 00b7ec1c ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7eea0 ["INT_ADD", "register:40f0:8", ["const:b7eea0:8", "const:4:8"]]
+ 00b7eea0 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7ec1c bytes 89790394
+ 00b7eea0 bytes 8c790394
- 00b7ec50 ["INT_ADD", "register:40f0:8", ["const:b7ec50:8", "const:4:8"]]
- 00b7ec50 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7eed4 ["INT_ADD", "register:40f0:8", ["const:b7eed4:8", "const:4:8"]]
+ 00b7eed4 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7ec50 bytes 7c790394
+ 00b7eed4 bytes 7f790394
~~~


<a id="compare-a691ebb436b9ad3fcb5f654977f9e02c"></a>

### [`00b7eca0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eca0.md) → [`00b7ef24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ef24.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE10AddElementItEEvtT_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2a0.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d530`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d530.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7ecf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eca0.md#insn-00b7ecf8) · [`00b7ed30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eca0.md#insn-00b7ed30) · [`00b7ed64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7eca0.md#insn-00b7ed64)
- 新版 [`00b7ef7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ef24.md#insn-00b7ef7c) · [`00b7efb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ef24.md#insn-00b7efb4) · [`00b7efe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7e/00b7ef24.md#insn-00b7efe8)

~~~diff
- 00b7ecf8 ["INT_ADD", "register:40f0:8", ["const:b7ecf8:8", "const:4:8"]]
- 00b7ecf8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7ef7c ["INT_ADD", "register:40f0:8", ["const:b7ef7c:8", "const:4:8"]]
+ 00b7ef7c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7ecf8 bytes 52790394
+ 00b7ef7c bytes 55790394
- 00b7ed30 ["INT_ADD", "register:40f0:8", ["const:b7ed30:8", "const:4:8"]]
- 00b7ed30 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7efb4 ["INT_ADD", "register:40f0:8", ["const:b7efb4:8", "const:4:8"]]
+ 00b7efb4 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7ed30 bytes 44790394
+ 00b7efb4 bytes 47790394
- 00b7ed64 ["INT_ADD", "register:40f0:8", ["const:b7ed64:8", "const:4:8"]]
- 00b7ed64 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7efe8 ["INT_ADD", "register:40f0:8", ["const:b7efe8:8", "const:4:8"]]
+ 00b7efe8 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7ed64 bytes 37790394
+ 00b7efe8 bytes 3a790394
~~~


<a id="compare-310858c07d29503e4ea5bfe660340fa5"></a>

### [`00b7edb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7edb4.md) → [`00b7f038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f038.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE10AddElementItEEvtT_S3_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2b0.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d540.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7ee20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7edb4.md#insn-00b7ee20) · [`00b7ee58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7edb4.md#insn-00b7ee58) · [`00b7ee8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7e/00b7edb4.md#insn-00b7ee8c)
- 新版 [`00b7f0a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f038.md#insn-00b7f0a4) · [`00b7f0dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f038.md#insn-00b7f0dc) · [`00b7f110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f038.md#insn-00b7f110)

~~~diff
- 00b7ee20 ["INT_ADD", "register:40f0:8", ["const:b7ee20:8", "const:4:8"]]
- 00b7ee20 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7f0a4 ["INT_ADD", "register:40f0:8", ["const:b7f0a4:8", "const:4:8"]]
+ 00b7f0a4 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7ee20 bytes 08790394
+ 00b7f0a4 bytes 0b790394
- 00b7ee58 ["INT_ADD", "register:40f0:8", ["const:b7ee58:8", "const:4:8"]]
- 00b7ee58 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7f0dc ["INT_ADD", "register:40f0:8", ["const:b7f0dc:8", "const:4:8"]]
+ 00b7f0dc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7ee58 bytes fa780394
+ 00b7f0dc bytes fd780394
- 00b7ee8c ["INT_ADD", "register:40f0:8", ["const:b7ee8c:8", "const:4:8"]]
- 00b7ee8c ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7f110 ["INT_ADD", "register:40f0:8", ["const:b7f110:8", "const:4:8"]]
+ 00b7f110 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7ee8c bytes ed780394
+ 00b7f110 bytes f0780394
~~~


<a id="compare-9a5785221c827f907e28fdc18e770f6b"></a>

### [`00b7f350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f350.md) → [`00b7f5d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f5d4.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIijEET0_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2e0.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d570.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7f3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f350.md#insn-00b7f3a8) · [`00b7f404`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f350.md#insn-00b7f404)
- 新版 [`00b7f62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f5d4.md#insn-00b7f62c) · [`00b7f688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f5d4.md#insn-00b7f688)

~~~diff
- 00b7f3a8 ["INT_ADD", "register:40f0:8", ["const:b7f3a8:8", "const:4:8"]]
- 00b7f3a8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7f62c ["INT_ADD", "register:40f0:8", ["const:b7f62c:8", "const:4:8"]]
+ 00b7f62c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7f3a8 bytes a6770394
+ 00b7f62c bytes a9770394
- 00b7f404 ["INT_ADD", "register:40f0:8", ["const:b7f404:8", "const:4:8"]]
- 00b7f404 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7f688 ["INT_ADD", "register:40f0:8", ["const:b7f688:8", "const:4:8"]]
+ 00b7f688 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7f404 bytes 8f770394
+ 00b7f688 bytes 92770394
~~~


<a id="compare-e93c8820134fbf882e6c38d643508abc"></a>

### [`00b7f438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f438.md) → [`00b7f6bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f6bc.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIjjEET0_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7f490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f438.md#insn-00b7f490) · [`00b7f4ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f438.md#insn-00b7f4ec)
- 新版 [`00b7f714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f6bc.md#insn-00b7f714) · [`00b7f770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7f6bc.md#insn-00b7f770)

~~~diff
- 00b7f490 ["INT_ADD", "register:40f0:8", ["const:b7f490:8", "const:4:8"]]
- 00b7f490 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7f714 ["INT_ADD", "register:40f0:8", ["const:b7f714:8", "const:4:8"]]
+ 00b7f714 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7f490 bytes 6c770394
+ 00b7f714 bytes 6f770394
- 00b7f4ec ["INT_ADD", "register:40f0:8", ["const:b7f4ec:8", "const:4:8"]]
- 00b7f4ec ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7f770 ["INT_ADD", "register:40f0:8", ["const:b7f770:8", "const:4:8"]]
+ 00b7f770 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7f4ec bytes 55770394
+ 00b7f770 bytes 58770394
~~~


<a id="compare-91005ab1a1de45310bcaaaa62853bff1"></a>

### [`00b7f900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f900.md) → [`00b7fb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fb84.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIljEET0_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d300.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d590.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7f958`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f900.md#insn-00b7f958) · [`00b7f9b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7f900.md#insn-00b7f9b4)
- 新版 [`00b7fbdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fb84.md#insn-00b7fbdc) · [`00b7fc38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7f/00b7fb84.md#insn-00b7fc38)

~~~diff
- 00b7f958 ["INT_ADD", "register:40f0:8", ["const:b7f958:8", "const:4:8"]]
- 00b7f958 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7fbdc ["INT_ADD", "register:40f0:8", ["const:b7fbdc:8", "const:4:8"]]
+ 00b7fbdc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7f958 bytes 3a760394
+ 00b7fbdc bytes 3d760394
- 00b7f9b4 ["INT_ADD", "register:40f0:8", ["const:b7f9b4:8", "const:4:8"]]
- 00b7f9b4 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b7fc38 ["INT_ADD", "register:40f0:8", ["const:b7fc38:8", "const:4:8"]]
+ 00b7fc38 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7f9b4 bytes 23760394
+ 00b7fc38 bytes 26760394
~~~


<a id="compare-6b79fbfaa8e0d72884fec0897bbba927"></a>

### [`00b7fe14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7fe14.md) → [`00b80098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80098.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementImjEET0_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d310.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5a0.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b7fe6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7fe14.md#insn-00b7fe6c) · [`00b7fec8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7f/00b7fe14.md#insn-00b7fec8)
- 新版 [`00b800f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80098.md#insn-00b800f0) · [`00b8014c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80098.md#insn-00b8014c)

~~~diff
- 00b7fe6c ["INT_ADD", "register:40f0:8", ["const:b7fe6c:8", "const:4:8"]]
- 00b7fe6c ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b800f0 ["INT_ADD", "register:40f0:8", ["const:b800f0:8", "const:4:8"]]
+ 00b800f0 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7fe6c bytes f5740394
+ 00b800f0 bytes f8740394
- 00b7fec8 ["INT_ADD", "register:40f0:8", ["const:b7fec8:8", "const:4:8"]]
- 00b7fec8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b8014c ["INT_ADD", "register:40f0:8", ["const:b8014c:8", "const:4:8"]]
+ 00b8014c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b7fec8 bytes de740394
+ 00b8014c bytes e1740394
~~~


<a id="compare-f6f8906905e8cf917b6d8a8b5d510869"></a>

### [`00b800f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b800f4.md) → [`00b80378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80378.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIfjEET0_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2d0.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d560`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d560.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8014c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b800f4.md#insn-00b8014c) · [`00b801a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b800f4.md#insn-00b801a8)
- 新版 [`00b803d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80378.md#insn-00b803d0) · [`00b8042c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80378.md#insn-00b8042c)

~~~diff
- 00b8014c ["INT_ADD", "register:40f0:8", ["const:b8014c:8", "const:4:8"]]
- 00b8014c ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b803d0 ["INT_ADD", "register:40f0:8", ["const:b803d0:8", "const:4:8"]]
+ 00b803d0 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b8014c bytes 3d740394
+ 00b803d0 bytes 40740394
- 00b801a8 ["INT_ADD", "register:40f0:8", ["const:b801a8:8", "const:4:8"]]
- 00b801a8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b8042c ["INT_ADD", "register:40f0:8", ["const:b8042c:8", "const:4:8"]]
+ 00b8042c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b801a8 bytes 26740394
+ 00b8042c bytes 29740394
~~~


<a id="compare-bc2189764980ff1b42e06247f46d4857"></a>

### [`00b803e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b803e0.md) → [`00b80664`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80664.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11PushElementIdjEET0_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2c0.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d550.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b80438`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b803e0.md#insn-00b80438) · [`00b80494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b803e0.md#insn-00b80494)
- 新版 [`00b806bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80664.md#insn-00b806bc) · [`00b80718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80664.md#insn-00b80718)

~~~diff
- 00b80438 ["INT_ADD", "register:40f0:8", ["const:b80438:8", "const:4:8"]]
- 00b80438 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b806bc ["INT_ADD", "register:40f0:8", ["const:b806bc:8", "const:4:8"]]
+ 00b806bc ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b80438 bytes 82730394
+ 00b806bc bytes 85730394
- 00b80494 ["INT_ADD", "register:40f0:8", ["const:b80494:8", "const:4:8"]]
- 00b80494 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b80718 ["INT_ADD", "register:40f0:8", ["const:b80718:8", "const:4:8"]]
+ 00b80718 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b80494 bytes 6b730394
+ 00b80718 bytes 6e730394
~~~


<a id="compare-c9a045e2cf07c9271b442befb95fd8df"></a>

### [`00b804c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b804c4.md) → [`00b80748`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80748.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetIvEEvtNS_8Offset64IT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d4c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d4c0.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d310.md)
- 新版 呼出元 1件 [`00c5d750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d750.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b80524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b804c4.md#insn-00b80524) · [`00b80580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b804c4.md#insn-00b80580) · [`00b805a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b804c4.md#insn-00b805a4)
- 新版 [`00b807a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80748.md#insn-00b807a8) · [`00b80804`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80748.md#insn-00b80804) · [`00b80828`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80748.md#insn-00b80828)

~~~diff
- 00b80524 ["INT_ADD", "register:40f0:8", ["const:b80524:8", "const:4:8"]]
- 00b80524 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b807a8 ["INT_ADD", "register:40f0:8", ["const:b807a8:8", "const:4:8"]]
+ 00b807a8 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b80524 bytes 47730394
+ 00b807a8 bytes 4a730394
- 00b80580 ["INT_ADD", "register:40f0:8", ["const:b80580:8", "const:4:8"]]
- 00b80580 ["CALL", null, ["callee:00c5d5a0:8"]]
+ 00b80804 ["INT_ADD", "register:40f0:8", ["const:b80804:8", "const:4:8"]]
+ 00b80804 ["CALL", null, ["callee:00c5d5a0:8"]]
- 00b80580 bytes 64730394
+ 00b80804 bytes 67730394
- 00b805a4 ["INT_ADD", "register:40f0:8", ["const:b805a4:8", "const:4:8"]]
- 00b805a4 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b80828 ["INT_ADD", "register:40f0:8", ["const:b80828:8", "const:4:8"]]
+ 00b80828 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b805a4 bytes 27730394
+ 00b80828 bytes 2a730394
~~~


<a id="compare-efaf45fe0e8e51133e8e7fcd82389b18"></a>

### [`00b805f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b805f4.md) → [`00b80878`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80878.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE9AddOffsetIvEEvtNS_6OffsetIT_EE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d4b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d4b0.md) · 呼出先 2件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d740.md) · 呼出先 2件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b80654`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b805f4.md#insn-00b80654) · [`00b806b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b805f4.md#insn-00b806b0) · [`00b806d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b805f4.md#insn-00b806d4)
- 新版 [`00b808d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80878.md#insn-00b808d8) · [`00b80934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80878.md#insn-00b80934) · [`00b80958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b80878.md#insn-00b80958)

~~~diff
- 00b80654 ["INT_ADD", "register:40f0:8", ["const:b80654:8", "const:4:8"]]
- 00b80654 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b808d8 ["INT_ADD", "register:40f0:8", ["const:b808d8:8", "const:4:8"]]
+ 00b808d8 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b80654 bytes fb720394
+ 00b808d8 bytes fe720394
- 00b806b0 ["INT_ADD", "register:40f0:8", ["const:b806b0:8", "const:4:8"]]
- 00b806b0 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b80934 ["INT_ADD", "register:40f0:8", ["const:b80934:8", "const:4:8"]]
+ 00b80934 ["CALL", null, ["callee:00c5d580:8"]]
- 00b806b0 bytes 10730394
+ 00b80934 bytes 13730394
- 00b806d4 ["INT_ADD", "register:40f0:8", ["const:b806d4:8", "const:4:8"]]
- 00b806d4 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b80958 ["INT_ADD", "register:40f0:8", ["const:b80958:8", "const:4:8"]]
+ 00b80958 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b806d4 bytes db720394
+ 00b80958 bytes de720394
~~~


<a id="compare-b4e0272b7e43df3db2f50e23a6a94f8d"></a>

### [`00b80724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80724.md) → [`00b809a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b809a8.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE8EndTableEj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d3e0.md) · 呼出先 4件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2e0.md)
- 新版 呼出元 1件 [`00c5d670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d670.md) · 呼出先 4件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d570.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8074c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80724.md#insn-00b8074c) · [`00b80790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80724.md#insn-00b80790) · [`00b807b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80724.md#insn-00b807b4)
- 新版 [`00b809d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b809a8.md#insn-00b809d0) · [`00b80a14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b809a8.md#insn-00b80a14) · [`00b80a38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b80/00b809a8.md#insn-00b80a38)

~~~diff
- 00b8074c ["INT_ADD", "register:40f0:8", ["const:b8074c:8", "const:4:8"]]
- 00b8074c ["CALL", null, ["callee:00c5d570:8"]]
+ 00b809d0 ["INT_ADD", "register:40f0:8", ["const:b809d0:8", "const:4:8"]]
+ 00b809d0 ["CALL", null, ["callee:00c5d570:8"]]
- 00b8074c bytes e5720394
+ 00b809d0 bytes e8720394
- 00b80790 ["INT_ADD", "register:40f0:8", ["const:b80790:8", "const:4:8"]]
- 00b80790 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b80a14 ["INT_ADD", "register:40f0:8", ["const:b80a14:8", "const:4:8"]]
+ 00b80a14 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b80790 bytes ac720394
+ 00b80a14 bytes af720394
- 00b807b4 ["INT_ADD", "register:40f0:8", ["const:b807b4:8", "const:4:8"]]
- 00b807b4 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b80a38 ["INT_ADD", "register:40f0:8", ["const:b80a38:8", "const:4:8"]]
+ 00b80a38 ["CALL", null, ["callee:00c593c0:8"]]
- 00b807b4 bytes 5f620394
+ 00b80a38 bytes 62620394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-703d2c12615e27f2bec8d1ac01ef9fba"></a>

### [`00b80d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80d8c.md) → [`00b81010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81010.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE11StartVectorINS_6OffsetEjEEvmmm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d320.md) · 呼出先 1件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md)
- 新版 呼出元 1件 [`00c5d5b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5b0.md) · 呼出先 1件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b80df8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80d8c.md#insn-00b80df8) · [`00b80e7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b80/00b80d8c.md#insn-00b80e7c)
- 新版 [`00b8107c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81010.md#insn-00b8107c) · [`00b81100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81010.md#insn-00b81100)

~~~diff
- 00b80df8 ["INT_ADD", "register:40f0:8", ["const:b80df8:8", "const:4:8"]]
- 00b80df8 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b8107c ["INT_ADD", "register:40f0:8", ["const:b8107c:8", "const:4:8"]]
+ 00b8107c ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b80df8 bytes 12710394
+ 00b8107c bytes 15710394
- 00b80e7c ["INT_ADD", "register:40f0:8", ["const:b80e7c:8", "const:4:8"]]
- 00b80e7c ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b81100 ["INT_ADD", "register:40f0:8", ["const:b81100:8", "const:4:8"]]
+ 00b81100 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b80e7c bytes f1700394
+ 00b81100 bytes f4700394
~~~


<a id="compare-00a6d1d080e6510f0fcaab69b52ecb3b"></a>

### [`00b81108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81108.md) → [`00b8138c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md) FUN_00b8138c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b81108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81108.md) · 呼出先 2件 [`00b81108`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81108.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 2件 [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b8138c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md) · 呼出先 2件 [`00b8138c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b81178`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81108.md#insn-00b81178) · [`00b81230`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81108.md#insn-00b81230)
- 新版 [`00b813fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md#insn-00b813fc) · [`00b814b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8138c.md#insn-00b814b4)

~~~diff
- 00b81178 ["INT_ADD", "register:40f0:8", ["const:b81178:8", "const:4:8"]]
- 00b81178 ["CALL", null, ["local:b0:8"]]
+ 00b813fc ["INT_ADD", "register:40f0:8", ["const:b813fc:8", "const:4:8"]]
+ 00b813fc ["CALL", null, ["local:b0:8"]]
- 00b81178 bytes e4ffff97
+ 00b813fc bytes e4ffff97
- 00b81230 ["INT_ADD", "register:40f0:8", ["const:b81230:8", "const:4:8"]]
- 00b81230 ["CALL", null, ["callee:00c59380:8"]]
+ 00b814b4 ["INT_ADD", "register:40f0:8", ["const:b814b4:8", "const:4:8"]]
+ 00b814b4 ["CALL", null, ["callee:00c59380:8"]]
- 00b81230 bytes b05f0394
+ 00b814b4 bytes b35f0394
~~~


<a id="compare-f2c46a717b6269363f3a9c28202413e1"></a>

### [`00b812a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b812a8.md) → [`00b8152c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md) FUN_00b8152c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00b7c308`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b7c/00b7c308.md) [`00b812a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b812a8.md) · 呼出先 2件 [`00b812a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b812a8.md) [`00babf9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bab/00babf9c.md)
- 新版 呼出元 2件 [`00b7c58c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b7c/00b7c58c.md) [`00b8152c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md) · 呼出先 2件 [`00b8152c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md) [`00bac220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bac/00bac220.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8130c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b812a8.md#insn-00b8130c) · [`00b813a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b812a8.md#insn-00b813a8)
- 新版 [`00b81590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md#insn-00b81590) · [`00b8162c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b8152c.md#insn-00b8162c)

~~~diff
- 00b8130c ["INT_ADD", "register:40f0:8", ["const:b8130c:8", "const:4:8"]]
- 00b8130c ["CALL", null, ["local:b0:8"]]
+ 00b81590 ["INT_ADD", "register:40f0:8", ["const:b81590:8", "const:4:8"]]
+ 00b81590 ["CALL", null, ["local:b0:8"]]
- 00b8130c bytes e7ffff97
+ 00b81590 bytes e7ffff97
- 00b813a8 ["INT_ADD", "register:40f0:8", ["const:b813a8:8", "const:4:8"]]
- 00b813a8 ["CALL", null, ["callee:00bac220:8"]]
+ 00b8162c ["INT_ADD", "register:40f0:8", ["const:b8162c:8", "const:4:8"]]
+ 00b8162c ["CALL", null, ["callee:00bac220:8"]]
- 00b813a8 bytes fdaa0094
+ 00b8162c bytes fdaa0094
~~~


<a id="compare-fa2fcee383fc6624580be5148de39c5e"></a>

### [`00b81400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81400.md) → [`00b81684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81684.md) _ZN11flatbuffers6Parser21ParseNestedFlatbufferERNS_5ValueEPNS_8FieldDefEmPKNS_9StructDefE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d750.md) · 呼出先 20件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d9e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d9e0.md) · 呼出先 20件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b81468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81400.md#insn-00b81468) · [`00b8148c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81400.md#insn-00b8148c) · [`00b814ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81400.md#insn-00b814ec)
- 新版 [`00b816ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81684.md#insn-00b816ec) · [`00b81710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81684.md#insn-00b81710) · [`00b81770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81684.md#insn-00b81770)

~~~diff
- 00b81468 ["INT_ADD", "register:40f0:8", ["const:b81468:8", "const:4:8"]]
- 00b81468 ["CALL", null, ["callee:00c5d860:8"]]
+ 00b816ec ["INT_ADD", "register:40f0:8", ["const:b816ec:8", "const:4:8"]]
+ 00b816ec ["CALL", null, ["callee:00c5d860:8"]]
- 00b81468 bytes 5a700394
+ 00b816ec bytes 5d700394
- 00b8148c ["INT_ADD", "register:40f0:8", ["const:b8148c:8", "const:4:8"]]
- 00b8148c ["CALL", null, ["callee:00c5d970:8"]]
+ 00b81710 ["INT_ADD", "register:40f0:8", ["const:b81710:8", "const:4:8"]]
+ 00b81710 ["CALL", null, ["callee:00c5d970:8"]]
- 00b8148c bytes 95700394
+ 00b81710 bytes 98700394
- 00b814ec ["INT_ADD", "register:40f0:8", ["const:b814ec:8", "const:4:8"]]
- 00b814ec ["CALL", null, ["callee:00c591c0:8"]]
+ 00b81770 ["INT_ADD", "register:40f0:8", ["const:b81770:8", "const:4:8"]]
+ 00b81770 ["CALL", null, ["callee:00c591c0:8"]]
- 00b814ec bytes 915e0394
+ 00b81770 bytes 945e0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7855581b1c5579f27e23b51426780ec3"></a>

### [`00b81854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81854.md) → [`00b81ad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81ad8.md) _ZN11flatbuffers10IDLOptionsaSERKS0_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d040.md) · 呼出先 2件 [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5e0d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0d0.md)
- 新版 呼出元 1件 [`00c5d2d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d2d0.md) · 呼出先 2件 [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5e360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e360.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b818a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81854.md#insn-00b818a0) · [`00b818c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81854.md#insn-00b818c4) · [`00b818f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81854.md#insn-00b818f8)
- 新版 [`00b81b24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81ad8.md#insn-00b81b24) · [`00b81b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81ad8.md#insn-00b81b48) · [`00b81b7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81ad8.md#insn-00b81b7c)

~~~diff
- 00b818a0 ["INT_ADD", "register:40f0:8", ["const:b818a0:8", "const:4:8"]]
- 00b818a0 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b81b24 ["INT_ADD", "register:40f0:8", ["const:b81b24:8", "const:4:8"]]
+ 00b81b24 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b818a0 bytes 2c6a0394
+ 00b81b24 bytes 2f6a0394
- 00b818c4 ["INT_ADD", "register:40f0:8", ["const:b818c4:8", "const:4:8"]]
- 00b818c4 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b81b48 ["INT_ADD", "register:40f0:8", ["const:b81b48:8", "const:4:8"]]
+ 00b81b48 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b818c4 bytes 236a0394
+ 00b81b48 bytes 266a0394
- 00b818f8 ["INT_ADD", "register:40f0:8", ["const:b818f8:8", "const:4:8"]]
- 00b818f8 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b81b7c ["INT_ADD", "register:40f0:8", ["const:b81b7c:8", "const:4:8"]]
+ 00b81b7c ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b818f8 bytes 166a0394
+ 00b81b7c bytes 196a0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-be0a8c62385a6575ec3251e52c5cbb5c"></a>

### [`00b81c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81c78.md) → [`00b81efc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81efc.md) _ZN11flatbuffers6Parser5ParseEPKcPS2_S2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cfb0.md) · 呼出先 5件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5d650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d650.md) [`00c5d740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d740.md) [`00c5d860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d860.md) [`00c5d980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d980.md)
- 新版 呼出元 1件 [`00c5d240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d240.md) · 呼出先 5件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5d8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d8e0.md) [`00c5d9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d9d0.md) [`00c5daf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5daf0.md) [`00c5dc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b81cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81c78.md#insn-00b81cb0) · [`00b81cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81c78.md#insn-00b81cd4) · [`00b81cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81c78.md#insn-00b81cf0)
- 新版 [`00b81f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81efc.md#insn-00b81f34) · [`00b81f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81efc.md#insn-00b81f58) · [`00b81f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81efc.md#insn-00b81f74)

~~~diff
- 00b81cb0 ["INT_ADD", "register:40f0:8", ["const:b81cb0:8", "const:4:8"]]
- 00b81cb0 ["CALL", null, ["callee:00c5d8e0:8"]]
+ 00b81f34 ["INT_ADD", "register:40f0:8", ["const:b81f34:8", "const:4:8"]]
+ 00b81f34 ["CALL", null, ["callee:00c5d8e0:8"]]
- 00b81cb0 bytes 686e0394
+ 00b81f34 bytes 6b6e0394
- 00b81cd4 ["INT_ADD", "register:40f0:8", ["const:b81cd4:8", "const:4:8"]]
- 00b81cd4 ["CALL", null, ["callee:00c5d9d0:8"]]
+ 00b81f58 ["INT_ADD", "register:40f0:8", ["const:b81f58:8", "const:4:8"]]
+ 00b81f58 ["CALL", null, ["callee:00c5d9d0:8"]]
- 00b81cd4 bytes 9b6e0394
+ 00b81f58 bytes 9e6e0394
- 00b81cf0 ["INT_ADD", "register:40f0:8", ["const:b81cf0:8", "const:4:8"]]
- 00b81cf0 ["CALL", null, ["callee:00c5daf0:8"]]
+ 00b81f74 ["INT_ADD", "register:40f0:8", ["const:b81f74:8", "const:4:8"]]
+ 00b81f74 ["CALL", null, ["callee:00c5daf0:8"]]
- 00b81cf0 bytes dc6e0394
+ 00b81f74 bytes df6e0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0b90664a9a1f4bbbaea5fac9743203a9"></a>

### [`00b81d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81d38.md) → [`00b81fbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81fbc.md) _ZN11flatbuffers21FlatBufferBuilderImplILb0EE12CreateVectorIhNS_6OffsetENS_6VectorEEET0_IJT1_IJT_EEEEPKS7_m

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d330`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d330.md) · 呼出先 3件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5c0.md) · 呼出先 3件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b81da4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81d38.md#insn-00b81da4) · [`00b81e10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81d38.md#insn-00b81e10) · [`00b81e34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b81/00b81d38.md#insn-00b81e34)
- 新版 [`00b82028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81fbc.md#insn-00b82028) · [`00b82094`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81fbc.md#insn-00b82094) · [`00b820b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b81/00b81fbc.md#insn-00b820b8)

~~~diff
- 00b81da4 ["INT_ADD", "register:40f0:8", ["const:b81da4:8", "const:4:8"]]
- 00b81da4 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b82028 ["INT_ADD", "register:40f0:8", ["const:b82028:8", "const:4:8"]]
+ 00b82028 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b81da4 bytes 276d0394
+ 00b82028 bytes 2a6d0394
- 00b81e10 ["INT_ADD", "register:40f0:8", ["const:b81e10:8", "const:4:8"]]
- 00b81e10 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b82094 ["INT_ADD", "register:40f0:8", ["const:b82094:8", "const:4:8"]]
+ 00b82094 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b81e10 bytes 0c6d0394
+ 00b82094 bytes 0f6d0394
- 00b81e34 ["INT_ADD", "register:40f0:8", ["const:b81e34:8", "const:4:8"]]
- 00b81e34 ["CALL", null, ["callee:00c59330:8"]]
+ 00b820b8 ["INT_ADD", "register:40f0:8", ["const:b820b8:8", "const:4:8"]]
+ 00b820b8 ["CALL", null, ["callee:00c59330:8"]]
- 00b81e34 bytes 9b5c0394
+ 00b820b8 bytes 9e5c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8c89c7762470783374d74f0dde9b5dd"></a>

### [`00b8380c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b8380c.md) → [`00b83a90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83a90.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6insertEmmc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db80.md) · 呼出先 4件 [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5de10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5de10.md) · 呼出先 4件 [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b83898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b8380c.md#insn-00b83898) · [`00b838cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b8380c.md#insn-00b838cc) · [`00b838dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b8380c.md#insn-00b838dc)
- 新版 [`00b83b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83a90.md#insn-00b83b1c) · [`00b83b50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83a90.md#insn-00b83b50) · [`00b83b60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83a90.md#insn-00b83b60)

~~~diff
- 00b83898 ["INT_ADD", "register:40f0:8", ["const:b83898:8", "const:4:8"]]
- 00b83898 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b83b1c ["INT_ADD", "register:40f0:8", ["const:b83b1c:8", "const:4:8"]]
+ 00b83b1c ["CALL", null, ["callee:00c5bc10:8"]]
- 00b83898 bytes 3a600394
+ 00b83b1c bytes 3d600394
- 00b838cc ["INT_ADD", "register:40f0:8", ["const:b838cc:8", "const:4:8"]]
- 00b838cc ["CALL", null, ["callee:00c59270:8"]]
+ 00b83b50 ["INT_ADD", "register:40f0:8", ["const:b83b50:8", "const:4:8"]]
+ 00b83b50 ["CALL", null, ["callee:00c59270:8"]]
- 00b838cc bytes c5550394
+ 00b83b50 bytes c8550394
- 00b838dc ["INT_ADD", "register:40f0:8", ["const:b838dc:8", "const:4:8"]]
- 00b838dc ["CALL", null, ["callee:00c593c0:8"]]
+ 00b83b60 ["INT_ADD", "register:40f0:8", ["const:b83b60:8", "const:4:8"]]
+ 00b83b60 ["CALL", null, ["callee:00c593c0:8"]]
- 00b838dc bytes 15560394
+ 00b83b60 bytes 18560394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2fe96ae381fab74cea2b9e507ba258df"></a>

### [`00b8391c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b8391c.md) → [`00b83ba0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83ba0.md) _ZN11flatbuffers11SymbolTableINS_9StructDefEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d150.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d3e0.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b839ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b8391c.md#insn-00b839ac) · [`00b839b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b8391c.md#insn-00b839b8) · [`00b839e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b8391c.md#insn-00b839e0)
- 新版 [`00b83c30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83ba0.md#insn-00b83c30) · [`00b83c3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83ba0.md#insn-00b83c3c) · [`00b83c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83ba0.md#insn-00b83c64)

~~~diff
- 00b839ac ["INT_ADD", "register:40f0:8", ["const:b839ac:8", "const:4:8"]]
- 00b839ac ["CALL", null, ["callee:00c5c470:8"]]
+ 00b83c30 ["INT_ADD", "register:40f0:8", ["const:b83c30:8", "const:4:8"]]
+ 00b83c30 ["CALL", null, ["callee:00c5c470:8"]]
- 00b839ac bytes 0d620394
+ 00b83c30 bytes 10620394
- 00b839b8 ["INT_ADD", "register:40f0:8", ["const:b839b8:8", "const:4:8"]]
- 00b839b8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b83c3c ["INT_ADD", "register:40f0:8", ["const:b83c3c:8", "const:4:8"]]
+ 00b83c3c ["CALL", null, ["callee:00c591c0:8"]]
- 00b839b8 bytes 5e550394
+ 00b83c3c bytes 61550394
- 00b839e0 ["INT_ADD", "register:40f0:8", ["const:b839e0:8", "const:4:8"]]
- 00b839e0 ["CALL", null, ["callee:00c59330:8"]]
+ 00b83c64 ["INT_ADD", "register:40f0:8", ["const:b83c64:8", "const:4:8"]]
+ 00b83c64 ["CALL", null, ["callee:00c59330:8"]]
- 00b839e0 bytes b0550394
+ 00b83c64 bytes b3550394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d70d0a6c67cf92f93afeecf8b6cb13de"></a>

### [`00b83c08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b83c08.md) → [`00b83e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83e8c.md) _ZN11flatbuffers7EnumDef16RemoveDuplicatesEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d8b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d8b0.md) · 呼出先 3件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c5c9c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c9c0.md)
- 新版 呼出元 1件 [`00c5db40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5db40.md) · 呼出先 3件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c5cc50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cc50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b83c7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b83c08.md#insn-00b83c7c) · [`00b83c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b83c08.md#insn-00b83c84) · [`00b83d28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b83/00b83c08.md#insn-00b83d28)
- 新版 [`00b83f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83e8c.md#insn-00b83f00) · [`00b83f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83e8c.md#insn-00b83f08) · [`00b83fac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b83/00b83e8c.md#insn-00b83fac)

~~~diff
- 00b83c7c ["INT_ADD", "register:40f0:8", ["const:b83c7c:8", "const:4:8"]]
- 00b83c7c ["CALL", null, ["callee:00c5cc50:8"]]
+ 00b83f00 ["INT_ADD", "register:40f0:8", ["const:b83f00:8", "const:4:8"]]
+ 00b83f00 ["CALL", null, ["callee:00c5cc50:8"]]
- 00b83c7c bytes 51630394
+ 00b83f00 bytes 54630394
- 00b83c84 ["INT_ADD", "register:40f0:8", ["const:b83c84:8", "const:4:8"]]
- 00b83c84 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b83f08 ["INT_ADD", "register:40f0:8", ["const:b83f08:8", "const:4:8"]]
+ 00b83f08 ["CALL", null, ["callee:00c591e0:8"]]
- 00b83c84 bytes b3540394
+ 00b83f08 bytes b6540394
- 00b83d28 ["INT_ADD", "register:40f0:8", ["const:b83d28:8", "const:4:8"]]
- 00b83d28 ["CALL", null, ["callee:00c59270:8"]]
+ 00b83fac ["INT_ADD", "register:40f0:8", ["const:b83fac:8", "const:4:8"]]
+ 00b83fac ["CALL", null, ["callee:00c59270:8"]]
- 00b83d28 bytes ae540394
+ 00b83fac bytes b1540394
~~~


<a id="compare-4328c55b92d3e957def5e5023c17ba94"></a>

### [`00b855cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b855cc.md) → [`00b85850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85850.md) _ZN11flatbuffers6Parser16ParseProtoOptionEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d6c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d6c0.md) · 呼出先 3件 [`00c5d600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d600.md) [`00c5d790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d790.md) [`00c5d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d7f0.md)
- 新版 呼出元 1件 [`00c5d950`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d950.md) · 呼出先 3件 [`00c5d890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d890.md) [`00c5da20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da20.md) [`00c5da80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b855e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b855cc.md#insn-00b855e4) · [`00b85600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b855cc.md#insn-00b85600) · [`00b8561c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b855cc.md#insn-00b8561c)
- 新版 [`00b85868`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85850.md#insn-00b85868) · [`00b85884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85850.md#insn-00b85884) · [`00b858a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85850.md#insn-00b858a0)

~~~diff
- 00b855e4 ["INT_ADD", "register:40f0:8", ["const:b855e4:8", "const:4:8"]]
- 00b855e4 ["CALL", null, ["callee:00c5da20:8"]]
+ 00b85868 ["INT_ADD", "register:40f0:8", ["const:b85868:8", "const:4:8"]]
+ 00b85868 ["CALL", null, ["callee:00c5da20:8"]]
- 00b855e4 bytes 6b600394
+ 00b85868 bytes 6e600394
- 00b85600 ["INT_ADD", "register:40f0:8", ["const:b85600:8", "const:4:8"]]
- 00b85600 ["CALL", null, ["callee:00c5d890:8"]]
+ 00b85884 ["INT_ADD", "register:40f0:8", ["const:b85884:8", "const:4:8"]]
+ 00b85884 ["CALL", null, ["callee:00c5d890:8"]]
- 00b85600 bytes 00600394
+ 00b85884 bytes 03600394
- 00b8561c ["INT_ADD", "register:40f0:8", ["const:b8561c:8", "const:4:8"]]
- 00b8561c ["CALL", null, ["callee:00c5da80:8"]]
+ 00b858a0 ["INT_ADD", "register:40f0:8", ["const:b858a0:8", "const:4:8"]]
+ 00b858a0 ["CALL", null, ["callee:00c5da80:8"]]
- 00b8561c bytes 75600394
+ 00b858a0 bytes 78600394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2071e35d7373fa7544108cabcc4a585a"></a>

### [`00b85898`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85898.md) → [`00b85b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85b1c.md) _ZN11flatbuffers11SymbolTableINS_4TypeEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0f0.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d380.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b85928`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85898.md#insn-00b85928) · [`00b85934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85898.md#insn-00b85934) · [`00b8595c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85898.md#insn-00b8595c)
- 新版 [`00b85bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85b1c.md#insn-00b85bac) · [`00b85bb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85b1c.md#insn-00b85bb8) · [`00b85be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85b1c.md#insn-00b85be0)

~~~diff
- 00b85928 ["INT_ADD", "register:40f0:8", ["const:b85928:8", "const:4:8"]]
- 00b85928 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b85bac ["INT_ADD", "register:40f0:8", ["const:b85bac:8", "const:4:8"]]
+ 00b85bac ["CALL", null, ["callee:00c5c470:8"]]
- 00b85928 bytes 2e5a0394
+ 00b85bac bytes 315a0394
- 00b85934 ["INT_ADD", "register:40f0:8", ["const:b85934:8", "const:4:8"]]
- 00b85934 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b85bb8 ["INT_ADD", "register:40f0:8", ["const:b85bb8:8", "const:4:8"]]
+ 00b85bb8 ["CALL", null, ["callee:00c591c0:8"]]
- 00b85934 bytes 7f4d0394
+ 00b85bb8 bytes 824d0394
- 00b8595c ["INT_ADD", "register:40f0:8", ["const:b8595c:8", "const:4:8"]]
- 00b8595c ["CALL", null, ["callee:00c59330:8"]]
+ 00b85be0 ["INT_ADD", "register:40f0:8", ["const:b85be0:8", "const:4:8"]]
+ 00b85be0 ["CALL", null, ["callee:00c59330:8"]]
- 00b8595c bytes d14d0394
+ 00b85be0 bytes d44d0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-63e2c12d4bdce14849ce59232c599cd7"></a>

### [`00b85a50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85a50.md) → [`00b85cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85cd4.md) _ZN11flatbuffers6Parser11StartStructERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEEPPNS_9StructDefE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d5a0.md) · 呼出先 8件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59150.md) [`00c5a070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5a/00c5a070.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md)
- 新版 呼出元 1件 [`00c5d830`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d830.md) · 呼出先 8件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c593e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593e0.md) [`00c5a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a300.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b85a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85a50.md#insn-00b85a8c) · [`00b85ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85a50.md#insn-00b85ac4) · [`00b85af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85a50.md#insn-00b85af4)
- 新版 [`00b85d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85cd4.md#insn-00b85d10) · [`00b85d48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85cd4.md#insn-00b85d48) · [`00b85d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85cd4.md#insn-00b85d78)

~~~diff
- 00b85a8c ["INT_ADD", "register:40f0:8", ["const:b85a8c:8", "const:4:8"]]
- 00b85a8c ["CALL", null, ["callee:00c5d990:8"]]
+ 00b85d10 ["INT_ADD", "register:40f0:8", ["const:b85d10:8", "const:4:8"]]
+ 00b85d10 ["CALL", null, ["callee:00c5d990:8"]]
- 00b85a8c bytes 1d5f0394
+ 00b85d10 bytes 205f0394
- 00b85ac4 ["INT_ADD", "register:40f0:8", ["const:b85ac4:8", "const:4:8"]]
- 00b85ac4 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b85d48 ["INT_ADD", "register:40f0:8", ["const:b85d48:8", "const:4:8"]]
+ 00b85d48 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b85ac4 bytes a3590394
+ 00b85d48 bytes a6590394
- 00b85af4 ["INT_ADD", "register:40f0:8", ["const:b85af4:8", "const:4:8"]]
- 00b85af4 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b85d78 ["INT_ADD", "register:40f0:8", ["const:b85d78:8", "const:4:8"]]
+ 00b85d78 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b85af4 bytes 97590394
+ 00b85d78 bytes 9a590394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9fc462e651eb304057326c011f6f0edf"></a>

### [`00b85c48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85c48.md) → [`00b85ecc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85ecc.md) _ZN11flatbuffers6Parser10CheckClashERNSt6__ndk16vectorIPNS_8FieldDefENS1_9allocatorIS4_EEEEPNS_9StructDefEPKcNS_8BaseTypeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d4e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d4e0.md) · 呼出先 10件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59020.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5d770`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d770.md) · 呼出先 10件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c592b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c592b0.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b85c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85c48.md#insn-00b85c90) · [`00b85cfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85c48.md#insn-00b85cfc) · [`00b85d3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85c48.md#insn-00b85d3c)
- 新版 [`00b85f14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85ecc.md#insn-00b85f14) · [`00b85f80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85ecc.md#insn-00b85f80) · [`00b85fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b85/00b85ecc.md#insn-00b85fc0)

~~~diff
- 00b85c90 ["INT_ADD", "register:40f0:8", ["const:b85c90:8", "const:4:8"]]
- 00b85c90 ["CALL", null, ["callee:00c59310:8"]]
+ 00b85f14 ["INT_ADD", "register:40f0:8", ["const:b85f14:8", "const:4:8"]]
+ 00b85f14 ["CALL", null, ["callee:00c59310:8"]]
- 00b85c90 bytes fc4c0394
+ 00b85f14 bytes ff4c0394
- 00b85cfc ["INT_ADD", "register:40f0:8", ["const:b85cfc:8", "const:4:8"]]
- 00b85cfc ["CALL", null, ["callee:00c59310:8"]]
+ 00b85f80 ["INT_ADD", "register:40f0:8", ["const:b85f80:8", "const:4:8"]]
+ 00b85f80 ["CALL", null, ["callee:00c59310:8"]]
- 00b85cfc bytes e14c0394
+ 00b85f80 bytes e44c0394
- 00b85d3c ["INT_ADD", "register:40f0:8", ["const:b85d3c:8", "const:4:8"]]
- 00b85d3c ["CALL", null, ["callee:00c59380:8"]]
+ 00b85fc0 ["INT_ADD", "register:40f0:8", ["const:b85fc0:8", "const:4:8"]]
+ 00b85fc0 ["CALL", null, ["callee:00c59380:8"]]
- 00b85d3c bytes ed4c0394
+ 00b85fc0 bytes f04c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c1a4926d3e592bd8f75ea69fb87f1db"></a>

### [`00b85f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85f14.md) → [`00b86198`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86198.md) _ZNK11flatbuffers6Parser16GetIncludedFilesEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5db00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db00.md) [`00c5e090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e090.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5dd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd90.md) [`00c5e320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e320.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b85f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85f14.md#insn-00b85f30)
- 新版 [`00b861b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86198.md#insn-00b861b4)

~~~diff
- 00b85f30 ["INT_ADD", "register:40f0:8", ["const:b85f30:8", "const:4:8"]]
- 00b85f30 ["CALL", null, ["callee:00c5dd90:8"]]
+ 00b861b4 ["INT_ADD", "register:40f0:8", ["const:b861b4:8", "const:4:8"]]
+ 00b861b4 ["CALL", null, ["callee:00c5dd90:8"]]
- 00b85f30 bytes f45e0394
+ 00b861b4 bytes f75e0394
~~~


<a id="compare-ba3b464a39d5d80dc3907aa13dcda477"></a>

### [`00b85f6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85f6c.md) → [`00b861f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b861f0.md) _ZNSt6__ndk16vectorIN11flatbuffers12IncludedFileENS_9allocatorIS2_EEEC2INS_21__tree_const_iteratorIS2_PNS_11__tree_nodeIS2_PvEElEEEET_NS_9en

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e090.md) · 呼出先 3件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md)
- 新版 呼出元 1件 [`00c5e320`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e320.md) · 呼出先 3件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b86020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85f6c.md#insn-00b86020) · [`00b86050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85f6c.md#insn-00b86050) · [`00b8605c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b85/00b85f6c.md#insn-00b8605c)
- 新版 [`00b862a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b861f0.md#insn-00b862a4) · [`00b862d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b861f0.md#insn-00b862d4) · [`00b862e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b861f0.md#insn-00b862e0)

~~~diff
- 00b86020 ["INT_ADD", "register:40f0:8", ["const:b86020:8", "const:4:8"]]
- 00b86020 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b862a4 ["INT_ADD", "register:40f0:8", ["const:b862a4:8", "const:4:8"]]
+ 00b862a4 ["CALL", null, ["callee:00c591c0:8"]]
- 00b86020 bytes c44b0394
+ 00b862a4 bytes c74b0394
- 00b86050 ["INT_ADD", "register:40f0:8", ["const:b86050:8", "const:4:8"]]
- 00b86050 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b862d4 ["INT_ADD", "register:40f0:8", ["const:b862d4:8", "const:4:8"]]
+ 00b862d4 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b86050 bytes 80590394
+ 00b862d4 bytes 83590394
- 00b8605c ["INT_ADD", "register:40f0:8", ["const:b8605c:8", "const:4:8"]]
- 00b8605c ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b862e0 ["INT_ADD", "register:40f0:8", ["const:b862e0:8", "const:4:8"]]
+ 00b862e0 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b8605c bytes 7d590394
+ 00b862e0 bytes 80590394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-21173d08ff687ab9f062e6c5f7dc5363"></a>

### [`00b860ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b860ec.md) → [`00b86370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86370.md) _ZN11flatbuffers6Parser15UniqueNamespaceEPNS_9NamespaceE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d670.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d900`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d900.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b861f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b860ec.md#insn-00b861f0) · [`00b86254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b860ec.md#insn-00b86254) · [`00b86298`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b860ec.md#insn-00b86298)
- 新版 [`00b86474`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86370.md#insn-00b86474) · [`00b864d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86370.md#insn-00b864d8) · [`00b8651c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86370.md#insn-00b8651c)

~~~diff
- 00b861f0 ["INT_ADD", "register:40f0:8", ["const:b861f0:8", "const:4:8"]]
- 00b861f0 ["CALL", null, ["callee:00c59380:8"]]
+ 00b86474 ["INT_ADD", "register:40f0:8", ["const:b86474:8", "const:4:8"]]
+ 00b86474 ["CALL", null, ["callee:00c59380:8"]]
- 00b861f0 bytes c04b0394
+ 00b86474 bytes c34b0394
- 00b86254 ["INT_ADD", "register:40f0:8", ["const:b86254:8", "const:4:8"]]
- 00b86254 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b864d8 ["INT_ADD", "register:40f0:8", ["const:b864d8:8", "const:4:8"]]
+ 00b864d8 ["CALL", null, ["callee:00c591e0:8"]]
- 00b86254 bytes 3f4b0394
+ 00b864d8 bytes 424b0394
- 00b86298 ["INT_ADD", "register:40f0:8", ["const:b86298:8", "const:4:8"]]
- 00b86298 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b8651c ["INT_ADD", "register:40f0:8", ["const:b8651c:8", "const:4:8"]]
+ 00b8651c ["CALL", null, ["callee:00c5c470:8"]]
- 00b86298 bytes d2570394
+ 00b8651c bytes d5570394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5bf4b4eb8b4cba4da8b3d61727dfc780"></a>

### [`00b8633c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b8633c.md) → [`00b865c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b865c0.md) _ZN11flatbuffers6Parser15UnqualifiedNameERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d680.md) · 呼出先 7件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c5c6f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c6f0.md)
- 新版 呼出元 1件 [`00c5d910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d910.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c5c980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c980.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b86374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b8633c.md#insn-00b86374) · [`00b863a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b8633c.md#insn-00b863a8) · [`00b863d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b8633c.md#insn-00b863d8)
- 新版 [`00b865f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b865c0.md#insn-00b865f8) · [`00b8662c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b865c0.md#insn-00b8662c) · [`00b8665c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b865c0.md#insn-00b8665c)

~~~diff
- 00b86374 ["INT_ADD", "register:40f0:8", ["const:b86374:8", "const:4:8"]]
- 00b86374 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b865f8 ["INT_ADD", "register:40f0:8", ["const:b865f8:8", "const:4:8"]]
+ 00b865f8 ["CALL", null, ["callee:00c591c0:8"]]
- 00b86374 bytes ef4a0394
+ 00b865f8 bytes f24a0394
- 00b863a8 ["INT_ADD", "register:40f0:8", ["const:b863a8:8", "const:4:8"]]
- 00b863a8 ["CALL", null, ["callee:00c59300:8"]]
+ 00b8662c ["INT_ADD", "register:40f0:8", ["const:b8662c:8", "const:4:8"]]
+ 00b8662c ["CALL", null, ["callee:00c59300:8"]]
- 00b863a8 bytes 324b0394
+ 00b8662c bytes 354b0394
- 00b863d8 ["INT_ADD", "register:40f0:8", ["const:b863d8:8", "const:4:8"]]
- 00b863d8 ["CALL", null, ["callee:00c5cb20:8"]]
+ 00b8665c ["INT_ADD", "register:40f0:8", ["const:b8665c:8", "const:4:8"]]
+ 00b8665c ["CALL", null, ["callee:00c5cb20:8"]]
- 00b863d8 bytes 2e590394
+ 00b8665c bytes 31590394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-36b35cabd082fe991a8295eefc448da8"></a>

### [`00b8733c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b8733c.md) → [`00b875c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b875c0.md) FUN_00b875c0

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b864cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b86/00b864cc.md) · 呼出先 4件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5b9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b9d0.md) [`00c5db10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db10.md)
- 新版 呼出元 1件 [`00b86750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b86/00b86750.md) · 呼出先 4件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5bc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc60.md) [`00c5dda0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dda0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b87388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b8733c.md#insn-00b87388) · [`00b873bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b8733c.md#insn-00b873bc) · [`00b873d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b8733c.md#insn-00b873d0)
- 新版 [`00b8760c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b875c0.md#insn-00b8760c) · [`00b87640`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b875c0.md#insn-00b87640) · [`00b87654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b87/00b875c0.md#insn-00b87654)

~~~diff
- 00b87388 ["INT_ADD", "register:40f0:8", ["const:b87388:8", "const:4:8"]]
- 00b87388 ["CALL", null, ["callee:00c5dda0:8"]]
+ 00b8760c ["INT_ADD", "register:40f0:8", ["const:b8760c:8", "const:4:8"]]
+ 00b8760c ["CALL", null, ["callee:00c5dda0:8"]]
- 00b87388 bytes e2590394
+ 00b8760c bytes e5590394
- 00b873bc ["INT_ADD", "register:40f0:8", ["const:b873bc:8", "const:4:8"]]
- 00b873bc ["CALL", null, ["callee:00c5bc60:8"]]
+ 00b87640 ["INT_ADD", "register:40f0:8", ["const:b87640:8", "const:4:8"]]
+ 00b87640 ["CALL", null, ["callee:00c5bc60:8"]]
- 00b873bc bytes 85510394
+ 00b87640 bytes 88510394
- 00b873d0 ["INT_ADD", "register:40f0:8", ["const:b873d0:8", "const:4:8"]]
- 00b873d0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b87654 ["INT_ADD", "register:40f0:8", ["const:b87654:8", "const:4:8"]]
+ 00b87654 ["CALL", null, ["callee:00c591e0:8"]]
- 00b873d0 bytes e0460394
+ 00b87654 bytes e3460394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-026caebfe7575fa61e3c6fc477cbc60a"></a>

### [`00b87ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b87ed4.md) → [`00b88158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b88158.md) _ZN11flatbuffers11SymbolTableINS_10ServiceDefEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d0e0.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d370.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b87f64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b87ed4.md#insn-00b87f64) · [`00b87f70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b87ed4.md#insn-00b87f70) · [`00b87f98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b87/00b87ed4.md#insn-00b87f98)
- 新版 [`00b881e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b88158.md#insn-00b881e8) · [`00b881f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b88158.md#insn-00b881f4) · [`00b8821c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b88158.md#insn-00b8821c)

~~~diff
- 00b87f64 ["INT_ADD", "register:40f0:8", ["const:b87f64:8", "const:4:8"]]
- 00b87f64 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b881e8 ["INT_ADD", "register:40f0:8", ["const:b881e8:8", "const:4:8"]]
+ 00b881e8 ["CALL", null, ["callee:00c5c470:8"]]
- 00b87f64 bytes 9f500394
+ 00b881e8 bytes a2500394
- 00b87f70 ["INT_ADD", "register:40f0:8", ["const:b87f70:8", "const:4:8"]]
- 00b87f70 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b881f4 ["INT_ADD", "register:40f0:8", ["const:b881f4:8", "const:4:8"]]
+ 00b881f4 ["CALL", null, ["callee:00c591c0:8"]]
- 00b87f70 bytes f0430394
+ 00b881f4 bytes f3430394
- 00b87f98 ["INT_ADD", "register:40f0:8", ["const:b87f98:8", "const:4:8"]]
- 00b87f98 ["CALL", null, ["callee:00c59330:8"]]
+ 00b8821c ["INT_ADD", "register:40f0:8", ["const:b8821c:8", "const:4:8"]]
+ 00b8821c ["CALL", null, ["callee:00c59330:8"]]
- 00b87f98 bytes 42440394
+ 00b8821c bytes 45440394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-50d75eb65f77ccd108cb4aee3f895b68"></a>

### [`00b8808c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b8808c.md) → [`00b88310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b88310.md) _ZN11flatbuffers11SymbolTableINS_7RPCCallEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d130.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d3c0.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8811c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b8808c.md#insn-00b8811c) · [`00b88128`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b8808c.md#insn-00b88128) · [`00b88150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b8808c.md#insn-00b88150)
- 新版 [`00b883a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b88310.md#insn-00b883a0) · [`00b883ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b88310.md#insn-00b883ac) · [`00b883d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b88310.md#insn-00b883d4)

~~~diff
- 00b8811c ["INT_ADD", "register:40f0:8", ["const:b8811c:8", "const:4:8"]]
- 00b8811c ["CALL", null, ["callee:00c5c470:8"]]
+ 00b883a0 ["INT_ADD", "register:40f0:8", ["const:b883a0:8", "const:4:8"]]
+ 00b883a0 ["CALL", null, ["callee:00c5c470:8"]]
- 00b8811c bytes 31500394
+ 00b883a0 bytes 34500394
- 00b88128 ["INT_ADD", "register:40f0:8", ["const:b88128:8", "const:4:8"]]
- 00b88128 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b883ac ["INT_ADD", "register:40f0:8", ["const:b883ac:8", "const:4:8"]]
+ 00b883ac ["CALL", null, ["callee:00c591c0:8"]]
- 00b88128 bytes 82430394
+ 00b883ac bytes 85430394
- 00b88150 ["INT_ADD", "register:40f0:8", ["const:b88150:8", "const:4:8"]]
- 00b88150 ["CALL", null, ["callee:00c59330:8"]]
+ 00b883d4 ["INT_ADD", "register:40f0:8", ["const:b883d4:8", "const:4:8"]]
+ 00b883d4 ["CALL", null, ["callee:00c59330:8"]]
- 00b88150 bytes d4430394
+ 00b883d4 bytes d7430394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-104de81f720759fbab15746e8bca4da2"></a>

### [`00b88244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88244.md) → [`00b884c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b884c8.md) _ZN11flatbuffers6Parser11SetRootTypeEPKc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d590.md) · 呼出先 8件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5d820`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d820.md) · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b88284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88244.md#insn-00b88284) · [`00b882c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88244.md#insn-00b882c0) · [`00b882e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88244.md#insn-00b882e0)
- 新版 [`00b88508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b884c8.md#insn-00b88508) · [`00b88544`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b884c8.md#insn-00b88544) · [`00b88564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b884c8.md#insn-00b88564)

~~~diff
- 00b88284 ["INT_ADD", "register:40f0:8", ["const:b88284:8", "const:4:8"]]
- 00b88284 ["CALL", null, ["callee:00c59310:8"]]
+ 00b88508 ["INT_ADD", "register:40f0:8", ["const:b88508:8", "const:4:8"]]
+ 00b88508 ["CALL", null, ["callee:00c59310:8"]]
- 00b88284 bytes 7f430394
+ 00b88508 bytes 82430394
- 00b882c0 ["INT_ADD", "register:40f0:8", ["const:b882c0:8", "const:4:8"]]
- 00b882c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b88544 ["INT_ADD", "register:40f0:8", ["const:b88544:8", "const:4:8"]]
+ 00b88544 ["CALL", null, ["callee:00c591c0:8"]]
- 00b882c0 bytes 1c430394
+ 00b88544 bytes 1f430394
- 00b882e0 ["INT_ADD", "register:40f0:8", ["const:b882e0:8", "const:4:8"]]
- 00b882e0 ["CALL", null, ["callee:00c59330:8"]]
+ 00b88564 ["INT_ADD", "register:40f0:8", ["const:b88564:8", "const:4:8"]]
+ 00b88564 ["CALL", null, ["callee:00c59330:8"]]
- 00b882e0 bytes 70430394
+ 00b88564 bytes 73430394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-923450ef2beb99d18d3bf1a3b7ebafbf"></a>

### [`00b88574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88574.md) → [`00b887f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b887f8.md) _ZN11flatbuffers6Parser14ParseNamespaceEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d620.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md)
- 新版 呼出元 1件 [`00c5d8b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d8b0.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b88598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88574.md#insn-00b88598) · [`00b885cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88574.md#insn-00b885cc) · [`00b88634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b88/00b88574.md#insn-00b88634)
- 新版 [`00b8881c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b887f8.md#insn-00b8881c) · [`00b88850`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b887f8.md#insn-00b88850) · [`00b888b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b88/00b887f8.md#insn-00b888b8)

~~~diff
- 00b88598 ["INT_ADD", "register:40f0:8", ["const:b88598:8", "const:4:8"]]
- 00b88598 ["CALL", null, ["callee:00c5da20:8"]]
+ 00b8881c ["INT_ADD", "register:40f0:8", ["const:b8881c:8", "const:4:8"]]
+ 00b8881c ["CALL", null, ["callee:00c5da20:8"]]
- 00b88598 bytes 7e540394
+ 00b8881c bytes 81540394
- 00b885cc ["INT_ADD", "register:40f0:8", ["const:b885cc:8", "const:4:8"]]
- 00b885cc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b88850 ["INT_ADD", "register:40f0:8", ["const:b88850:8", "const:4:8"]]
+ 00b88850 ["CALL", null, ["callee:00c591c0:8"]]
- 00b885cc bytes 59420394
+ 00b88850 bytes 5c420394
- 00b88634 ["INT_ADD", "register:40f0:8", ["const:b88634:8", "const:4:8"]]
- 00b88634 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b888b8 ["INT_ADD", "register:40f0:8", ["const:b888b8:8", "const:4:8"]]
+ 00b888b8 ["CALL", null, ["callee:00c5c470:8"]]
- 00b88634 bytes eb4e0394
+ 00b888b8 bytes ee4e0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e2509e2d643d78969d92b270738a148c"></a>

### [`00b8aa00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8aa00.md) → [`00b8ac84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8ac84.md) _ZN11flatbuffers6Parser24ParseProtoCurliesOrIdentEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c5d790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d790.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c5da20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da20.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8aa1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8aa00.md#insn-00b8aa1c) · [`00b8aa54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8aa00.md#insn-00b8aa54)
- 新版 [`00b8aca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8ac84.md#insn-00b8aca0) · [`00b8acd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8ac84.md#insn-00b8acd8)

~~~diff
- 00b8aa1c ["INT_ADD", "register:40f0:8", ["const:b8aa1c:8", "const:4:8"]]
- 00b8aa1c ["CALL", null, ["callee:00c5da20:8"]]
+ 00b8aca0 ["INT_ADD", "register:40f0:8", ["const:b8aca0:8", "const:4:8"]]
+ 00b8aca0 ["CALL", null, ["callee:00c5da20:8"]]
- 00b8aa1c bytes 5d4b0394
+ 00b8aca0 bytes 604b0394
- 00b8aa54 ["INT_ADD", "register:40f0:8", ["const:b8aa54:8", "const:4:8"]]
- 00b8aa54 ["CALL", null, ["callee:00c5da20:8"]]
+ 00b8acd8 ["INT_ADD", "register:40f0:8", ["const:b8acd8:8", "const:4:8"]]
+ 00b8acd8 ["CALL", null, ["callee:00c5da20:8"]]
- 00b8aa54 bytes 4f4b0394
+ 00b8acd8 bytes 524b0394
~~~


<a id="compare-d4232b5aa667eea2ee31c60166c51c77"></a>

### [`00b8aa9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8aa9c.md) → [`00b8ad20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8ad20.md) _ZN11flatbuffers11SymbolTableINS_7EnumDefEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d110.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d3a0.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8ab2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8aa9c.md#insn-00b8ab2c) · [`00b8ab38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8aa9c.md#insn-00b8ab38) · [`00b8ab60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8a/00b8aa9c.md#insn-00b8ab60)
- 新版 [`00b8adb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8ad20.md#insn-00b8adb0) · [`00b8adbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8ad20.md#insn-00b8adbc) · [`00b8ade4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8a/00b8ad20.md#insn-00b8ade4)

~~~diff
- 00b8ab2c ["INT_ADD", "register:40f0:8", ["const:b8ab2c:8", "const:4:8"]]
- 00b8ab2c ["CALL", null, ["callee:00c5c470:8"]]
+ 00b8adb0 ["INT_ADD", "register:40f0:8", ["const:b8adb0:8", "const:4:8"]]
+ 00b8adb0 ["CALL", null, ["callee:00c5c470:8"]]
- 00b8ab2c bytes ad450394
+ 00b8adb0 bytes b0450394
- 00b8ab38 ["INT_ADD", "register:40f0:8", ["const:b8ab38:8", "const:4:8"]]
- 00b8ab38 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b8adbc ["INT_ADD", "register:40f0:8", ["const:b8adbc:8", "const:4:8"]]
+ 00b8adbc ["CALL", null, ["callee:00c591c0:8"]]
- 00b8ab38 bytes fe380394
+ 00b8adbc bytes 01390394
- 00b8ab60 ["INT_ADD", "register:40f0:8", ["const:b8ab60:8", "const:4:8"]]
- 00b8ab60 ["CALL", null, ["callee:00c59330:8"]]
+ 00b8ade4 ["INT_ADD", "register:40f0:8", ["const:b8ade4:8", "const:4:8"]]
+ 00b8ade4 ["CALL", null, ["callee:00c59330:8"]]
- 00b8ab60 bytes 50390394
+ 00b8ade4 bytes 53390394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6c771869f706dbcda269bf3f0495b5b5"></a>

### [`00b8b288`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b288.md) → [`00b8b50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b50c.md) _ZN11flatbuffers6Parser13ParseProtoKeyEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d600`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d600.md) · 呼出先 2件 [`00c5d790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d790.md) [`00c5d7f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d7f0.md)
- 新版 呼出元 1件 [`00c5d890`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d890.md) · 呼出先 2件 [`00c5da20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da20.md) [`00c5da80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8b2b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b288.md#insn-00b8b2b4) · [`00b8b2d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b288.md#insn-00b8b2d4) · [`00b8b304`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b288.md#insn-00b8b304)
- 新版 [`00b8b538`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b50c.md#insn-00b8b538) · [`00b8b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b50c.md#insn-00b8b558) · [`00b8b588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b50c.md#insn-00b8b588)

~~~diff
- 00b8b2b4 ["INT_ADD", "register:40f0:8", ["const:b8b2b4:8", "const:4:8"]]
- 00b8b2b4 ["CALL", null, ["callee:00c5da20:8"]]
+ 00b8b538 ["INT_ADD", "register:40f0:8", ["const:b8b538:8", "const:4:8"]]
+ 00b8b538 ["CALL", null, ["callee:00c5da20:8"]]
- 00b8b2b4 bytes 37490394
+ 00b8b538 bytes 3a490394
- 00b8b2d4 ["INT_ADD", "register:40f0:8", ["const:b8b2d4:8", "const:4:8"]]
- 00b8b2d4 ["CALL", null, ["callee:00c5da20:8"]]
+ 00b8b558 ["INT_ADD", "register:40f0:8", ["const:b8b558:8", "const:4:8"]]
+ 00b8b558 ["CALL", null, ["callee:00c5da20:8"]]
- 00b8b2d4 bytes 2f490394
+ 00b8b558 bytes 32490394
- 00b8b304 ["INT_ADD", "register:40f0:8", ["const:b8b304:8", "const:4:8"]]
- 00b8b304 ["CALL", null, ["callee:00c5da80:8"]]
+ 00b8b588 ["INT_ADD", "register:40f0:8", ["const:b8b588:8", "const:4:8"]]
+ 00b8b588 ["CALL", null, ["callee:00c5da80:8"]]
- 00b8b304 bytes 3b490394
+ 00b8b588 bytes 3e490394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8a252d5539f1ae2f05774312b2504ee0"></a>

### [`00b8bec4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8bec4.md) → [`00b8c148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c148.md) _ZN11flexbuffers7Builder6EndMapEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d970.md) · 呼出先 8件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5dc00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc00.md) · 呼出先 8件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8bf34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8bec4.md#insn-00b8bf34) · [`00b8bf54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8bec4.md#insn-00b8bf54) · [`00b8bf78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8bec4.md#insn-00b8bf78)
- 新版 [`00b8c1b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c148.md#insn-00b8c1b8) · [`00b8c1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c148.md#insn-00b8c1d8) · [`00b8c1fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c148.md#insn-00b8c1fc)

~~~diff
- 00b8bf34 ["INT_ADD", "register:40f0:8", ["const:b8bf34:8", "const:4:8"]]
- 00b8bf34 ["CALL", null, ["callee:00c5e140:8"]]
+ 00b8c1b8 ["INT_ADD", "register:40f0:8", ["const:b8c1b8:8", "const:4:8"]]
+ 00b8c1b8 ["CALL", null, ["callee:00c5e140:8"]]
- 00b8bf34 bytes df470394
+ 00b8c1b8 bytes e2470394
- 00b8bf54 ["INT_ADD", "register:40f0:8", ["const:b8bf54:8", "const:4:8"]]
- 00b8bf54 ["CALL", null, ["callee:00c5dbe0:8"]]
+ 00b8c1d8 ["INT_ADD", "register:40f0:8", ["const:b8c1d8:8", "const:4:8"]]
+ 00b8c1d8 ["CALL", null, ["callee:00c5dbe0:8"]]
- 00b8bf54 bytes 7f460394
+ 00b8c1d8 bytes 82460394
- 00b8bf78 ["INT_ADD", "register:40f0:8", ["const:b8bf78:8", "const:4:8"]]
- 00b8bf78 ["CALL", null, ["callee:00c5dbe0:8"]]
+ 00b8c1fc ["INT_ADD", "register:40f0:8", ["const:b8c1fc:8", "const:4:8"]]
+ 00b8c1fc ["CALL", null, ["callee:00c5dbe0:8"]]
- 00b8bf78 bytes 76460394
+ 00b8c1fc bytes 79460394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c31e5523b5e817343be8aeb36251a8ef"></a>

### [`00b8c0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c0a0.md) → [`00b8c324`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c324.md) _ZN11flexbuffers7Builder9EndVectorEmbb

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d9b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9b0.md) · 呼出先 6件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md) [`00c5d950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d950.md)
- 新版 呼出元 1件 [`00c5dc40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc40.md) · 呼出先 6件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md) [`00c5dbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dbe0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8c0ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c0a0.md#insn-00b8c0ec) · [`00b8c118`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c0a0.md#insn-00b8c118) · [`00b8c188`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c0a0.md#insn-00b8c188)
- 新版 [`00b8c370`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c324.md#insn-00b8c370) · [`00b8c39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c324.md#insn-00b8c39c) · [`00b8c40c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c324.md#insn-00b8c40c)

~~~diff
- 00b8c0ec ["INT_ADD", "register:40f0:8", ["const:b8c0ec:8", "const:4:8"]]
- 00b8c0ec ["CALL", null, ["callee:00c5dbe0:8"]]
+ 00b8c370 ["INT_ADD", "register:40f0:8", ["const:b8c370:8", "const:4:8"]]
+ 00b8c370 ["CALL", null, ["callee:00c5dbe0:8"]]
- 00b8c0ec bytes 19460394
+ 00b8c370 bytes 1c460394
- 00b8c118 ["INT_ADD", "register:40f0:8", ["const:b8c118:8", "const:4:8"]]
- 00b8c118 ["CALL", null, ["callee:00c5e340:8"]]
+ 00b8c39c ["INT_ADD", "register:40f0:8", ["const:b8c39c:8", "const:4:8"]]
+ 00b8c39c ["CALL", null, ["callee:00c5e340:8"]]
- 00b8c118 bytes e6470394
+ 00b8c39c bytes e9470394
- 00b8c188 ["INT_ADD", "register:40f0:8", ["const:b8c188:8", "const:4:8"]]
- 00b8c188 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b8c40c ["INT_ADD", "register:40f0:8", ["const:b8c40c:8", "const:4:8"]]
+ 00b8c40c ["CALL", null, ["callee:00c5c470:8"]]
- 00b8c188 bytes 16400394
+ 00b8c40c bytes 19400394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee85a753802522f8bacd468e37305ef1"></a>

### [`00b8c1fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c1fc.md) → [`00b8c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c480.md) _ZN11flatbuffers6Parser15ParseFlexBufferEPKcS2_PN11flexbuffers7BuilderE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5d650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d650.md) [`00c5d740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d740.md) [`00c5d980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d980.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5d8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d8e0.md) [`00c5d9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d9d0.md) [`00c5dc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8c228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c1fc.md#insn-00b8c228) · [`00b8c248`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c1fc.md#insn-00b8c248) · [`00b8c280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c1fc.md#insn-00b8c280)
- 新版 [`00b8c4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c480.md#insn-00b8c4ac) · [`00b8c4cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c480.md#insn-00b8c4cc) · [`00b8c504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c480.md#insn-00b8c504)

~~~diff
- 00b8c228 ["INT_ADD", "register:40f0:8", ["const:b8c228:8", "const:4:8"]]
- 00b8c228 ["CALL", null, ["callee:00c5d8e0:8"]]
+ 00b8c4ac ["INT_ADD", "register:40f0:8", ["const:b8c4ac:8", "const:4:8"]]
+ 00b8c4ac ["CALL", null, ["callee:00c5d8e0:8"]]
- 00b8c228 bytes 0a450394
+ 00b8c4ac bytes 0d450394
- 00b8c248 ["INT_ADD", "register:40f0:8", ["const:b8c248:8", "const:4:8"]]
- 00b8c248 ["CALL", null, ["callee:00c5d9d0:8"]]
+ 00b8c4cc ["INT_ADD", "register:40f0:8", ["const:b8c4cc:8", "const:4:8"]]
+ 00b8c4cc ["CALL", null, ["callee:00c5d9d0:8"]]
- 00b8c248 bytes 3e450394
+ 00b8c4cc bytes 41450394
- 00b8c280 ["INT_ADD", "register:40f0:8", ["const:b8c280:8", "const:4:8"]]
- 00b8c280 ["CALL", null, ["callee:00c5dc10:8"]]
+ 00b8c504 ["INT_ADD", "register:40f0:8", ["const:b8c504:8", "const:4:8"]]
+ 00b8c504 ["CALL", null, ["callee:00c5dc10:8"]]
- 00b8c280 bytes c0450394
+ 00b8c504 bytes c3450394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dcde0ec4ef603d8cacb0494f5743a17c"></a>

### [`00b8c408`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c408.md) → [`00b8c68c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c68c.md) _ZN11flexbuffers7Builder6FinishEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d980.md) · 呼出先 4件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5d9a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d9a0.md) [`00c5e110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e110.md) [`00c5e120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e120.md)
- 新版 呼出元 1件 [`00c5dc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc10.md) · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5dc30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc30.md) [`00c5e3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3a0.md) [`00c5e3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8c4d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c408.md#insn-00b8c4d4) · [`00b8c4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c408.md#insn-00b8c4e4) · [`00b8c538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8c408.md#insn-00b8c538)
- 新版 [`00b8c758`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c68c.md#insn-00b8c758) · [`00b8c768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c68c.md#insn-00b8c768) · [`00b8c7bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8c68c.md#insn-00b8c7bc)

~~~diff
- 00b8c4d4 ["INT_ADD", "register:40f0:8", ["const:b8c4d4:8", "const:4:8"]]
- 00b8c4d4 ["CALL", null, ["callee:00c5e3a0:8"]]
+ 00b8c758 ["INT_ADD", "register:40f0:8", ["const:b8c758:8", "const:4:8"]]
+ 00b8c758 ["CALL", null, ["callee:00c5e3a0:8"]]
- 00b8c4d4 bytes 0f470394
+ 00b8c758 bytes 12470394
- 00b8c4e4 ["INT_ADD", "register:40f0:8", ["const:b8c4e4:8", "const:4:8"]]
- 00b8c4e4 ["CALL", null, ["callee:00c5dc30:8"]]
+ 00b8c768 ["INT_ADD", "register:40f0:8", ["const:b8c768:8", "const:4:8"]]
+ 00b8c768 ["CALL", null, ["callee:00c5dc30:8"]]
- 00b8c4e4 bytes 2f450394
+ 00b8c768 bytes 32450394
- 00b8c538 ["INT_ADD", "register:40f0:8", ["const:b8c538:8", "const:4:8"]]
- 00b8c538 ["CALL", null, ["callee:00c5e3b0:8"]]
+ 00b8c7bc ["INT_ADD", "register:40f0:8", ["const:b8c7bc:8", "const:4:8"]]
+ 00b8c7bc ["CALL", null, ["callee:00c5e3b0:8"]]
- 00b8c538 bytes fa460394
+ 00b8c7bc bytes fd460394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aa66336b8327b17bab51458a634a49d8"></a>

### [`00b8cbfc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cbfc.md) → [`00b8ce80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8ce80.md) _ZN11flatbuffers6Parser9ParseJsonEPKcS2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5cab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cab0.md) [`00c5d550`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d550.md) [`00c5d650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d650.md)
- 新版 呼出元 0件  · 呼出先 4件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5cd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd40.md) [`00c5d7e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d7e0.md) [`00c5d8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d8e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8cc90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cbfc.md#insn-00b8cc90) · [`00b8ccb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cbfc.md#insn-00b8ccb0) · [`00b8ccd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cbfc.md#insn-00b8ccd0)
- 新版 [`00b8cf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8ce80.md#insn-00b8cf14) · [`00b8cf34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8ce80.md#insn-00b8cf34) · [`00b8cf54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8c/00b8ce80.md#insn-00b8cf54)

~~~diff
- 00b8cc90 ["INT_ADD", "register:40f0:8", ["const:b8cc90:8", "const:4:8"]]
- 00b8cc90 ["CALL", null, ["callee:00c5cd40:8"]]
+ 00b8cf14 ["INT_ADD", "register:40f0:8", ["const:b8cf14:8", "const:4:8"]]
+ 00b8cf14 ["CALL", null, ["callee:00c5cd40:8"]]
- 00b8cc90 bytes 883f0394
+ 00b8cf14 bytes 8b3f0394
- 00b8ccb0 ["INT_ADD", "register:40f0:8", ["const:b8ccb0:8", "const:4:8"]]
- 00b8ccb0 ["CALL", null, ["callee:00c5d8e0:8"]]
+ 00b8cf34 ["INT_ADD", "register:40f0:8", ["const:b8cf34:8", "const:4:8"]]
+ 00b8cf34 ["CALL", null, ["callee:00c5d8e0:8"]]
- 00b8ccb0 bytes 68420394
+ 00b8cf34 bytes 6b420394
- 00b8ccd0 ["INT_ADD", "register:40f0:8", ["const:b8ccd0:8", "const:4:8"]]
- 00b8ccd0 ["CALL", null, ["callee:00c5d7e0:8"]]
+ 00b8cf54 ["INT_ADD", "register:40f0:8", ["const:b8cf54:8", "const:4:8"]]
+ 00b8cf54 ["CALL", null, ["callee:00c5d7e0:8"]]
- 00b8ccd0 bytes 20420394
+ 00b8cf54 bytes 23420394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-11faea01bcb3025c9c7a5134d70b8e52"></a>

### [`00b8e850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8e850.md) → [`00b8ead4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8ead4.md) _ZN11flatbuffers6Parser16CheckPrivateLeakEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d690.md) · 呼出先 1件 [`00c5d770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d770.md)
- 新版 呼出元 1件 [`00c5d920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d920.md) · 呼出先 1件 [`00c5da00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5da00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8e8b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8e850.md#insn-00b8e8b8) · [`00b8e954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8e850.md#insn-00b8e954)
- 新版 [`00b8eb3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8ead4.md#insn-00b8eb3c) · [`00b8ebd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8ead4.md#insn-00b8ebd8)

~~~diff
- 00b8e8b8 ["INT_ADD", "register:40f0:8", ["const:b8e8b8:8", "const:4:8"]]
- 00b8e8b8 ["CALL", null, ["callee:00c5da00:8"]]
+ 00b8eb3c ["INT_ADD", "register:40f0:8", ["const:b8eb3c:8", "const:4:8"]]
+ 00b8eb3c ["CALL", null, ["callee:00c5da00:8"]]
- 00b8e8b8 bytes ae3b0394
+ 00b8eb3c bytes b13b0394
- 00b8e954 ["INT_ADD", "register:40f0:8", ["const:b8e954:8", "const:4:8"]]
- 00b8e954 ["CALL", null, ["callee:00c5da00:8"]]
+ 00b8ebd8 ["INT_ADD", "register:40f0:8", ["const:b8ebd8:8", "const:4:8"]]
+ 00b8ebd8 ["CALL", null, ["callee:00c5da00:8"]]
- 00b8e954 bytes 873b0394
+ 00b8ebd8 bytes 8a3b0394
~~~


<a id="compare-f68960b9a72041d6753aa95730b1ee80"></a>

### [`00b8eb48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8eb48.md) → [`00b8edcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8edcc.md) FUN_00b8edcc

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b8cf54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8c/00b8cf54.md) · 呼出先 7件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59080`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59080.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00b8d1d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8d/00b8d1d8.md) · 呼出先 7件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59310.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8eb98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8eb48.md#insn-00b8eb98) · [`00b8ebd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8eb48.md#insn-00b8ebd4) · [`00b8ebf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8eb48.md#insn-00b8ebf4)
- 新版 [`00b8ee1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8edcc.md#insn-00b8ee1c) · [`00b8ee58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8edcc.md#insn-00b8ee58) · [`00b8ee78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8edcc.md#insn-00b8ee78)

~~~diff
- 00b8eb98 ["INT_ADD", "register:40f0:8", ["const:b8eb98:8", "const:4:8"]]
- 00b8eb98 ["CALL", null, ["callee:00c59310:8"]]
+ 00b8ee1c ["INT_ADD", "register:40f0:8", ["const:b8ee1c:8", "const:4:8"]]
+ 00b8ee1c ["CALL", null, ["callee:00c59310:8"]]
- 00b8eb98 bytes 3a290394
+ 00b8ee1c bytes 3d290394
- 00b8ebd4 ["INT_ADD", "register:40f0:8", ["const:b8ebd4:8", "const:4:8"]]
- 00b8ebd4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b8ee58 ["INT_ADD", "register:40f0:8", ["const:b8ee58:8", "const:4:8"]]
+ 00b8ee58 ["CALL", null, ["callee:00c591c0:8"]]
- 00b8ebd4 bytes d7280394
+ 00b8ee58 bytes da280394
- 00b8ebf4 ["INT_ADD", "register:40f0:8", ["const:b8ebf4:8", "const:4:8"]]
- 00b8ebf4 ["CALL", null, ["callee:00c59330:8"]]
+ 00b8ee78 ["INT_ADD", "register:40f0:8", ["const:b8ee78:8", "const:4:8"]]
+ 00b8ee78 ["CALL", null, ["callee:00c59330:8"]]
- 00b8ebf4 bytes 2b290394
+ 00b8ee78 bytes 2e290394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1c6fb4ffb457e5db1abb5f36fd2877fd"></a>

### [`00b8ece8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8ece8.md) → [`00b8ef6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8ef6c.md) _ZNK11flatbuffers6Parser25GetIncludedFilesRecursiveERKNSt6__ndk112basic_stringIcNS1_11char_traitsIcEENS1_9allocatorIcEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 10件 [`0054a974`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054a/0054a974.md) [`0054dfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0054d/0054dfb0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 10件 [`0054a984`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054a/0054a984.md) [`0054dfc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0054d/0054dfc0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8ed5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8ece8.md#insn-00b8ed5c) · [`00b8ed6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8ece8.md#insn-00b8ed6c) · [`00b8ee18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8e/00b8ece8.md#insn-00b8ee18)
- 新版 [`00b8efe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8ef6c.md#insn-00b8efe0) · [`00b8eff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8ef6c.md#insn-00b8eff0) · [`00b8f09c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8e/00b8ef6c.md#insn-00b8f09c)

~~~diff
- 00b8ed5c ["INT_ADD", "register:40f0:8", ["const:b8ed5c:8", "const:4:8"]]
- 00b8ed5c ["CALL", null, ["callee:00c591c0:8"]]
+ 00b8efe0 ["INT_ADD", "register:40f0:8", ["const:b8efe0:8", "const:4:8"]]
+ 00b8efe0 ["CALL", null, ["callee:00c591c0:8"]]
- 00b8ed5c bytes 75280394
+ 00b8efe0 bytes 78280394
- 00b8ed6c ["INT_ADD", "register:40f0:8", ["const:b8ed6c:8", "const:4:8"]]
- 00b8ed6c ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b8eff0 ["INT_ADD", "register:40f0:8", ["const:b8eff0:8", "const:4:8"]]
+ 00b8eff0 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b8ed6c bytes 39360394
+ 00b8eff0 bytes 3c360394
- 00b8ee18 ["INT_ADD", "register:40f0:8", ["const:b8ee18:8", "const:4:8"]]
- 00b8ee18 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b8f09c ["INT_ADD", "register:40f0:8", ["const:b8f09c:8", "const:4:8"]]
+ 00b8f09c ["CALL", null, ["callee:00c591c0:8"]]
- 00b8ee18 bytes 46280394
+ 00b8f09c bytes 49280394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-dfbad8b119e730d123cd6a71706ce5b0"></a>

### [`00b8fe00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8fe00.md) → [`00b90084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b90/00b90084.md) _ZNK11flatbuffers9StructDef9SerializeEPNS_21FlatBufferBuilderImplILb0EEERKNS_6ParserE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5daf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5daf0.md) · 呼出先 13件 [`00b93f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f28.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5dd80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd80.md) · 呼出先 13件 [`00b941ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b941ac.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b8fe78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8fe00.md#insn-00b8fe78) · [`00b8fedc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8fe00.md#insn-00b8fedc) · [`00b8ff04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8fe00.md#insn-00b8ff04)
- 新版 [`00b900fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b90/00b90084.md#insn-00b900fc) · [`00b90160`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b90/00b90084.md#insn-00b90160) · [`00b90188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b90/00b90084.md#insn-00b90188)

~~~diff
- 00b8fe78 ["INT_ADD", "register:40f0:8", ["const:b8fe78:8", "const:4:8"]]
- 00b8fe78 ["CALL", null, ["callee:00c5dd60:8"]]
+ 00b900fc ["INT_ADD", "register:40f0:8", ["const:b900fc:8", "const:4:8"]]
+ 00b900fc ["CALL", null, ["callee:00c5dd60:8"]]
- 00b8fe78 bytes 16370394
+ 00b900fc bytes 19370394
- 00b8fedc ["INT_ADD", "register:40f0:8", ["const:b8fedc:8", "const:4:8"]]
- 00b8fedc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b90160 ["INT_ADD", "register:40f0:8", ["const:b90160:8", "const:4:8"]]
+ 00b90160 ["CALL", null, ["callee:00c591c0:8"]]
- 00b8fedc bytes 15240394
+ 00b90160 bytes 18240394
- 00b8ff04 ["INT_ADD", "register:40f0:8", ["const:b8ff04:8", "const:4:8"]]
- 00b8ff04 ["CALL", null, ["callee:00c59330:8"]]
+ 00b90188 ["INT_ADD", "register:40f0:8", ["const:b90188:8", "const:4:8"]]
+ 00b90188 ["CALL", null, ["callee:00c59330:8"]]
- 00b8ff04 bytes 67240394
+ 00b90188 bytes 6a240394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7125476ea76e26b19fbf4a657bafc8f9"></a>

### [`00b91160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91160.md) → [`00b913e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b913e4.md) _ZN10reflection12CreateSchemaERN11flatbuffers21FlatBufferBuilderImplILb0EEENS0_6OffsetINS0_6VectorINS4_INS_6ObjectEEEjEEEENS4_INS5_INS4_INS_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d020.md) · 呼出先 9件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d310.md) [`00c5d3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d3e0.md) [`00c5d400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d400.md) [`00c5d410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d410.md)
- 新版 呼出元 1件 [`00c5d2b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d2b0.md) · 呼出先 9件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5a0.md) [`00c5d670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d670.md) [`00c5d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d690.md) [`00c5d6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b911bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91160.md#insn-00b911bc) · [`00b911e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91160.md#insn-00b911e0) · [`00b9122c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b91160.md#insn-00b9122c)
- 新版 [`00b91440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b913e4.md#insn-00b91440) · [`00b91464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b913e4.md#insn-00b91464) · [`00b914b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b913e4.md#insn-00b914b0)

~~~diff
- 00b911bc ["INT_ADD", "register:40f0:8", ["const:b911bc:8", "const:4:8"]]
- 00b911bc ["CALL", null, ["callee:00c5d5a0:8"]]
+ 00b91440 ["INT_ADD", "register:40f0:8", ["const:b91440:8", "const:4:8"]]
+ 00b91440 ["CALL", null, ["callee:00c5d5a0:8"]]
- 00b911bc bytes 55300394
+ 00b91440 bytes 58300394
- 00b911e0 ["INT_ADD", "register:40f0:8", ["const:b911e0:8", "const:4:8"]]
- 00b911e0 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b91464 ["INT_ADD", "register:40f0:8", ["const:b91464:8", "const:4:8"]]
+ 00b91464 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b911e0 bytes 18300394
+ 00b91464 bytes 1b300394
- 00b9122c ["INT_ADD", "register:40f0:8", ["const:b9122c:8", "const:4:8"]]
- 00b9122c ["CALL", null, ["callee:00c5d6b0:8"]]
+ 00b914b0 ["INT_ADD", "register:40f0:8", ["const:b914b0:8", "const:4:8"]]
+ 00b914b0 ["CALL", null, ["callee:00c5d6b0:8"]]
- 00b9122c bytes 7d300394
+ 00b914b0 bytes 80300394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-97f700256825d1322edf783ce3e90be4"></a>

### [`00b916bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b916bc.md) → [`00b91940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b91940.md) _ZNK11flatbuffers10Definition19SerializeAttributesEPNS_21FlatBufferBuilderImplILb0EEERKNS_6ParserE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00b93f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f28.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00b941ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b941ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b916c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b916bc.md#insn-00b916c8)
- 新版 [`00b9194c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b91940.md#insn-00b9194c)

~~~diff
- 00b916c8 ["INT_ADD", "register:40f0:8", ["const:b916c8:8", "const:4:8"]]
- 00b916c8 ["CALL", null, ["callee:00b941ac:8"]]
+ 00b9194c ["INT_ADD", "register:40f0:8", ["const:b9194c:8", "const:4:8"]]
+ 00b9194c ["CALL", null, ["callee:00b941ac:8"]]
- 00b916c8 bytes 180a0094
+ 00b9194c bytes 180a0094
~~~


<a id="compare-0eb3c79f6d618360b8cbb584bc1b6eb9"></a>

### [`00b916d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b916d8.md) → [`00b9195c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b9195c.md) _ZN10reflection12CreateObjectERN11flatbuffers21FlatBufferBuilderImplILb0EEENS0_6OffsetINS0_6StringEEENS4_INS0_6VectorINS4_INS_5FieldEEEjEEEE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d010.md) · 呼出先 8件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d280.md) [`00c5d2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2e0.md) [`00c5d3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d3e0.md) [`00c5d410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d410.md)
- 新版 呼出元 1件 [`00c5d2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d2a0.md) · 呼出先 8件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d510.md) [`00c5d570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d570.md) [`00c5d670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d670.md) [`00c5d6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b91728`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b916d8.md#insn-00b91728) · [`00b91738`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b916d8.md#insn-00b91738) · [`00b91748`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b916d8.md#insn-00b91748)
- 新版 [`00b919ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b9195c.md#insn-00b919ac) · [`00b919bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b9195c.md#insn-00b919bc) · [`00b919cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b9195c.md#insn-00b919cc)

~~~diff
- 00b91728 ["INT_ADD", "register:40f0:8", ["const:b91728:8", "const:4:8"]]
- 00b91728 ["CALL", null, ["callee:00c5d6a0:8"]]
+ 00b919ac ["INT_ADD", "register:40f0:8", ["const:b919ac:8", "const:4:8"]]
+ 00b919ac ["CALL", null, ["callee:00c5d6a0:8"]]
- 00b91728 bytes 3a2f0394
+ 00b919ac bytes 3d2f0394
- 00b91738 ["INT_ADD", "register:40f0:8", ["const:b91738:8", "const:4:8"]]
- 00b91738 ["CALL", null, ["callee:00c5d730:8"]]
+ 00b919bc ["INT_ADD", "register:40f0:8", ["const:b919bc:8", "const:4:8"]]
+ 00b919bc ["CALL", null, ["callee:00c5d730:8"]]
- 00b91738 bytes 5a2f0394
+ 00b919bc bytes 5d2f0394
- 00b91748 ["INT_ADD", "register:40f0:8", ["const:b91748:8", "const:4:8"]]
- 00b91748 ["CALL", null, ["callee:00c5d720:8"]]
+ 00b919cc ["INT_ADD", "register:40f0:8", ["const:b919cc:8", "const:4:8"]]
+ 00b919cc ["CALL", null, ["callee:00c5d720:8"]]
- 00b91748 bytes 522f0394
+ 00b919cc bytes 552f0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e6b65512cf4b75a6fe3ef6ff9c6ad7a3"></a>

### [`00b92624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92624.md) → [`00b928a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b928a8.md) _ZN10reflection11CreateFieldERN11flatbuffers21FlatBufferBuilderImplILb0EEENS0_6OffsetINS0_6StringEEENS4_INS_4TypeEEEttldbbbNS4_INS0_6VectorI

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d000.md) · 呼出先 10件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d280.md) [`00c5d2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2b0.md) [`00c5d2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2c0.md) [`00c5d300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d300.md)
- 新版 呼出元 1件 [`00c5d290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d290.md) · 呼出先 10件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d510.md) [`00c5d540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d540.md) [`00c5d550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d550.md) [`00c5d590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d590.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9268c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92624.md#insn-00b9268c) · [`00b926b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92624.md#insn-00b926b0) · [`00b92714`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92624.md#insn-00b92714)
- 新版 [`00b92910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b928a8.md#insn-00b92910) · [`00b92934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b928a8.md#insn-00b92934) · [`00b92998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b928a8.md#insn-00b92998)

~~~diff
- 00b9268c ["INT_ADD", "register:40f0:8", ["const:b9268c:8", "const:4:8"]]
- 00b9268c ["CALL", null, ["callee:00c5d550:8"]]
+ 00b92910 ["INT_ADD", "register:40f0:8", ["const:b92910:8", "const:4:8"]]
+ 00b92910 ["CALL", null, ["callee:00c5d550:8"]]
- 00b9268c bytes 0d2b0394
+ 00b92910 bytes 102b0394
- 00b926b0 ["INT_ADD", "register:40f0:8", ["const:b926b0:8", "const:4:8"]]
- 00b926b0 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b92934 ["INT_ADD", "register:40f0:8", ["const:b92934:8", "const:4:8"]]
+ 00b92934 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b926b0 bytes e42a0394
+ 00b92934 bytes e72a0394
- 00b92714 ["INT_ADD", "register:40f0:8", ["const:b92714:8", "const:4:8"]]
- 00b92714 ["CALL", null, ["callee:00c5d590:8"]]
+ 00b92998 ["INT_ADD", "register:40f0:8", ["const:b92998:8", "const:4:8"]]
+ 00b92998 ["CALL", null, ["callee:00c5d590:8"]]
- 00b92714 bytes fb2a0394
+ 00b92998 bytes fe2a0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-8d9f1df48b19b2a4acf5df81e47522df"></a>

### [`00b92c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92c10.md) → [`00b92e94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92e94.md) _ZNK11flatbuffers7RPCCall9SerializeEPNS_21FlatBufferBuilderImplILb0EEERKNS_6ParserE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dac0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dac0.md) · 呼出先 8件 [`00b93f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f28.md) [`00c5d340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d340.md) [`00c5d360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d360.md) [`00c5d3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d3e0.md) [`00c5d400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d400.md)
- 新版 呼出元 1件 [`00c5dd50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd50.md) · 呼出先 8件 [`00b941ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b941ac.md) [`00c5d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5d0.md) [`00c5d5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5f0.md) [`00c5d670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d670.md) [`00c5d690`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d690.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b92c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92c10.md#insn-00b92c4c) · [`00b92c60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92c10.md#insn-00b92c60) · [`00b92c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92c10.md#insn-00b92c80)
- 新版 [`00b92ed0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92e94.md#insn-00b92ed0) · [`00b92ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92e94.md#insn-00b92ee4) · [`00b92f04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92e94.md#insn-00b92f04)

~~~diff
- 00b92c4c ["INT_ADD", "register:40f0:8", ["const:b92c4c:8", "const:4:8"]]
- 00b92c4c ["CALL", null, ["callee:00c5d5d0:8"]]
+ 00b92ed0 ["INT_ADD", "register:40f0:8", ["const:b92ed0:8", "const:4:8"]]
+ 00b92ed0 ["CALL", null, ["callee:00c5d5d0:8"]]
- 00b92c4c bytes bd290394
+ 00b92ed0 bytes c0290394
- 00b92c60 ["INT_ADD", "register:40f0:8", ["const:b92c60:8", "const:4:8"]]
- 00b92c60 ["CALL", null, ["callee:00b941ac:8"]]
+ 00b92ee4 ["INT_ADD", "register:40f0:8", ["const:b92ee4:8", "const:4:8"]]
+ 00b92ee4 ["CALL", null, ["callee:00b941ac:8"]]
- 00b92c60 bytes b2040094
+ 00b92ee4 bytes b2040094
- 00b92c80 ["INT_ADD", "register:40f0:8", ["const:b92c80:8", "const:4:8"]]
- 00b92c80 ["CALL", null, ["callee:00c5d5f0:8"]]
+ 00b92f04 ["INT_ADD", "register:40f0:8", ["const:b92f04:8", "const:4:8"]]
+ 00b92f04 ["CALL", null, ["callee:00c5d5f0:8"]]
- 00b92c80 bytes b8290394
+ 00b92f04 bytes bb290394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5d7e67c1ed5d2adbc46e837440efb9c2"></a>

### [`00b92d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92d18.md) → [`00b92f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92f9c.md) _ZN11flatbuffers7RPCCall11DeserializeERNS_6ParserEPKN10reflection7RPCCallE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d8d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d8d0.md) · 呼出先 7件 [`00b941e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5db60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5db60.md) · 呼出先 7件 [`00b94464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b92da0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92d18.md#insn-00b92da0) · [`00b92dc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92d18.md#insn-00b92dc0) · [`00b92df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b92/00b92d18.md#insn-00b92df0)
- 新版 [`00b93024`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92f9c.md#insn-00b93024) · [`00b93044`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92f9c.md#insn-00b93044) · [`00b93074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b92/00b92f9c.md#insn-00b93074)

~~~diff
- 00b92da0 ["INT_ADD", "register:40f0:8", ["const:b92da0:8", "const:4:8"]]
- 00b92da0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b93024 ["INT_ADD", "register:40f0:8", ["const:b93024:8", "const:4:8"]]
+ 00b93024 ["CALL", null, ["callee:00c591c0:8"]]
- 00b92da0 bytes 64180394
+ 00b93024 bytes 67180394
- 00b92dc0 ["INT_ADD", "register:40f0:8", ["const:b92dc0:8", "const:4:8"]]
- 00b92dc0 ["CALL", null, ["callee:00c59330:8"]]
+ 00b93044 ["INT_ADD", "register:40f0:8", ["const:b93044:8", "const:4:8"]]
+ 00b93044 ["CALL", null, ["callee:00c59330:8"]]
- 00b92dc0 bytes b8180394
+ 00b93044 bytes bb180394
- 00b92df0 ["INT_ADD", "register:40f0:8", ["const:b92df0:8", "const:4:8"]]
- 00b92df0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b93074 ["INT_ADD", "register:40f0:8", ["const:b93074:8", "const:4:8"]]
+ 00b93074 ["CALL", null, ["callee:00c591e0:8"]]
- 00b92df0 bytes 58180394
+ 00b93074 bytes 5b180394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15c71458f072d7f7836bf8b40a00e1da"></a>

### [`00b9316c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b9316c.md) → [`00b933f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b933f0.md) _ZN11flatbuffers10ServiceDef11DeserializeERNS_6ParserEPKN10reflection7ServiceE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d060.md) · 呼出先 10件 [`00b941e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5d2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d2f0.md) · 呼出先 10件 [`00b94464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b931f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b9316c.md#insn-00b931f8) · [`00b93218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b9316c.md#insn-00b93218) · [`00b9322c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b9316c.md#insn-00b9322c)
- 新版 [`00b9347c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b933f0.md#insn-00b9347c) · [`00b9349c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b933f0.md#insn-00b9349c) · [`00b934b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b933f0.md#insn-00b934b0)

~~~diff
- 00b931f8 ["INT_ADD", "register:40f0:8", ["const:b931f8:8", "const:4:8"]]
- 00b931f8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b9347c ["INT_ADD", "register:40f0:8", ["const:b9347c:8", "const:4:8"]]
+ 00b9347c ["CALL", null, ["callee:00c591c0:8"]]
- 00b931f8 bytes 4e170394
+ 00b9347c bytes 51170394
- 00b93218 ["INT_ADD", "register:40f0:8", ["const:b93218:8", "const:4:8"]]
- 00b93218 ["CALL", null, ["callee:00c59330:8"]]
+ 00b9349c ["INT_ADD", "register:40f0:8", ["const:b9349c:8", "const:4:8"]]
+ 00b9349c ["CALL", null, ["callee:00c59330:8"]]
- 00b93218 bytes a2170394
+ 00b9349c bytes a5170394
- 00b9322c ["INT_ADD", "register:40f0:8", ["const:b9322c:8", "const:4:8"]]
- 00b9322c ["CALL", null, ["callee:00c5d910:8"]]
+ 00b934b0 ["INT_ADD", "register:40f0:8", ["const:b934b0:8", "const:4:8"]]
+ 00b934b0 ["CALL", null, ["callee:00c5d910:8"]]
- 00b9322c bytes 15290394
+ 00b934b0 bytes 18290394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-66a62315a94c99489e463eb1bde93a24"></a>

### [`00b93574`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93574.md) → [`00b937f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b937f8.md) _ZNK11flatbuffers7EnumVal9SerializeEPNS_21FlatBufferBuilderImplILb0EEERKNS_6ParserE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dab0.md) · 呼出先 5件 [`00b93f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f28.md) [`00c5d030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d030.md) [`00c5d340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d340.md) [`00c5d360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d360.md) [`00c5da70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5da70.md)
- 新版 呼出元 1件 [`00c5dd40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd40.md) · 呼出先 5件 [`00b941ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b941ac.md) [`00c5d2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d2c0.md) [`00c5d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5d0.md) [`00c5d5f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d5f0.md) [`00c5dd00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dd00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b935b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93574.md#insn-00b935b0) · [`00b935c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93574.md#insn-00b935c0) · [`00b935d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93574.md#insn-00b935d4)
- 新版 [`00b93834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b937f8.md#insn-00b93834) · [`00b93844`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b937f8.md#insn-00b93844) · [`00b93858`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b937f8.md#insn-00b93858)

~~~diff
- 00b935b0 ["INT_ADD", "register:40f0:8", ["const:b935b0:8", "const:4:8"]]
- 00b935b0 ["CALL", null, ["callee:00c5d5d0:8"]]
+ 00b93834 ["INT_ADD", "register:40f0:8", ["const:b93834:8", "const:4:8"]]
+ 00b93834 ["CALL", null, ["callee:00c5d5d0:8"]]
- 00b935b0 bytes 64270394
+ 00b93834 bytes 67270394
- 00b935c0 ["INT_ADD", "register:40f0:8", ["const:b935c0:8", "const:4:8"]]
- 00b935c0 ["CALL", null, ["callee:00c5dd00:8"]]
+ 00b93844 ["INT_ADD", "register:40f0:8", ["const:b93844:8", "const:4:8"]]
+ 00b93844 ["CALL", null, ["callee:00c5dd00:8"]]
- 00b935c0 bytes 2c290394
+ 00b93844 bytes 2f290394
- 00b935d4 ["INT_ADD", "register:40f0:8", ["const:b935d4:8", "const:4:8"]]
- 00b935d4 ["CALL", null, ["callee:00b941ac:8"]]
+ 00b93858 ["INT_ADD", "register:40f0:8", ["const:b93858:8", "const:4:8"]]
+ 00b93858 ["CALL", null, ["callee:00b941ac:8"]]
- 00b935d4 bytes 55020094
+ 00b93858 bytes 55020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f00e03bb6d854425b89e8dcf181136f4"></a>

### [`00b93634`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93634.md) → [`00b938b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b938b8.md) _ZN11flatbuffers7EnumDef11DeserializeERNS_6ParserEPKN10reflection4EnumE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d8a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d8a0.md) · 呼出先 11件 [`00b941e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5db30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5db30.md) · 呼出先 11件 [`00b94464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b936bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93634.md#insn-00b936bc) · [`00b936dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93634.md#insn-00b936dc) · [`00b936f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93634.md#insn-00b936f0)
- 新版 [`00b93940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b938b8.md#insn-00b93940) · [`00b93960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b938b8.md#insn-00b93960) · [`00b93974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b938b8.md#insn-00b93974)

~~~diff
- 00b936bc ["INT_ADD", "register:40f0:8", ["const:b936bc:8", "const:4:8"]]
- 00b936bc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b93940 ["INT_ADD", "register:40f0:8", ["const:b93940:8", "const:4:8"]]
+ 00b93940 ["CALL", null, ["callee:00c591c0:8"]]
- 00b936bc bytes 1d160394
+ 00b93940 bytes 20160394
- 00b936dc ["INT_ADD", "register:40f0:8", ["const:b936dc:8", "const:4:8"]]
- 00b936dc ["CALL", null, ["callee:00c59330:8"]]
+ 00b93960 ["INT_ADD", "register:40f0:8", ["const:b93960:8", "const:4:8"]]
+ 00b93960 ["CALL", null, ["callee:00c59330:8"]]
- 00b936dc bytes 71160394
+ 00b93960 bytes 74160394
- 00b936f0 ["INT_ADD", "register:40f0:8", ["const:b936f0:8", "const:4:8"]]
- 00b936f0 ["CALL", null, ["callee:00c5d910:8"]]
+ 00b93974 ["INT_ADD", "register:40f0:8", ["const:b93974:8", "const:4:8"]]
+ 00b93974 ["CALL", null, ["callee:00c5d910:8"]]
- 00b936f0 bytes e4270394
+ 00b93974 bytes e7270394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e71f94ef28cfc8232c74e63705a238d1"></a>

### [`00b93a54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93a54.md) → [`00b93cd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93cd8.md) _ZN11flatbuffers7EnumVal11DeserializeERNS_6ParserEPKN10reflection7EnumValE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d8c0.md) · 呼出先 7件 [`00b941e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b941e0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5db50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5db50.md) · 呼出先 7件 [`00b94464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94464.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b93adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93a54.md#insn-00b93adc) · [`00b93afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93a54.md#insn-00b93afc) · [`00b93b2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93a54.md#insn-00b93b2c)
- 新版 [`00b93d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93cd8.md#insn-00b93d60) · [`00b93d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93cd8.md#insn-00b93d80) · [`00b93db0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93cd8.md#insn-00b93db0)

~~~diff
- 00b93adc ["INT_ADD", "register:40f0:8", ["const:b93adc:8", "const:4:8"]]
- 00b93adc ["CALL", null, ["callee:00c591c0:8"]]
+ 00b93d60 ["INT_ADD", "register:40f0:8", ["const:b93d60:8", "const:4:8"]]
+ 00b93d60 ["CALL", null, ["callee:00c591c0:8"]]
- 00b93adc bytes 15150394
+ 00b93d60 bytes 18150394
- 00b93afc ["INT_ADD", "register:40f0:8", ["const:b93afc:8", "const:4:8"]]
- 00b93afc ["CALL", null, ["callee:00c59330:8"]]
+ 00b93d80 ["INT_ADD", "register:40f0:8", ["const:b93d80:8", "const:4:8"]]
+ 00b93d80 ["CALL", null, ["callee:00c59330:8"]]
- 00b93afc bytes 69150394
+ 00b93d80 bytes 6c150394
- 00b93b2c ["INT_ADD", "register:40f0:8", ["const:b93b2c:8", "const:4:8"]]
- 00b93b2c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b93db0 ["INT_ADD", "register:40f0:8", ["const:b93db0:8", "const:4:8"]]
+ 00b93db0 ["CALL", null, ["callee:00c591e0:8"]]
- 00b93b2c bytes 09150394
+ 00b93db0 bytes 0c150394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ee06051b776462c8d89601a87b9199fd"></a>

### [`00b93d54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93d54.md) → [`00b93fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93fd8.md) _ZN11flatbuffers11SymbolTableINS_7EnumValEE3AddERKNSt6__ndk112basic_stringIcNS3_11char_traitsIcEENS3_9allocatorIcEEEEPS1_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d120.md) · 呼出先 9件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5d3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d3b0.md) · 呼出先 9件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b93de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93d54.md#insn-00b93de4) · [`00b93df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93d54.md#insn-00b93df0) · [`00b93e18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93d54.md#insn-00b93e18)
- 新版 [`00b94068`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93fd8.md#insn-00b94068) · [`00b94074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93fd8.md#insn-00b94074) · [`00b9409c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b93/00b93fd8.md#insn-00b9409c)

~~~diff
- 00b93de4 ["INT_ADD", "register:40f0:8", ["const:b93de4:8", "const:4:8"]]
- 00b93de4 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b94068 ["INT_ADD", "register:40f0:8", ["const:b94068:8", "const:4:8"]]
+ 00b94068 ["CALL", null, ["callee:00c5c470:8"]]
- 00b93de4 bytes ff200394
+ 00b94068 bytes 02210394
- 00b93df0 ["INT_ADD", "register:40f0:8", ["const:b93df0:8", "const:4:8"]]
- 00b93df0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b94074 ["INT_ADD", "register:40f0:8", ["const:b94074:8", "const:4:8"]]
+ 00b94074 ["CALL", null, ["callee:00c591c0:8"]]
- 00b93df0 bytes 50140394
+ 00b94074 bytes 53140394
- 00b93e18 ["INT_ADD", "register:40f0:8", ["const:b93e18:8", "const:4:8"]]
- 00b93e18 ["CALL", null, ["callee:00c59330:8"]]
+ 00b9409c ["INT_ADD", "register:40f0:8", ["const:b9409c:8", "const:4:8"]]
+ 00b9409c ["CALL", null, ["callee:00c59330:8"]]
- 00b93e18 bytes a2140394
+ 00b9409c bytes a5140394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-90b4512fcd8014c6c5d21c65efdd9834"></a>

### [`00b93f0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f0c.md) → [`00b94190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94190.md) _ZNK11flatbuffers7EnumVal19SerializeAttributesEPNS_21FlatBufferBuilderImplILb0EEERKNS_6ParserE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00b93f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f28.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00b941ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b941ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b93f18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f0c.md#insn-00b93f18)
- 新版 [`00b9419c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94190.md#insn-00b9419c)

~~~diff
- 00b93f18 ["INT_ADD", "register:40f0:8", ["const:b93f18:8", "const:4:8"]]
- 00b93f18 ["CALL", null, ["callee:00b941ac:8"]]
+ 00b9419c ["INT_ADD", "register:40f0:8", ["const:b9419c:8", "const:4:8"]]
+ 00b9419c ["CALL", null, ["callee:00b941ac:8"]]
- 00b93f18 bytes 04000094
+ 00b9419c bytes 04000094
~~~


<a id="compare-b03441e502716e4e6d727275fa210007"></a>

### [`00b93f28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f28.md) → [`00b941ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b941ac.md) FUN_00b941ac

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`00b8fe00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8f/00b8fe00.md) [`00b90148`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b90/00b90148.md) [`00b905c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b90/00b905c4.md) [`00b912bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b912bc.md) [`00b916bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b91/00b916bc.md) · 呼出先 10件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 8件 [`00b90084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b90/00b90084.md) [`00b903cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b90/00b903cc.md) [`00b90848`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b90/00b90848.md) [`00b91540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b91540.md) [`00b91940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b91/00b91940.md) · 呼出先 10件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b93fa8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f28.md#insn-00b93fa8) · [`00b93fd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f28.md#insn-00b93fd4) · [`00b94000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b93/00b93f28.md#insn-00b94000)
- 新版 [`00b9422c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b941ac.md#insn-00b9422c) · [`00b94258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b941ac.md#insn-00b94258) · [`00b94284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b941ac.md#insn-00b94284)

~~~diff
- 00b93fa8 ["INT_ADD", "register:40f0:8", ["const:b93fa8:8", "const:4:8"]]
- 00b93fa8 ["CALL", null, ["callee:00c5ddf0:8"]]
+ 00b9422c ["INT_ADD", "register:40f0:8", ["const:b9422c:8", "const:4:8"]]
+ 00b9422c ["CALL", null, ["callee:00c5ddf0:8"]]
- 00b93fa8 bytes ee260394
+ 00b9422c bytes f1260394
- 00b93fd4 ["INT_ADD", "register:40f0:8", ["const:b93fd4:8", "const:4:8"]]
- 00b93fd4 ["CALL", null, ["callee:00c5d5d0:8"]]
+ 00b94258 ["INT_ADD", "register:40f0:8", ["const:b94258:8", "const:4:8"]]
+ 00b94258 ["CALL", null, ["callee:00c5d5d0:8"]]
- 00b93fd4 bytes db240394
+ 00b94258 bytes de240394
- 00b94000 ["INT_ADD", "register:40f0:8", ["const:b94000:8", "const:4:8"]]
- 00b94000 ["CALL", null, ["callee:00c5d5d0:8"]]
+ 00b94284 ["INT_ADD", "register:40f0:8", ["const:b94284:8", "const:4:8"]]
+ 00b94284 ["CALL", null, ["callee:00c5d5d0:8"]]
- 00b94000 bytes d0240394
+ 00b94284 bytes d3240394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-15630fd8bf786df93aa6b0d56ca01ef7"></a>

### [`00b94594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94594.md) → [`00b94818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94818.md) _ZN10reflection13CreateEnumValERN11flatbuffers21FlatBufferBuilderImplILb0EEENS0_6OffsetINS0_6StringEEElNS4_INS_4TypeEEENS4_INS0_6VectorIS6_j

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d030`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d030.md) · 呼出先 7件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d300.md) [`00c5d3e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d3e0.md) [`00c5d3f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d3f0.md) [`00c5d410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d410.md)
- 新版 呼出元 1件 [`00c5d2c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d2c0.md) · 呼出先 7件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d590`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d590.md) [`00c5d670`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d670.md) [`00c5d680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d680.md) [`00c5d6a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d6a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b945e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94594.md#insn-00b945e0) · [`00b94604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94594.md#insn-00b94604) · [`00b94650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94594.md#insn-00b94650)
- 新版 [`00b94864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94818.md#insn-00b94864) · [`00b94888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94818.md#insn-00b94888) · [`00b948d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94818.md#insn-00b948d4)

~~~diff
- 00b945e0 ["INT_ADD", "register:40f0:8", ["const:b945e0:8", "const:4:8"]]
- 00b945e0 ["CALL", null, ["callee:00c5d590:8"]]
+ 00b94864 ["INT_ADD", "register:40f0:8", ["const:b94864:8", "const:4:8"]]
+ 00b94864 ["CALL", null, ["callee:00c5d590:8"]]
- 00b945e0 bytes 48230394
+ 00b94864 bytes 4b230394
- 00b94604 ["INT_ADD", "register:40f0:8", ["const:b94604:8", "const:4:8"]]
- 00b94604 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b94888 ["INT_ADD", "register:40f0:8", ["const:b94888:8", "const:4:8"]]
+ 00b94888 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b94604 bytes 0f230394
+ 00b94888 bytes 12230394
- 00b94650 ["INT_ADD", "register:40f0:8", ["const:b94650:8", "const:4:8"]]
- 00b94650 ["CALL", null, ["callee:00c5d720:8"]]
+ 00b948d4 ["INT_ADD", "register:40f0:8", ["const:b948d4:8", "const:4:8"]]
+ 00b948d4 ["CALL", null, ["callee:00c5d720:8"]]
- 00b94650 bytes 90230394
+ 00b948d4 bytes 93230394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff17a0092d2cc9975a0334cb892b6ff4"></a>

### [`00b946ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b946ac.md) → [`00b94930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94930.md) _ZN10reflection10CreateTypeERN11flatbuffers21FlatBufferBuilderImplILb0EEENS_8BaseTypeES4_itjj

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cff0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cff0.md) · 呼出先 6件 [`00c5d240`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d240.md) [`00c5d270`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d270.md) [`00c5d2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2b0.md) [`00c5d2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2e0.md) [`00c5d2f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d2f0.md)
- 新版 呼出元 1件 [`00c5d280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d280.md) · 呼出先 6件 [`00c5d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d4d0.md) [`00c5d500`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d500.md) [`00c5d540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d540.md) [`00c5d570`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d570.md) [`00c5d580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d580.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b946fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b946ac.md#insn-00b946fc) · [`00b94720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b946ac.md#insn-00b94720) · [`00b94784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b946ac.md#insn-00b94784)
- 新版 [`00b94980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94930.md#insn-00b94980) · [`00b949a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94930.md#insn-00b949a4) · [`00b94a08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94930.md#insn-00b94a08)

~~~diff
- 00b946fc ["INT_ADD", "register:40f0:8", ["const:b946fc:8", "const:4:8"]]
- 00b946fc ["CALL", null, ["callee:00c5d580:8"]]
+ 00b94980 ["INT_ADD", "register:40f0:8", ["const:b94980:8", "const:4:8"]]
+ 00b94980 ["CALL", null, ["callee:00c5d580:8"]]
- 00b946fc bytes fd220394
+ 00b94980 bytes 00230394
- 00b94720 ["INT_ADD", "register:40f0:8", ["const:b94720:8", "const:4:8"]]
- 00b94720 ["CALL", null, ["callee:00c5d4d0:8"]]
+ 00b949a4 ["INT_ADD", "register:40f0:8", ["const:b949a4:8", "const:4:8"]]
+ 00b949a4 ["CALL", null, ["callee:00c5d4d0:8"]]
- 00b94720 bytes c8220394
+ 00b949a4 bytes cb220394
- 00b94784 ["INT_ADD", "register:40f0:8", ["const:b94784:8", "const:4:8"]]
- 00b94784 ["CALL", null, ["callee:00c5d580:8"]]
+ 00b94a08 ["INT_ADD", "register:40f0:8", ["const:b94a08:8", "const:4:8"]]
+ 00b94a08 ["CALL", null, ["callee:00c5d580:8"]]
- 00b94784 bytes db220394
+ 00b94a08 bytes de220394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0dc3e2c2628d25475fb78223adedad3d"></a>

### [`00b94af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94af4.md) → [`00b94d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94d78.md) _ZN11flatbuffers6Parser11DeserializeEPKN10reflection6SchemaE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d540.md) · 呼出先 23件 [`00b95dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b95/00b95dd0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00c5d7d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d7d0.md) · 呼出先 23件 [`00b96054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96054.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b94bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94af4.md#insn-00b94bc0) · [`00b94c6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94af4.md#insn-00b94c6c) · [`00b94d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94af4.md#insn-00b94d1c)
- 新版 [`00b94e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94d78.md#insn-00b94e44) · [`00b94ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94d78.md#insn-00b94ef0) · [`00b94fa0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94d78.md#insn-00b94fa0)

~~~diff
- 00b94bc0 ["INT_ADD", "register:40f0:8", ["const:b94bc0:8", "const:4:8"]]
- 00b94bc0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00b94e44 ["INT_ADD", "register:40f0:8", ["const:b94e44:8", "const:4:8"]]
+ 00b94e44 ["CALL", null, ["callee:00c591e0:8"]]
- 00b94bc0 bytes e4100394
+ 00b94e44 bytes e7100394
- 00b94c6c ["INT_ADD", "register:40f0:8", ["const:b94c6c:8", "const:4:8"]]
- 00b94c6c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b94ef0 ["INT_ADD", "register:40f0:8", ["const:b94ef0:8", "const:4:8"]]
+ 00b94ef0 ["CALL", null, ["callee:00c591e0:8"]]
- 00b94c6c bytes b9100394
+ 00b94ef0 bytes bc100394
- 00b94d1c ["INT_ADD", "register:40f0:8", ["const:b94d1c:8", "const:4:8"]]
- 00b94d1c ["CALL", null, ["callee:00c591c0:8"]]
+ 00b94fa0 ["INT_ADD", "register:40f0:8", ["const:b94fa0:8", "const:4:8"]]
+ 00b94fa0 ["CALL", null, ["callee:00c591c0:8"]]
- 00b94d1c bytes 85100394
+ 00b94fa0 bytes 88100394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e61f2ba5f2aa4fbac073fc397bddcce"></a>

### [`00b95dd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b95/00b95dd0.md) → [`00b96054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96054.md) FUN_00b96054

採用 · 移動量 `+0x284` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b94af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b94/00b94af4.md) · 呼出先 11件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c59070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59070.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00b94d78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b94/00b94d78.md) · 呼出先 11件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59300.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b95e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b95/00b95dd0.md#insn-00b95e98) · [`00b95eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b95/00b95dd0.md#insn-00b95eb8) · [`00b95f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b95/00b95dd0.md#insn-00b95f20)
- 新版 [`00b9611c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96054.md#insn-00b9611c) · [`00b9613c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96054.md#insn-00b9613c) · [`00b961a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96054.md#insn-00b961a4)

~~~diff
- 00b95e98 ["INT_ADD", "register:40f0:8", ["const:b95e98:8", "const:4:8"]]
- 00b95e98 ["CALL", null, ["callee:00c5e290:8"]]
+ 00b9611c ["INT_ADD", "register:40f0:8", ["const:b9611c:8", "const:4:8"]]
+ 00b9611c ["CALL", null, ["callee:00c5e290:8"]]
- 00b95e98 bytes 5a200394
+ 00b9611c bytes 5d200394
- 00b95eb8 ["INT_ADD", "register:40f0:8", ["const:b95eb8:8", "const:4:8"]]
- 00b95eb8 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b9613c ["INT_ADD", "register:40f0:8", ["const:b9613c:8", "const:4:8"]]
+ 00b9613c ["CALL", null, ["callee:00c591c0:8"]]
- 00b95eb8 bytes 1e0c0394
+ 00b9613c bytes 210c0394
- 00b95f20 ["INT_ADD", "register:40f0:8", ["const:b95f20:8", "const:4:8"]]
- 00b95f20 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b961a4 ["INT_ADD", "register:40f0:8", ["const:b961a4:8", "const:4:8"]]
+ 00b961a4 ["CALL", null, ["callee:00c591c0:8"]]
- 00b95f20 bytes 040c0394
+ 00b961a4 bytes 070c0394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b25a232428f1d1b178efa8b05f159413"></a>

### [`00b96a40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96a40.md) → [`00b96cc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96cc4.md) _ZN11flatbuffers11EqualByNameERKNS_4TypeES2_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d070`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d070.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5d300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d300.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b96b0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96a40.md#insn-00b96b0c) · [`00b96bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96a40.md#insn-00b96bc0)
- 新版 [`00b96d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96cc4.md#insn-00b96d90) · [`00b96e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96cc4.md#insn-00b96e44)

~~~diff
- 00b96b0c ["INT_ADD", "register:40f0:8", ["const:b96b0c:8", "const:4:8"]]
- 00b96b0c ["CALL", null, ["callee:00c59380:8"]]
+ 00b96d90 ["INT_ADD", "register:40f0:8", ["const:b96d90:8", "const:4:8"]]
+ 00b96d90 ["CALL", null, ["callee:00c59380:8"]]
- 00b96b0c bytes 79090394
+ 00b96d90 bytes 7c090394
- 00b96bc0 ["INT_ADD", "register:40f0:8", ["const:b96bc0:8", "const:4:8"]]
- 00b96bc0 ["CALL", null, ["callee:00c59380:8"]]
+ 00b96e44 ["INT_ADD", "register:40f0:8", ["const:b96e44:8", "const:4:8"]]
+ 00b96e44 ["CALL", null, ["callee:00c59380:8"]]
- 00b96bc0 bytes 4c090394
+ 00b96e44 bytes 4f090394
~~~


<a id="compare-f24682cde442e45bac7b935655c372c4"></a>

### [`00b96bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96bd8.md) → [`00b96e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96e5c.md) _ZNSt6__ndk112basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEE6appendEmc

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md) · 呼出先 2件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md)
- 新版 呼出元 1件 [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md) · 呼出先 2件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b96c44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96bd8.md#insn-00b96c44) · [`00b96c68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96bd8.md#insn-00b96c68)
- 新版 [`00b96ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96e5c.md#insn-00b96ec8) · [`00b96eec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b96/00b96e5c.md#insn-00b96eec)

~~~diff
- 00b96c44 ["INT_ADD", "register:40f0:8", ["const:b96c44:8", "const:4:8"]]
- 00b96c44 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b96ec8 ["INT_ADD", "register:40f0:8", ["const:b96ec8:8", "const:4:8"]]
+ 00b96ec8 ["CALL", null, ["callee:00c5bc10:8"]]
- 00b96c44 bytes 4f130394
+ 00b96ec8 bytes 52130394
- 00b96c68 ["INT_ADD", "register:40f0:8", ["const:b96c68:8", "const:4:8"]]
- 00b96c68 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b96eec ["INT_ADD", "register:40f0:8", ["const:b96eec:8", "const:4:8"]]
+ 00b96eec ["CALL", null, ["callee:00c593c0:8"]]
- 00b96c68 bytes 32090394
+ 00b96eec bytes 35090394
~~~


<a id="compare-ff6ebfd14848c2659cd9475f8a421a91"></a>

### [`00b96f60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96f60.md) → [`00b971e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b971e4.md) _ZNKSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumValEEENS_19__map_value_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5db30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5db30.md) · 呼出先 1件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md)
- 新版 呼出元 1件 [`00c5ddc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5ddc0.md) · 呼出先 1件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b96ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96f60.md#insn-00b96ff8) · [`00b97040`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b96/00b96f60.md#insn-00b97040)
- 新版 [`00b9727c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b971e4.md#insn-00b9727c) · [`00b972c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b971e4.md#insn-00b972c4)

~~~diff
- 00b96ff8 ["INT_ADD", "register:40f0:8", ["const:b96ff8:8", "const:4:8"]]
- 00b96ff8 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9727c ["INT_ADD", "register:40f0:8", ["const:b9727c:8", "const:4:8"]]
+ 00b9727c ["CALL", null, ["callee:00c59380:8"]]
- 00b96ff8 bytes 3e080394
+ 00b9727c bytes 41080394
- 00b97040 ["INT_ADD", "register:40f0:8", ["const:b97040:8", "const:4:8"]]
- 00b97040 ["CALL", null, ["callee:00c59380:8"]]
+ 00b972c4 ["INT_ADD", "register:40f0:8", ["const:b972c4:8", "const:4:8"]]
+ 00b972c4 ["CALL", null, ["callee:00c59380:8"]]
- 00b97040 bytes 2c080394
+ 00b972c4 bytes 2f080394
~~~


<a id="compare-58dd381f45de5c523a3b6790360f22a6"></a>

### [`00b97074`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97074.md) → [`00b972f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b972f8.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumDefEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df70.md) · 呼出先 5件 [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5c150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c150.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md) [`00c5cb00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cb00.md) [`00c5df80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df80.md)
- 新版 呼出元 1件 [`00c5e200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e200.md) · 呼出先 5件 [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c3e0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md) [`00c5cd90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cd90.md) [`00c5e210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b97170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97074.md#insn-00b97170) · [`00b971ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97074.md#insn-00b971ec) · [`00b9725c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97074.md#insn-00b9725c)
- 新版 [`00b973f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b972f8.md#insn-00b973f4) · [`00b97470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b972f8.md#insn-00b97470) · [`00b974e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b972f8.md#insn-00b974e0)

~~~diff
- 00b97170 ["INT_ADD", "register:40f0:8", ["const:b97170:8", "const:4:8"]]
- 00b97170 ["CALL", null, ["callee:00c5c3e0:8"]]
+ 00b973f4 ["INT_ADD", "register:40f0:8", ["const:b973f4:8", "const:4:8"]]
+ 00b973f4 ["CALL", null, ["callee:00c5c3e0:8"]]
- 00b97170 bytes f8130394
+ 00b973f4 bytes fb130394
- 00b971ec ["INT_ADD", "register:40f0:8", ["const:b971ec:8", "const:4:8"]]
- 00b971ec ["CALL", null, ["callee:00c59380:8"]]
+ 00b97470 ["INT_ADD", "register:40f0:8", ["const:b97470:8", "const:4:8"]]
+ 00b97470 ["CALL", null, ["callee:00c59380:8"]]
- 00b971ec bytes c1070394
+ 00b97470 bytes c4070394
- 00b9725c ["INT_ADD", "register:40f0:8", ["const:b9725c:8", "const:4:8"]]
- 00b9725c ["CALL", null, ["callee:00c5c910:8"]]
+ 00b974e0 ["INT_ADD", "register:40f0:8", ["const:b974e0:8", "const:4:8"]]
+ 00b974e0 ["CALL", null, ["callee:00c5c910:8"]]
- 00b9725c bytes 09150394
+ 00b974e0 bytes 0c150394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-89043185f2ad8dc8bba65ff1d62b3c1d"></a>

### [`00b97400`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97400.md) → [`00b97684`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97684.md) _ZNSt6__ndk16__treeINS_12__value_typeINS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEEPN11flatbuffers7EnumDefEEENS_19__map_value_c

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5df80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5df80.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5c650`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c650.md) [`00c5c680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c680.md)
- 新版 呼出元 1件 [`00c5e210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e210.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c8e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c8e0.md) [`00c5c910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c910.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b97420`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97400.md#insn-00b97420) · [`00b97430`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97400.md#insn-00b97430) · [`00b974a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97400.md#insn-00b974a8)
- 新版 [`00b976a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97684.md#insn-00b976a4) · [`00b976b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97684.md#insn-00b976b4) · [`00b9772c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b97684.md#insn-00b9772c)

~~~diff
- 00b97420 ["INT_ADD", "register:40f0:8", ["const:b97420:8", "const:4:8"]]
- 00b97420 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b976a4 ["INT_ADD", "register:40f0:8", ["const:b976a4:8", "const:4:8"]]
+ 00b976a4 ["CALL", null, ["callee:00c591c0:8"]]
- 00b97420 bytes c4060394
+ 00b976a4 bytes c7060394
- 00b97430 ["INT_ADD", "register:40f0:8", ["const:b97430:8", "const:4:8"]]
- 00b97430 ["CALL", null, ["callee:00c5c8e0:8"]]
+ 00b976b4 ["INT_ADD", "register:40f0:8", ["const:b976b4:8", "const:4:8"]]
+ 00b976b4 ["CALL", null, ["callee:00c5c8e0:8"]]
- 00b97430 bytes 88140394
+ 00b976b4 bytes 8b140394
- 00b974a8 ["INT_ADD", "register:40f0:8", ["const:b974a8:8", "const:4:8"]]
- 00b974a8 ["CALL", null, ["callee:00c59380:8"]]
+ 00b9772c ["INT_ADD", "register:40f0:8", ["const:b9772c:8", "const:4:8"]]
+ 00b9772c ["CALL", null, ["callee:00c59380:8"]]
- 00b974a8 bytes 12070394
+ 00b9772c bytes 15070394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-da5b3749a3ae1fcf82a0eecbcea9a41e"></a>

### [`00b97534`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97534.md) → [`00b977b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b977b8.md) _ZNSt6__ndk16vectorIPN11flatbuffers7EnumDefENS_9allocatorIS3_EEE6assignIPS3_EENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_co

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e100.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5e390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e390.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9757c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97534.md#insn-00b9757c) · [`00b975b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97534.md#insn-00b975b8) · [`00b975ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b97/00b97534.md#insn-00b975ec)
- 新版 [`00b97800`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b977b8.md#insn-00b97800) · [`00b9783c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b977b8.md#insn-00b9783c) · [`00b97870`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b97/00b977b8.md#insn-00b97870)

~~~diff
- 00b9757c ["INT_ADD", "register:40f0:8", ["const:b9757c:8", "const:4:8"]]
- 00b9757c ["CALL", null, ["callee:00c591e0:8"]]
+ 00b97800 ["INT_ADD", "register:40f0:8", ["const:b97800:8", "const:4:8"]]
+ 00b97800 ["CALL", null, ["callee:00c591e0:8"]]
- 00b9757c bytes 75060394
+ 00b97800 bytes 78060394
- 00b975b8 ["INT_ADD", "register:40f0:8", ["const:b975b8:8", "const:4:8"]]
- 00b975b8 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b9783c ["INT_ADD", "register:40f0:8", ["const:b9783c:8", "const:4:8"]]
+ 00b9783c ["CALL", null, ["callee:00c5c470:8"]]
- 00b975b8 bytes 0a130394
+ 00b9783c bytes 0d130394
- 00b975ec ["INT_ADD", "register:40f0:8", ["const:b975ec:8", "const:4:8"]]
- 00b975ec ["CALL", null, ["callee:00c59270:8"]]
+ 00b97870 ["INT_ADD", "register:40f0:8", ["const:b97870:8", "const:4:8"]]
+ 00b97870 ["CALL", null, ["callee:00c59270:8"]]
- 00b975ec bytes 7d060394
+ 00b97870 bytes 80060394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b7acfc51393048cf094ee950e0573081"></a>

### [`00b99c98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99c98.md) → [`00b99f1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f1c.md) _ZNSt6__ndk113basic_istreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b99cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99c98.md#insn-00b99cac)
- 新版 [`00b99f30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f1c.md#insn-00b99f30)

~~~diff
- 00b99cac ["INT_ADD", "register:40f0:8", ["const:b99cac:8", "const:4:8"]]
- 00b99cac ["CALL", null, ["callee:00c5e410:8"]]
+ 00b99f30 ["INT_ADD", "register:40f0:8", ["const:b99f30:8", "const:4:8"]]
+ 00b99f30 ["CALL", null, ["callee:00c5e410:8"]]
- 00b99cac bytes 35110394
+ 00b99f30 bytes 38110394
~~~


<a id="compare-442b8a9810955367bbe78a807d3044c8"></a>

### [`00b99cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99cd4.md) → [`00b99f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f58.md) _ZTv0_n24_NSt6__ndk113basic_istreamIcNS_11char_traitsIcEEED0Ev

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c5e180`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e180.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c5e410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e410.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b99cf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b99/00b99cd4.md#insn-00b99cf0)
- 新版 [`00b99f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b99/00b99f58.md#insn-00b99f74)

~~~diff
- 00b99cf0 ["INT_ADD", "register:40f0:8", ["const:b99cf0:8", "const:4:8"]]
- 00b99cf0 ["CALL", null, ["callee:00c5e410:8"]]
+ 00b99f74 ["INT_ADD", "register:40f0:8", ["const:b99f74:8", "const:4:8"]]
+ 00b99f74 ["CALL", null, ["callee:00c5e410:8"]]
- 00b99cf0 bytes 24110394
+ 00b99f74 bytes 27110394
~~~


<a id="compare-749edeab0f41c62075cdc0452dddf2c6"></a>

### [`00b9a154`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a154.md) → [`00b9a3d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a3d8.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE6xsgetnEPcl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9a1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a154.md#insn-00b9a1d4) · [`00b9a1e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a154.md#insn-00b9a1e8)
- 新版 [`00b9a458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a3d8.md#insn-00b9a458) · [`00b9a46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a3d8.md#insn-00b9a46c)

~~~diff
- 00b9a1d4 ["INT_ADD", "register:40f0:8", ["const:b9a1d4:8", "const:4:8"]]
- 00b9a1d4 ["CALL", null, ["callee:00c59330:8"]]
+ 00b9a458 ["INT_ADD", "register:40f0:8", ["const:b9a458:8", "const:4:8"]]
+ 00b9a458 ["CALL", null, ["callee:00c59330:8"]]
- 00b9a1d4 bytes b3fb0294
+ 00b9a458 bytes b6fb0294
- 00b9a1e8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b9a1e8 ["INT_ADD", "register:40f0:8", ["const:b9a1e8:8", "const:4:8"]]
- 00b9a1e8 ["CALLIND", null, ["register:0:8"]]
+ 00b9a46c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b9a46c ["INT_ADD", "register:40f0:8", ["const:b9a46c:8", "const:4:8"]]
+ 00b9a46c ["CALLIND", null, ["register:0:8"]]
- 00b9a1e8 bytes 00013fd6
+ 00b9a46c bytes 00013fd6
~~~


<a id="compare-f6ce16949bdfc4f75caa50a411b5593b"></a>

### [`00b9a26c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a26c.md) → [`00b9a4f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a4f0.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE5uflowEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 0件 
- 新版 呼出元 0件  · 呼出先 0件 

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9a284`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a26c.md#insn-00b9a284)
- 新版 [`00b9a508`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a4f0.md#insn-00b9a508)

~~~diff
- 00b9a284 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b9a284 ["INT_ADD", "register:40f0:8", ["const:b9a284:8", "const:4:8"]]
- 00b9a284 ["CALLIND", null, ["register:0:8"]]
+ 00b9a508 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b9a508 ["INT_ADD", "register:40f0:8", ["const:b9a508:8", "const:4:8"]]
+ 00b9a508 ["CALLIND", null, ["register:0:8"]]
- 00b9a284 bytes 00013fd6
+ 00b9a508 bytes 00013fd6
~~~


<a id="compare-acd226f765db6555292bf03568601ad5"></a>

### [`00b9a31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a31c.md) → [`00b9a5a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a5a0.md) _ZNSt6__ndk115basic_streambufIcNS_11char_traitsIcEEE6xsputnEPKcl

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9a390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a31c.md#insn-00b9a390) · [`00b9a3a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a31c.md#insn-00b9a3a8)
- 新版 [`00b9a614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a5a0.md#insn-00b9a614) · [`00b9a62c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a5a0.md#insn-00b9a62c)

~~~diff
- 00b9a390 ["INT_ADD", "register:40f0:8", ["const:b9a390:8", "const:4:8"]]
- 00b9a390 ["CALL", null, ["callee:00c59330:8"]]
+ 00b9a614 ["INT_ADD", "register:40f0:8", ["const:b9a614:8", "const:4:8"]]
+ 00b9a614 ["CALL", null, ["callee:00c59330:8"]]
- 00b9a390 bytes 44fb0294
+ 00b9a614 bytes 47fb0294
- 00b9a3a8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b9a3a8 ["INT_ADD", "register:40f0:8", ["const:b9a3a8:8", "const:4:8"]]
- 00b9a3a8 ["CALLIND", null, ["register:0:8"]]
+ 00b9a62c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b9a62c ["INT_ADD", "register:40f0:8", ["const:b9a62c:8", "const:4:8"]]
+ 00b9a62c ["CALLIND", null, ["register:0:8"]]
- 00b9a3a8 bytes 00013fd6
+ 00b9a62c bytes 00013fd6
~~~


<a id="compare-d0813802879884c570dd0c96e52e8172"></a>

### [`00b9a3e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a3e4.md) → [`00b9a668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a668.md) _ZNSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE8overflowEi

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c5b980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b980.md) [`00c5cf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5cf10.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c5bc10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc10.md) [`00c5d1a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5d1a0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9a494`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a3e4.md#insn-00b9a494) · [`00b9a510`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a3e4.md#insn-00b9a510)
- 新版 [`00b9a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a668.md#insn-00b9a718) · [`00b9a794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a668.md#insn-00b9a794)

~~~diff
- 00b9a494 ["INT_ADD", "register:40f0:8", ["const:b9a494:8", "const:4:8"]]
- 00b9a494 ["CALL", null, ["callee:00c5bc10:8"]]
+ 00b9a718 ["INT_ADD", "register:40f0:8", ["const:b9a718:8", "const:4:8"]]
+ 00b9a718 ["CALL", null, ["callee:00c5bc10:8"]]
- 00b9a494 bytes 3b050394
+ 00b9a718 bytes 3e050394
- 00b9a510 ["INT_ADD", "register:40f0:8", ["const:b9a510:8", "const:4:8"]]
- 00b9a510 ["CALL", null, ["callee:00c5d1a0:8"]]
+ 00b9a794 ["INT_ADD", "register:40f0:8", ["const:b9a794:8", "const:4:8"]]
+ 00b9a794 ["CALL", null, ["callee:00c5d1a0:8"]]
- 00b9a510 bytes 800a0394
+ 00b9a794 bytes 830a0394
~~~


<a id="compare-599c7af4d4485404bb2ddfe427a5f448"></a>

### [`00b9a680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a680.md) → [`00b9a904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a904.md) _ZNSt6__ndk113basic_ostreamIcNS_11char_traitsIcEEE5flushEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00c59f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f90.md) · 呼出先 3件 [`00c59340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59340.md) [`00c59f90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59f90.md) [`00c5e190`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e190.md)
- 新版 呼出元 1件 [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md) · 呼出先 3件 [`00c595d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c595d0.md) [`00c5a220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5a/00c5a220.md) [`00c5e420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9a6b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a680.md#insn-00b9a6b8) · [`00b9a6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a680.md#insn-00b9a6d4) · [`00b9a6f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a680.md#insn-00b9a6f4)
- 新版 [`00b9a93c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a904.md#insn-00b9a93c) · [`00b9a958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a904.md#insn-00b9a958) · [`00b9a978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a904.md#insn-00b9a978)

~~~diff
- 00b9a6b8 ["INT_ADD", "register:40f0:8", ["const:b9a6b8:8", "const:4:8"]]
- 00b9a6b8 ["CALL", null, ["callee:00c5a220:8"]]
+ 00b9a93c ["INT_ADD", "register:40f0:8", ["const:b9a93c:8", "const:4:8"]]
+ 00b9a93c ["CALL", null, ["callee:00c5a220:8"]]
- 00b9a6b8 bytes 36fe0294
+ 00b9a93c bytes 39fe0294
- 00b9a6d4 ["COPY", "register:0:8", ["register:4040:8"]]
- 00b9a6d4 ["INT_ADD", "register:40f0:8", ["const:b9a6d4:8", "const:4:8"]]
- 00b9a6d4 ["CALLIND", null, ["register:0:8"]]
+ 00b9a958 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00b9a958 ["INT_ADD", "register:40f0:8", ["const:b9a958:8", "const:4:8"]]
+ 00b9a958 ["CALLIND", null, ["register:0:8"]]
- 00b9a6d4 bytes 00013fd6
+ 00b9a958 bytes 00013fd6
- 00b9a6f4 ["INT_ADD", "register:40f0:8", ["const:b9a6f4:8", "const:4:8"]]
- 00b9a6f4 ["CALL", null, ["callee:00c595d0:8"]]
+ 00b9a978 ["INT_ADD", "register:40f0:8", ["const:b9a978:8", "const:4:8"]]
+ 00b9a978 ["CALL", null, ["callee:00c595d0:8"]]
- 00b9a6f4 bytes 13fb0294
+ 00b9a978 bytes 16fb0294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7d79d2b7a0bffddccc5979afb31ce88"></a>

### [`00b9a770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a770.md) → [`00b9a9f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a9f4.md) _ZNKSt6__ndk115basic_stringbufIcNS_11char_traitsIcEENS_9allocatorIcEEE3strEv

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c59250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59250.md) · 呼出先 2件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c594e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c594e0.md) · 呼出先 2件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9a848`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a770.md#insn-00b9a848) · [`00b9a890`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a770.md#insn-00b9a890) · [`00b9a978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a770.md#insn-00b9a978)
- 新版 [`00b9aacc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a9f4.md#insn-00b9aacc) · [`00b9ab14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a9f4.md#insn-00b9ab14) · [`00b9abfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9a9f4.md#insn-00b9abfc)

~~~diff
- 00b9a848 ["INT_ADD", "register:40f0:8", ["const:b9a848:8", "const:4:8"]]
- 00b9a848 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b9aacc ["INT_ADD", "register:40f0:8", ["const:b9aacc:8", "const:4:8"]]
+ 00b9aacc ["CALL", null, ["callee:00c591c0:8"]]
- 00b9a848 bytes baf90294
+ 00b9aacc bytes bdf90294
- 00b9a890 ["INT_ADD", "register:40f0:8", ["const:b9a890:8", "const:4:8"]]
- 00b9a890 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b9ab14 ["INT_ADD", "register:40f0:8", ["const:b9ab14:8", "const:4:8"]]
+ 00b9ab14 ["CALL", null, ["callee:00c591c0:8"]]
- 00b9a890 bytes a8f90294
+ 00b9ab14 bytes abf90294
- 00b9a978 ["INT_ADD", "register:40f0:8", ["const:b9a978:8", "const:4:8"]]
- 00b9a978 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b9abfc ["INT_ADD", "register:40f0:8", ["const:b9abfc:8", "const:4:8"]]
+ 00b9abfc ["CALL", null, ["callee:00c5c470:8"]]
- 00b9a978 bytes 1a060394
+ 00b9abfc bytes 1d060394
~~~


<a id="compare-dd0aa13e252850c7082e24f5e0a56094"></a>

### [`00b9a97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a97c.md) → [`00b9ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md) FUN_00b9ac00

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00b8b490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b490.md) [`00b8b5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b8b/00b8b5c8.md) [`00b9c78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c78c.md) [`00bb1104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00bb1/00bb1104.md) · 呼出先 4件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 4件 [`00b8b714`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b714.md) [`00b8b84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b8b/00b8b84c.md) [`00b9ca10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ca10.md) [`00bb1388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00bb1/00bb1388.md) · 呼出先 4件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9a9fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a97c.md#insn-00b9a9fc) · [`00b9aa08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a97c.md#insn-00b9aa08) · [`00b9aa38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a97c.md#insn-00b9aa38)
- 新版 [`00b9ac80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md#insn-00b9ac80) · [`00b9ac8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md#insn-00b9ac8c) · [`00b9acbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md#insn-00b9acbc)

~~~diff
- 00b9a9fc ["INT_ADD", "register:40f0:8", ["const:b9a9fc:8", "const:4:8"]]
- 00b9a9fc ["CALL", null, ["callee:00c5c470:8"]]
+ 00b9ac80 ["INT_ADD", "register:40f0:8", ["const:b9ac80:8", "const:4:8"]]
+ 00b9ac80 ["CALL", null, ["callee:00c5c470:8"]]
- 00b9a9fc bytes f9050394
+ 00b9ac80 bytes fc050394
- 00b9aa08 ["INT_ADD", "register:40f0:8", ["const:b9aa08:8", "const:4:8"]]
- 00b9aa08 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b9ac8c ["INT_ADD", "register:40f0:8", ["const:b9ac8c:8", "const:4:8"]]
+ 00b9ac8c ["CALL", null, ["callee:00c591c0:8"]]
- 00b9aa08 bytes 4af90294
+ 00b9ac8c bytes 4df90294
- 00b9aa38 ["INT_ADD", "register:40f0:8", ["const:b9aa38:8", "const:4:8"]]
- 00b9aa38 ["CALL", null, ["callee:00c59330:8"]]
+ 00b9acbc ["INT_ADD", "register:40f0:8", ["const:b9acbc:8", "const:4:8"]]
+ 00b9acbc ["CALL", null, ["callee:00c59330:8"]]
- 00b9aa38 bytes 9af90294
+ 00b9acbc bytes 9df90294
~~~


<a id="compare-1ab32b6b03cdf18381941068ed69e20a"></a>

### [`00b9b594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b594.md) → [`00b9b818`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9b818.md) _ZNSt6__ndk17__sort3IRZN11flexbuffers7Builder6EndMapEmEUlRKZNS2_6EndMapEmE8TwoValueS5_E_PS3_EEjT0_S9_S9_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e130.md) · 呼出先 1件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md)
- 新版 呼出元 1件 [`00c5e3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3c0.md) · 呼出先 1件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9b5d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b594.md#insn-00b9b5d8) · [`00b9b604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b594.md#insn-00b9b604) · [`00b9b678`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b594.md#insn-00b9b678)
- 新版 [`00b9b85c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9b818.md#insn-00b9b85c) · [`00b9b888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9b818.md#insn-00b9b888) · [`00b9b8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9b818.md#insn-00b9b8fc)

~~~diff
- 00b9b5d8 ["INT_ADD", "register:40f0:8", ["const:b9b5d8:8", "const:4:8"]]
- 00b9b5d8 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b9b85c ["INT_ADD", "register:40f0:8", ["const:b9b85c:8", "const:4:8"]]
+ 00b9b85c ["CALL", null, ["callee:00c5cb80:8"]]
- 00b9b5d8 bytes c6040394
+ 00b9b85c bytes c9040394
- 00b9b604 ["INT_ADD", "register:40f0:8", ["const:b9b604:8", "const:4:8"]]
- 00b9b604 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b9b888 ["INT_ADD", "register:40f0:8", ["const:b9b888:8", "const:4:8"]]
+ 00b9b888 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b9b604 bytes bb040394
+ 00b9b888 bytes be040394
- 00b9b678 ["INT_ADD", "register:40f0:8", ["const:b9b678:8", "const:4:8"]]
- 00b9b678 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b9b8fc ["INT_ADD", "register:40f0:8", ["const:b9b8fc:8", "const:4:8"]]
+ 00b9b8fc ["CALL", null, ["callee:00c5cb80:8"]]
- 00b9b678 bytes 9e040394
+ 00b9b8fc bytes a1040394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d20d4379ae9380ed2e5991bbe436b354"></a>

### [`00b9b74c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b74c.md) → [`00b9b9d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9b9d0.md) _ZNSt6__ndk17__sort4IRZN11flexbuffers7Builder6EndMapEmEUlRKZNS2_6EndMapEmE8TwoValueS5_E_PS3_EEjT0_S9_S9_S9_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e170.md) · 呼出先 2件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md) [`00c5e130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e130.md)
- 新版 呼出元 1件 [`00c5e400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e400.md) · 呼出先 2件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md) [`00c5e3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9b780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b74c.md#insn-00b9b780) · [`00b9b7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b74c.md#insn-00b9b7a4) · [`00b9b7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b74c.md#insn-00b9b7f8)
- 新版 [`00b9ba04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9b9d0.md#insn-00b9ba04) · [`00b9ba28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9b9d0.md#insn-00b9ba28) · [`00b9ba7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9b9d0.md#insn-00b9ba7c)

~~~diff
- 00b9b780 ["INT_ADD", "register:40f0:8", ["const:b9b780:8", "const:4:8"]]
- 00b9b780 ["CALL", null, ["callee:00c5e3c0:8"]]
+ 00b9ba04 ["INT_ADD", "register:40f0:8", ["const:b9ba04:8", "const:4:8"]]
+ 00b9ba04 ["CALL", null, ["callee:00c5e3c0:8"]]
- 00b9b780 bytes 6c0a0394
+ 00b9ba04 bytes 6f0a0394
- 00b9b7a4 ["INT_ADD", "register:40f0:8", ["const:b9b7a4:8", "const:4:8"]]
- 00b9b7a4 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b9ba28 ["INT_ADD", "register:40f0:8", ["const:b9ba28:8", "const:4:8"]]
+ 00b9ba28 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b9b7a4 bytes 53040394
+ 00b9ba28 bytes 56040394
- 00b9b7f8 ["INT_ADD", "register:40f0:8", ["const:b9b7f8:8", "const:4:8"]]
- 00b9b7f8 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b9ba7c ["INT_ADD", "register:40f0:8", ["const:b9ba7c:8", "const:4:8"]]
+ 00b9ba7c ["CALL", null, ["callee:00c5cb80:8"]]
- 00b9b7f8 bytes 3e040394
+ 00b9ba7c bytes 41040394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ddac650d0189c5a0da92b66f3f6c6fec"></a>

### [`00b9b8a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b8a8.md) → [`00b9bb2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bb2c.md) FUN_00b9bb2c

採用 · 移動量 `+0x284` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`00b9afb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9afb4.md) [`00b9bb88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9bb88.md) · 呼出先 2件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md) [`00c5e170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e170.md)
- 新版 呼出元 2件 [`00b9b238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9b238.md) [`00b9be0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9be0c.md) · 呼出先 2件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md) [`00c5e400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e400.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9b8e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b8a8.md#insn-00b9b8e4) · [`00b9b908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b8a8.md#insn-00b9b908) · [`00b9b95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9b8a8.md#insn-00b9b95c)
- 新版 [`00b9bb68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bb2c.md#insn-00b9bb68) · [`00b9bb8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bb2c.md#insn-00b9bb8c) · [`00b9bbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bb2c.md#insn-00b9bbe0)

~~~diff
- 00b9b8e4 ["INT_ADD", "register:40f0:8", ["const:b9b8e4:8", "const:4:8"]]
- 00b9b8e4 ["CALL", null, ["callee:00c5e400:8"]]
+ 00b9bb68 ["INT_ADD", "register:40f0:8", ["const:b9bb68:8", "const:4:8"]]
+ 00b9bb68 ["CALL", null, ["callee:00c5e400:8"]]
- 00b9b8e4 bytes 230a0394
+ 00b9bb68 bytes 260a0394
- 00b9b908 ["INT_ADD", "register:40f0:8", ["const:b9b908:8", "const:4:8"]]
- 00b9b908 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b9bb8c ["INT_ADD", "register:40f0:8", ["const:b9bb8c:8", "const:4:8"]]
+ 00b9bb8c ["CALL", null, ["callee:00c5cb80:8"]]
- 00b9b908 bytes fa030394
+ 00b9bb8c bytes fd030394
- 00b9b95c ["INT_ADD", "register:40f0:8", ["const:b9b95c:8", "const:4:8"]]
- 00b9b95c ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b9bbe0 ["INT_ADD", "register:40f0:8", ["const:b9bbe0:8", "const:4:8"]]
+ 00b9bbe0 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b9b95c bytes e5030394
+ 00b9bbe0 bytes e8030394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b64e487f9bbd9b22293e9eabe7329da3"></a>

### [`00b9ba64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9ba64.md) → [`00b9bce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bce8.md) _ZNSt6__ndk118__insertion_sort_3IRZN11flexbuffers7Builder6EndMapEmEUlRKZNS2_6EndMapEmE8TwoValueS5_E_PS3_EEvT0_S9_T_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5dcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5dcb0.md) · 呼出先 2件 [`00c5c8f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c8f0.md) [`00c5e130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e130.md)
- 新版 呼出元 1件 [`00c5df40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5df40.md) · 呼出先 2件 [`00c5cb80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5cb80.md) [`00c5e3c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9ba9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9ba64.md#insn-00b9ba9c) · [`00b9baec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9ba64.md#insn-00b9baec) · [`00b9bb30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9ba64.md#insn-00b9bb30)
- 新版 [`00b9bd20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bce8.md#insn-00b9bd20) · [`00b9bd70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bce8.md#insn-00b9bd70) · [`00b9bdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9b/00b9bce8.md#insn-00b9bdb4)

~~~diff
- 00b9ba9c ["INT_ADD", "register:40f0:8", ["const:b9ba9c:8", "const:4:8"]]
- 00b9ba9c ["CALL", null, ["callee:00c5e3c0:8"]]
+ 00b9bd20 ["INT_ADD", "register:40f0:8", ["const:b9bd20:8", "const:4:8"]]
+ 00b9bd20 ["CALL", null, ["callee:00c5e3c0:8"]]
- 00b9ba9c bytes a5090394
+ 00b9bd20 bytes a8090394
- 00b9baec ["INT_ADD", "register:40f0:8", ["const:b9baec:8", "const:4:8"]]
- 00b9baec ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b9bd70 ["INT_ADD", "register:40f0:8", ["const:b9bd70:8", "const:4:8"]]
+ 00b9bd70 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b9baec bytes 81030394
+ 00b9bd70 bytes 84030394
- 00b9bb30 ["INT_ADD", "register:40f0:8", ["const:b9bb30:8", "const:4:8"]]
- 00b9bb30 ["CALL", null, ["callee:00c5cb80:8"]]
+ 00b9bdb4 ["INT_ADD", "register:40f0:8", ["const:b9bdb4:8", "const:4:8"]]
+ 00b9bdb4 ["CALL", null, ["callee:00c5cb80:8"]]
- 00b9bb30 bytes 70030394
+ 00b9bdb4 bytes 73030394
~~~


<a id="compare-fb40fc0d97b4241ff176f03a60b404d9"></a>

### [`00b9be9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9be9c.md) → [`00b9c120`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c120.md) _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6insertENS_11__wrap_iterIPKhEEmRS5_

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e110.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5e3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3a0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9bf58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9be9c.md#insn-00b9bf58) · [`00b9bff4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9be9c.md#insn-00b9bff4) · [`00b9c018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9b/00b9be9c.md#insn-00b9c018)
- 新版 [`00b9c1dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c120.md#insn-00b9c1dc) · [`00b9c278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c120.md#insn-00b9c278) · [`00b9c29c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c120.md#insn-00b9c29c)

~~~diff
- 00b9bf58 ["INT_ADD", "register:40f0:8", ["const:b9bf58:8", "const:4:8"]]
- 00b9bf58 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b9c1dc ["INT_ADD", "register:40f0:8", ["const:b9c1dc:8", "const:4:8"]]
+ 00b9c1dc ["CALL", null, ["callee:00c591c0:8"]]
- 00b9bf58 bytes f6f30294
+ 00b9c1dc bytes f9f30294
- 00b9bff4 ["INT_ADD", "register:40f0:8", ["const:b9bff4:8", "const:4:8"]]
- 00b9bff4 ["CALL", null, ["callee:00c59330:8"]]
+ 00b9c278 ["INT_ADD", "register:40f0:8", ["const:b9c278:8", "const:4:8"]]
+ 00b9c278 ["CALL", null, ["callee:00c59330:8"]]
- 00b9bff4 bytes 2bf40294
+ 00b9c278 bytes 2ef40294
- 00b9c018 ["INT_ADD", "register:40f0:8", ["const:b9c018:8", "const:4:8"]]
- 00b9c018 ["CALL", null, ["callee:00c59330:8"]]
+ 00b9c29c ["INT_ADD", "register:40f0:8", ["const:b9c29c:8", "const:4:8"]]
+ 00b9c29c ["CALL", null, ["callee:00c59330:8"]]
- 00b9c018 bytes 22f40294
+ 00b9c29c bytes 25f40294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6f45ba2307e8fa1f23367c47da2354fc"></a>

### [`00b9c208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c208.md) → [`00b9c48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c48c.md) _ZNSt6__ndk16vectorIhNS_9allocatorIhEEE6insertIPKhEENS_9enable_ifIXaasr21__is_forward_iteratorIT_EE5valuesr16is_constructibleIhNS_15iterator

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e120.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5e3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3b0.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9c2bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c208.md#insn-00b9c2bc) · [`00b9c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c208.md#insn-00b9c2e0) · [`00b9c390`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c208.md#insn-00b9c390)
- 新版 [`00b9c540`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c48c.md#insn-00b9c540) · [`00b9c564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c48c.md#insn-00b9c564) · [`00b9c614`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c48c.md#insn-00b9c614)

~~~diff
- 00b9c2bc ["INT_ADD", "register:40f0:8", ["const:b9c2bc:8", "const:4:8"]]
- 00b9c2bc ["CALL", null, ["callee:00c59330:8"]]
+ 00b9c540 ["INT_ADD", "register:40f0:8", ["const:b9c540:8", "const:4:8"]]
+ 00b9c540 ["CALL", null, ["callee:00c59330:8"]]
- 00b9c2bc bytes 79f30294
+ 00b9c540 bytes 7cf30294
- 00b9c2e0 ["INT_ADD", "register:40f0:8", ["const:b9c2e0:8", "const:4:8"]]
- 00b9c2e0 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b9c564 ["INT_ADD", "register:40f0:8", ["const:b9c564:8", "const:4:8"]]
+ 00b9c564 ["CALL", null, ["callee:00c591c0:8"]]
- 00b9c2e0 bytes 14f30294
+ 00b9c564 bytes 17f30294
- 00b9c390 ["INT_ADD", "register:40f0:8", ["const:b9c390:8", "const:4:8"]]
- 00b9c390 ["CALL", null, ["callee:00c59330:8"]]
+ 00b9c614 ["INT_ADD", "register:40f0:8", ["const:b9c614:8", "const:4:8"]]
+ 00b9c614 ["CALL", null, ["callee:00c59330:8"]]
- 00b9c390 bytes 44f30294
+ 00b9c614 bytes 47f30294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-eaf0ddbe87b6998b9c0020fdd7e3be72"></a>

### [`00b9c4d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c4d8.md) → [`00b9c75c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c75c.md) _ZNSt6__ndk16vectorIN11flexbuffers7Builder5ValueENS_9allocatorIS3_EEE8__appendEm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5e0b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e0b0.md) · 呼出先 5件 [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md) [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md) [`00c5c1e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c1e0.md)
- 新版 呼出元 1件 [`00c5e340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e340.md) · 呼出先 5件 [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md) [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md) [`00c5c470`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c470.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9c548`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c4d8.md#insn-00b9c548) · [`00b9c584`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c4d8.md#insn-00b9c584) · [`00b9c5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c4d8.md#insn-00b9c5a0)
- 新版 [`00b9c7cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c75c.md#insn-00b9c7cc) · [`00b9c808`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c75c.md#insn-00b9c808) · [`00b9c824`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c75c.md#insn-00b9c824)

~~~diff
- 00b9c548 ["INT_ADD", "register:40f0:8", ["const:b9c548:8", "const:4:8"]]
- 00b9c548 ["CALL", null, ["callee:00c5c470:8"]]
+ 00b9c7cc ["INT_ADD", "register:40f0:8", ["const:b9c7cc:8", "const:4:8"]]
+ 00b9c7cc ["CALL", null, ["callee:00c5c470:8"]]
- 00b9c548 bytes 26ff0294
+ 00b9c7cc bytes 29ff0294
- 00b9c584 ["INT_ADD", "register:40f0:8", ["const:b9c584:8", "const:4:8"]]
- 00b9c584 ["CALL", null, ["callee:00c591c0:8"]]
+ 00b9c808 ["INT_ADD", "register:40f0:8", ["const:b9c808:8", "const:4:8"]]
+ 00b9c808 ["CALL", null, ["callee:00c591c0:8"]]
- 00b9c584 bytes 6bf20294
+ 00b9c808 bytes 6ef20294
- 00b9c5a0 ["INT_ADD", "register:40f0:8", ["const:b9c5a0:8", "const:4:8"]]
- 00b9c5a0 ["CALL", null, ["callee:00c593c0:8"]]
+ 00b9c824 ["INT_ADD", "register:40f0:8", ["const:b9c824:8", "const:4:8"]]
+ 00b9c824 ["CALL", null, ["callee:00c593c0:8"]]
- 00b9c5a0 bytes e4f20294
+ 00b9c824 bytes e7f20294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-713fa3c4921461a739dc1f2080732710"></a>

### [`00b9c604`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c604.md) → [`00b9c888`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c888.md) _ZN11flexbuffers7Builder6StringEPKcm

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d990.md) · 呼出先 5件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c590f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590f0.md) [`00c5c700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5c/00c5c700.md) [`00c5d940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d940.md) [`00c5e060`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e060.md)
- 新版 呼出元 1件 [`00c5dc20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dc20.md) · 呼出先 5件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c59380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59380.md) [`00c5c990`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5c/00c5c990.md) [`00c5dbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dbd0.md) [`00c5e2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e2f0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9c644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c604.md#insn-00b9c644) · [`00b9c6ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c604.md#insn-00b9c6ac) · [`00b9c6ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c604.md#insn-00b9c6ec)
- 新版 [`00b9c8c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c888.md#insn-00b9c8c8) · [`00b9c930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c888.md#insn-00b9c930) · [`00b9c970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9c888.md#insn-00b9c970)

~~~diff
- 00b9c644 ["INT_ADD", "register:40f0:8", ["const:b9c644:8", "const:4:8"]]
- 00b9c644 ["CALL", null, ["callee:00c5dbd0:8"]]
+ 00b9c8c8 ["INT_ADD", "register:40f0:8", ["const:b9c8c8:8", "const:4:8"]]
+ 00b9c8c8 ["CALL", null, ["callee:00c5dbd0:8"]]
- 00b9c644 bytes bf040394
+ 00b9c8c8 bytes c2040394
- 00b9c6ac ["INT_ADD", "register:40f0:8", ["const:b9c6ac:8", "const:4:8"]]
- 00b9c6ac ["CALL", null, ["callee:00c59380:8"]]
+ 00b9c930 ["INT_ADD", "register:40f0:8", ["const:b9c930:8", "const:4:8"]]
+ 00b9c930 ["CALL", null, ["callee:00c59380:8"]]
- 00b9c6ac bytes 91f20294
+ 00b9c930 bytes 94f20294
- 00b9c6ec ["INT_ADD", "register:40f0:8", ["const:b9c6ec:8", "const:4:8"]]
- 00b9c6ec ["CALL", null, ["callee:00c59380:8"]]
+ 00b9c970 ["INT_ADD", "register:40f0:8", ["const:b9c970:8", "const:4:8"]]
+ 00b9c970 ["CALL", null, ["callee:00c59380:8"]]
- 00b9c6ec bytes 81f20294
+ 00b9c970 bytes 84f20294
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82b50d2e5d7df0285a11af4245de772c"></a>

### [`00b9c78c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c78c.md) → [`00b9ca10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ca10.md) _ZN11flexbuffers7Builder10CreateBlobEPKvmmNS_4TypeE

採用 · 移動量 `+0x284` · 根拠 `symbol` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00c5d940`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5d/00c5d940.md) · 呼出先 4件 [`00b9a97c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9a/00b9a97c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md) [`00c5e110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e110.md) [`00c5e120`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5e/00c5e120.md)
- 新版 呼出元 1件 [`00c5dbd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5d/00c5dbd0.md) · 呼出先 4件 [`00b9ac00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9a/00b9ac00.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md) [`00c5e3a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3a0.md) [`00c5e3b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5e/00c5e3b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00b9c824`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c78c.md#insn-00b9c824) · [`00b9c83c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c78c.md#insn-00b9c83c) · [`00b9c858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b9c/00b9c78c.md#insn-00b9c858)
- 新版 [`00b9caa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ca10.md#insn-00b9caa8) · [`00b9cac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ca10.md#insn-00b9cac0) · [`00b9cadc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b9c/00b9ca10.md#insn-00b9cadc)

~~~diff
- 00b9c824 ["INT_ADD", "register:40f0:8", ["const:b9c824:8", "const:4:8"]]
- 00b9c824 ["CALL", null, ["callee:00c5e3a0:8"]]
+ 00b9caa8 ["INT_ADD", "register:40f0:8", ["const:b9caa8:8", "const:4:8"]]
+ 00b9caa8 ["CALL", null, ["callee:00c5e3a0:8"]]
- 00b9c824 bytes 3b060394
+ 00b9caa8 bytes 3e060394
- 00b9c83c ["INT_ADD", "register:40f0:8", ["const:b9c83c:8", "const:4:8"]]
- 00b9c83c ["CALL", null, ["callee:00c5e3b0:8"]]
+ 00b9cac0 ["INT_ADD", "register:40f0:8", ["const:b9cac0:8", "const:4:8"]]
+ 00b9cac0 ["CALL", null, ["callee:00c5e3b0:8"]]
- 00b9c83c bytes 39060394
+ 00b9cac0 bytes 3c060394
- 00b9c858 ["INT_ADD", "register:40f0:8", ["const:b9c858:8", "const:4:8"]]
- 00b9c858 ["CALL", null, ["callee:00c5e3b0:8"]]
+ 00b9cadc ["INT_ADD", "register:40f0:8", ["const:b9cadc:8", "const:4:8"]]
+ 00b9cadc ["CALL", null, ["callee:00c5e3b0:8"]]
- 00b9c858 bytes 32060394
+ 00b9cadc bytes 35060394
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

