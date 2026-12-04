# v16.0.3 → v16.0.4 · 要調査の変更候補 (30)

[一覧の目次](README.md)

<a id="compare-176ab90a72e352905aaf8289b4a15c63"></a>

### [`009d8a2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d8/009d8a2c.md) → [`009d8d94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d8/009d8d94.md) FUN_009d8d94

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d6cf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d6/009d6cf8.md) · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009de0f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009de/009de0f0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`009d7060`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d7/009d7060.md) · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009de458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de458.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009d8af4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d8/009d8a2c.md#insn-009d8af4) · [`009d8b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d8/009d8a2c.md#insn-009d8b40) · [`009d8b54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d8/009d8a2c.md#insn-009d8b54)
- 新版 [`009d8e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d8/009d8d94.md#insn-009d8e5c) · [`009d8ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d8/009d8d94.md#insn-009d8ea8) · [`009d8ebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d8/009d8d94.md#insn-009d8ebc)

~~~diff
- 009d8af4 ["INT_ADD", "register:40f0:8", ["const:9d8af4:8", "const:4:8"]]
- 009d8af4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009d8e5c ["INT_ADD", "register:40f0:8", ["const:9d8e5c:8", "const:4:8"]]
+ 009d8e5c ["CALL", null, ["callee:00c591c0:8"]]
- 009d8af4 bytes 0f010a94
+ 009d8e5c bytes d9000a94
- 009d8b40 ["INT_ADD", "register:40f0:8", ["const:9d8b40:8", "const:4:8"]]
- 009d8b40 ["CALL", null, ["callee:00c59330:8"]]
+ 009d8ea8 ["INT_ADD", "register:40f0:8", ["const:9d8ea8:8", "const:4:8"]]
+ 009d8ea8 ["CALL", null, ["callee:00c59330:8"]]
- 009d8b40 bytes 58010a94
+ 009d8ea8 bytes 22010a94
- 009d8b54 ["INT_ADD", "register:40f0:8", ["const:9d8b54:8", "const:4:8"]]
- 009d8b54 ["CALL", null, ["callee:00c591e0:8"]]
+ 009d8ebc ["INT_ADD", "register:40f0:8", ["const:9d8ebc:8", "const:4:8"]]
+ 009d8ebc ["CALL", null, ["callee:00c591e0:8"]]
- 009d8b54 bytes ff000a94
+ 009d8ebc bytes c9000a94
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f7c98f60743268f7661c7ca5cb43c4c2"></a>

### [`009da544`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009da/009da544.md) → [`009da8ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009da/009da8ac.md) FUN_009da8ac

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b29fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29fe4.md) · 呼出先 10件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`007f2e74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007f2/007f2e74.md) [`008100e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00810/008100e4.md) [`00810b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00810/00810b88.md)
- 新版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 10件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`007f2fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007f2/007f2fb4.md) [`00810224`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810224.md) [`00810cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810cc8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009da5c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009da/009da544.md#insn-009da5c8) · [`009da620`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009da/009da544.md#insn-009da620) · [`009da638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009da/009da544.md#insn-009da638)
- 新版 [`009da930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009da/009da8ac.md#insn-009da930) · [`009da988`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009da/009da8ac.md#insn-009da988) · [`009da9a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009da/009da8ac.md#insn-009da9a0)

~~~diff
- 009da5c8 ["INT_ADD", "register:40f0:8", ["const:9da5c8:8", "const:4:8"]]
- 009da5c8 ["CALL", null, ["callee:00c591c0:8"]]
+ 009da930 ["INT_ADD", "register:40f0:8", ["const:9da930:8", "const:4:8"]]
+ 009da930 ["CALL", null, ["callee:00c591c0:8"]]
- 009da5c8 bytes 5afa0994
+ 009da930 bytes 24fa0994
- 009da620 ["INT_ADD", "register:40f0:8", ["const:9da620:8", "const:4:8"]]
- 009da620 ["CALL", null, ["callee:0043bf14:8"]]
+ 009da988 ["INT_ADD", "register:40f0:8", ["const:9da988:8", "const:4:8"]]
+ 009da988 ["CALL", null, ["callee:0043bf14:8"]]
- 009da620 bytes 3986e997
+ 009da988 bytes 6385e997
- 009da638 ["INT_ADD", "register:40f0:8", ["const:9da638:8", "const:4:8"]]
- 009da638 ["CALL", null, ["callee:00810224:8"]]
+ 009da9a0 ["INT_ADD", "register:40f0:8", ["const:9da9a0:8", "const:4:8"]]
+ 009da9a0 ["CALL", null, ["callee:00810224:8"]]
- 009da638 bytes abd6f897
+ 009da9a0 bytes 21d6f897
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-580c37141da46cabc86f42cbd4ea6c55"></a>

### [`009dcd58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcd58.md) → [`009dd0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd0c0.md) FUN_009dd0c0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 2件 [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) [`00470414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470414.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 2件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dcda8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcd58.md#insn-009dcda8)
- 新版 [`009dd110`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd0c0.md#insn-009dd110)

~~~diff
- 009dcda8 ["INT_ADD", "register:40f0:8", ["const:9dcda8:8", "const:4:8"]]
- 009dcda8 ["CALL", null, ["callee:00470424:8"]]
+ 009dd110 ["INT_ADD", "register:40f0:8", ["const:9dd110:8", "const:4:8"]]
+ 009dd110 ["CALL", null, ["callee:00470424:8"]]
- 009dcda8 bytes 9b4dea97
+ 009dd110 bytes c54cea97
~~~


<a id="compare-6bec109e356da71ea49fbeee8847ac36"></a>

### [`009dcdd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcdd0.md) → [`009dd138`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd138.md) FUN_009dd138

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 2件 [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) [`00470414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470414.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 2件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dce20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcdd0.md#insn-009dce20)
- 新版 [`009dd188`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd138.md#insn-009dd188)

~~~diff
- 009dce20 ["INT_ADD", "register:40f0:8", ["const:9dce20:8", "const:4:8"]]
- 009dce20 ["CALL", null, ["callee:00470424:8"]]
+ 009dd188 ["INT_ADD", "register:40f0:8", ["const:9dd188:8", "const:4:8"]]
+ 009dd188 ["CALL", null, ["callee:00470424:8"]]
- 009dce20 bytes 7d4dea97
+ 009dd188 bytes a74cea97
~~~


<a id="compare-532659c38b9d64fe711b4e508c53b9f4"></a>

### [`009dce48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dce48.md) → [`009dd1b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd1b0.md) FUN_009dd1b0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 2件 [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) [`00470414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470414.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 2件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dce98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dce48.md#insn-009dce98)
- 新版 [`009dd200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd1b0.md#insn-009dd200)

~~~diff
- 009dce98 ["INT_ADD", "register:40f0:8", ["const:9dce98:8", "const:4:8"]]
- 009dce98 ["CALL", null, ["callee:00470424:8"]]
+ 009dd200 ["INT_ADD", "register:40f0:8", ["const:9dd200:8", "const:4:8"]]
+ 009dd200 ["CALL", null, ["callee:00470424:8"]]
- 009dce98 bytes 5f4dea97
+ 009dd200 bytes 894cea97
~~~


<a id="compare-d258fd73a52607b132e3b2edfaa87fb2"></a>

### [`009dcec0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcec0.md) → [`009dd228`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd228.md) FUN_009dd228

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 2件 [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) [`00470414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470414.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 2件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dcf10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcec0.md#insn-009dcf10)
- 新版 [`009dd278`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd228.md#insn-009dd278)

~~~diff
- 009dcf10 ["INT_ADD", "register:40f0:8", ["const:9dcf10:8", "const:4:8"]]
- 009dcf10 ["CALL", null, ["callee:00470424:8"]]
+ 009dd278 ["INT_ADD", "register:40f0:8", ["const:9dd278:8", "const:4:8"]]
+ 009dd278 ["CALL", null, ["callee:00470424:8"]]
- 009dcf10 bytes 414dea97
+ 009dd278 bytes 6b4cea97
~~~


<a id="compare-da3231df840f45cbbadf1f4ccbe9d588"></a>

### [`009dcf38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcf38.md) → [`009dd2a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd2a0.md) FUN_009dd2a0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 2件 [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) [`00470414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470414.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 2件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dcf88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcf38.md#insn-009dcf88)
- 新版 [`009dd2f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd2a0.md#insn-009dd2f0)

~~~diff
- 009dcf88 ["INT_ADD", "register:40f0:8", ["const:9dcf88:8", "const:4:8"]]
- 009dcf88 ["CALL", null, ["callee:00470424:8"]]
+ 009dd2f0 ["INT_ADD", "register:40f0:8", ["const:9dd2f0:8", "const:4:8"]]
+ 009dd2f0 ["CALL", null, ["callee:00470424:8"]]
- 009dcf88 bytes 234dea97
+ 009dd2f0 bytes 4d4cea97
~~~


<a id="compare-405c319a19215169b8513e710623a2bc"></a>

### [`009dcfb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcfb0.md) → [`009dd318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd318.md) FUN_009dd318

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 2件 [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) [`00470414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470414.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 2件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dd000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dc/009dcfb0.md#insn-009dd000)
- 新版 [`009dd368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd318.md#insn-009dd368)

~~~diff
- 009dd000 ["INT_ADD", "register:40f0:8", ["const:9dd000:8", "const:4:8"]]
- 009dd000 ["CALL", null, ["callee:00470424:8"]]
+ 009dd368 ["INT_ADD", "register:40f0:8", ["const:9dd368:8", "const:4:8"]]
+ 009dd368 ["CALL", null, ["callee:00470424:8"]]
- 009dd000 bytes 054dea97
+ 009dd368 bytes 2f4cea97
~~~


<a id="compare-2458a1d1973e7124e9e5e4b6d827d0f9"></a>

### [`009dd028`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009dd028.md) → [`009dd390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd390.md) FUN_009dd390

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007082e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00708/007082e8.md) · 呼出先 2件 [`0046c0b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046c/0046c0b4.md) [`00470414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470414.md)
- 新版 呼出元 1件 [`007082f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00708/007082f4.md) · 呼出先 2件 [`0046c0c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046c/0046c0c4.md) [`00470424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470424.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dd078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009dd028.md#insn-009dd078)
- 新版 [`009dd3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009dd/009dd390.md#insn-009dd3e0)

~~~diff
- 009dd078 ["INT_ADD", "register:40f0:8", ["const:9dd078:8", "const:4:8"]]
- 009dd078 ["CALL", null, ["callee:00470424:8"]]
+ 009dd3e0 ["INT_ADD", "register:40f0:8", ["const:9dd3e0:8", "const:4:8"]]
+ 009dd3e0 ["CALL", null, ["callee:00470424:8"]]
- 009dd078 bytes e74cea97
+ 009dd3e0 bytes 114cea97
~~~


<a id="compare-efd3c92921e2db213297721c9e77785d"></a>

### [`009dde40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009dde40.md) → [`009de1a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de1a8.md) FUN_009de1a8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 80件 [`005fac14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fa/005fac14.md) [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0060ef40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060ef40.md) [`006107ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00610/006107ac.md) [`006126d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/006126d4.md) · 呼出先 2件 [`0085c2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2a8.md) [`0085c2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2b0.md)
- 新版 呼出元 80件 [`005fac24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fa/005fac24.md) [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0060ef50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060ef50.md) [`006107bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00610/006107bc.md) [`006126e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/006126e4.md) · 呼出先 2件 [`0085c400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c400.md) [`0085c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c408.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dde68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009dde40.md#insn-009dde68) · [`009dde7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009dde40.md#insn-009dde7c) · [`009dde8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009dde40.md#insn-009dde8c)
- 新版 [`009de1d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de1a8.md#insn-009de1d0) · [`009de1e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de1a8.md#insn-009de1e4) · [`009de1f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de1a8.md#insn-009de1f4)

~~~diff
- 009dde68 ["INT_ADD", "register:40f0:8", ["const:9dde68:8", "const:4:8"]]
- 009dde68 ["CALL", null, ["callee:0085c400:8"]]
+ 009de1d0 ["INT_ADD", "register:40f0:8", ["const:9de1d0:8", "const:4:8"]]
+ 009de1d0 ["CALL", null, ["callee:0085c400:8"]]
- 009dde68 bytes 10f9f997
+ 009de1d0 bytes 8cf8f997
- 009dde7c ["INT_ADD", "register:40f0:8", ["const:9dde7c:8", "const:4:8"]]
- 009dde7c ["CALL", null, ["callee:0085c400:8"]]
+ 009de1e4 ["INT_ADD", "register:40f0:8", ["const:9de1e4:8", "const:4:8"]]
+ 009de1e4 ["CALL", null, ["callee:0085c400:8"]]
- 009dde7c bytes 0bf9f997
+ 009de1e4 bytes 87f8f997
- 009dde8c ["INT_ADD", "register:40f0:8", ["const:9dde8c:8", "const:4:8"]]
- 009dde8c ["CALL", null, ["callee:0085c408:8"]]
+ 009de1f4 ["INT_ADD", "register:40f0:8", ["const:9de1f4:8", "const:4:8"]]
+ 009de1f4 ["CALL", null, ["callee:0085c408:8"]]
- 009dde8c bytes 09f9f997
+ 009de1f4 bytes 85f8f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-45a8d8f9a752cf8318fac5d20543b164"></a>

### [`009ddecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009ddecc.md) → [`009de234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de234.md) FUN_009de234

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 21件 [`0063b0a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063b/0063b0a4.md) [`0063b93c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063b/0063b93c.md) [`0063c088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0063c/0063c088.md) [`0064f0a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0064f/0064f0a8.md) [`006c1340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006c1/006c1340.md) · 呼出先 4件 [`0085c2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2a8.md) [`0085c2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2b0.md) [`0085c2b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2b8.md) [`0085c2c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2c0.md)
- 新版 呼出元 21件 [`0063b0b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063b/0063b0b4.md) [`0063b94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063b/0063b94c.md) [`0063c098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0063c/0063c098.md) [`0064f0b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0064f/0064f0b8.md) [`006c134c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006c1/006c134c.md) · 呼出先 4件 [`0085c400`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c400.md) [`0085c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c408.md) [`0085c410`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c410.md) [`0085c418`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c418.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ddef4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009ddecc.md#insn-009ddef4) · [`009ddf08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009ddecc.md#insn-009ddf08) · [`009ddf18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009ddecc.md#insn-009ddf18)
- 新版 [`009de25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de234.md#insn-009de25c) · [`009de270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de234.md#insn-009de270) · [`009de280`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de234.md#insn-009de280)

~~~diff
- 009ddef4 ["INT_ADD", "register:40f0:8", ["const:9ddef4:8", "const:4:8"]]
- 009ddef4 ["CALL", null, ["callee:0085c400:8"]]
+ 009de25c ["INT_ADD", "register:40f0:8", ["const:9de25c:8", "const:4:8"]]
+ 009de25c ["CALL", null, ["callee:0085c400:8"]]
- 009ddef4 bytes edf8f997
+ 009de25c bytes 69f8f997
- 009ddf08 ["INT_ADD", "register:40f0:8", ["const:9ddf08:8", "const:4:8"]]
- 009ddf08 ["CALL", null, ["callee:0085c400:8"]]
+ 009de270 ["INT_ADD", "register:40f0:8", ["const:9de270:8", "const:4:8"]]
+ 009de270 ["CALL", null, ["callee:0085c400:8"]]
- 009ddf08 bytes e8f8f997
+ 009de270 bytes 64f8f997
- 009ddf18 ["INT_ADD", "register:40f0:8", ["const:9ddf18:8", "const:4:8"]]
- 009ddf18 ["CALL", null, ["callee:0085c408:8"]]
+ 009de280 ["INT_ADD", "register:40f0:8", ["const:9de280:8", "const:4:8"]]
+ 009de280 ["CALL", null, ["callee:0085c408:8"]]
- 009ddf18 bytes e6f8f997
+ 009de280 bytes 62f8f997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9aeb7ce9485c32c99c221c5cbce07fb8"></a>

### [`009df0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df0e8.md) → [`009df450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df450.md) FUN_009df450

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) [`009df670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df670.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 3件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) [`009df9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df9d8.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009df17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df0e8.md#insn-009df17c) · [`009df1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df0e8.md#insn-009df1b8) · [`009df1fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df0e8.md#insn-009df1fc)
- 新版 [`009df4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df450.md#insn-009df4e4) · [`009df520`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df450.md#insn-009df520) · [`009df564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df450.md#insn-009df564)

~~~diff
- 009df17c ["INT_ADD", "register:40f0:8", ["const:9df17c:8", "const:4:8"]]
- 009df17c ["CALL", null, ["callee:00c591c0:8"]]
+ 009df4e4 ["INT_ADD", "register:40f0:8", ["const:9df4e4:8", "const:4:8"]]
+ 009df4e4 ["CALL", null, ["callee:00c591c0:8"]]
- 009df17c bytes 6de70994
+ 009df4e4 bytes 37e70994
- 009df1b8 ["INT_ADD", "register:40f0:8", ["const:9df1b8:8", "const:4:8"]]
- 009df1b8 ["CALL", null, ["callee:0043bf14:8"]]
+ 009df520 ["INT_ADD", "register:40f0:8", ["const:9df520:8", "const:4:8"]]
+ 009df520 ["CALL", null, ["callee:0043bf14:8"]]
- 009df1b8 bytes 5373e997
+ 009df520 bytes 7d72e997
- 009df1fc ["INT_ADD", "register:40f0:8", ["const:9df1fc:8", "const:4:8"]]
- 009df1fc ["CALL", null, ["callee:00c59780:8"]]
+ 009df564 ["INT_ADD", "register:40f0:8", ["const:9df564:8", "const:4:8"]]
+ 009df564 ["CALL", null, ["callee:00c59780:8"]]
- 009df1fc bytes bde80994
+ 009df564 bytes 87e80994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-00b327cd8160421c06874935290d1661"></a>

### [`009df670`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df670.md) → [`009df9d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df9d8.md) FUN_009df9d8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007de320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007de/007de320.md) · 呼出先 4件 [`00803b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803b14.md) [`00803c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803c64.md) [`009df0e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df0e8.md) [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 1件 [`007de460`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007de/007de460.md) · 呼出先 4件 [`00803c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803c54.md) [`00803da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803da4.md) [`009df450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df450.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009df688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df670.md#insn-009df688) · [`009df690`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df670.md#insn-009df690) · [`009df6a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df670.md#insn-009df6a4)
- 新版 [`009df9f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df9d8.md#insn-009df9f0) · [`009df9f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df9d8.md#insn-009df9f8) · [`009dfa0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009df9d8.md#insn-009dfa0c)

~~~diff
- 009df688 ["INT_ADD", "register:40f0:8", ["const:9df688:8", "const:4:8"]]
- 009df688 ["CALL", null, ["callee:00803c54:8"]]
+ 009df9f0 ["INT_ADD", "register:40f0:8", ["const:9df9f0:8", "const:4:8"]]
+ 009df9f0 ["CALL", null, ["callee:00803c54:8"]]
- 009df688 bytes 2391f897
+ 009df9f0 bytes 9990f897
- 009df690 ["INT_ADD", "register:40f0:8", ["const:9df690:8", "const:4:8"]]
- 009df690 ["CALL", null, ["callee:00803da4:8"]]
+ 009df9f8 ["INT_ADD", "register:40f0:8", ["const:9df9f8:8", "const:4:8"]]
+ 009df9f8 ["CALL", null, ["callee:00803da4:8"]]
- 009df690 bytes 7591f897
+ 009df9f8 bytes eb90f897
- 009df6a4 ["INT_ADD", "register:40f0:8", ["const:9df6a4:8", "const:4:8"]]
- 009df6a4 ["CALL", null, ["callee:009df450:8"]]
+ 009dfa0c ["INT_ADD", "register:40f0:8", ["const:9dfa0c:8", "const:4:8"]]
+ 009dfa0c ["CALL", null, ["callee:009df450:8"]]
- 009df6a4 bytes 91feff97
+ 009dfa0c bytes 91feff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9a01fc8a04b47e66dfd729b65b0bdc6"></a>

### [`009df6f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df6f8.md) → [`009dfa60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfa60.md) FUN_009dfa60

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`006bc0a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bc/006bc0a0.md) [`006bf164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006bf/006bf164.md) · 呼出先 3件 [`005e8588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005e8/005e8588.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`006bc0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bc/006bc0b0.md) [`006bf170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006bf/006bf170.md) · 呼出先 3件 [`005e8598`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005e8/005e8598.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009df718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df6f8.md#insn-009df718) · [`009df76c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df6f8.md#insn-009df76c) · [`009df770`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df6f8.md#insn-009df770)
- 新版 [`009dfa80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfa60.md#insn-009dfa80) · [`009dfad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfa60.md#insn-009dfad4) · [`009dfad8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfa60.md#insn-009dfad8)

~~~diff
- 009df718 ["INT_ADD", "register:40f0:8", ["const:9df718:8", "const:4:8"]]
- 009df718 ["CALL", null, ["callee:00852654:8"]]
+ 009dfa80 ["INT_ADD", "register:40f0:8", ["const:9dfa80:8", "const:4:8"]]
+ 009dfa80 ["CALL", null, ["callee:00852654:8"]]
- 009df718 bytes 79cbf997
+ 009dfa80 bytes f5caf997
- 009df76c ["INT_ADD", "register:40f0:8", ["const:9df76c:8", "const:4:8"]]
- 009df76c ["CALL", null, ["callee:005e8598:8"]]
+ 009dfad4 ["INT_ADD", "register:40f0:8", ["const:9dfad4:8", "const:4:8"]]
+ 009dfad4 ["CALL", null, ["callee:005e8598:8"]]
- 009df76c bytes 8723f097
+ 009dfad4 bytes b122f097
- 009df770 ["INT_ADD", "register:40f0:8", ["const:9df770:8", "const:4:8"]]
- 009df770 ["CALL", null, ["callee:00852654:8"]]
+ 009dfad8 ["INT_ADD", "register:40f0:8", ["const:9dfad8:8", "const:4:8"]]
+ 009dfad8 ["CALL", null, ["callee:00852654:8"]]
- 009df770 bytes 63cbf997
+ 009dfad8 bytes dfcaf997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e668b517fe7895b975a0e88074203a43"></a>

### [`009df804`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df804.md) → [`009dfb6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfb6c.md) FUN_009dfb6c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2f0ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2f0ac.md) · 呼出先 2件 [`00480538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480538.md) [`00480658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480658.md)
- 新版 呼出元 1件 [`00a2f414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f414.md) · 呼出先 2件 [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009df81c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df804.md#insn-009df81c) · [`009df828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df804.md#insn-009df828) · [`009df834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df804.md#insn-009df834)
- 新版 [`009dfb84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfb6c.md#insn-009dfb84) · [`009dfb90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfb6c.md#insn-009dfb90) · [`009dfb9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfb6c.md#insn-009dfb9c)

~~~diff
- 009df81c ["INT_ADD", "register:40f0:8", ["const:9df81c:8", "const:4:8"]]
- 009df81c ["CALL", null, ["callee:00480548:8"]]
+ 009dfb84 ["INT_ADD", "register:40f0:8", ["const:9dfb84:8", "const:4:8"]]
+ 009dfb84 ["CALL", null, ["callee:00480548:8"]]
- 009df81c bytes 4783ea97
+ 009dfb84 bytes 7182ea97
- 009df828 ["INT_ADD", "register:40f0:8", ["const:9df828:8", "const:4:8"]]
- 009df828 ["CALL", null, ["callee:00480548:8"]]
+ 009dfb90 ["INT_ADD", "register:40f0:8", ["const:9dfb90:8", "const:4:8"]]
+ 009dfb90 ["CALL", null, ["callee:00480548:8"]]
- 009df828 bytes 4483ea97
+ 009dfb90 bytes 6e82ea97
- 009df834 ["INT_ADD", "register:40f0:8", ["const:9df834:8", "const:4:8"]]
- 009df834 ["CALL", null, ["callee:00480668:8"]]
+ 009dfb9c ["INT_ADD", "register:40f0:8", ["const:9dfb9c:8", "const:4:8"]]
+ 009dfb9c ["CALL", null, ["callee:00480668:8"]]
- 009df834 bytes 8983ea97
+ 009dfb9c bytes b382ea97
~~~


<a id="compare-e665165cad08f030c2a90d5363a1b045"></a>

### [`009df84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df84c.md) → [`009dfbb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfbb4.md) FUN_009dfbb4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2f5b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2f/00a2f5b0.md) · 呼出先 2件 [`00480f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480f48.md) [`004810a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004810a8.md)
- 新版 呼出元 1件 [`00a2f918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2f/00a2f918.md) · 呼出先 2件 [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009df86c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df84c.md#insn-009df86c) · [`009df878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009df84c.md#insn-009df878)
- 新版 [`009dfbd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfbb4.md#insn-009dfbd4) · [`009dfbe0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dfbb4.md#insn-009dfbe0)

~~~diff
- 009df86c ["INT_ADD", "register:40f0:8", ["const:9df86c:8", "const:4:8"]]
- 009df86c ["CALL", null, ["callee:00480f58:8"]]
+ 009dfbd4 ["INT_ADD", "register:40f0:8", ["const:9dfbd4:8", "const:4:8"]]
+ 009dfbd4 ["CALL", null, ["callee:00480f58:8"]]
- 009df86c bytes b785ea97
+ 009dfbd4 bytes e184ea97
- 009df878 ["INT_ADD", "register:40f0:8", ["const:9df878:8", "const:4:8"]]
- 009df878 ["CALL", null, ["callee:00480f58:8"]]
+ 009dfbe0 ["INT_ADD", "register:40f0:8", ["const:9dfbe0:8", "const:4:8"]]
+ 009dfbe0 ["CALL", null, ["callee:00480f58:8"]]
- 009df878 bytes b485ea97
+ 009dfbe0 bytes de84ea97
~~~


<a id="compare-7087bb026fc160d4afdff03b63bcdca2"></a>

### [`009dfc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009dfc20.md) → [`009dff88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md) FUN_009dff88

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e0e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0e0c.md) · 呼出先 11件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00480478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480478.md) [`004804d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/004804d8.md) [`007fae40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fae40.md)
- 新版 呼出元 1件 [`009e1174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1174.md) · 呼出先 11件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`007faf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf80.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009dfc64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009dfc20.md#insn-009dfc64) · [`009dfcc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009dfc20.md#insn-009dfcc0) · [`009dfcd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009dfc20.md#insn-009dfcd0)
- 新版 [`009dffcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md#insn-009dffcc) · [`009e0028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md#insn-009e0028) · [`009e0038`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md#insn-009e0038)

~~~diff
- 009dfc64 ["INT_ADD", "register:40f0:8", ["const:9dfc64:8", "const:4:8"]]
- 009dfc64 ["CALL", null, ["callee:00480488:8"]]
+ 009dffcc ["INT_ADD", "register:40f0:8", ["const:9dffcc:8", "const:4:8"]]
+ 009dffcc ["CALL", null, ["callee:00480488:8"]]
- 009dfc64 bytes 0582ea97
+ 009dffcc bytes 2f81ea97
- 009dfcc0 ["INT_ADD", "register:40f0:8", ["const:9dfcc0:8", "const:4:8"]]
- 009dfcc0 ["CALL", null, ["callee:004804e8:8"]]
+ 009e0028 ["INT_ADD", "register:40f0:8", ["const:9e0028:8", "const:4:8"]]
+ 009e0028 ["CALL", null, ["callee:004804e8:8"]]
- 009dfcc0 bytes 0682ea97
+ 009e0028 bytes 3081ea97
- 009dfcd0 ["INT_ADD", "register:40f0:8", ["const:9dfcd0:8", "const:4:8"]]
- 009dfcd0 ["CALL", null, ["callee:00480488:8"]]
+ 009e0038 ["INT_ADD", "register:40f0:8", ["const:9e0038:8", "const:4:8"]]
+ 009e0038 ["CALL", null, ["callee:00480488:8"]]
- 009dfcd0 bytes ea81ea97
+ 009e0038 bytes 1481ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d0f26b47e556ff7d0868032dbb72255d"></a>

### [`009e0370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0370.md) → [`009e06d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md) FUN_009e06d8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e10d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e10d0.md) · 呼出先 2件 [`00480e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480e98.md) [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md)
- 新版 呼出元 1件 [`009e1438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md) · 呼出先 2件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e03b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0370.md#insn-009e03b0) · [`009e03c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0370.md#insn-009e03c8) · [`009e03d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0370.md#insn-009e03d4)
- 新版 [`009e0718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md#insn-009e0718) · [`009e0730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md#insn-009e0730) · [`009e073c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md#insn-009e073c)

~~~diff
- 009e03b0 ["INT_ADD", "register:40f0:8", ["const:9e03b0:8", "const:4:8"]]
- 009e03b0 ["CALL", null, ["callee:00480ea8:8"]]
+ 009e0718 ["INT_ADD", "register:40f0:8", ["const:9e0718:8", "const:4:8"]]
+ 009e0718 ["CALL", null, ["callee:00480ea8:8"]]
- 009e03b0 bytes ba82ea97
+ 009e0718 bytes e481ea97
- 009e03c8 ["INT_ADD", "register:40f0:8", ["const:9e03c8:8", "const:4:8"]]
- 009e03c8 ["CALL", null, ["callee:00480f00:8"]]
+ 009e0730 ["INT_ADD", "register:40f0:8", ["const:9e0730:8", "const:4:8"]]
+ 009e0730 ["CALL", null, ["callee:00480f00:8"]]
- 009e03c8 bytes ca82ea97
+ 009e0730 bytes f481ea97
- 009e03d4 ["INT_ADD", "register:40f0:8", ["const:9e03d4:8", "const:4:8"]]
- 009e03d4 ["CALL", null, ["callee:00480ea8:8"]]
+ 009e073c ["INT_ADD", "register:40f0:8", ["const:9e073c:8", "const:4:8"]]
+ 009e073c ["CALL", null, ["callee:00480ea8:8"]]
- 009e03d4 bytes b182ea97
+ 009e073c bytes db81ea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ca4dcaae041b41309744cbb2a0dd4d97"></a>

### [`009e0668`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0668.md) → [`009e09d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e09d0.md) FUN_009e09d0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009e08ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e08ec.md) · 呼出先 5件 [`00664bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664bb0.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009e0c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c54.md) · 呼出先 5件 [`00664bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664bc0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e06b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0668.md#insn-009e06b4) · [`009e06c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0668.md#insn-009e06c0) · [`009e0730`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0668.md#insn-009e0730)
- 新版 [`009e0a1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e09d0.md#insn-009e0a1c) · [`009e0a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e09d0.md#insn-009e0a28) · [`009e0a98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e09d0.md#insn-009e0a98)

~~~diff
- 009e06b4 ["INT_ADD", "register:40f0:8", ["const:9e06b4:8", "const:4:8"]]
- 009e06b4 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009e0a1c ["INT_ADD", "register:40f0:8", ["const:9e0a1c:8", "const:4:8"]]
+ 009e0a1c ["CALL", null, ["callee:00c54ff0:8"]]
- 009e06b4 bytes abd10994
+ 009e0a1c bytes 75d10994
- 009e06c0 ["INT_ADD", "register:40f0:8", ["const:9e06c0:8", "const:4:8"]]
- 009e06c0 ["CALL", null, ["callee:00664bc0:8"]]
+ 009e0a28 ["INT_ADD", "register:40f0:8", ["const:9e0a28:8", "const:4:8"]]
+ 009e0a28 ["CALL", null, ["callee:00664bc0:8"]]
- 009e06c0 bytes 3c11f297
+ 009e0a28 bytes 6610f297
- 009e0730 ["COPY", "register:0:8", ["register:4040:8"]]
- 009e0730 ["INT_ADD", "register:40f0:8", ["const:9e0730:8", "const:4:8"]]
- 009e0730 ["CALLIND", null, ["register:0:8"]]
+ 009e0a98 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009e0a98 ["INT_ADD", "register:40f0:8", ["const:9e0a98:8", "const:4:8"]]
+ 009e0a98 ["CALLIND", null, ["register:0:8"]]
- 009e0730 bytes 00013fd6
+ 009e0a98 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08b733322604509f3b1e868df9d34103"></a>

### [`009e08c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e08c4.md) → [`009e0c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md) FUN_009e0c2c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 19件 [`00606ed4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00606/00606ed4.md) [`0061491c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00614/0061491c.md) [`006cbe7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cbe7c.md) [`006ccf80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cc/006ccf80.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 1件 [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 19件 [`00606ee4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00606/00606ee4.md) [`0061492c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00614/0061492c.md) [`006cbe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbe88.md) [`006ccf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cc/006ccf8c.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 1件 [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e08e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e08c4.md#insn-009e08e0)
- 新版 [`009e0c48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c2c.md#insn-009e0c48)

~~~diff
- 009e08e0 ["INT_ADD", "register:40f0:8", ["const:9e08e0:8", "const:4:8"]]
- 009e08e0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009e0c48 ["INT_ADD", "register:40f0:8", ["const:9e0c48:8", "const:4:8"]]
+ 009e0c48 ["CALL", null, ["callee:00c54ff0:8"]]
- 009e08e0 bytes 20d10994
+ 009e0c48 bytes ead00994
~~~


<a id="compare-d9398dcbe0494c21208db425389fb5f2"></a>

### [`009e0a9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0a9c.md) → [`009e0e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0e04.md) FUN_009e0e04

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007fa81c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa81c.md) [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) · 呼出先 1件 [`009e08ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e08ec.md)
- 新版 呼出元 2件 [`007fa95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md) [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 1件 [`009e0c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0c54.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e0ae4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0a9c.md#insn-009e0ae4)
- 新版 [`009e0e4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0e04.md#insn-009e0e4c)

~~~diff
- 009e0ae4 ["INT_ADD", "register:40f0:8", ["const:9e0ae4:8", "const:4:8"]]
- 009e0ae4 ["CALL", null, ["callee:009e0c54:8"]]
+ 009e0e4c ["INT_ADD", "register:40f0:8", ["const:9e0e4c:8", "const:4:8"]]
+ 009e0e4c ["CALL", null, ["callee:009e0c54:8"]]
- 009e0ae4 bytes 82ffff97
+ 009e0e4c bytes 82ffff97
~~~


<a id="compare-7078e376e9a11fc306e41911e8082e9b"></a>

### [`009e0b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0b18.md) → [`009e0e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0e80.md) FUN_009e0e80

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 5件 [`00658fdc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00658/00658fdc.md) [`0065919c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00659/0065919c.md) [`0065b130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0065b/0065b130.md) [`009e0dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0dac.md) [`00a48f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a48/00a48f48.md) · 呼出先 7件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00688568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00688/00688568.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 5件 [`00658fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00658/00658fec.md) [`006591ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00659/006591ac.md) [`0065b140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0065b/0065b140.md) [`009e1114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1114.md) [`00a492b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a49/00a492b0.md) · 呼出先 7件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00688578`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00688/00688578.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e0b70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0b18.md#insn-009e0b70) · [`009e0b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0b18.md#insn-009e0b88) · [`009e0bf4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0b18.md#insn-009e0bf4)
- 新版 [`009e0ed8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0e80.md#insn-009e0ed8) · [`009e0ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0e80.md#insn-009e0ef0) · [`009e0f5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0e80.md#insn-009e0f5c)

~~~diff
- 009e0b70 ["INT_ADD", "register:40f0:8", ["const:9e0b70:8", "const:4:8"]]
- 009e0b70 ["CALL", null, ["callee:00688578:8"]]
+ 009e0ed8 ["INT_ADD", "register:40f0:8", ["const:9e0ed8:8", "const:4:8"]]
+ 009e0ed8 ["CALL", null, ["callee:00688578:8"]]
- 009e0b70 bytes 7e9ef297
+ 009e0ed8 bytes a89df297
- 009e0b88 ["INT_ADD", "register:40f0:8", ["const:9e0b88:8", "const:4:8"]]
- 009e0b88 ["CALL", null, ["callee:00c54ff0:8"]]
+ 009e0ef0 ["INT_ADD", "register:40f0:8", ["const:9e0ef0:8", "const:4:8"]]
+ 009e0ef0 ["CALL", null, ["callee:00c54ff0:8"]]
- 009e0b88 bytes 76d00994
+ 009e0ef0 bytes 40d00994
- 009e0bf4 ["COPY", "register:0:8", ["register:4040:8"]]
- 009e0bf4 ["INT_ADD", "register:40f0:8", ["const:9e0bf4:8", "const:4:8"]]
- 009e0bf4 ["CALLIND", null, ["register:0:8"]]
+ 009e0f5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009e0f5c ["INT_ADD", "register:40f0:8", ["const:9e0f5c:8", "const:4:8"]]
+ 009e0f5c ["CALLIND", null, ["register:0:8"]]
- 009e0bf4 bytes 00013fd6
+ 009e0f5c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5619d03a2c97ad398431482444d83861"></a>

### [`009e0dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0dac.md) → [`009e1114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1114.md) FUN_009e1114

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00ad19bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ad1/00ad19bc.md) · 呼出先 3件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`009e0b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0b18.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`00ad1c40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad1/00ad1c40.md) · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`009e0e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e0e80.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e0dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0dac.md#insn-009e0dcc) · [`009e0de0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0dac.md#insn-009e0de0) · [`009e0e08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0dac.md#insn-009e0e08)
- 新版 [`009e1134`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1114.md#insn-009e1134) · [`009e1148`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1114.md#insn-009e1148) · [`009e1170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1114.md#insn-009e1170)

~~~diff
- 009e0dcc ["INT_ADD", "register:40f0:8", ["const:9e0dcc:8", "const:4:8"]]
- 009e0dcc ["CALL", null, ["callee:009e0e80:8"]]
+ 009e1134 ["INT_ADD", "register:40f0:8", ["const:9e1134:8", "const:4:8"]]
+ 009e1134 ["CALL", null, ["callee:009e0e80:8"]]
- 009e0dcc bytes 53ffff97
+ 009e1134 bytes 53ffff97
- 009e0de0 ["INT_ADD", "register:40f0:8", ["const:9e0de0:8", "const:4:8"]]
- 009e0de0 ["CALL", null, ["callee:005c1b9c:8"]]
+ 009e1148 ["INT_ADD", "register:40f0:8", ["const:9e1148:8", "const:4:8"]]
+ 009e1148 ["CALL", null, ["callee:005c1b9c:8"]]
- 009e0de0 bytes 6b83ef97
+ 009e1148 bytes 9582ef97
- 009e0e08 ["INT_ADD", "register:40f0:8", ["const:9e0e08:8", "const:4:8"]]
- 009e0e08 ["CALL", null, ["callee:00c59210:8"]]
+ 009e1170 ["INT_ADD", "register:40f0:8", ["const:9e1170:8", "const:4:8"]]
+ 009e1170 ["CALL", null, ["callee:00c59210:8"]]
- 009e0e08 bytes 5ee00994
+ 009e1170 bytes 28e00994
~~~


<a id="compare-e4107f5654855df0d08cf51f9f2ebc2e"></a>

### [`009e0e0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0e0c.md) → [`009e1174`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1174.md) FUN_009e1174

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e1d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1d78.md) · 呼出先 11件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00480478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480478.md) [`004804d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/004804d8.md) [`00480538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480538.md)
- 新版 呼出元 1件 [`009e20e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e20e0.md) · 呼出先 11件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e0e3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0e0c.md#insn-009e0e3c) · [`009e0e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0e0c.md#insn-009e0e50) · [`009e0e68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0e0c.md#insn-009e0e68)
- 新版 [`009e11a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1174.md#insn-009e11a4) · [`009e11b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1174.md#insn-009e11b8) · [`009e11d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1174.md#insn-009e11d0)

~~~diff
- 009e0e3c ["INT_ADD", "register:40f0:8", ["const:9e0e3c:8", "const:4:8"]]
- 009e0e3c ["CALL", null, ["callee:0086bea4:8"]]
+ 009e11a4 ["INT_ADD", "register:40f0:8", ["const:9e11a4:8", "const:4:8"]]
+ 009e11a4 ["CALL", null, ["callee:0086bea4:8"]]
- 009e0e3c bytes 402bfa97
+ 009e11a4 bytes 402bfa97
- 009e0e50 ["INT_ADD", "register:40f0:8", ["const:9e0e50:8", "const:4:8"]]
- 009e0e50 ["CALL", null, ["callee:004804e8:8"]]
+ 009e11b8 ["INT_ADD", "register:40f0:8", ["const:9e11b8:8", "const:4:8"]]
+ 009e11b8 ["CALL", null, ["callee:004804e8:8"]]
- 009e0e50 bytes a27dea97
+ 009e11b8 bytes cc7cea97
- 009e0e68 ["INT_ADD", "register:40f0:8", ["const:9e0e68:8", "const:4:8"]]
- 009e0e68 ["CALL", null, ["callee:00480548:8"]]
+ 009e11d0 ["INT_ADD", "register:40f0:8", ["const:9e11d0:8", "const:4:8"]]
+ 009e11d0 ["CALL", null, ["callee:00480548:8"]]
- 009e0e68 bytes b47dea97
+ 009e11d0 bytes de7cea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-047eeb79d8e75456859f00d885c1a073"></a>

### [`009e10d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e10d0.md) → [`009e1438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md) FUN_009e1438

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e1ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1ef8.md) · 呼出先 4件 [`00480e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480e98.md) [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md) [`00480f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480f48.md) [`009e0370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e0/009e0370.md)
- 新版 呼出元 1件 [`009e2260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e2260.md) · 呼出先 4件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md) [`009e06d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e0/009e06d8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e10f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e10d0.md#insn-009e10f4) · [`009e1124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e10d0.md#insn-009e1124) · [`009e113c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e10d0.md#insn-009e113c)
- 新版 [`009e145c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md#insn-009e145c) · [`009e148c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md#insn-009e148c) · [`009e14a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md#insn-009e14a4)

~~~diff
- 009e10f4 ["INT_ADD", "register:40f0:8", ["const:9e10f4:8", "const:4:8"]]
- 009e10f4 ["CALL", null, ["callee:00480f00:8"]]
+ 009e145c ["INT_ADD", "register:40f0:8", ["const:9e145c:8", "const:4:8"]]
+ 009e145c ["CALL", null, ["callee:00480f00:8"]]
- 009e10f4 bytes 7f7fea97
+ 009e145c bytes a97eea97
- 009e1124 ["INT_ADD", "register:40f0:8", ["const:9e1124:8", "const:4:8"]]
- 009e1124 ["CALL", null, ["callee:00480f00:8"]]
+ 009e148c ["INT_ADD", "register:40f0:8", ["const:9e148c:8", "const:4:8"]]
+ 009e148c ["CALL", null, ["callee:00480f00:8"]]
- 009e1124 bytes 737fea97
+ 009e148c bytes 9d7eea97
- 009e113c ["INT_ADD", "register:40f0:8", ["const:9e113c:8", "const:4:8"]]
- 009e113c ["CALL", null, ["callee:00480ea8:8"]]
+ 009e14a4 ["INT_ADD", "register:40f0:8", ["const:9e14a4:8", "const:4:8"]]
+ 009e14a4 ["CALL", null, ["callee:00480ea8:8"]]
- 009e113c bytes 577fea97
+ 009e14a4 bytes 817eea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-88e2ec8b250a0e56d7f77c36cb163ee8"></a>

### [`009e1350`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1350.md) → [`009e16b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e16b8.md) FUN_009e16b8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00b29fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b29/00b29fe4.md) · 呼出先 1件 [`009e137c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e137c.md)
- 新版 呼出元 1件 [`00b2a268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b2a/00b2a268.md) · 呼出先 1件 [`009e16e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e16e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e1360`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1350.md#insn-009e1360)
- 新版 [`009e16c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e16b8.md#insn-009e16c8)

~~~diff
- 009e1360 ["INT_ADD", "register:40f0:8", ["const:9e1360:8", "const:4:8"]]
- 009e1360 ["CALL", null, ["callee:009e16e4:8"]]
+ 009e16c8 ["INT_ADD", "register:40f0:8", ["const:9e16c8:8", "const:4:8"]]
+ 009e16c8 ["CALL", null, ["callee:009e16e4:8"]]
- 009e1360 bytes 07000094
+ 009e16c8 bytes 07000094
~~~


<a id="compare-795381237972ed9fb255ed4937f974ea"></a>

### [`009e1d78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1d78.md) → [`009e20e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e20e0.md) FUN_009e20e0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 7件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00480478`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480478.md) [`004804d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/004804d8.md) [`00480658`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480658.md) [`0086bae0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086bae0.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 7件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00480488`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480488.md) [`004804e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/004804e8.md) [`00480668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480668.md) [`0086be48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086be48.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e1dac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1d78.md#insn-009e1dac) · [`009e1dbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1d78.md#insn-009e1dbc) · [`009e1dd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1d78.md#insn-009e1dd8)
- 新版 [`009e2114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e20e0.md#insn-009e2114) · [`009e2124`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e20e0.md#insn-009e2124) · [`009e2140`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e20e0.md#insn-009e2140)

~~~diff
- 009e1dac ["INT_ADD", "register:40f0:8", ["const:9e1dac:8", "const:4:8"]]
- 009e1dac ["CALL", null, ["callee:0086be48:8"]]
+ 009e2114 ["INT_ADD", "register:40f0:8", ["const:9e2114:8", "const:4:8"]]
+ 009e2114 ["CALL", null, ["callee:0086be48:8"]]
- 009e1dac bytes 4d27fa97
+ 009e2114 bytes 4d27fa97
- 009e1dbc ["INT_ADD", "register:40f0:8", ["const:9e1dbc:8", "const:4:8"]]
- 009e1dbc ["CALL", null, ["callee:004804e8:8"]]
+ 009e2124 ["INT_ADD", "register:40f0:8", ["const:9e2124:8", "const:4:8"]]
+ 009e2124 ["CALL", null, ["callee:004804e8:8"]]
- 009e1dbc bytes c779ea97
+ 009e2124 bytes f178ea97
- 009e1dd8 ["INT_ADD", "register:40f0:8", ["const:9e1dd8:8", "const:4:8"]]
- 009e1dd8 ["CALL", null, ["callee:0043bf14:8"]]
+ 009e2140 ["INT_ADD", "register:40f0:8", ["const:9e2140:8", "const:4:8"]]
+ 009e2140 ["CALL", null, ["callee:0043bf14:8"]]
- 009e1dd8 bytes 4b68e997
+ 009e2140 bytes 7567e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-027358c5e43b0a4c464dd671d110e9fb"></a>

### [`009e1ef8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1ef8.md) → [`009e2260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e2260.md) FUN_009e2260

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 4件 [`00480e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480e98.md) [`00480ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480ef0.md) [`004810a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00481/004810a8.md) [`009e10d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e10d0.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 4件 [`00480ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480ea8.md) [`00480f00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f00.md) [`004810b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00481/004810b8.md) [`009e1438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e1438.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e1f1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1ef8.md#insn-009e1f1c) · [`009e1f38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1ef8.md#insn-009e1f38) · [`009e1f44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e1ef8.md#insn-009e1f44)
- 新版 [`009e2284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e2260.md#insn-009e2284) · [`009e22a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e2260.md#insn-009e22a0) · [`009e22ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e2260.md#insn-009e22ac)

~~~diff
- 009e1f1c ["INT_ADD", "register:40f0:8", ["const:9e1f1c:8", "const:4:8"]]
- 009e1f1c ["CALL", null, ["callee:00480f00:8"]]
+ 009e2284 ["INT_ADD", "register:40f0:8", ["const:9e2284:8", "const:4:8"]]
+ 009e2284 ["CALL", null, ["callee:00480f00:8"]]
- 009e1f1c bytes f57bea97
+ 009e2284 bytes 1f7bea97
- 009e1f38 ["INT_ADD", "register:40f0:8", ["const:9e1f38:8", "const:4:8"]]
- 009e1f38 ["CALL", null, ["callee:00480ea8:8"]]
+ 009e22a0 ["INT_ADD", "register:40f0:8", ["const:9e22a0:8", "const:4:8"]]
+ 009e22a0 ["CALL", null, ["callee:00480ea8:8"]]
- 009e1f38 bytes d87bea97
+ 009e22a0 bytes 027bea97
- 009e1f44 ["INT_ADD", "register:40f0:8", ["const:9e1f44:8", "const:4:8"]]
- 009e1f44 ["CALL", null, ["callee:004810b8:8"]]
+ 009e22ac ["INT_ADD", "register:40f0:8", ["const:9e22ac:8", "const:4:8"]]
+ 009e22ac ["CALL", null, ["callee:004810b8:8"]]
- 009e1f44 bytes 597cea97
+ 009e22ac bytes 837bea97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e9e29a2b24a369de655d65ab845dca67"></a>

### [`009e338c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e338c.md) → [`009e36f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e36f4.md) FUN_009e36f4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086bbb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086bbb4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086bf1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bf1c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e33a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e338c.md#insn-009e33a8) · [`009e33b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e338c.md#insn-009e33b8) · [`009e33c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e338c.md#insn-009e33c0)
- 新版 [`009e3710`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e36f4.md#insn-009e3710) · [`009e3720`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e36f4.md#insn-009e3720) · [`009e3728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e36f4.md#insn-009e3728)

~~~diff
- 009e33a8 ["INT_ADD", "register:40f0:8", ["const:9e33a8:8", "const:4:8"]]
- 009e33a8 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e3710 ["INT_ADD", "register:40f0:8", ["const:9e3710:8", "const:4:8"]]
+ 009e3710 ["CALL", null, ["callee:00c591e0:8"]]
- 009e33a8 bytes ead60994
+ 009e3710 bytes b4d60994
- 009e33b8 ["INT_ADD", "register:40f0:8", ["const:9e33b8:8", "const:4:8"]]
- 009e33b8 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e3720 ["INT_ADD", "register:40f0:8", ["const:9e3720:8", "const:4:8"]]
+ 009e3720 ["CALL", null, ["callee:00c591e0:8"]]
- 009e33b8 bytes e6d60994
+ 009e3720 bytes b0d60994
- 009e33c0 ["INT_ADD", "register:40f0:8", ["const:9e33c0:8", "const:4:8"]]
- 009e33c0 ["CALL", null, ["callee:0086bf1c:8"]]
+ 009e3728 ["INT_ADD", "register:40f0:8", ["const:9e3728:8", "const:4:8"]]
+ 009e3728 ["CALL", null, ["callee:0086bf1c:8"]]
- 009e33c0 bytes fd21fa97
+ 009e3728 bytes fd21fa97
~~~


<a id="compare-f87858a96c57d092ccb55944be10f661"></a>

### [`009e33e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e33e8.md) → [`009e3750`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e3750.md) FUN_009e3750

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e3434`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e33e8.md#insn-009e3434)
- 新版 [`009e379c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e3750.md#insn-009e379c)

~~~diff
- 009e3434 ["INT_ADD", "register:40f0:8", ["const:9e3434:8", "const:4:8"]]
- 009e3434 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e379c ["INT_ADD", "register:40f0:8", ["const:9e379c:8", "const:4:8"]]
+ 009e379c ["CALL", null, ["callee:00c591e0:8"]]
- 009e3434 bytes c7d60994
+ 009e379c bytes 91d60994
~~~


<a id="compare-c7e3a16df39fa94936f09692e8bd394c"></a>

### [`009e3b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3b28.md) → [`009e3e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e3e90.md) FUN_009e3e90

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00744680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00744/00744680.md) · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00b0a790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b0a/00b0a790.md)
- 新版 呼出元 1件 [`0074468c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00744/0074468c.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00b0aa14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0aa14.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e3b30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3b28.md#insn-009e3b30)
- 新版 [`009e3e98`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e3e90.md#insn-009e3e98)

~~~diff
- 009e3b30 ["INT_ADD", "register:40f0:8", ["const:9e3b30:8", "const:4:8"]]
- 009e3b30 ["CALL", null, ["callee:00852654:8"]]
+ 009e3e98 ["INT_ADD", "register:40f0:8", ["const:9e3e98:8", "const:4:8"]]
+ 009e3e98 ["CALL", null, ["callee:00852654:8"]]
- 009e3b30 bytes 73baf997
+ 009e3e98 bytes efb9f997
~~~


<a id="compare-029caa9944264b584aa095702440611c"></a>

### [`009e436c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e436c.md) → [`009e46d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e46d4.md) FUN_009e46d4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e436c.md#insn-009e4388)
- 新版 [`009e46f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e46d4.md#insn-009e46f0)

~~~diff
- 009e4388 ["INT_ADD", "register:40f0:8", ["const:9e4388:8", "const:4:8"]]
- 009e4388 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e46f0 ["INT_ADD", "register:40f0:8", ["const:9e46f0:8", "const:4:8"]]
+ 009e46f0 ["CALL", null, ["callee:00c591e0:8"]]
- 009e4388 bytes f2d20994
+ 009e46f0 bytes bcd20994
~~~


<a id="compare-029d806696556b0cccdb5447a28f7776"></a>

### [`009e46e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e46e8.md) → [`009e4a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4a50.md) FUN_009e4a50

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`00ad7fb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ad7/00ad7fb0.md) · 呼出先 10件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`009e3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3f94.md) [`00b0a790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b0a/00b0a790.md)
- 新版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00ad8234`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ad8/00ad8234.md) · 呼出先 10件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md) [`00b0aa14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b0a/00b0aa14.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4754`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e46e8.md#insn-009e4754) · [`009e4758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e46e8.md#insn-009e4758) · [`009e4760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e46e8.md#insn-009e4760)
- 新版 [`009e4abc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4a50.md#insn-009e4abc) · [`009e4ac0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4a50.md#insn-009e4ac0) · [`009e4ac8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4a50.md#insn-009e4ac8)

~~~diff
- 009e4754 ["INT_ADD", "register:40f0:8", ["const:9e4754:8", "const:4:8"]]
- 009e4754 ["CALL", null, ["callee:00852654:8"]]
+ 009e4abc ["INT_ADD", "register:40f0:8", ["const:9e4abc:8", "const:4:8"]]
+ 009e4abc ["CALL", null, ["callee:00852654:8"]]
- 009e4754 bytes 6ab7f997
+ 009e4abc bytes e6b6f997
- 009e4758 ["INT_ADD", "register:40f0:8", ["const:9e4758:8", "const:4:8"]]
- 009e4758 ["CALL", null, ["callee:00852654:8"]]
+ 009e4ac0 ["INT_ADD", "register:40f0:8", ["const:9e4ac0:8", "const:4:8"]]
+ 009e4ac0 ["CALL", null, ["callee:00852654:8"]]
- 009e4758 bytes 69b7f997
+ 009e4ac0 bytes e5b6f997
- 009e4760 ["INT_ADD", "register:40f0:8", ["const:9e4760:8", "const:4:8"]]
- 009e4760 ["CALL", null, ["callee:00b0aa14:8"]]
+ 009e4ac8 ["INT_ADD", "register:40f0:8", ["const:9e4ac8:8", "const:4:8"]]
+ 009e4ac8 ["CALL", null, ["callee:00b0aa14:8"]]
- 009e4760 bytes 0c980494
+ 009e4ac8 bytes d3970494
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-53ce03ef81249d6dad5c89f117acc038"></a>

### [`009e49f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e49f8.md) → [`009e4d60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4d60.md) FUN_009e4d60

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007fa59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa59c.md) · 呼出先 1件 [`009e3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3f94.md)
- 新版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007fa6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md) · 呼出先 1件 [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4a00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e49f8.md#insn-009e4a00)
- 新版 [`009e4d68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4d60.md#insn-009e4d68)

~~~diff
- 009e4a00 ["INT_ADD", "register:40f0:8", ["const:9e4a00:8", "const:4:8"]]
- 009e4a00 ["CALL", null, ["callee:009e42fc:8"]]
+ 009e4d68 ["INT_ADD", "register:40f0:8", ["const:9e4d68:8", "const:4:8"]]
+ 009e4d68 ["CALL", null, ["callee:009e42fc:8"]]
- 009e4a00 bytes 65fdff97
+ 009e4d68 bytes 65fdff97
~~~


<a id="compare-c43cb5b1a4b3d864f0cb7a777f6c4d69"></a>

### [`009e4a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4a1c.md) → [`009e4d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4d84.md) FUN_009e4d84

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007fa81c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa81c.md) · 呼出先 1件 [`009e3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3f94.md)
- 新版 呼出元 2件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007fa95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md) · 呼出先 1件 [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4a24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4a1c.md#insn-009e4a24)
- 新版 [`009e4d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4d84.md#insn-009e4d8c)

~~~diff
- 009e4a24 ["INT_ADD", "register:40f0:8", ["const:9e4a24:8", "const:4:8"]]
- 009e4a24 ["CALL", null, ["callee:009e42fc:8"]]
+ 009e4d8c ["INT_ADD", "register:40f0:8", ["const:9e4d8c:8", "const:4:8"]]
+ 009e4d8c ["CALL", null, ["callee:009e42fc:8"]]
- 009e4a24 bytes 5cfdff97
+ 009e4d8c bytes 5cfdff97
~~~


<a id="compare-4643e88d079db09029c9cbad75cc76c8"></a>

### [`009e4a80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4a80.md) → [`009e4de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4de8.md) FUN_009e4de8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`007fa150`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa150.md) [`007fa4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa4b4.md) [`007fa59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa59c.md) [`007fb01c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fb/007fb01c.md) · 呼出先 2件 [`009e3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3f94.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`007fa290`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa290.md) [`007fa5f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa5f4.md) [`007fa6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md) [`007fb15c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fb/007fb15c.md) · 呼出先 2件 [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4a80.md#insn-009e4a8c) · [`009e4ae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4a80.md#insn-009e4ae8) · [`009e4b18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4a80.md#insn-009e4b18)
- 新版 [`009e4df4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4de8.md#insn-009e4df4) · [`009e4e50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4de8.md#insn-009e4e50) · [`009e4e80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4de8.md#insn-009e4e80)

~~~diff
- 009e4a8c ["INT_ADD", "register:40f0:8", ["const:9e4a8c:8", "const:4:8"]]
- 009e4a8c ["CALL", null, ["callee:009e42fc:8"]]
+ 009e4df4 ["INT_ADD", "register:40f0:8", ["const:9e4df4:8", "const:4:8"]]
+ 009e4df4 ["CALL", null, ["callee:009e42fc:8"]]
- 009e4a8c bytes 42fdff97
+ 009e4df4 bytes 42fdff97
- 009e4ae8 ["INT_ADD", "register:40f0:8", ["const:9e4ae8:8", "const:4:8"]]
- 009e4ae8 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e4e50 ["INT_ADD", "register:40f0:8", ["const:9e4e50:8", "const:4:8"]]
+ 009e4e50 ["CALL", null, ["callee:00c591e0:8"]]
- 009e4ae8 bytes 1ad10994
+ 009e4e50 bytes e4d00994
- 009e4b18 ["INT_ADD", "register:40f0:8", ["const:9e4b18:8", "const:4:8"]]
- 009e4b18 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e4e80 ["INT_ADD", "register:40f0:8", ["const:9e4e80:8", "const:4:8"]]
+ 009e4e80 ["CALL", null, ["callee:00c591e0:8"]]
- 009e4b18 bytes 0ed10994
+ 009e4e80 bytes d8d00994
~~~


<a id="compare-28c04b35caf9101e1ba5dbd753839dfd"></a>

### [`009e4b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4b40.md) → [`009e4ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4ea8.md) FUN_009e4ea8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 2件 [`009e3254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3254.md) [`009e991c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e991c.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 2件 [`009e35bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e35bc.md) [`009e9c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9c84.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4b40.md#insn-009e4b58)
- 新版 [`009e4ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4ea8.md#insn-009e4ec0)

~~~diff
- 009e4b58 ["INT_ADD", "register:40f0:8", ["const:9e4b58:8", "const:4:8"]]
- 009e4b58 ["CALL", null, ["callee:009e35bc:8"]]
+ 009e4ec0 ["INT_ADD", "register:40f0:8", ["const:9e4ec0:8", "const:4:8"]]
+ 009e4ec0 ["CALL", null, ["callee:009e35bc:8"]]
- 009e4b58 bytes bff9ff97
+ 009e4ec0 bytes bff9ff97
~~~


<a id="compare-45260e35fc255f19fe338bd8d9741fe2"></a>

### [`009e4c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4c0c.md) → [`009e4f74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4f74.md) FUN_009e4f74

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 1件 [`009e3254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3254.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 1件 [`009e35bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e35bc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4c24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4c0c.md#insn-009e4c24)
- 新版 [`009e4f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4f74.md#insn-009e4f8c)

~~~diff
- 009e4c24 ["INT_ADD", "register:40f0:8", ["const:9e4c24:8", "const:4:8"]]
- 009e4c24 ["CALL", null, ["callee:009e35bc:8"]]
+ 009e4f8c ["INT_ADD", "register:40f0:8", ["const:9e4f8c:8", "const:4:8"]]
+ 009e4f8c ["CALL", null, ["callee:009e35bc:8"]]
- 009e4c24 bytes 8cf9ff97
+ 009e4f8c bytes 8cf9ff97
~~~


<a id="compare-73a6770402da6d66d12401da95d4abf8"></a>

### [`009e4c84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4c84.md) → [`009e4fec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4fec.md) FUN_009e4fec

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00605644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00605/00605644.md) · 呼出先 1件 [`009e3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3f94.md)
- 新版 呼出元 1件 [`00605654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00605/00605654.md) · 呼出先 1件 [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4c84.md#insn-009e4c9c)
- 新版 [`009e5004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4fec.md#insn-009e5004)

~~~diff
- 009e4c9c ["INT_ADD", "register:40f0:8", ["const:9e4c9c:8", "const:4:8"]]
- 009e4c9c ["CALL", null, ["callee:009e42fc:8"]]
+ 009e5004 ["INT_ADD", "register:40f0:8", ["const:9e5004:8", "const:4:8"]]
+ 009e5004 ["CALL", null, ["callee:009e42fc:8"]]
- 009e4c9c bytes befcff97
+ 009e5004 bytes befcff97
~~~


<a id="compare-613d3524e529b1d812d87a8affe9089e"></a>

### [`009e4cb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4cb4.md) → [`009e501c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e501c.md) FUN_009e501c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00612250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00612/00612250.md) · 呼出先 2件 [`00803c64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803c64.md) [`009e3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3f94.md)
- 新版 呼出元 1件 [`00612260`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00612/00612260.md) · 呼出先 2件 [`00803da4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803da4.md) [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4cb4.md#insn-009e4cc8) · [`009e4cd4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4cb4.md#insn-009e4cd4)
- 新版 [`009e5030`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e501c.md#insn-009e5030) · [`009e503c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e501c.md#insn-009e503c)

~~~diff
- 009e4cc8 ["INT_ADD", "register:40f0:8", ["const:9e4cc8:8", "const:4:8"]]
- 009e4cc8 ["CALL", null, ["callee:009e42fc:8"]]
+ 009e5030 ["INT_ADD", "register:40f0:8", ["const:9e5030:8", "const:4:8"]]
+ 009e5030 ["CALL", null, ["callee:009e42fc:8"]]
- 009e4cc8 bytes b3fcff97
+ 009e5030 bytes b3fcff97
- 009e4cd4 ["INT_ADD", "register:40f0:8", ["const:9e4cd4:8", "const:4:8"]]
- 009e4cd4 ["CALL", null, ["callee:00803da4:8"]]
+ 009e503c ["INT_ADD", "register:40f0:8", ["const:9e503c:8", "const:4:8"]]
+ 009e503c ["CALL", null, ["callee:00803da4:8"]]
- 009e4cd4 bytes e47bf897
+ 009e503c bytes 5a7bf897
~~~


<a id="compare-96ec64e937004071340286118d0002bb"></a>

### [`009e4ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4ea8.md) → [`009e5210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e5210.md) FUN_009e5210

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 6件 [`006cbe7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cb/006cbe7c.md) [`006ccf80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006cc/006ccf80.md) [`00affb78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aff/00affb78.md) [`00b037bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b03/00b037bc.md) [`00b05d0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b05/00b05d0c.md) · 呼出先 5件 [`00470a74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470a74.md) [`00664bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00664/00664bb0.md) [`009e3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3f94.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 6件 [`006cbe88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cb/006cbe88.md) [`006ccf8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006cc/006ccf8c.md) [`00affdfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aff/00affdfc.md) [`00b03a40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b03/00b03a40.md) [`00b05f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b05/00b05f90.md) · 呼出先 5件 [`00470a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470a84.md) [`00664bc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00664/00664bc0.md) [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e4ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4ea8.md#insn-009e4ef0) · [`009e4f74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4ea8.md#insn-009e4f74) · [`009e4f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4ea8.md#insn-009e4f8c)
- 新版 [`009e5258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e5210.md#insn-009e5258) · [`009e52dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e5210.md#insn-009e52dc) · [`009e52f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e5/009e5210.md#insn-009e52f4)

~~~diff
- 009e4ef0 ["INT_ADD", "register:40f0:8", ["const:9e4ef0:8", "const:4:8"]]
- 009e4ef0 ["CALL", null, ["callee:009e42fc:8"]]
+ 009e5258 ["INT_ADD", "register:40f0:8", ["const:9e5258:8", "const:4:8"]]
+ 009e5258 ["CALL", null, ["callee:009e42fc:8"]]
- 009e4ef0 bytes 29fcff97
+ 009e5258 bytes 29fcff97
- 009e4f74 ["COPY", "register:0:8", ["register:4040:8"]]
- 009e4f74 ["INT_ADD", "register:40f0:8", ["const:9e4f74:8", "const:4:8"]]
- 009e4f74 ["CALLIND", null, ["register:0:8"]]
+ 009e52dc ["COPY", "register:0:8", ["register:4040:8"]]
+ 009e52dc ["INT_ADD", "register:40f0:8", ["const:9e52dc:8", "const:4:8"]]
+ 009e52dc ["CALLIND", null, ["register:0:8"]]
- 009e4f74 bytes 00013fd6
+ 009e52dc bytes 00013fd6
- 009e4f8c ["COPY", "register:0:8", ["register:4040:8"]]
- 009e4f8c ["INT_ADD", "register:40f0:8", ["const:9e4f8c:8", "const:4:8"]]
- 009e4f8c ["CALLIND", null, ["register:0:8"]]
+ 009e52f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009e52f4 ["INT_ADD", "register:40f0:8", ["const:9e52f4:8", "const:4:8"]]
+ 009e52f4 ["CALLIND", null, ["register:0:8"]]
- 009e4f8c bytes 00013fd6
+ 009e52f4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6efdd4e2edbe04df91f69568ae3d6931"></a>

### [`009e6538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6538.md) → [`009e68a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e68a0.md) FUN_009e68a0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007fa59c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa59c.md) · 呼出先 2件 [`009e3f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3f94.md) [`009e6b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6b60.md)
- 新版 呼出元 1件 [`007fa6dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa6dc.md) · 呼出先 2件 [`009e42fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e42fc.md) [`009e6ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ec8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e655c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6538.md#insn-009e655c) · [`009e65a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6538.md#insn-009e65a4)
- 新版 [`009e68c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e68a0.md#insn-009e68c4) · [`009e690c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e68a0.md#insn-009e690c)

~~~diff
- 009e655c ["INT_ADD", "register:40f0:8", ["const:9e655c:8", "const:4:8"]]
- 009e655c ["CALL", null, ["callee:009e42fc:8"]]
+ 009e68c4 ["INT_ADD", "register:40f0:8", ["const:9e68c4:8", "const:4:8"]]
+ 009e68c4 ["CALL", null, ["callee:009e42fc:8"]]
- 009e655c bytes 8ef6ff97
+ 009e68c4 bytes 8ef6ff97
- 009e65a4 ["INT_ADD", "register:40f0:8", ["const:9e65a4:8", "const:4:8"]]
- 009e65a4 ["CALL", null, ["callee:009e6ec8:8"]]
+ 009e690c ["INT_ADD", "register:40f0:8", ["const:9e690c:8", "const:4:8"]]
+ 009e690c ["CALL", null, ["callee:009e6ec8:8"]]
- 009e65a4 bytes 6f010094
+ 009e690c bytes 6f010094
~~~


<a id="compare-04b781e0ba114ade83c8a0a00ea8dbb6"></a>

### [`009e67d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e67d4.md) → [`009e6b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6b3c.md) FUN_009e6b3c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e2278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e2/009e2278.md) · 呼出先 3件 [`009e6978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6978.md) [`009e6a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6a44.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009e25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e25e0.md) · 呼出先 3件 [`009e6ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ce0.md) [`009e6dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6dac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e6878`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e67d4.md#insn-009e6878) · [`009e68c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e67d4.md#insn-009e68c4) · [`009e6908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e67d4.md#insn-009e6908)
- 新版 [`009e6be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6b3c.md#insn-009e6be0) · [`009e6c2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6b3c.md#insn-009e6c2c) · [`009e6c70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6b3c.md#insn-009e6c70)

~~~diff
- 009e6878 ["INT_ADD", "register:40f0:8", ["const:9e6878:8", "const:4:8"]]
- 009e6878 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e6be0 ["INT_ADD", "register:40f0:8", ["const:9e6be0:8", "const:4:8"]]
+ 009e6be0 ["CALL", null, ["callee:00c591e0:8"]]
- 009e6878 bytes b6c90994
+ 009e6be0 bytes 80c90994
- 009e68c4 ["INT_ADD", "register:40f0:8", ["const:9e68c4:8", "const:4:8"]]
- 009e68c4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e6c2c ["INT_ADD", "register:40f0:8", ["const:9e6c2c:8", "const:4:8"]]
+ 009e6c2c ["CALL", null, ["callee:00c591e0:8"]]
- 009e68c4 bytes a3c90994
+ 009e6c2c bytes 6dc90994
- 009e6908 ["INT_ADD", "register:40f0:8", ["const:9e6908:8", "const:4:8"]]
- 009e6908 ["CALL", null, ["callee:009e6ce0:8"]]
+ 009e6c70 ["INT_ADD", "register:40f0:8", ["const:9e6c70:8", "const:4:8"]]
+ 009e6c70 ["CALL", null, ["callee:009e6ce0:8"]]
- 009e6908 bytes 1c000094
+ 009e6c70 bytes 1c000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-2988e3d24f975f52d5ed203df10d0a7d"></a>

### [`009e6978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6978.md) → [`009e6ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ce0.md) FUN_009e6ce0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e67d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e67d4.md) · 呼出先 2件 [`009e6a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6a44.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009e6b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6b3c.md) · 呼出先 2件 [`009e6dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6dac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e69a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6978.md#insn-009e69a4) · [`009e69f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6978.md#insn-009e69f4) · [`009e6a18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6978.md#insn-009e6a18)
- 新版 [`009e6d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ce0.md#insn-009e6d0c) · [`009e6d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ce0.md#insn-009e6d5c) · [`009e6d80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ce0.md#insn-009e6d80)

~~~diff
- 009e69a4 ["INT_ADD", "register:40f0:8", ["const:9e69a4:8", "const:4:8"]]
- 009e69a4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e6d0c ["INT_ADD", "register:40f0:8", ["const:9e6d0c:8", "const:4:8"]]
+ 009e6d0c ["CALL", null, ["callee:00c591e0:8"]]
- 009e69a4 bytes 6bc90994
+ 009e6d0c bytes 35c90994
- 009e69f4 ["INT_ADD", "register:40f0:8", ["const:9e69f4:8", "const:4:8"]]
- 009e69f4 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e6d5c ["INT_ADD", "register:40f0:8", ["const:9e6d5c:8", "const:4:8"]]
+ 009e6d5c ["CALL", null, ["callee:00c591e0:8"]]
- 009e69f4 bytes 57c90994
+ 009e6d5c bytes 21c90994
- 009e6a18 ["INT_ADD", "register:40f0:8", ["const:9e6a18:8", "const:4:8"]]
- 009e6a18 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e6d80 ["INT_ADD", "register:40f0:8", ["const:9e6d80:8", "const:4:8"]]
+ 009e6d80 ["CALL", null, ["callee:00c591e0:8"]]
- 009e6a18 bytes 4ec90994
+ 009e6d80 bytes 18c90994
~~~


<a id="compare-2170ebc1a7b08129b382a12a209c5c1c"></a>

### [`009e6a44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6a44.md) → [`009e6dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6dac.md) FUN_009e6dac

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009e67d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e67d4.md) [`009e6978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6978.md) · 呼出先 3件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009e6b3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6b3c.md) [`009e6ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ce0.md) · 呼出先 3件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e6a84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6a44.md#insn-009e6a84) · [`009e6b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6a44.md#insn-009e6b3c)
- 新版 [`009e6dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6dac.md#insn-009e6dec) · [`009e6ea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6dac.md#insn-009e6ea4)

~~~diff
- 009e6a84 ["INT_ADD", "register:40f0:8", ["const:9e6a84:8", "const:4:8"]]
- 009e6a84 ["CALL", null, ["callee:00c591c0:8"]]
+ 009e6dec ["INT_ADD", "register:40f0:8", ["const:9e6dec:8", "const:4:8"]]
+ 009e6dec ["CALL", null, ["callee:00c591c0:8"]]
- 009e6a84 bytes 2bc90994
+ 009e6dec bytes f5c80994
- 009e6b3c ["INT_ADD", "register:40f0:8", ["const:9e6b3c:8", "const:4:8"]]
- 009e6b3c ["CALL", null, ["callee:00441230:8"]]
+ 009e6ea4 ["INT_ADD", "register:40f0:8", ["const:9e6ea4:8", "const:4:8"]]
+ 009e6ea4 ["CALL", null, ["callee:00441230:8"]]
- 009e6b3c bytes b969e997
+ 009e6ea4 bytes e368e997
~~~


<a id="compare-cd4c51f6b9fe767318f1d0ffa1b09114"></a>

### [`009e6b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6b60.md) → [`009e6ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ec8.md) FUN_009e6ec8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`009dfc20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009df/009dfc20.md) [`009e2278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e2/009e2278.md) [`009e3464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3464.md) [`009e6538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6538.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009e7020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7020.md) [`009e71a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e71a8.md) [`009e7334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7334.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 4件 [`009dff88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009df/009dff88.md) [`009e25e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e2/009e25e0.md) [`009e37cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e37cc.md) [`009e68a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e68a0.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009e7388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7388.md) [`009e7510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7510.md) [`009e769c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e769c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e6bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6b60.md#insn-009e6bf8) · [`009e6c3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6b60.md#insn-009e6c3c) · [`009e6c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6b60.md#insn-009e6c4c)
- 新版 [`009e6f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ec8.md#insn-009e6f60) · [`009e6fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ec8.md#insn-009e6fa4) · [`009e6fb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ec8.md#insn-009e6fb4)

~~~diff
- 009e6bf8 ["INT_ADD", "register:40f0:8", ["const:9e6bf8:8", "const:4:8"]]
- 009e6bf8 ["CALL", null, ["callee:00c59270:8"]]
+ 009e6f60 ["INT_ADD", "register:40f0:8", ["const:9e6f60:8", "const:4:8"]]
+ 009e6f60 ["CALL", null, ["callee:00c59270:8"]]
- 009e6bf8 bytes fac80994
+ 009e6f60 bytes c4c80994
- 009e6c3c ["INT_ADD", "register:40f0:8", ["const:9e6c3c:8", "const:4:8"]]
- 009e6c3c ["CALL", null, ["callee:00c591c0:8"]]
+ 009e6fa4 ["INT_ADD", "register:40f0:8", ["const:9e6fa4:8", "const:4:8"]]
+ 009e6fa4 ["CALL", null, ["callee:00c591c0:8"]]
- 009e6c3c bytes bdc80994
+ 009e6fa4 bytes 87c80994
- 009e6c4c ["INT_ADD", "register:40f0:8", ["const:9e6c4c:8", "const:4:8"]]
- 009e6c4c ["CALL", null, ["callee:009e7388:8"]]
+ 009e6fb4 ["INT_ADD", "register:40f0:8", ["const:9e6fb4:8", "const:4:8"]]
+ 009e6fb4 ["CALL", null, ["callee:009e7388:8"]]
- 009e6c4c bytes f5000094
+ 009e6fb4 bytes f5000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5415f492a4b53c3bbebe2a13322faa4"></a>

### [`009e7020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7020.md) → [`009e7388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7388.md) FUN_009e7388

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e6b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6b60.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`009e6ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ec8.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e7088`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7020.md#insn-009e7088) · [`009e70c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7020.md#insn-009e70c0) · [`009e7170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7020.md#insn-009e7170)
- 新版 [`009e73f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7388.md#insn-009e73f0) · [`009e7428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7388.md#insn-009e7428) · [`009e74d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7388.md#insn-009e74d8)

~~~diff
- 009e7088 ["INT_ADD", "register:40f0:8", ["const:9e7088:8", "const:4:8"]]
- 009e7088 ["CALL", null, ["callee:00c59270:8"]]
+ 009e73f0 ["INT_ADD", "register:40f0:8", ["const:9e73f0:8", "const:4:8"]]
+ 009e73f0 ["CALL", null, ["callee:00c59270:8"]]
- 009e7088 bytes d6c70994
+ 009e73f0 bytes a0c70994
- 009e70c0 ["INT_ADD", "register:40f0:8", ["const:9e70c0:8", "const:4:8"]]
- 009e70c0 ["CALL", null, ["callee:00c591c0:8"]]
+ 009e7428 ["INT_ADD", "register:40f0:8", ["const:9e7428:8", "const:4:8"]]
+ 009e7428 ["CALL", null, ["callee:00c591c0:8"]]
- 009e70c0 bytes 9cc70994
+ 009e7428 bytes 66c70994
- 009e7170 ["INT_ADD", "register:40f0:8", ["const:9e7170:8", "const:4:8"]]
- 009e7170 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e74d8 ["INT_ADD", "register:40f0:8", ["const:9e74d8:8", "const:4:8"]]
+ 009e74d8 ["CALL", null, ["callee:00c591e0:8"]]
- 009e7170 bytes 78c70994
+ 009e74d8 bytes 42c70994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-10ab218d963f30895959047a8fbd8221"></a>

### [`009e71a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e71a8.md) → [`009e7510`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7510.md) FUN_009e7510

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e6b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6b60.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`009e6ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ec8.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e7218`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e71a8.md#insn-009e7218) · [`009e7250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e71a8.md#insn-009e7250) · [`009e7300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e71a8.md#insn-009e7300)
- 新版 [`009e7580`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7510.md#insn-009e7580) · [`009e75b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7510.md#insn-009e75b8) · [`009e7668`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7510.md#insn-009e7668)

~~~diff
- 009e7218 ["INT_ADD", "register:40f0:8", ["const:9e7218:8", "const:4:8"]]
- 009e7218 ["CALL", null, ["callee:00c59270:8"]]
+ 009e7580 ["INT_ADD", "register:40f0:8", ["const:9e7580:8", "const:4:8"]]
+ 009e7580 ["CALL", null, ["callee:00c59270:8"]]
- 009e7218 bytes 72c70994
+ 009e7580 bytes 3cc70994
- 009e7250 ["INT_ADD", "register:40f0:8", ["const:9e7250:8", "const:4:8"]]
- 009e7250 ["CALL", null, ["callee:00c591c0:8"]]
+ 009e75b8 ["INT_ADD", "register:40f0:8", ["const:9e75b8:8", "const:4:8"]]
+ 009e75b8 ["CALL", null, ["callee:00c591c0:8"]]
- 009e7250 bytes 38c70994
+ 009e75b8 bytes 02c70994
- 009e7300 ["INT_ADD", "register:40f0:8", ["const:9e7300:8", "const:4:8"]]
- 009e7300 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e7668 ["INT_ADD", "register:40f0:8", ["const:9e7668:8", "const:4:8"]]
+ 009e7668 ["CALL", null, ["callee:00c591e0:8"]]
- 009e7300 bytes 14c70994
+ 009e7668 bytes dec60994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-018a00fda747d0623c90ee1a6cce1464"></a>

### [`009e7334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7334.md) → [`009e769c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e769c.md) FUN_009e769c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e6b60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e6/009e6b60.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`009e6ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e6/009e6ec8.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e73a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7334.md#insn-009e73a4) · [`009e73dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7334.md#insn-009e73dc) · [`009e748c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7334.md#insn-009e748c)
- 新版 [`009e770c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e769c.md#insn-009e770c) · [`009e7744`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e769c.md#insn-009e7744) · [`009e77f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e769c.md#insn-009e77f4)

~~~diff
- 009e73a4 ["INT_ADD", "register:40f0:8", ["const:9e73a4:8", "const:4:8"]]
- 009e73a4 ["CALL", null, ["callee:00c59270:8"]]
+ 009e770c ["INT_ADD", "register:40f0:8", ["const:9e770c:8", "const:4:8"]]
+ 009e770c ["CALL", null, ["callee:00c59270:8"]]
- 009e73a4 bytes 0fc70994
+ 009e770c bytes d9c60994
- 009e73dc ["INT_ADD", "register:40f0:8", ["const:9e73dc:8", "const:4:8"]]
- 009e73dc ["CALL", null, ["callee:00c591c0:8"]]
+ 009e7744 ["INT_ADD", "register:40f0:8", ["const:9e7744:8", "const:4:8"]]
+ 009e7744 ["CALL", null, ["callee:00c591c0:8"]]
- 009e73dc bytes d5c60994
+ 009e7744 bytes 9fc60994
- 009e748c ["INT_ADD", "register:40f0:8", ["const:9e748c:8", "const:4:8"]]
- 009e748c ["CALL", null, ["callee:00c591e0:8"]]
+ 009e77f4 ["INT_ADD", "register:40f0:8", ["const:9e77f4:8", "const:4:8"]]
+ 009e77f4 ["CALL", null, ["callee:00c591e0:8"]]
- 009e748c bytes b1c60994
+ 009e77f4 bytes 7bc60994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5de07ee7fc06010d7e1916593888e0cd"></a>

### [`009e7540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7540.md) → [`009e78a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e78a8.md) FUN_009e78a8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e137c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e1/009e137c.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009e7774`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7774.md) [`009e7788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7788.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009e16e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e1/009e16e4.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009e7adc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7adc.md) [`009e7af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7af0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e75f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7540.md#insn-009e75f8) · [`009e7640`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7540.md#insn-009e7640) · [`009e765c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7540.md#insn-009e765c)
- 新版 [`009e7960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e78a8.md#insn-009e7960) · [`009e79a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e78a8.md#insn-009e79a8) · [`009e79c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e78a8.md#insn-009e79c4)

~~~diff
- 009e75f8 ["INT_ADD", "register:40f0:8", ["const:9e75f8:8", "const:4:8"]]
- 009e75f8 ["CALL", null, ["callee:00c591c0:8"]]
+ 009e7960 ["INT_ADD", "register:40f0:8", ["const:9e7960:8", "const:4:8"]]
+ 009e7960 ["CALL", null, ["callee:00c591c0:8"]]
- 009e75f8 bytes 4ec60994
+ 009e7960 bytes 18c60994
- 009e7640 ["INT_ADD", "register:40f0:8", ["const:9e7640:8", "const:4:8"]]
- 009e7640 ["CALL", null, ["callee:009e7af0:8"]]
+ 009e79a8 ["INT_ADD", "register:40f0:8", ["const:9e79a8:8", "const:4:8"]]
+ 009e79a8 ["CALL", null, ["callee:009e7af0:8"]]
- 009e7640 bytes 52000094
+ 009e79a8 bytes 52000094
- 009e765c ["INT_ADD", "register:40f0:8", ["const:9e765c:8", "const:4:8"]]
- 009e765c ["CALL", null, ["callee:00c591e0:8"]]
+ 009e79c4 ["INT_ADD", "register:40f0:8", ["const:9e79c4:8", "const:4:8"]]
+ 009e79c4 ["CALL", null, ["callee:00c591e0:8"]]
- 009e765c bytes 3dc60994
+ 009e79c4 bytes 07c60994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-60ad436525ebe4421a6fcbf24bff1ab7"></a>

### [`009e76e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e76e8.md) → [`009e7a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7a50.md) FUN_009e7a50

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e7724`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e76e8.md#insn-009e7724) · [`009e7734`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e76e8.md#insn-009e7734) · [`009e7744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e76e8.md#insn-009e7744)
- 新版 [`009e7a8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7a50.md#insn-009e7a8c) · [`009e7a9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7a50.md#insn-009e7a9c) · [`009e7aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7a50.md#insn-009e7aac)

~~~diff
- 009e7724 ["INT_ADD", "register:40f0:8", ["const:9e7724:8", "const:4:8"]]
- 009e7724 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e7a8c ["INT_ADD", "register:40f0:8", ["const:9e7a8c:8", "const:4:8"]]
+ 009e7a8c ["CALL", null, ["callee:00c591e0:8"]]
- 009e7724 bytes 0bc60994
+ 009e7a8c bytes d5c50994
- 009e7734 ["INT_ADD", "register:40f0:8", ["const:9e7734:8", "const:4:8"]]
- 009e7734 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e7a9c ["INT_ADD", "register:40f0:8", ["const:9e7a9c:8", "const:4:8"]]
+ 009e7a9c ["CALL", null, ["callee:00c591e0:8"]]
- 009e7734 bytes 07c60994
+ 009e7a9c bytes d1c50994
- 009e7744 ["INT_ADD", "register:40f0:8", ["const:9e7744:8", "const:4:8"]]
- 009e7744 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e7aac ["INT_ADD", "register:40f0:8", ["const:9e7aac:8", "const:4:8"]]
+ 009e7aac ["CALL", null, ["callee:00c591e0:8"]]
- 009e7744 bytes 03c60994
+ 009e7aac bytes cdc50994
~~~


<a id="compare-c83ff13dcb2d6543991ab00b5b277f89"></a>

### [`009e7788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7788.md) → [`009e7af0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7af0.md) FUN_009e7af0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e7540`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7540.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009e78a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e78a8.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e782c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7788.md#insn-009e782c) · [`009e783c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7788.md#insn-009e783c) · [`009e784c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7788.md#insn-009e784c)
- 新版 [`009e7b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7af0.md#insn-009e7b94) · [`009e7ba4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7af0.md#insn-009e7ba4) · [`009e7bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7af0.md#insn-009e7bb4)

~~~diff
- 009e782c ["INT_ADD", "register:40f0:8", ["const:9e782c:8", "const:4:8"]]
- 009e782c ["CALL", null, ["callee:00c591e0:8"]]
+ 009e7b94 ["INT_ADD", "register:40f0:8", ["const:9e7b94:8", "const:4:8"]]
+ 009e7b94 ["CALL", null, ["callee:00c591e0:8"]]
- 009e782c bytes c9c50994
+ 009e7b94 bytes 93c50994
- 009e783c ["INT_ADD", "register:40f0:8", ["const:9e783c:8", "const:4:8"]]
- 009e783c ["CALL", null, ["callee:00c591e0:8"]]
+ 009e7ba4 ["INT_ADD", "register:40f0:8", ["const:9e7ba4:8", "const:4:8"]]
+ 009e7ba4 ["CALL", null, ["callee:00c591e0:8"]]
- 009e783c bytes c5c50994
+ 009e7ba4 bytes 8fc50994
- 009e784c ["INT_ADD", "register:40f0:8", ["const:9e784c:8", "const:4:8"]]
- 009e784c ["CALL", null, ["callee:00c591e0:8"]]
+ 009e7bb4 ["INT_ADD", "register:40f0:8", ["const:9e7bb4:8", "const:4:8"]]
+ 009e7bb4 ["CALL", null, ["callee:00c591e0:8"]]
- 009e784c bytes c1c50994
+ 009e7bb4 bytes 8bc50994
~~~


<a id="compare-7cb008e112fc72a0cd4c2d7612ff5402"></a>

### [`009e7860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7860.md) → [`009e7bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7bc8.md) FUN_009e7bc8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e40ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e40ec.md) · 呼出先 3件 [`009e7b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7b24.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5b8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8c0.md)
- 新版 呼出元 1件 [`009e4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4454.md) · 呼出先 3件 [`009e7e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e792c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7860.md#insn-009e792c) · [`009e79b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7860.md#insn-009e79b8) · [`009e79d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7860.md#insn-009e79d4)
- 新版 [`009e7c94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7bc8.md#insn-009e7c94) · [`009e7d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7bc8.md#insn-009e7d20) · [`009e7d3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7bc8.md#insn-009e7d3c)

~~~diff
- 009e792c ["INT_ADD", "register:40f0:8", ["const:9e792c:8", "const:4:8"]]
- 009e792c ["CALL", null, ["callee:00c591c0:8"]]
+ 009e7c94 ["INT_ADD", "register:40f0:8", ["const:9e7c94:8", "const:4:8"]]
+ 009e7c94 ["CALL", null, ["callee:00c591c0:8"]]
- 009e792c bytes 81c50994
+ 009e7c94 bytes 4bc50994
- 009e79b8 ["INT_ADD", "register:40f0:8", ["const:9e79b8:8", "const:4:8"]]
- 009e79b8 ["CALL", null, ["callee:00c5bb50:8"]]
+ 009e7d20 ["INT_ADD", "register:40f0:8", ["const:9e7d20:8", "const:4:8"]]
+ 009e7d20 ["CALL", null, ["callee:00c5bb50:8"]]
- 009e79b8 bytes c2cf0994
+ 009e7d20 bytes 8ccf0994
- 009e79d4 ["INT_ADD", "register:40f0:8", ["const:9e79d4:8", "const:4:8"]]
- 009e79d4 ["CALL", null, ["callee:009e7e8c:8"]]
+ 009e7d3c ["INT_ADD", "register:40f0:8", ["const:9e7d3c:8", "const:4:8"]]
+ 009e7d3c ["CALL", null, ["callee:009e7e8c:8"]]
- 009e79d4 bytes 54000094
+ 009e7d3c bytes 54000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a3aba55931de10c8b6ee01166fbad540"></a>

### [`009e7b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7b24.md) → [`009e7e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md) FUN_009e7e8c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009e7860`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7860.md) [`009e9458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md) · 呼出先 3件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009e7bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7bc8.md) [`009e97c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md) · 呼出先 3件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e7b48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7b24.md#insn-009e7b48) · [`009e7b5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7b24.md#insn-009e7b5c) · [`009e7bbc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7b24.md#insn-009e7bbc)
- 新版 [`009e7eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md#insn-009e7eb0) · [`009e7ec4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md#insn-009e7ec4) · [`009e7f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md#insn-009e7f24)

~~~diff
- 009e7b48 ["INT_ADD", "register:40f0:8", ["const:9e7b48:8", "const:4:8"]]
- 009e7b48 ["CALL", null, ["callee:00c591c0:8"]]
+ 009e7eb0 ["INT_ADD", "register:40f0:8", ["const:9e7eb0:8", "const:4:8"]]
+ 009e7eb0 ["CALL", null, ["callee:00c591c0:8"]]
- 009e7b48 bytes fac40994
+ 009e7eb0 bytes c4c40994
- 009e7b5c ["INT_ADD", "register:40f0:8", ["const:9e7b5c:8", "const:4:8"]]
- 009e7b5c ["CALL", null, ["callee:00c591e0:8"]]
+ 009e7ec4 ["INT_ADD", "register:40f0:8", ["const:9e7ec4:8", "const:4:8"]]
+ 009e7ec4 ["CALL", null, ["callee:00c591e0:8"]]
- 009e7b5c bytes fdc40994
+ 009e7ec4 bytes c7c40994
- 009e7bbc ["INT_ADD", "register:40f0:8", ["const:9e7bbc:8", "const:4:8"]]
- 009e7bbc ["CALL", null, ["callee:00c591e0:8"]]
+ 009e7f24 ["INT_ADD", "register:40f0:8", ["const:9e7f24:8", "const:4:8"]]
+ 009e7f24 ["CALL", null, ["callee:00c591e0:8"]]
- 009e7bbc bytes e5c40994
+ 009e7f24 bytes afc40994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c76940f018cc0669e318a16251dc5e78"></a>

### [`009e7c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md) → [`009e7fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md) FUN_009e7fe8

採用 · 移動量 `+0x368` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009e40ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e40ec.md) [`009e7c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md) · 呼出先 7件 [`009e7c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md) [`009e8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8bb0.md) [`009e8e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8e40.md) [`009e9124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9124.md) [`009e9458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md)
- 新版 呼出元 2件 [`009e4454`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4454.md) [`009e7fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md) · 呼出先 7件 [`009e7fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md) [`009e8f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e8/009e8f18.md) [`009e91a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e91a8.md) [`009e948c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e948c.md) [`009e97c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e7d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md#insn-009e7d70) · [`009e7d98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md#insn-009e7d98) · [`009e7db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md#insn-009e7db0)
- 新版 [`009e80d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md#insn-009e80d8) · [`009e8100`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md#insn-009e8100) · [`009e8118`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md#insn-009e8118)

~~~diff
- 009e7d70 ["INT_ADD", "register:40f0:8", ["const:9e7d70:8", "const:4:8"]]
- 009e7d70 ["CALL", null, ["callee:009e91a8:8"]]
+ 009e80d8 ["INT_ADD", "register:40f0:8", ["const:9e80d8:8", "const:4:8"]]
+ 009e80d8 ["CALL", null, ["callee:009e91a8:8"]]
- 009e7d70 bytes 34040094
+ 009e80d8 bytes 34040094
- 009e7d98 ["INT_ADD", "register:40f0:8", ["const:9e7d98:8", "const:4:8"]]
- 009e7d98 ["CALL", null, ["callee:009e91a8:8"]]
+ 009e8100 ["INT_ADD", "register:40f0:8", ["const:9e8100:8", "const:4:8"]]
+ 009e8100 ["CALL", null, ["callee:009e91a8:8"]]
- 009e7d98 bytes 2a040094
+ 009e8100 bytes 2a040094
- 009e7db0 ["INT_ADD", "register:40f0:8", ["const:9e7db0:8", "const:4:8"]]
- 009e7db0 ["CALL", null, ["callee:009e91a8:8"]]
+ 009e8118 ["INT_ADD", "register:40f0:8", ["const:9e8118:8", "const:4:8"]]
+ 009e8118 ["CALL", null, ["callee:009e91a8:8"]]
- 009e7db0 bytes 24040094
+ 009e8118 bytes 24040094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-064ef80dd9d1dc38653cb21f3671ad82"></a>

### [`009e8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8bb0.md) → [`009e8f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e8/009e8f18.md) FUN_009e8f18

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009e7c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md) [`009e9124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9124.md) · 呼出先 3件 [`009e9458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md) [`009e971c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e971c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`009e7fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md) [`009e948c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e948c.md) · 呼出先 3件 [`009e97c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md) [`009e9a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9a84.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e8bf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8bb0.md#insn-009e8bf8) · [`009e8c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8bb0.md#insn-009e8c1c) · [`009e8c40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8bb0.md#insn-009e8c40)
- 新版 [`009e8f60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e8/009e8f18.md#insn-009e8f60) · [`009e8f84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e8/009e8f18.md#insn-009e8f84) · [`009e8fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e8/009e8f18.md#insn-009e8fa8)

~~~diff
- 009e8bf8 ["INT_ADD", "register:40f0:8", ["const:9e8bf8:8", "const:4:8"]]
- 009e8bf8 ["CALL", null, ["callee:009e9a84:8"]]
+ 009e8f60 ["INT_ADD", "register:40f0:8", ["const:9e8f60:8", "const:4:8"]]
+ 009e8f60 ["CALL", null, ["callee:009e9a84:8"]]
- 009e8bf8 bytes c9020094
+ 009e8f60 bytes c9020094
- 009e8c1c ["INT_ADD", "register:40f0:8", ["const:9e8c1c:8", "const:4:8"]]
- 009e8c1c ["CALL", null, ["callee:009e97c0:8"]]
+ 009e8f84 ["INT_ADD", "register:40f0:8", ["const:9e8f84:8", "const:4:8"]]
+ 009e8f84 ["CALL", null, ["callee:009e97c0:8"]]
- 009e8c1c bytes 0f020094
+ 009e8f84 bytes 0f020094
- 009e8c40 ["INT_ADD", "register:40f0:8", ["const:9e8c40:8", "const:4:8"]]
- 009e8c40 ["CALL", null, ["callee:009e97c0:8"]]
+ 009e8fa8 ["INT_ADD", "register:40f0:8", ["const:9e8fa8:8", "const:4:8"]]
+ 009e8fa8 ["CALL", null, ["callee:009e97c0:8"]]
- 009e8c40 bytes 06020094
+ 009e8fa8 bytes 06020094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec596b742b14ea66e95ef0a09a6d056a"></a>

### [`009e8e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8e40.md) → [`009e91a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e91a8.md) FUN_009e91a8

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009e7c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md) [`009e9124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9124.md) [`009e971c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e971c.md) · 呼出先 2件 [`009e9458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`009e7fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md) [`009e948c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e948c.md) [`009e9a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9a84.md) · 呼出先 2件 [`009e97c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e8e94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8e40.md#insn-009e8e94) · [`009e8eb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8e40.md#insn-009e8eb8) · [`009e8ee4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8e40.md#insn-009e8ee4)
- 新版 [`009e91fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e91a8.md#insn-009e91fc) · [`009e9220`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e91a8.md#insn-009e9220) · [`009e924c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e91a8.md#insn-009e924c)

~~~diff
- 009e8e94 ["INT_ADD", "register:40f0:8", ["const:9e8e94:8", "const:4:8"]]
- 009e8e94 ["CALL", null, ["callee:009e97c0:8"]]
+ 009e91fc ["INT_ADD", "register:40f0:8", ["const:9e91fc:8", "const:4:8"]]
+ 009e91fc ["CALL", null, ["callee:009e97c0:8"]]
- 009e8e94 bytes 71010094
+ 009e91fc bytes 71010094
- 009e8eb8 ["INT_ADD", "register:40f0:8", ["const:9e8eb8:8", "const:4:8"]]
- 009e8eb8 ["CALL", null, ["callee:009e97c0:8"]]
+ 009e9220 ["INT_ADD", "register:40f0:8", ["const:9e9220:8", "const:4:8"]]
+ 009e9220 ["CALL", null, ["callee:009e97c0:8"]]
- 009e8eb8 bytes 68010094
+ 009e9220 bytes 68010094
- 009e8ee4 ["INT_ADD", "register:40f0:8", ["const:9e8ee4:8", "const:4:8"]]
- 009e8ee4 ["CALL", null, ["callee:009e97c0:8"]]
+ 009e924c ["INT_ADD", "register:40f0:8", ["const:9e924c:8", "const:4:8"]]
+ 009e924c ["CALL", null, ["callee:009e97c0:8"]]
- 009e8ee4 bytes 5d010094
+ 009e924c bytes 5d010094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c45771acc0d98e2320b6bf7be1a03375"></a>

### [`009e9124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9124.md) → [`009e948c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e948c.md) FUN_009e948c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e7c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md) · 呼出先 5件 [`009e8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8bb0.md) [`009e8e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8e40.md) [`009e9458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md) [`009e971c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e971c.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009e7fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md) · 呼出先 5件 [`009e8f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e8/009e8f18.md) [`009e91a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e91a8.md) [`009e97c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md) [`009e9a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9a84.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e91c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9124.md#insn-009e91c0) · [`009e91fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9124.md#insn-009e91fc) · [`009e9220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9124.md#insn-009e9220)
- 新版 [`009e9528`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e948c.md#insn-009e9528) · [`009e9564`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e948c.md#insn-009e9564) · [`009e9588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e948c.md#insn-009e9588)

~~~diff
- 009e91c0 ["INT_ADD", "register:40f0:8", ["const:9e91c0:8", "const:4:8"]]
- 009e91c0 ["CALL", null, ["callee:009e8f18:8"]]
+ 009e9528 ["INT_ADD", "register:40f0:8", ["const:9e9528:8", "const:4:8"]]
+ 009e9528 ["CALL", null, ["callee:009e8f18:8"]]
- 009e91c0 bytes 7cfeff97
+ 009e9528 bytes 7cfeff97
- 009e91fc ["INT_ADD", "register:40f0:8", ["const:9e91fc:8", "const:4:8"]]
- 009e91fc ["CALL", null, ["callee:009e97c0:8"]]
+ 009e9564 ["INT_ADD", "register:40f0:8", ["const:9e9564:8", "const:4:8"]]
+ 009e9564 ["CALL", null, ["callee:009e97c0:8"]]
- 009e91fc bytes 97000094
+ 009e9564 bytes 97000094
- 009e9220 ["INT_ADD", "register:40f0:8", ["const:9e9220:8", "const:4:8"]]
- 009e9220 ["CALL", null, ["callee:009e97c0:8"]]
+ 009e9588 ["INT_ADD", "register:40f0:8", ["const:9e9588:8", "const:4:8"]]
+ 009e9588 ["CALL", null, ["callee:009e97c0:8"]]
- 009e9220 bytes 8e000094
+ 009e9588 bytes 8e000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-9b0eb8d03adcfc75ce71e8d2d1d914df"></a>

### [`009e9458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md) → [`009e97c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md) FUN_009e97c0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`009e7c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md) [`009e8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8bb0.md) [`009e8e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8e40.md) [`009e9124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9124.md) [`009e971c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e971c.md) · 呼出先 3件 [`009e7b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7b24.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c5b8c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b8c0.md)
- 新版 呼出元 5件 [`009e7fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md) [`009e8f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e8/009e8f18.md) [`009e91a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e91a8.md) [`009e948c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e948c.md) [`009e9a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9a84.md) · 呼出先 3件 [`009e7e8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7e8c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c5bb50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bb50.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e9524`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md#insn-009e9524) · [`009e95b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md#insn-009e95b0) · [`009e95cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md#insn-009e95cc)
- 新版 [`009e988c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md#insn-009e988c) · [`009e9918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md#insn-009e9918) · [`009e9934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md#insn-009e9934)

~~~diff
- 009e9524 ["INT_ADD", "register:40f0:8", ["const:9e9524:8", "const:4:8"]]
- 009e9524 ["CALL", null, ["callee:00c591c0:8"]]
+ 009e988c ["INT_ADD", "register:40f0:8", ["const:9e988c:8", "const:4:8"]]
+ 009e988c ["CALL", null, ["callee:00c591c0:8"]]
- 009e9524 bytes 83be0994
+ 009e988c bytes 4dbe0994
- 009e95b0 ["INT_ADD", "register:40f0:8", ["const:9e95b0:8", "const:4:8"]]
- 009e95b0 ["CALL", null, ["callee:00c5bb50:8"]]
+ 009e9918 ["INT_ADD", "register:40f0:8", ["const:9e9918:8", "const:4:8"]]
+ 009e9918 ["CALL", null, ["callee:00c5bb50:8"]]
- 009e95b0 bytes c4c80994
+ 009e9918 bytes 8ec80994
- 009e95cc ["INT_ADD", "register:40f0:8", ["const:9e95cc:8", "const:4:8"]]
- 009e95cc ["CALL", null, ["callee:009e7e8c:8"]]
+ 009e9934 ["INT_ADD", "register:40f0:8", ["const:9e9934:8", "const:4:8"]]
+ 009e9934 ["CALL", null, ["callee:009e7e8c:8"]]
- 009e95cc bytes 56f9ff97
+ 009e9934 bytes 56f9ff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f08d3b6a13fd348f81c3a4066d437d84"></a>

### [`009e971c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e971c.md) → [`009e9a84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9a84.md) FUN_009e9a84

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009e7c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e7/009e7c80.md) [`009e8bb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8bb0.md) [`009e9124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9124.md) · 呼出先 3件 [`009e8e40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e8/009e8e40.md) [`009e9458`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e9458.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 3件 [`009e7fe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e7/009e7fe8.md) [`009e8f18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e8/009e8f18.md) [`009e948c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e948c.md) · 呼出先 3件 [`009e91a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e91a8.md) [`009e97c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e97c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e975c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e971c.md#insn-009e975c) · [`009e9780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e971c.md#insn-009e9780) · [`009e97a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e971c.md#insn-009e97a4)
- 新版 [`009e9ac4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9a84.md#insn-009e9ac4) · [`009e9ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9a84.md#insn-009e9ae8) · [`009e9b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9a84.md#insn-009e9b0c)

~~~diff
- 009e975c ["INT_ADD", "register:40f0:8", ["const:9e975c:8", "const:4:8"]]
- 009e975c ["CALL", null, ["callee:009e91a8:8"]]
+ 009e9ac4 ["INT_ADD", "register:40f0:8", ["const:9e9ac4:8", "const:4:8"]]
+ 009e9ac4 ["CALL", null, ["callee:009e91a8:8"]]
- 009e975c bytes b9fdff97
+ 009e9ac4 bytes b9fdff97
- 009e9780 ["INT_ADD", "register:40f0:8", ["const:9e9780:8", "const:4:8"]]
- 009e9780 ["CALL", null, ["callee:009e97c0:8"]]
+ 009e9ae8 ["INT_ADD", "register:40f0:8", ["const:9e9ae8:8", "const:4:8"]]
+ 009e9ae8 ["CALL", null, ["callee:009e97c0:8"]]
- 009e9780 bytes 36ffff97
+ 009e9ae8 bytes 36ffff97
- 009e97a4 ["INT_ADD", "register:40f0:8", ["const:9e97a4:8", "const:4:8"]]
- 009e97a4 ["CALL", null, ["callee:009e97c0:8"]]
+ 009e9b0c ["INT_ADD", "register:40f0:8", ["const:9e9b0c:8", "const:4:8"]]
+ 009e9b0c ["CALL", null, ["callee:009e97c0:8"]]
- 009e97a4 bytes 2dffff97
+ 009e9b0c bytes 2dffff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b8834decceac67290e60f18c61261d69"></a>

### [`009e991c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e991c.md) → [`009e9c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9c84.md) FUN_009e9c84

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009e4b40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e4/009e4b40.md) · 呼出先 3件 [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`0086bb3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086bb3c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009e4ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e4/009e4ea8.md) · 呼出先 3件 [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`0086bea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086bea4.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e9980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e991c.md#insn-009e9980) · [`009e9990`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e991c.md#insn-009e9990) · [`009e999c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e991c.md#insn-009e999c)
- 新版 [`009e9ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9c84.md#insn-009e9ce8) · [`009e9cf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9c84.md#insn-009e9cf8) · [`009e9d04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9c84.md#insn-009e9d04)

~~~diff
- 009e9980 ["INT_ADD", "register:40f0:8", ["const:9e9980:8", "const:4:8"]]
- 009e9980 ["CALL", null, ["callee:00494980:8"]]
+ 009e9ce8 ["INT_ADD", "register:40f0:8", ["const:9e9ce8:8", "const:4:8"]]
+ 009e9ce8 ["CALL", null, ["callee:00494980:8"]]
- 009e9980 bytes fcabea97
+ 009e9ce8 bytes 26abea97
- 009e9990 ["INT_ADD", "register:40f0:8", ["const:9e9990:8", "const:4:8"]]
- 009e9990 ["CALL", null, ["callee:00c591e0:8"]]
+ 009e9cf8 ["INT_ADD", "register:40f0:8", ["const:9e9cf8:8", "const:4:8"]]
+ 009e9cf8 ["CALL", null, ["callee:00c591e0:8"]]
- 009e9990 bytes 70bd0994
+ 009e9cf8 bytes 3abd0994
- 009e999c ["INT_ADD", "register:40f0:8", ["const:9e999c:8", "const:4:8"]]
- 009e999c ["CALL", null, ["callee:0086bea4:8"]]
+ 009e9d04 ["INT_ADD", "register:40f0:8", ["const:9e9d04:8", "const:4:8"]]
+ 009e9d04 ["CALL", null, ["callee:0086bea4:8"]]
- 009e999c bytes 6808fa97
+ 009e9d04 bytes 6808fa97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08f90c9653b2be7959a12529c9d478b2"></a>

### [`009e99b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99b8.md) → [`009e9d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md) FUN_009e9d20

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009e3464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3464.md) [`009e99b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99b8.md) · 呼出先 2件 [`009e99b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99b8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009e37cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e37cc.md) [`009e9d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md) · 呼出先 2件 [`009e9d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e99d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99b8.md#insn-009e99d8) · [`009e99e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99b8.md#insn-009e99e4)
- 新版 [`009e9d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md#insn-009e9d40) · [`009e9d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d20.md#insn-009e9d4c)

~~~diff
- 009e99d8 ["INT_ADD", "register:40f0:8", ["const:9e99d8:8", "const:4:8"]]
- 009e99d8 ["CALL", null, ["local:b0:8"]]
+ 009e9d40 ["INT_ADD", "register:40f0:8", ["const:9e9d40:8", "const:4:8"]]
+ 009e9d40 ["CALL", null, ["local:b0:8"]]
- 009e99d8 bytes f8ffff97
+ 009e9d40 bytes f8ffff97
- 009e99e4 ["INT_ADD", "register:40f0:8", ["const:9e99e4:8", "const:4:8"]]
- 009e99e4 ["CALL", null, ["local:b0:8"]]
+ 009e9d4c ["INT_ADD", "register:40f0:8", ["const:9e9d4c:8", "const:4:8"]]
+ 009e9d4c ["CALL", null, ["local:b0:8"]]
- 009e99e4 bytes f5ffff97
+ 009e9d4c bytes f5ffff97
~~~


<a id="compare-62310128b6531978106a128c8c4cd2e4"></a>

### [`009e99fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99fc.md) → [`009e9d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md) FUN_009e9d64

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009e3464`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e3/009e3464.md) [`009e99fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99fc.md) · 呼出先 2件 [`009e99fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99fc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009e37cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e3/009e37cc.md) [`009e9d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md) · 呼出先 2件 [`009e9d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009e9a1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99fc.md#insn-009e9a1c) · [`009e9a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009e9/009e99fc.md#insn-009e9a28)
- 新版 [`009e9d84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md#insn-009e9d84) · [`009e9d90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009e9/009e9d64.md#insn-009e9d90)

~~~diff
- 009e9a1c ["INT_ADD", "register:40f0:8", ["const:9e9a1c:8", "const:4:8"]]
- 009e9a1c ["CALL", null, ["local:b0:8"]]
+ 009e9d84 ["INT_ADD", "register:40f0:8", ["const:9e9d84:8", "const:4:8"]]
+ 009e9d84 ["CALL", null, ["local:b0:8"]]
- 009e9a1c bytes f8ffff97
+ 009e9d84 bytes f8ffff97
- 009e9a28 ["INT_ADD", "register:40f0:8", ["const:9e9a28:8", "const:4:8"]]
- 009e9a28 ["CALL", null, ["local:b0:8"]]
+ 009e9d90 ["INT_ADD", "register:40f0:8", ["const:9e9d90:8", "const:4:8"]]
+ 009e9d90 ["CALL", null, ["local:b0:8"]]
- 009e9a28 bytes f5ffff97
+ 009e9d90 bytes f5ffff97
~~~


<a id="compare-5df24968d77d4ddf875c5025acb42baf"></a>

### [`009ea3d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ea/009ea3d8.md) → [`009ea740`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ea/009ea740.md) FUN_009ea740

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ebf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009eb/009ebf84.md) · 呼出先 2件 [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`0045a0d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0045a/0045a0d4.md)
- 新版 呼出元 1件 [`009ec2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ec/009ec2ec.md) · 呼出先 2件 [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`0045a0e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0045a/0045a0e4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ea3fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ea/009ea3d8.md#insn-009ea3fc) · [`009ea440`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ea/009ea3d8.md#insn-009ea440) · [`009ea45c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ea/009ea3d8.md#insn-009ea45c)
- 新版 [`009ea764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ea/009ea740.md#insn-009ea764) · [`009ea7a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ea/009ea740.md#insn-009ea7a8) · [`009ea7c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ea/009ea740.md#insn-009ea7c4)

~~~diff
- 009ea3fc ["INT_ADD", "register:40f0:8", ["const:9ea3fc:8", "const:4:8"]]
- 009ea3fc ["CALL", null, ["callee:004413fc:8"]]
+ 009ea764 ["INT_ADD", "register:40f0:8", ["const:9ea764:8", "const:4:8"]]
+ 009ea764 ["CALL", null, ["callee:004413fc:8"]]
- 009ea3fc bytes fc5be997
+ 009ea764 bytes 265be997
- 009ea440 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ea440 ["INT_ADD", "register:40f0:8", ["const:9ea440:8", "const:4:8"]]
- 009ea440 ["CALLIND", null, ["register:0:8"]]
+ 009ea7a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ea7a8 ["INT_ADD", "register:40f0:8", ["const:9ea7a8:8", "const:4:8"]]
+ 009ea7a8 ["CALLIND", null, ["register:0:8"]]
- 009ea440 bytes 00013fd6
+ 009ea7a8 bytes 00013fd6
- 009ea45c ["INT_ADD", "register:40f0:8", ["const:9ea45c:8", "const:4:8"]]
- 009ea45c ["CALL", null, ["callee:0045a0e4:8"]]
+ 009ea7c4 ["INT_ADD", "register:40f0:8", ["const:9ea7c4:8", "const:4:8"]]
+ 009ea7c4 ["CALL", null, ["callee:0045a0e4:8"]]
- 009ea45c bytes 1ebfe997
+ 009ea7c4 bytes 48bee997
~~~


<a id="compare-50612e1116ab44da8a2af536d69c9f29"></a>

### [`009ed078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed078.md) → [`009ed3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed3e0.md) FUN_009ed3e0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ebf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009eb/009ebf84.md) · 呼出先 1件 [`009f3e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3e64.md)
- 新版 呼出元 1件 [`009ec2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ec/009ec2ec.md) · 呼出先 1件 [`009f41cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f41cc.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ed0ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed078.md#insn-009ed0ac)
- 新版 [`009ed414`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed3e0.md#insn-009ed414)

~~~diff
- 009ed0ac ["INT_ADD", "register:40f0:8", ["const:9ed0ac:8", "const:4:8"]]
- 009ed0ac ["CALL", null, ["callee:009f41cc:8"]]
+ 009ed414 ["INT_ADD", "register:40f0:8", ["const:9ed414:8", "const:4:8"]]
+ 009ed414 ["CALL", null, ["callee:009f41cc:8"]]
- 009ed0ac bytes 6e1b0094
+ 009ed414 bytes 6e1b0094
~~~


<a id="compare-5db39edc72d79a9279ff760423128ccc"></a>

### [`009ed0c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed0c0.md) → [`009ed428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed428.md) FUN_009ed428

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ebf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009eb/009ebf84.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`009ec2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ec/009ec2ec.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ed0dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed0c0.md#insn-009ed0dc) · [`009ed0fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed0c0.md#insn-009ed0fc)
- 新版 [`009ed444`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed428.md#insn-009ed444) · [`009ed464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed428.md#insn-009ed464)

~~~diff
- 009ed0dc ["INT_ADD", "register:40f0:8", ["const:9ed0dc:8", "const:4:8"]]
- 009ed0dc ["CALL", null, ["callee:00c55020:8"]]
+ 009ed444 ["INT_ADD", "register:40f0:8", ["const:9ed444:8", "const:4:8"]]
+ 009ed444 ["CALL", null, ["callee:00c55020:8"]]
- 009ed0dc bytes 2d9f0994
+ 009ed444 bytes f79e0994
- 009ed0fc ["COPY", "register:0:8", ["register:4040:8"]]
- 009ed0fc ["INT_ADD", "register:40f0:8", ["const:9ed0fc:8", "const:4:8"]]
- 009ed0fc ["CALLIND", null, ["register:0:8"]]
+ 009ed464 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ed464 ["INT_ADD", "register:40f0:8", ["const:9ed464:8", "const:4:8"]]
+ 009ed464 ["CALLIND", null, ["register:0:8"]]
- 009ed0fc bytes 00013fd6
+ 009ed464 bytes 00013fd6
~~~


<a id="compare-a8d1bc7f65b355faafe19fc23f3c4745"></a>

### [`009ed110`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed110.md) → [`009ed478`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed478.md) FUN_009ed478

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ebf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009eb/009ebf84.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`009ec2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ec/009ec2ec.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ed12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed110.md#insn-009ed12c) · [`009ed14c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed110.md#insn-009ed14c)
- 新版 [`009ed494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed478.md#insn-009ed494) · [`009ed4b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed478.md#insn-009ed4b4)

~~~diff
- 009ed12c ["INT_ADD", "register:40f0:8", ["const:9ed12c:8", "const:4:8"]]
- 009ed12c ["CALL", null, ["callee:00c55020:8"]]
+ 009ed494 ["INT_ADD", "register:40f0:8", ["const:9ed494:8", "const:4:8"]]
+ 009ed494 ["CALL", null, ["callee:00c55020:8"]]
- 009ed12c bytes 199f0994
+ 009ed494 bytes e39e0994
- 009ed14c ["COPY", "register:0:8", ["register:4040:8"]]
- 009ed14c ["INT_ADD", "register:40f0:8", ["const:9ed14c:8", "const:4:8"]]
- 009ed14c ["CALLIND", null, ["register:0:8"]]
+ 009ed4b4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ed4b4 ["INT_ADD", "register:40f0:8", ["const:9ed4b4:8", "const:4:8"]]
+ 009ed4b4 ["CALLIND", null, ["register:0:8"]]
- 009ed14c bytes 00013fd6
+ 009ed4b4 bytes 00013fd6
~~~


<a id="compare-9039e6e0d300fb820920c4673985d68d"></a>

### [`009ed160`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed160.md) → [`009ed4c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed4c8.md) FUN_009ed4c8

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ebf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009eb/009ebf84.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`009ec2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ec/009ec2ec.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ed17c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed160.md#insn-009ed17c) · [`009ed19c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed160.md#insn-009ed19c)
- 新版 [`009ed4e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed4c8.md#insn-009ed4e4) · [`009ed504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed4c8.md#insn-009ed504)

~~~diff
- 009ed17c ["INT_ADD", "register:40f0:8", ["const:9ed17c:8", "const:4:8"]]
- 009ed17c ["CALL", null, ["callee:00c55020:8"]]
+ 009ed4e4 ["INT_ADD", "register:40f0:8", ["const:9ed4e4:8", "const:4:8"]]
+ 009ed4e4 ["CALL", null, ["callee:00c55020:8"]]
- 009ed17c bytes 059f0994
+ 009ed4e4 bytes cf9e0994
- 009ed19c ["COPY", "register:0:8", ["register:4040:8"]]
- 009ed19c ["INT_ADD", "register:40f0:8", ["const:9ed19c:8", "const:4:8"]]
- 009ed19c ["CALLIND", null, ["register:0:8"]]
+ 009ed504 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ed504 ["INT_ADD", "register:40f0:8", ["const:9ed504:8", "const:4:8"]]
+ 009ed504 ["CALLIND", null, ["register:0:8"]]
- 009ed19c bytes 00013fd6
+ 009ed504 bytes 00013fd6
~~~


<a id="compare-6df644ef792d921c2b9ed2b7c6366fac"></a>

### [`009ed1b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed1b0.md) → [`009ed518`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed518.md) FUN_009ed518

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ebf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009eb/009ebf84.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`009ec2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ec/009ec2ec.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ed1cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed1b0.md#insn-009ed1cc) · [`009ed1ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed1b0.md#insn-009ed1ec)
- 新版 [`009ed534`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed518.md#insn-009ed534) · [`009ed554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed518.md#insn-009ed554)

~~~diff
- 009ed1cc ["INT_ADD", "register:40f0:8", ["const:9ed1cc:8", "const:4:8"]]
- 009ed1cc ["CALL", null, ["callee:00c55020:8"]]
+ 009ed534 ["INT_ADD", "register:40f0:8", ["const:9ed534:8", "const:4:8"]]
+ 009ed534 ["CALL", null, ["callee:00c55020:8"]]
- 009ed1cc bytes f19e0994
+ 009ed534 bytes bb9e0994
- 009ed1ec ["COPY", "register:0:8", ["register:4040:8"]]
- 009ed1ec ["INT_ADD", "register:40f0:8", ["const:9ed1ec:8", "const:4:8"]]
- 009ed1ec ["CALLIND", null, ["register:0:8"]]
+ 009ed554 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ed554 ["INT_ADD", "register:40f0:8", ["const:9ed554:8", "const:4:8"]]
+ 009ed554 ["CALLIND", null, ["register:0:8"]]
- 009ed1ec bytes 00013fd6
+ 009ed554 bytes 00013fd6
~~~


<a id="compare-47577e3f4e520072a52956585322682f"></a>

### [`009ed200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed200.md) → [`009ed568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed568.md) FUN_009ed568

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ebf84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009eb/009ebf84.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`009ec2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ec/009ec2ec.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ed21c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed200.md#insn-009ed21c) · [`009ed23c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed200.md#insn-009ed23c)
- 新版 [`009ed584`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed568.md#insn-009ed584) · [`009ed5a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed568.md#insn-009ed5a4)

~~~diff
- 009ed21c ["INT_ADD", "register:40f0:8", ["const:9ed21c:8", "const:4:8"]]
- 009ed21c ["CALL", null, ["callee:00c55020:8"]]
+ 009ed584 ["INT_ADD", "register:40f0:8", ["const:9ed584:8", "const:4:8"]]
+ 009ed584 ["CALL", null, ["callee:00c55020:8"]]
- 009ed21c bytes dd9e0994
+ 009ed584 bytes a79e0994
- 009ed23c ["COPY", "register:0:8", ["register:4040:8"]]
- 009ed23c ["INT_ADD", "register:40f0:8", ["const:9ed23c:8", "const:4:8"]]
- 009ed23c ["CALLIND", null, ["register:0:8"]]
+ 009ed5a4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ed5a4 ["INT_ADD", "register:40f0:8", ["const:9ed5a4:8", "const:4:8"]]
+ 009ed5a4 ["CALLIND", null, ["register:0:8"]]
- 009ed23c bytes 00013fd6
+ 009ed5a4 bytes 00013fd6
~~~


<a id="compare-cccb4a4d5c90b7c370e05080b0a5bf1f"></a>

### [`009edf6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009edf6c.md) → [`009ee2d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee2d4.md) FUN_009ee2d4

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ed95c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed95c.md) · 呼出先 2件 [`009f44ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f44ac.md) [`00c5b9d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c5b/00c5b9d0.md)
- 新版 呼出元 1件 [`009edcc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009edcc4.md) · 呼出先 2件 [`009f4814`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4814.md) [`00c5bc60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c5b/00c5bc60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ee020`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009edf6c.md#insn-009ee020) · [`009ee03c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009edf6c.md#insn-009ee03c)
- 新版 [`009ee388`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee2d4.md#insn-009ee388) · [`009ee3a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee2d4.md#insn-009ee3a4)

~~~diff
- 009ee020 ["INT_ADD", "register:40f0:8", ["const:9ee020:8", "const:4:8"]]
- 009ee020 ["CALL", null, ["callee:009f4814:8"]]
+ 009ee388 ["INT_ADD", "register:40f0:8", ["const:9ee388:8", "const:4:8"]]
+ 009ee388 ["CALL", null, ["callee:009f4814:8"]]
- 009ee020 bytes 23190094
+ 009ee388 bytes 23190094
- 009ee03c ["INT_ADD", "register:40f0:8", ["const:9ee03c:8", "const:4:8"]]
- 009ee03c ["CALL", null, ["callee:00c5bc60:8"]]
+ 009ee3a4 ["INT_ADD", "register:40f0:8", ["const:9ee3a4:8", "const:4:8"]]
+ 009ee3a4 ["CALL", null, ["callee:00c5bc60:8"]]
- 009ee03c bytes 65b60994
+ 009ee3a4 bytes 2fb60994
~~~


<a id="compare-c29f30ed426591648fac6c4834075348"></a>

### [`009ee0c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009ee0c8.md) → [`009ee430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee430.md) FUN_009ee430

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ee0e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009ee0c8.md#insn-009ee0e4) · [`009ee104`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009ee0c8.md#insn-009ee104)
- 新版 [`009ee44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee430.md#insn-009ee44c) · [`009ee46c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee430.md#insn-009ee46c)

~~~diff
- 009ee0e4 ["INT_ADD", "register:40f0:8", ["const:9ee0e4:8", "const:4:8"]]
- 009ee0e4 ["CALL", null, ["callee:00c55020:8"]]
+ 009ee44c ["INT_ADD", "register:40f0:8", ["const:9ee44c:8", "const:4:8"]]
+ 009ee44c ["CALL", null, ["callee:00c55020:8"]]
- 009ee0e4 bytes 2b9b0994
+ 009ee44c bytes f59a0994
- 009ee104 ["COPY", "register:0:8", ["register:4040:8"]]
- 009ee104 ["INT_ADD", "register:40f0:8", ["const:9ee104:8", "const:4:8"]]
- 009ee104 ["CALLIND", null, ["register:0:8"]]
+ 009ee46c ["COPY", "register:0:8", ["register:4040:8"]]
+ 009ee46c ["INT_ADD", "register:40f0:8", ["const:9ee46c:8", "const:4:8"]]
+ 009ee46c ["CALLIND", null, ["register:0:8"]]
- 009ee104 bytes 00013fd6
+ 009ee46c bytes 00013fd6
~~~


<a id="compare-f63f82e11cd40d227606ae646097fb3f"></a>

### [`009eeefc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009eeefc.md) → [`009ef264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef264.md) FUN_009ef264

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ef138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009ef138.md) · 呼出先 7件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`004413ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/004413ec.md) [`009eeb3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009eeb3c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009ef4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef4a0.md) · 呼出先 7件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`004413fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/004413fc.md) [`009eeea4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009eeea4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009eef5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009eeefc.md#insn-009eef5c) · [`009eef94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009eeefc.md#insn-009eef94) · [`009eefc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009eeefc.md#insn-009eefc8)
- 新版 [`009ef2c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef264.md#insn-009ef2c4) · [`009ef2fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef264.md#insn-009ef2fc) · [`009ef330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef264.md#insn-009ef330)

~~~diff
- 009eef5c ["INT_ADD", "register:40f0:8", ["const:9eef5c:8", "const:4:8"]]
- 009eef5c ["CALL", null, ["callee:004413fc:8"]]
+ 009ef2c4 ["INT_ADD", "register:40f0:8", ["const:9ef2c4:8", "const:4:8"]]
+ 009ef2c4 ["CALL", null, ["callee:004413fc:8"]]
- 009eef5c bytes 2449e997
+ 009ef2c4 bytes 4e48e997
- 009eef94 ["INT_ADD", "register:40f0:8", ["const:9eef94:8", "const:4:8"]]
- 009eef94 ["CALL", null, ["callee:00c591e0:8"]]
+ 009ef2fc ["INT_ADD", "register:40f0:8", ["const:9ef2fc:8", "const:4:8"]]
+ 009ef2fc ["CALL", null, ["callee:00c591e0:8"]]
- 009eef94 bytes efa70994
+ 009ef2fc bytes b9a70994
- 009eefc8 ["INT_ADD", "register:40f0:8", ["const:9eefc8:8", "const:4:8"]]
- 009eefc8 ["CALL", null, ["callee:00c59390:8"]]
+ 009ef330 ["INT_ADD", "register:40f0:8", ["const:9ef330:8", "const:4:8"]]
+ 009ef330 ["CALL", null, ["callee:00c59390:8"]]
- 009eefc8 bytes 4ea80994
+ 009ef330 bytes 18a80994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0fa22db1527567cb503ae8264b6cd5f8"></a>

### [`009ef138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009ef138.md) → [`009ef4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef4a0.md) FUN_009ef4a0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ef334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009ef334.md) · 呼出先 6件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`009eeefc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009eeefc.md) [`009f37f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f37f4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009ef69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef69c.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009ef264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef264.md) [`009f3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009ef1a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009ef138.md#insn-009ef1a4) · [`009ef214`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009ef138.md#insn-009ef214) · [`009ef258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009ef138.md#insn-009ef258)
- 新版 [`009ef50c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef4a0.md#insn-009ef50c) · [`009ef57c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef4a0.md#insn-009ef57c) · [`009ef5c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef4a0.md#insn-009ef5c0)

~~~diff
- 009ef1a4 ["INT_ADD", "register:40f0:8", ["const:9ef1a4:8", "const:4:8"]]
- 009ef1a4 ["CALL", null, ["callee:00c59390:8"]]
+ 009ef50c ["INT_ADD", "register:40f0:8", ["const:9ef50c:8", "const:4:8"]]
+ 009ef50c ["CALL", null, ["callee:00c59390:8"]]
- 009ef1a4 bytes d7a70994
+ 009ef50c bytes a1a70994
- 009ef214 ["INT_ADD", "register:40f0:8", ["const:9ef214:8", "const:4:8"]]
- 009ef214 ["CALL", null, ["callee:00c591c0:8"]]
+ 009ef57c ["INT_ADD", "register:40f0:8", ["const:9ef57c:8", "const:4:8"]]
+ 009ef57c ["CALL", null, ["callee:00c591c0:8"]]
- 009ef214 bytes 47a70994
+ 009ef57c bytes 11a70994
- 009ef258 ["INT_ADD", "register:40f0:8", ["const:9ef258:8", "const:4:8"]]
- 009ef258 ["CALL", null, ["callee:0043bf14:8"]]
+ 009ef5c0 ["INT_ADD", "register:40f0:8", ["const:9ef5c0:8", "const:4:8"]]
+ 009ef5c0 ["CALL", null, ["callee:0043bf14:8"]]
- 009ef258 bytes 2b33e997
+ 009ef5c0 bytes 5532e997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f8b56f121173ca7fe909c7fdb7500863"></a>

### [`009efcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efcb0.md) → [`009f0018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0018.md) FUN_009f0018

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009efe28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efe28.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`009ef970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009ef970.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c59100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59100.md)
- 新版 呼出元 1件 [`009f0190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0190.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009efcd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009efcd8.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59390.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009efd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efcb0.md#insn-009efd04) · [`009efd70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efcb0.md#insn-009efd70) · [`009efdac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efcb0.md#insn-009efdac)
- 新版 [`009f006c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0018.md#insn-009f006c) · [`009f00d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0018.md#insn-009f00d8) · [`009f0114`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0018.md#insn-009f0114)

~~~diff
- 009efd04 ["INT_ADD", "register:40f0:8", ["const:9efd04:8", "const:4:8"]]
- 009efd04 ["CALL", null, ["callee:00c59390:8"]]
+ 009f006c ["INT_ADD", "register:40f0:8", ["const:9f006c:8", "const:4:8"]]
+ 009f006c ["CALL", null, ["callee:00c59390:8"]]
- 009efd04 bytes ffa40994
+ 009f006c bytes c9a40994
- 009efd70 ["INT_ADD", "register:40f0:8", ["const:9efd70:8", "const:4:8"]]
- 009efd70 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f00d8 ["INT_ADD", "register:40f0:8", ["const:9f00d8:8", "const:4:8"]]
+ 009f00d8 ["CALL", null, ["callee:00c591c0:8"]]
- 009efd70 bytes 70a40994
+ 009f00d8 bytes 3aa40994
- 009efdac ["INT_ADD", "register:40f0:8", ["const:9efdac:8", "const:4:8"]]
- 009efdac ["CALL", null, ["callee:0043bf14:8"]]
+ 009f0114 ["INT_ADD", "register:40f0:8", ["const:9f0114:8", "const:4:8"]]
+ 009f0114 ["CALL", null, ["callee:0043bf14:8"]]
- 009efdac bytes 5630e997
+ 009f0114 bytes 802fe997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6722043059a6c4dd15daa99bb37699c9"></a>

### [`009efe28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efe28.md) → [`009f0190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0190.md) FUN_009f0190

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f0024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f0/009f0024.md) · 呼出先 6件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`009efcb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efcb0.md) [`009f4764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009f038c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f038c.md) · 呼出先 6件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`009f0018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0018.md) [`009f4acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009efe94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efe28.md#insn-009efe94) · [`009eff04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efe28.md#insn-009eff04) · [`009eff48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efe28.md#insn-009eff48)
- 新版 [`009f01fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0190.md#insn-009f01fc) · [`009f026c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0190.md#insn-009f026c) · [`009f02b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0190.md#insn-009f02b0)

~~~diff
- 009efe94 ["INT_ADD", "register:40f0:8", ["const:9efe94:8", "const:4:8"]]
- 009efe94 ["CALL", null, ["callee:00c59390:8"]]
+ 009f01fc ["INT_ADD", "register:40f0:8", ["const:9f01fc:8", "const:4:8"]]
+ 009f01fc ["CALL", null, ["callee:00c59390:8"]]
- 009efe94 bytes 9ba40994
+ 009f01fc bytes 65a40994
- 009eff04 ["INT_ADD", "register:40f0:8", ["const:9eff04:8", "const:4:8"]]
- 009eff04 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f026c ["INT_ADD", "register:40f0:8", ["const:9f026c:8", "const:4:8"]]
+ 009f026c ["CALL", null, ["callee:00c591c0:8"]]
- 009eff04 bytes 0ba40994
+ 009f026c bytes d5a30994
- 009eff48 ["INT_ADD", "register:40f0:8", ["const:9eff48:8", "const:4:8"]]
- 009eff48 ["CALL", null, ["callee:0043bf14:8"]]
+ 009f02b0 ["INT_ADD", "register:40f0:8", ["const:9f02b0:8", "const:4:8"]]
+ 009f02b0 ["CALL", null, ["callee:0043bf14:8"]]
- 009eff48 bytes ef2fe997
+ 009f02b0 bytes 192fe997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4e240dc4c1fcbb95e875eb3bf11c30ef"></a>

### [`009f2048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2048.md) → [`009f23b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md) FUN_009f23b0

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f1d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f1/009f1d34.md) · 呼出先 4件 [`009f3b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3b1c.md) [`009f4764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md) [`009f52e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f52e0.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009f209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f209c.md) · 呼出先 4件 [`009f3e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e84.md) [`009f4acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md) [`009f5648`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5648.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f20c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2048.md#insn-009f20c4) · [`009f2134`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2048.md#insn-009f2134) · [`009f219c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2048.md#insn-009f219c)
- 新版 [`009f242c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md#insn-009f242c) · [`009f249c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md#insn-009f249c) · [`009f2504`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md#insn-009f2504)

~~~diff
- 009f20c4 ["INT_ADD", "register:40f0:8", ["const:9f20c4:8", "const:4:8"]]
- 009f20c4 ["CALL", null, ["callee:009f5648:8"]]
+ 009f242c ["INT_ADD", "register:40f0:8", ["const:9f242c:8", "const:4:8"]]
+ 009f242c ["CALL", null, ["callee:009f5648:8"]]
- 009f20c4 bytes 870c0094
+ 009f242c bytes 870c0094
- 009f2134 ["INT_ADD", "register:40f0:8", ["const:9f2134:8", "const:4:8"]]
- 009f2134 ["CALL", null, ["callee:009f3e84:8"]]
+ 009f249c ["INT_ADD", "register:40f0:8", ["const:9f249c:8", "const:4:8"]]
+ 009f249c ["CALL", null, ["callee:009f3e84:8"]]
- 009f2134 bytes 7a060094
+ 009f249c bytes 7a060094
- 009f219c ["INT_ADD", "register:40f0:8", ["const:9f219c:8", "const:4:8"]]
- 009f219c ["CALL", null, ["callee:009f3e84:8"]]
+ 009f2504 ["INT_ADD", "register:40f0:8", ["const:9f2504:8", "const:4:8"]]
+ 009f2504 ["CALL", null, ["callee:009f3e84:8"]]
- 009f219c bytes 60060094
+ 009f2504 bytes 60060094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-33fed27b70a4b0e89bde81af9770486a"></a>

### [`009f2200`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2200.md) → [`009f2568`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2568.md) FUN_009f2568

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009f4ab8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4ab8.md) [`009f5950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5950.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 0件  · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f4e20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4e20.md) [`009f5cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5cb8.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f2268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2200.md#insn-009f2268) · [`009f2280`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2200.md#insn-009f2280) · [`009f2318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2200.md#insn-009f2318)
- 新版 [`009f25d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2568.md#insn-009f25d0) · [`009f25e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2568.md#insn-009f25e8) · [`009f2680`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2568.md#insn-009f2680)

~~~diff
- 009f2268 ["INT_ADD", "register:40f0:8", ["const:9f2268:8", "const:4:8"]]
- 009f2268 ["CALL", null, ["callee:009f5cb8:8"]]
+ 009f25d0 ["INT_ADD", "register:40f0:8", ["const:9f25d0:8", "const:4:8"]]
+ 009f25d0 ["CALL", null, ["callee:009f5cb8:8"]]
- 009f2268 bytes ba0d0094
+ 009f25d0 bytes ba0d0094
- 009f2280 ["INT_ADD", "register:40f0:8", ["const:9f2280:8", "const:4:8"]]
- 009f2280 ["CALL", null, ["callee:00c591e0:8"]]
+ 009f25e8 ["INT_ADD", "register:40f0:8", ["const:9f25e8:8", "const:4:8"]]
+ 009f25e8 ["CALL", null, ["callee:00c591e0:8"]]
- 009f2280 bytes 349b0994
+ 009f25e8 bytes fe9a0994
- 009f2318 ["INT_ADD", "register:40f0:8", ["const:9f2318:8", "const:4:8"]]
- 009f2318 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f2680 ["INT_ADD", "register:40f0:8", ["const:9f2680:8", "const:4:8"]]
+ 009f2680 ["CALL", null, ["callee:00c591c0:8"]]
- 009f2318 bytes 069b0994
+ 009f2680 bytes d09a0994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d74435bf1747500e350e47adc899c090"></a>

### [`009f25bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f25bc.md) → [`009f2924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2924.md) FUN_009f2924

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009f5adc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5adc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f5e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e44.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f2660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f25bc.md#insn-009f2660) · [`009f2688`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f25bc.md#insn-009f2688) · [`009f269c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f25bc.md#insn-009f269c)
- 新版 [`009f29c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2924.md#insn-009f29c8) · [`009f29f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2924.md#insn-009f29f0) · [`009f2a04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2924.md#insn-009f2a04)

~~~diff
- 009f2660 ["INT_ADD", "register:40f0:8", ["const:9f2660:8", "const:4:8"]]
- 009f2660 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f29c8 ["INT_ADD", "register:40f0:8", ["const:9f29c8:8", "const:4:8"]]
+ 009f29c8 ["CALL", null, ["callee:00c591c0:8"]]
- 009f2660 bytes 349a0994
+ 009f29c8 bytes fe990994
- 009f2688 ["INT_ADD", "register:40f0:8", ["const:9f2688:8", "const:4:8"]]
- 009f2688 ["CALL", null, ["callee:00c59330:8"]]
+ 009f29f0 ["INT_ADD", "register:40f0:8", ["const:9f29f0:8", "const:4:8"]]
+ 009f29f0 ["CALL", null, ["callee:00c59330:8"]]
- 009f2688 bytes 869a0994
+ 009f29f0 bytes 509a0994
- 009f269c ["INT_ADD", "register:40f0:8", ["const:9f269c:8", "const:4:8"]]
- 009f269c ["CALL", null, ["callee:00c591e0:8"]]
+ 009f2a04 ["INT_ADD", "register:40f0:8", ["const:9f2a04:8", "const:4:8"]]
+ 009f2a04 ["CALL", null, ["callee:00c591e0:8"]]
- 009f269c bytes 2d9a0994
+ 009f2a04 bytes f7990994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e13c5b42b1e7070219c06d702d5f255"></a>

### [`009f2700`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2700.md) → [`009f2a68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2a68.md) FUN_009f2a68

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 5件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009f5af0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5af0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 0件  · 呼出先 5件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f5e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5e58.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f27a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2700.md#insn-009f27a4) · [`009f27cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2700.md#insn-009f27cc) · [`009f27e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2700.md#insn-009f27e0)
- 新版 [`009f2b0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2a68.md#insn-009f2b0c) · [`009f2b34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2a68.md#insn-009f2b34) · [`009f2b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2a68.md#insn-009f2b48)

~~~diff
- 009f27a4 ["INT_ADD", "register:40f0:8", ["const:9f27a4:8", "const:4:8"]]
- 009f27a4 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f2b0c ["INT_ADD", "register:40f0:8", ["const:9f2b0c:8", "const:4:8"]]
+ 009f2b0c ["CALL", null, ["callee:00c591c0:8"]]
- 009f27a4 bytes e3990994
+ 009f2b0c bytes ad990994
- 009f27cc ["INT_ADD", "register:40f0:8", ["const:9f27cc:8", "const:4:8"]]
- 009f27cc ["CALL", null, ["callee:00c59330:8"]]
+ 009f2b34 ["INT_ADD", "register:40f0:8", ["const:9f2b34:8", "const:4:8"]]
+ 009f2b34 ["CALL", null, ["callee:00c59330:8"]]
- 009f27cc bytes 359a0994
+ 009f2b34 bytes ff990994
- 009f27e0 ["INT_ADD", "register:40f0:8", ["const:9f27e0:8", "const:4:8"]]
- 009f27e0 ["CALL", null, ["callee:00c591e0:8"]]
+ 009f2b48 ["INT_ADD", "register:40f0:8", ["const:9f2b48:8", "const:4:8"]]
+ 009f2b48 ["CALL", null, ["callee:00c591e0:8"]]
- 009f27e0 bytes dc990994
+ 009f2b48 bytes a6990994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b5e05a7062478a040b9b625c1879454c"></a>

### [`009f34a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f34a4.md) → [`009f380c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f380c.md) FUN_009f380c

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`009f150c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f1/009f150c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`009f1874`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f1/009f1874.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f35f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f34a4.md#insn-009f35f8)
- 新版 [`009f3960`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f380c.md#insn-009f3960)

~~~diff
- 009f35f8 ["INT_ADD", "register:40f0:8", ["const:9f35f8:8", "const:4:8"]]
- 009f35f8 ["CALL", null, ["callee:009f1874:8"]]
+ 009f3960 ["INT_ADD", "register:40f0:8", ["const:9f3960:8", "const:4:8"]]
+ 009f3960 ["CALL", null, ["callee:009f1874:8"]]
- 009f35f8 bytes c5f7ff97
+ 009f3960 bytes c5f7ff97
~~~


<a id="compare-fcff420a5b6f5a65f0a7c21568b788f1"></a>

### [`009f37f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f37f4.md) → [`009f3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md) FUN_009f3b5c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009ef138`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009ef138.md) [`009f37f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f37f4.md) [`009f3844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3844.md) · 呼出先 2件 [`009f37f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f37f4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`009ef4a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef4a0.md) [`009f3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md) [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) · 呼出先 2件 [`009f3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3810`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f37f4.md#insn-009f3810) · [`009f381c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f37f4.md#insn-009f381c) · [`009f382c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f37f4.md#insn-009f382c)
- 新版 [`009f3b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md#insn-009f3b78) · [`009f3b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md#insn-009f3b84) · [`009f3b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md#insn-009f3b94)

~~~diff
- 009f3810 ["INT_ADD", "register:40f0:8", ["const:9f3810:8", "const:4:8"]]
- 009f3810 ["CALL", null, ["local:b0:8"]]
+ 009f3b78 ["INT_ADD", "register:40f0:8", ["const:9f3b78:8", "const:4:8"]]
+ 009f3b78 ["CALL", null, ["local:b0:8"]]
- 009f3810 bytes f9ffff97
+ 009f3b78 bytes f9ffff97
- 009f381c ["INT_ADD", "register:40f0:8", ["const:9f381c:8", "const:4:8"]]
- 009f381c ["CALL", null, ["local:b0:8"]]
+ 009f3b84 ["INT_ADD", "register:40f0:8", ["const:9f3b84:8", "const:4:8"]]
+ 009f3b84 ["CALL", null, ["local:b0:8"]]
- 009f381c bytes f6ffff97
+ 009f3b84 bytes f6ffff97
- 009f382c ["INT_ADD", "register:40f0:8", ["const:9f382c:8", "const:4:8"]]
- 009f382c ["CALL", null, ["callee:00c591e0:8"]]
+ 009f3b94 ["INT_ADD", "register:40f0:8", ["const:9f3b94:8", "const:4:8"]]
+ 009f3b94 ["CALL", null, ["callee:00c591e0:8"]]
- 009f382c bytes c9950994
+ 009f3b94 bytes 93950994
~~~


<a id="compare-efff9e76e84576b163edf074bb3d2d05"></a>

### [`009f3844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3844.md) → [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) FUN_009f3bac

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`009ef334`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009ef334.md) [`009f3844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3844.md) [`009f3894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3894.md) · 呼出先 3件 [`009f37f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f37f4.md) [`009f3844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3844.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`009ef69c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ef/009ef69c.md) [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) [`009f3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md) · 呼出先 3件 [`009f3b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3b5c.md) [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3844.md#insn-009f3864) · [`009f3870`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3844.md#insn-009f3870) · [`009f387c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3844.md#insn-009f387c)
- 新版 [`009f3bcc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md#insn-009f3bcc) · [`009f3bd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md#insn-009f3bd8) · [`009f3be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md#insn-009f3be4)

~~~diff
- 009f3864 ["INT_ADD", "register:40f0:8", ["const:9f3864:8", "const:4:8"]]
- 009f3864 ["CALL", null, ["local:b0:8"]]
+ 009f3bcc ["INT_ADD", "register:40f0:8", ["const:9f3bcc:8", "const:4:8"]]
+ 009f3bcc ["CALL", null, ["local:b0:8"]]
- 009f3864 bytes f8ffff97
+ 009f3bcc bytes f8ffff97
- 009f3870 ["INT_ADD", "register:40f0:8", ["const:9f3870:8", "const:4:8"]]
- 009f3870 ["CALL", null, ["local:b0:8"]]
+ 009f3bd8 ["INT_ADD", "register:40f0:8", ["const:9f3bd8:8", "const:4:8"]]
+ 009f3bd8 ["CALL", null, ["local:b0:8"]]
- 009f3870 bytes f5ffff97
+ 009f3bd8 bytes f5ffff97
- 009f387c ["INT_ADD", "register:40f0:8", ["const:9f387c:8", "const:4:8"]]
- 009f387c ["CALL", null, ["callee:009f3b5c:8"]]
+ 009f3be4 ["INT_ADD", "register:40f0:8", ["const:9f3be4:8", "const:4:8"]]
+ 009f3be4 ["CALL", null, ["callee:009f3b5c:8"]]
- 009f387c bytes deffff97
+ 009f3be4 bytes deffff97
~~~


<a id="compare-f82ed3c7b91fb46f5873225e61d8344c"></a>

### [`009f3894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3894.md) → [`009f3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md) FUN_009f3bfc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f3894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3894.md) [`009f5b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5b50.md) · 呼出先 3件 [`009f3844`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3844.md) [`009f3894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3894.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009f3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 3件 [`009f3bac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bac.md) [`009f3bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f38b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3894.md#insn-009f38b4) · [`009f38c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3894.md#insn-009f38c0) · [`009f38cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3894.md#insn-009f38cc)
- 新版 [`009f3c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md#insn-009f3c1c) · [`009f3c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md#insn-009f3c28) · [`009f3c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3bfc.md#insn-009f3c34)

~~~diff
- 009f38b4 ["INT_ADD", "register:40f0:8", ["const:9f38b4:8", "const:4:8"]]
- 009f38b4 ["CALL", null, ["local:b0:8"]]
+ 009f3c1c ["INT_ADD", "register:40f0:8", ["const:9f3c1c:8", "const:4:8"]]
+ 009f3c1c ["CALL", null, ["local:b0:8"]]
- 009f38b4 bytes f8ffff97
+ 009f3c1c bytes f8ffff97
- 009f38c0 ["INT_ADD", "register:40f0:8", ["const:9f38c0:8", "const:4:8"]]
- 009f38c0 ["CALL", null, ["local:b0:8"]]
+ 009f3c28 ["INT_ADD", "register:40f0:8", ["const:9f3c28:8", "const:4:8"]]
+ 009f3c28 ["CALL", null, ["local:b0:8"]]
- 009f38c0 bytes f5ffff97
+ 009f3c28 bytes f5ffff97
- 009f38cc ["INT_ADD", "register:40f0:8", ["const:9f38cc:8", "const:4:8"]]
- 009f38cc ["CALL", null, ["callee:009f3bac:8"]]
+ 009f3c34 ["INT_ADD", "register:40f0:8", ["const:9f3c34:8", "const:4:8"]]
+ 009f3c34 ["CALL", null, ["callee:009f3bac:8"]]
- 009f38cc bytes deffff97
+ 009f3c34 bytes deffff97
~~~


<a id="compare-51e7130193984cf09a24dde2f1b3bbee"></a>

### [`009f38e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f38e4.md) → [`009f3c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md) FUN_009f3c4c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f38e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f38e4.md) [`009f5b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5b50.md) · 呼出先 2件 [`009f38e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f38e4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009f3c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 2件 [`009f3c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3900`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f38e4.md#insn-009f3900) · [`009f390c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f38e4.md#insn-009f390c) · [`009f391c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f38e4.md#insn-009f391c)
- 新版 [`009f3c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md#insn-009f3c68) · [`009f3c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md#insn-009f3c74) · [`009f3c84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c4c.md#insn-009f3c84)

~~~diff
- 009f3900 ["INT_ADD", "register:40f0:8", ["const:9f3900:8", "const:4:8"]]
- 009f3900 ["CALL", null, ["local:b0:8"]]
+ 009f3c68 ["INT_ADD", "register:40f0:8", ["const:9f3c68:8", "const:4:8"]]
+ 009f3c68 ["CALL", null, ["local:b0:8"]]
- 009f3900 bytes f9ffff97
+ 009f3c68 bytes f9ffff97
- 009f390c ["INT_ADD", "register:40f0:8", ["const:9f390c:8", "const:4:8"]]
- 009f390c ["CALL", null, ["local:b0:8"]]
+ 009f3c74 ["INT_ADD", "register:40f0:8", ["const:9f3c74:8", "const:4:8"]]
+ 009f3c74 ["CALL", null, ["local:b0:8"]]
- 009f390c bytes f6ffff97
+ 009f3c74 bytes f6ffff97
- 009f391c ["INT_ADD", "register:40f0:8", ["const:9f391c:8", "const:4:8"]]
- 009f391c ["CALL", null, ["callee:00c591e0:8"]]
+ 009f3c84 ["INT_ADD", "register:40f0:8", ["const:9f3c84:8", "const:4:8"]]
+ 009f3c84 ["CALL", null, ["callee:00c591e0:8"]]
- 009f391c bytes 8d950994
+ 009f3c84 bytes 57950994
~~~


<a id="compare-577713c67827383dfcdc4fca601d1c12"></a>

### [`009f3934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3934.md) → [`009f3c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md) FUN_009f3c9c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f3934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3934.md) [`009f5b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5b50.md) · 呼出先 2件 [`009f3934`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3934.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009f3c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 2件 [`009f3c9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3954`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3934.md#insn-009f3954) · [`009f3960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3934.md#insn-009f3960)
- 新版 [`009f3cbc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md#insn-009f3cbc) · [`009f3cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3c9c.md#insn-009f3cc8)

~~~diff
- 009f3954 ["INT_ADD", "register:40f0:8", ["const:9f3954:8", "const:4:8"]]
- 009f3954 ["CALL", null, ["local:b0:8"]]
+ 009f3cbc ["INT_ADD", "register:40f0:8", ["const:9f3cbc:8", "const:4:8"]]
+ 009f3cbc ["CALL", null, ["local:b0:8"]]
- 009f3954 bytes f8ffff97
+ 009f3cbc bytes f8ffff97
- 009f3960 ["INT_ADD", "register:40f0:8", ["const:9f3960:8", "const:4:8"]]
- 009f3960 ["CALL", null, ["local:b0:8"]]
+ 009f3cc8 ["INT_ADD", "register:40f0:8", ["const:9f3cc8:8", "const:4:8"]]
+ 009f3cc8 ["CALL", null, ["local:b0:8"]]
- 009f3960 bytes f5ffff97
+ 009f3cc8 bytes f5ffff97
~~~


<a id="compare-8c069d2175d5f6e98c943b062bad5229"></a>

### [`009f3978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3978.md) → [`009f3ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md) FUN_009f3ce0

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f3978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3978.md) [`009f5b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5b50.md) · 呼出先 2件 [`009f3978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3978.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009f3ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 2件 [`009f3ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3978.md#insn-009f3994) · [`009f39a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3978.md#insn-009f39a0) · [`009f39b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3978.md#insn-009f39b0)
- 新版 [`009f3cfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md#insn-009f3cfc) · [`009f3d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md#insn-009f3d08) · [`009f3d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3ce0.md#insn-009f3d18)

~~~diff
- 009f3994 ["INT_ADD", "register:40f0:8", ["const:9f3994:8", "const:4:8"]]
- 009f3994 ["CALL", null, ["local:b0:8"]]
+ 009f3cfc ["INT_ADD", "register:40f0:8", ["const:9f3cfc:8", "const:4:8"]]
+ 009f3cfc ["CALL", null, ["local:b0:8"]]
- 009f3994 bytes f9ffff97
+ 009f3cfc bytes f9ffff97
- 009f39a0 ["INT_ADD", "register:40f0:8", ["const:9f39a0:8", "const:4:8"]]
- 009f39a0 ["CALL", null, ["local:b0:8"]]
+ 009f3d08 ["INT_ADD", "register:40f0:8", ["const:9f3d08:8", "const:4:8"]]
+ 009f3d08 ["CALL", null, ["local:b0:8"]]
- 009f39a0 bytes f6ffff97
+ 009f3d08 bytes f6ffff97
- 009f39b0 ["INT_ADD", "register:40f0:8", ["const:9f39b0:8", "const:4:8"]]
- 009f39b0 ["CALL", null, ["callee:00c591e0:8"]]
+ 009f3d18 ["INT_ADD", "register:40f0:8", ["const:9f3d18:8", "const:4:8"]]
+ 009f3d18 ["CALL", null, ["callee:00c591e0:8"]]
- 009f39b0 bytes 68950994
+ 009f3d18 bytes 32950994
~~~


<a id="compare-f977d23263d786332955896869779b3a"></a>

### [`009f39c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f39c8.md) → [`009f3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md) FUN_009f3d30

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f39c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f39c8.md) [`009f5b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5b50.md) · 呼出先 3件 [`009f39c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f39c8.md) [`009f3a14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3a14.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009f3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 3件 [`009f3d30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md) [`009f3d7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d7c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f39e8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f39c8.md#insn-009f39e8) · [`009f39f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f39c8.md#insn-009f39f4) · [`009f39fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f39c8.md#insn-009f39fc)
- 新版 [`009f3d50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md#insn-009f3d50) · [`009f3d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md#insn-009f3d5c) · [`009f3d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3d30.md#insn-009f3d64)

~~~diff
- 009f39e8 ["INT_ADD", "register:40f0:8", ["const:9f39e8:8", "const:4:8"]]
- 009f39e8 ["CALL", null, ["local:b0:8"]]
+ 009f3d50 ["INT_ADD", "register:40f0:8", ["const:9f3d50:8", "const:4:8"]]
+ 009f3d50 ["CALL", null, ["local:b0:8"]]
- 009f39e8 bytes f8ffff97
+ 009f3d50 bytes f8ffff97
- 009f39f4 ["INT_ADD", "register:40f0:8", ["const:9f39f4:8", "const:4:8"]]
- 009f39f4 ["CALL", null, ["local:b0:8"]]
+ 009f3d5c ["INT_ADD", "register:40f0:8", ["const:9f3d5c:8", "const:4:8"]]
+ 009f3d5c ["CALL", null, ["local:b0:8"]]
- 009f39f4 bytes f5ffff97
+ 009f3d5c bytes f5ffff97
- 009f39fc ["INT_ADD", "register:40f0:8", ["const:9f39fc:8", "const:4:8"]]
- 009f39fc ["CALL", null, ["callee:009f3d7c:8"]]
+ 009f3d64 ["INT_ADD", "register:40f0:8", ["const:9f3d64:8", "const:4:8"]]
+ 009f3d64 ["CALL", null, ["callee:009f3d7c:8"]]
- 009f39fc bytes 06000094
+ 009f3d64 bytes 06000094
~~~


<a id="compare-2ec875eb1aeea93b7ede8809ff09579c"></a>

### [`009f3ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3ad8.md) → [`009f3e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e40.md) FUN_009f3e40

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`009f3ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3ad8.md) [`009f5b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5b50.md) · 呼出先 2件 [`009f3ad8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3ad8.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`009f3e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e40.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 2件 [`009f3e40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e40.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3af8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3ad8.md#insn-009f3af8) · [`009f3b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3ad8.md#insn-009f3b04)
- 新版 [`009f3e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e40.md#insn-009f3e60) · [`009f3e6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e40.md#insn-009f3e6c)

~~~diff
- 009f3af8 ["INT_ADD", "register:40f0:8", ["const:9f3af8:8", "const:4:8"]]
- 009f3af8 ["CALL", null, ["local:b0:8"]]
+ 009f3e60 ["INT_ADD", "register:40f0:8", ["const:9f3e60:8", "const:4:8"]]
+ 009f3e60 ["CALL", null, ["local:b0:8"]]
- 009f3af8 bytes f8ffff97
+ 009f3e60 bytes f8ffff97
- 009f3b04 ["INT_ADD", "register:40f0:8", ["const:9f3b04:8", "const:4:8"]]
- 009f3b04 ["CALL", null, ["local:b0:8"]]
+ 009f3e6c ["INT_ADD", "register:40f0:8", ["const:9f3e6c:8", "const:4:8"]]
+ 009f3e6c ["CALL", null, ["local:b0:8"]]
- 009f3b04 bytes f5ffff97
+ 009f3e6c bytes f5ffff97
~~~


<a id="compare-6b6f18b58a1547f7136ad935a6d41947"></a>

### [`009f3b1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3b1c.md) → [`009f3e84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e84.md) FUN_009f3e84

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f2048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2048.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009f3de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3de4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`009f23b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f414c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f414c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3b1c.md#insn-009f3ba0) · [`009f3bd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3b1c.md#insn-009f3bd8) · [`009f3ce0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3b1c.md#insn-009f3ce0)
- 新版 [`009f3f08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e84.md#insn-009f3f08) · [`009f3f40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e84.md#insn-009f3f40) · [`009f4048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f3e84.md#insn-009f4048)

~~~diff
- 009f3ba0 ["INT_ADD", "register:40f0:8", ["const:9f3ba0:8", "const:4:8"]]
- 009f3ba0 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f3f08 ["INT_ADD", "register:40f0:8", ["const:9f3f08:8", "const:4:8"]]
+ 009f3f08 ["CALL", null, ["callee:00c591c0:8"]]
- 009f3ba0 bytes e4940994
+ 009f3f08 bytes ae940994
- 009f3bd8 ["INT_ADD", "register:40f0:8", ["const:9f3bd8:8", "const:4:8"]]
- 009f3bd8 ["CALL", null, ["callee:00c59270:8"]]
+ 009f3f40 ["INT_ADD", "register:40f0:8", ["const:9f3f40:8", "const:4:8"]]
+ 009f3f40 ["CALL", null, ["callee:00c59270:8"]]
- 009f3bd8 bytes 02950994
+ 009f3f40 bytes cc940994
- 009f3ce0 ["INT_ADD", "register:40f0:8", ["const:9f3ce0:8", "const:4:8"]]
- 009f3ce0 ["CALL", null, ["callee:00c59330:8"]]
+ 009f4048 ["INT_ADD", "register:40f0:8", ["const:9f4048:8", "const:4:8"]]
+ 009f4048 ["CALL", null, ["callee:00c59330:8"]]
- 009f3ce0 bytes f0940994
+ 009f4048 bytes ba940994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fd6a56baafbe5772485f0215ba3c71f2"></a>

### [`009f3e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3e64.md) → [`009f41cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f41cc.md) FUN_009f41cc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009ed078`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ed/009ed078.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009f3fa4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3fa4.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`009ed3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ed/009ed3e0.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f430c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f430c.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f3ed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3e64.md#insn-009f3ed0) · [`009f3f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3e64.md#insn-009f3f40) · [`009f3f54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f3/009f3e64.md#insn-009f3f54)
- 新版 [`009f4238`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f41cc.md#insn-009f4238) · [`009f42a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f41cc.md#insn-009f42a8) · [`009f42bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f41cc.md#insn-009f42bc)

~~~diff
- 009f3ed0 ["INT_ADD", "register:40f0:8", ["const:9f3ed0:8", "const:4:8"]]
- 009f3ed0 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f4238 ["INT_ADD", "register:40f0:8", ["const:9f4238:8", "const:4:8"]]
+ 009f4238 ["CALL", null, ["callee:00c591c0:8"]]
- 009f3ed0 bytes 18940994
+ 009f4238 bytes e2930994
- 009f3f40 ["INT_ADD", "register:40f0:8", ["const:9f3f40:8", "const:4:8"]]
- 009f3f40 ["CALL", null, ["callee:00c55020:8"]]
+ 009f42a8 ["INT_ADD", "register:40f0:8", ["const:9f42a8:8", "const:4:8"]]
+ 009f42a8 ["CALL", null, ["callee:00c55020:8"]]
- 009f3f40 bytes 94830994
+ 009f42a8 bytes 5e830994
- 009f3f54 ["COPY", "register:0:8", ["register:4040:8"]]
- 009f3f54 ["INT_ADD", "register:40f0:8", ["const:9f3f54:8", "const:4:8"]]
- 009f3f54 ["CALLIND", null, ["register:0:8"]]
+ 009f42bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 009f42bc ["INT_ADD", "register:40f0:8", ["const:9f42bc:8", "const:4:8"]]
+ 009f42bc ["CALLIND", null, ["register:0:8"]]
- 009f3f54 bytes 00013fd6
+ 009f42bc bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-156135daca4ac7b51db1df5cb4c31454"></a>

### [`009f4610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4610.md) → [`009f4978`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4978.md) FUN_009f4978

採用 · 移動量 `+0x368` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ee5b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ee/009ee5b8.md) · 呼出先 3件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009ee920`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009ee/009ee920.md) · 呼出先 3件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4610.md#insn-009f4630) · [`009f46cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4610.md#insn-009f46cc) · [`009f46f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4610.md#insn-009f46f0)
- 新版 [`009f4998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4978.md#insn-009f4998) · [`009f4a34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4978.md#insn-009f4a34) · [`009f4a58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4978.md#insn-009f4a58)

~~~diff
- 009f4630 ["INT_ADD", "register:40f0:8", ["const:9f4630:8", "const:4:8"]]
- 009f4630 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f4998 ["INT_ADD", "register:40f0:8", ["const:9f4998:8", "const:4:8"]]
+ 009f4998 ["CALL", null, ["callee:00c591c0:8"]]
- 009f4630 bytes 40920994
+ 009f4998 bytes 0a920994
- 009f46cc ["INT_ADD", "register:40f0:8", ["const:9f46cc:8", "const:4:8"]]
- 009f46cc ["CALL", null, ["callee:0043bf14:8"]]
+ 009f4a34 ["INT_ADD", "register:40f0:8", ["const:9f4a34:8", "const:4:8"]]
+ 009f4a34 ["CALL", null, ["callee:0043bf14:8"]]
- 009f46cc bytes 0e1ee997
+ 009f4a34 bytes 381de997
- 009f46f0 ["INT_ADD", "register:40f0:8", ["const:9f46f0:8", "const:4:8"]]
- 009f46f0 ["CALL", null, ["callee:00c591e0:8"]]
+ 009f4a58 ["INT_ADD", "register:40f0:8", ["const:9f4a58:8", "const:4:8"]]
+ 009f4a58 ["CALL", null, ["callee:00c591e0:8"]]
- 009f46f0 bytes 18920994
+ 009f4a58 bytes e2910994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fced35d3fbcf5da355849af622fefc75"></a>

### [`009f4718`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4718.md) → [`009f4a80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4a80.md) FUN_009f4a80

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f55a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f55a4.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009f590c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f590c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4744`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4718.md#insn-009f4744)
- 新版 [`009f4aac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4a80.md#insn-009f4aac)

~~~diff
- 009f4744 ["INT_ADD", "register:40f0:8", ["const:9f4744:8", "const:4:8"]]
- 009f4744 ["CALL", null, ["callee:00c591e0:8"]]
+ 009f4aac ["INT_ADD", "register:40f0:8", ["const:9f4aac:8", "const:4:8"]]
+ 009f4aac ["CALL", null, ["callee:00c591e0:8"]]
- 009f4744 bytes 03920994
+ 009f4aac bytes cd910994
~~~


<a id="compare-fd483f3e8f45799f7a091540d42581ea"></a>

### [`009f4764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md) → [`009f4acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md) FUN_009f4acc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`009efe28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009ef/009efe28.md) [`009f2048`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2048.md) [`009f2e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2e4c.md) [`009f4764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md) [`009f47b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47b4.md) · 呼出先 2件 [`009f4764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 6件 [`009f0190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f0190.md) [`009f23b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f23b0.md) [`009f31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f31b4.md) [`009f4acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md) [`009f4b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b1c.md) · 呼出先 2件 [`009f4acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4780`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md#insn-009f4780) · [`009f478c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md#insn-009f478c) · [`009f479c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md#insn-009f479c)
- 新版 [`009f4ae8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md#insn-009f4ae8) · [`009f4af4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md#insn-009f4af4) · [`009f4b04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md#insn-009f4b04)

~~~diff
- 009f4780 ["INT_ADD", "register:40f0:8", ["const:9f4780:8", "const:4:8"]]
- 009f4780 ["CALL", null, ["local:b0:8"]]
+ 009f4ae8 ["INT_ADD", "register:40f0:8", ["const:9f4ae8:8", "const:4:8"]]
+ 009f4ae8 ["CALL", null, ["local:b0:8"]]
- 009f4780 bytes f9ffff97
+ 009f4ae8 bytes f9ffff97
- 009f478c ["INT_ADD", "register:40f0:8", ["const:9f478c:8", "const:4:8"]]
- 009f478c ["CALL", null, ["local:b0:8"]]
+ 009f4af4 ["INT_ADD", "register:40f0:8", ["const:9f4af4:8", "const:4:8"]]
+ 009f4af4 ["CALL", null, ["local:b0:8"]]
- 009f478c bytes f6ffff97
+ 009f4af4 bytes f6ffff97
- 009f479c ["INT_ADD", "register:40f0:8", ["const:9f479c:8", "const:4:8"]]
- 009f479c ["CALL", null, ["callee:00c591e0:8"]]
+ 009f4b04 ["INT_ADD", "register:40f0:8", ["const:9f4b04:8", "const:4:8"]]
+ 009f4b04 ["CALL", null, ["callee:00c591e0:8"]]
- 009f479c bytes ed910994
+ 009f4b04 bytes b7910994
~~~


<a id="compare-820f5c9e9a9218ad59e87454869dc0f7"></a>

### [`009f47b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47b4.md) → [`009f4b1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b1c.md) FUN_009f4b1c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`009f4764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`009f4acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f47dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47b4.md#insn-009f47dc)
- 新版 [`009f4b44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b1c.md#insn-009f4b44)

~~~diff
- 009f47dc ["INT_ADD", "register:40f0:8", ["const:9f47dc:8", "const:4:8"]]
- 009f47dc ["CALL", null, ["callee:009f4acc:8"]]
+ 009f4b44 ["INT_ADD", "register:40f0:8", ["const:9f4b44:8", "const:4:8"]]
+ 009f4b44 ["CALL", null, ["callee:009f4acc:8"]]
- 009f47dc bytes e2ffff97
+ 009f4b44 bytes e2ffff97
~~~


<a id="compare-a776ca0133e64722354ffd6732ae70f1"></a>

### [`009f47fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47fc.md) → [`009f4b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b64.md) FUN_009f4b64

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`009f0024`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f0/009f0024.md) [`009f1d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f1/009f1d34.md) [`009f2e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2e4c.md) [`009f47fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47fc.md) [`009f484c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f484c.md) · 呼出先 3件 [`009f4764`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4764.md) [`009f47fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47fc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 6件 [`009f038c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f038c.md) [`009f209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f209c.md) [`009f31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f31b4.md) [`009f4b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b64.md) [`009f4bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bb4.md) · 呼出先 3件 [`009f4acc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4acc.md) [`009f4b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f481c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47fc.md#insn-009f481c) · [`009f4828`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47fc.md#insn-009f4828) · [`009f4834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47fc.md#insn-009f4834)
- 新版 [`009f4b84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b64.md#insn-009f4b84) · [`009f4b90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b64.md#insn-009f4b90) · [`009f4b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b64.md#insn-009f4b9c)

~~~diff
- 009f481c ["INT_ADD", "register:40f0:8", ["const:9f481c:8", "const:4:8"]]
- 009f481c ["CALL", null, ["local:b0:8"]]
+ 009f4b84 ["INT_ADD", "register:40f0:8", ["const:9f4b84:8", "const:4:8"]]
+ 009f4b84 ["CALL", null, ["local:b0:8"]]
- 009f481c bytes f8ffff97
+ 009f4b84 bytes f8ffff97
- 009f4828 ["INT_ADD", "register:40f0:8", ["const:9f4828:8", "const:4:8"]]
- 009f4828 ["CALL", null, ["local:b0:8"]]
+ 009f4b90 ["INT_ADD", "register:40f0:8", ["const:9f4b90:8", "const:4:8"]]
+ 009f4b90 ["CALL", null, ["local:b0:8"]]
- 009f4828 bytes f5ffff97
+ 009f4b90 bytes f5ffff97
- 009f4834 ["INT_ADD", "register:40f0:8", ["const:9f4834:8", "const:4:8"]]
- 009f4834 ["CALL", null, ["callee:009f4acc:8"]]
+ 009f4b9c ["INT_ADD", "register:40f0:8", ["const:9f4b9c:8", "const:4:8"]]
+ 009f4b9c ["CALL", null, ["callee:009f4acc:8"]]
- 009f4834 bytes ccffff97
+ 009f4b9c bytes ccffff97
~~~


<a id="compare-73467f485672ec0bf481d9ce5e52cdae"></a>

### [`009f484c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f484c.md) → [`009f4bb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bb4.md) FUN_009f4bb4

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`009f47fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47fc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`009f4b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f484c.md#insn-009f4874)
- 新版 [`009f4bdc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bb4.md#insn-009f4bdc)

~~~diff
- 009f4874 ["INT_ADD", "register:40f0:8", ["const:9f4874:8", "const:4:8"]]
- 009f4874 ["CALL", null, ["callee:009f4b64:8"]]
+ 009f4bdc ["INT_ADD", "register:40f0:8", ["const:9f4bdc:8", "const:4:8"]]
+ 009f4bdc ["CALL", null, ["callee:009f4b64:8"]]
- 009f4874 bytes e2ffff97
+ 009f4bdc bytes e2ffff97
~~~


<a id="compare-64ae488a4322c48e622736c2086ba407"></a>

### [`009f4894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4894.md) → [`009f4bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md) FUN_009f4bfc

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`009f1d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f1/009f1d34.md) [`009f2978`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2978.md) [`009f2e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f2/009f2e4c.md) [`009f4894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4894.md) [`009f5b50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f5/009f5b50.md) · 呼出先 3件 [`009f47fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f47fc.md) [`009f4894`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4894.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 5件 [`009f209c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f209c.md) [`009f2ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f2/009f2ce0.md) [`009f31b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f3/009f31b4.md) [`009f4bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md) [`009f5eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f5/009f5eb8.md) · 呼出先 3件 [`009f4b64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4b64.md) [`009f4bfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f48b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4894.md#insn-009f48b4) · [`009f48c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4894.md#insn-009f48c0) · [`009f48cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4894.md#insn-009f48cc)
- 新版 [`009f4c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md#insn-009f4c1c) · [`009f4c28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md#insn-009f4c28) · [`009f4c34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4bfc.md#insn-009f4c34)

~~~diff
- 009f48b4 ["INT_ADD", "register:40f0:8", ["const:9f48b4:8", "const:4:8"]]
- 009f48b4 ["CALL", null, ["local:b0:8"]]
+ 009f4c1c ["INT_ADD", "register:40f0:8", ["const:9f4c1c:8", "const:4:8"]]
+ 009f4c1c ["CALL", null, ["local:b0:8"]]
- 009f48b4 bytes f8ffff97
+ 009f4c1c bytes f8ffff97
- 009f48c0 ["INT_ADD", "register:40f0:8", ["const:9f48c0:8", "const:4:8"]]
- 009f48c0 ["CALL", null, ["local:b0:8"]]
+ 009f4c28 ["INT_ADD", "register:40f0:8", ["const:9f4c28:8", "const:4:8"]]
+ 009f4c28 ["CALL", null, ["local:b0:8"]]
- 009f48c0 bytes f5ffff97
+ 009f4c28 bytes f5ffff97
- 009f48cc ["INT_ADD", "register:40f0:8", ["const:9f48cc:8", "const:4:8"]]
- 009f48cc ["CALL", null, ["callee:009f4b64:8"]]
+ 009f4c34 ["INT_ADD", "register:40f0:8", ["const:9f4c34:8", "const:4:8"]]
+ 009f4c34 ["CALL", null, ["callee:009f4b64:8"]]
- 009f48cc bytes ccffff97
+ 009f4c34 bytes ccffff97
~~~


<a id="compare-00734f50fac4d657e919c331ef2f8536"></a>

### [`009f48e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f48e4.md) → [`009f4c4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4c4c.md) FUN_009f4c4c

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`009f066c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f0/009f066c.md) · 呼出先 1件 [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`009f09d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f0/009f09d4.md) · 呼出先 1件 [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4950`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f48e4.md#insn-009f4950) · [`009f4960`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f48e4.md#insn-009f4960) · [`009f4980`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f48e4.md#insn-009f4980)
- 新版 [`009f4cb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4c4c.md#insn-009f4cb8) · [`009f4cc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4c4c.md#insn-009f4cc8) · [`009f4ce8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4c4c.md#insn-009f4ce8)

~~~diff
- 009f4950 ["COPY", "register:0:8", ["register:4040:8"]]
- 009f4950 ["INT_ADD", "register:40f0:8", ["const:9f4950:8", "const:4:8"]]
- 009f4950 ["CALLIND", null, ["register:0:8"]]
+ 009f4cb8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009f4cb8 ["INT_ADD", "register:40f0:8", ["const:9f4cb8:8", "const:4:8"]]
+ 009f4cb8 ["CALLIND", null, ["register:0:8"]]
- 009f4950 bytes 00013fd6
+ 009f4cb8 bytes 00013fd6
- 009f4960 ["COPY", "register:0:8", ["register:4040:8"]]
- 009f4960 ["INT_ADD", "register:40f0:8", ["const:9f4960:8", "const:4:8"]]
- 009f4960 ["CALLIND", null, ["register:0:8"]]
+ 009f4cc8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009f4cc8 ["INT_ADD", "register:40f0:8", ["const:9f4cc8:8", "const:4:8"]]
+ 009f4cc8 ["CALLIND", null, ["register:0:8"]]
- 009f4960 bytes 00013fd6
+ 009f4cc8 bytes 00013fd6
- 009f4980 ["COPY", "register:0:8", ["register:4040:8"]]
- 009f4980 ["INT_ADD", "register:40f0:8", ["const:9f4980:8", "const:4:8"]]
- 009f4980 ["CALLIND", null, ["register:0:8"]]
+ 009f4ce8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 009f4ce8 ["INT_ADD", "register:40f0:8", ["const:9f4ce8:8", "const:4:8"]]
+ 009f4ce8 ["CALLIND", null, ["register:0:8"]]
- 009f4980 bytes 00013fd6
+ 009f4ce8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ec960ff9c4de64f56b2b3cc96d5ae639"></a>

### [`009f4acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4acc.md) → [`009f4e34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4e34.md) FUN_009f4e34

採用 · 移動量 `+0x368` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009f0de8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f0/009f0de8.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`009f4c58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4c58.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009f1150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f1/009f1150.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`009f4fc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4fc0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`009f4b58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4acc.md#insn-009f4b58) · [`009f4c10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4acc.md#insn-009f4c10) · [`009f4c2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009f4/009f4acc.md#insn-009f4c2c)
- 新版 [`009f4ec0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4e34.md#insn-009f4ec0) · [`009f4f78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4e34.md#insn-009f4f78) · [`009f4f94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009f4/009f4e34.md#insn-009f4f94)

~~~diff
- 009f4b58 ["INT_ADD", "register:40f0:8", ["const:9f4b58:8", "const:4:8"]]
- 009f4b58 ["CALL", null, ["callee:00c591c0:8"]]
+ 009f4ec0 ["INT_ADD", "register:40f0:8", ["const:9f4ec0:8", "const:4:8"]]
+ 009f4ec0 ["CALL", null, ["callee:00c591c0:8"]]
- 009f4b58 bytes f6900994
+ 009f4ec0 bytes c0900994
- 009f4c10 ["INT_ADD", "register:40f0:8", ["const:9f4c10:8", "const:4:8"]]
- 009f4c10 ["CALL", null, ["callee:00c591e0:8"]]
+ 009f4f78 ["INT_ADD", "register:40f0:8", ["const:9f4f78:8", "const:4:8"]]
+ 009f4f78 ["CALL", null, ["callee:00c591e0:8"]]
- 009f4c10 bytes d0900994
+ 009f4f78 bytes 9a900994
- 009f4c2c ["INT_ADD", "register:40f0:8", ["const:9f4c2c:8", "const:4:8"]]
- 009f4c2c ["CALL", null, ["callee:00c591e0:8"]]
+ 009f4f94 ["INT_ADD", "register:40f0:8", ["const:9f4f94:8", "const:4:8"]]
+ 009f4f94 ["CALL", null, ["callee:00c591e0:8"]]
- 009f4c2c bytes c9900994
+ 009f4f94 bytes 93900994
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

