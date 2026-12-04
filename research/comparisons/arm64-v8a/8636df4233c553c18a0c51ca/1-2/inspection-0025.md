# v16.0.3 → v16.0.4 · 要調査の変更候補 (25)

[一覧の目次](README.md)

<a id="compare-1368ae1691b96512f77cfc222c7036ae"></a>

### [`007fa7cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa7cc.md) → [`007fa90c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa90c.md) FUN_007fa90c

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007fa7ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa7cc.md#insn-007fa7ec) · [`007fa800`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa7cc.md#insn-007fa800) · [`007fa808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa7cc.md#insn-007fa808)
- 新版 [`007fa92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa90c.md#insn-007fa92c) · [`007fa940`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa90c.md#insn-007fa940) · [`007fa948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa90c.md#insn-007fa948)

~~~diff
- 007fa7ec ["INT_ADD", "register:40f0:8", ["const:7fa7ec:8", "const:4:8"]]
- 007fa7ec ["CALL", null, ["callee:00c55020:8"]]
+ 007fa92c ["INT_ADD", "register:40f0:8", ["const:7fa92c:8", "const:4:8"]]
+ 007fa92c ["CALL", null, ["callee:00c55020:8"]]
- 007fa7ec bytes 69691194
+ 007fa92c bytes bd691194
- 007fa800 ["COPY", "register:0:8", ["register:4040:8"]]
- 007fa800 ["INT_ADD", "register:40f0:8", ["const:7fa800:8", "const:4:8"]]
- 007fa800 ["CALLIND", null, ["register:0:8"]]
+ 007fa940 ["COPY", "register:0:8", ["register:4040:8"]]
+ 007fa940 ["INT_ADD", "register:40f0:8", ["const:7fa940:8", "const:4:8"]]
+ 007fa940 ["CALLIND", null, ["register:0:8"]]
- 007fa800 bytes 00013fd6
+ 007fa940 bytes 00013fd6
- 007fa808 ["INT_ADD", "register:40f0:8", ["const:7fa808:8", "const:4:8"]]
- 007fa808 ["CALL", null, ["callee:00c591b0:8"]]
+ 007fa948 ["INT_ADD", "register:40f0:8", ["const:7fa948:8", "const:4:8"]]
+ 007fa948 ["CALL", null, ["callee:00c591b0:8"]]
- 007fa808 bytes c6791194
+ 007fa948 bytes 1a7a1194
~~~


<a id="compare-2989449ad45e9b884f6f57cada182a74"></a>

### [`007fab8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fab8c.md) → [`007faccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md) FUN_007faccc

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007fa81c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fa81c.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`007fae40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fae40.md) [`007fae54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fae54.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007fa95c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007fa95c.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`007faf80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf80.md) [`007faf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf94.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007fac88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fab8c.md#insn-007fac88) · [`007facd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fab8c.md#insn-007facd8) · [`007facec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fab8c.md#insn-007facec)
- 新版 [`007fadc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md#insn-007fadc8) · [`007fae18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md#insn-007fae18) · [`007fae2c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md#insn-007fae2c)

~~~diff
- 007fac88 ["INT_ADD", "register:40f0:8", ["const:7fac88:8", "const:4:8"]]
- 007fac88 ["CALL", null, ["callee:00c591c0:8"]]
+ 007fadc8 ["INT_ADD", "register:40f0:8", ["const:7fadc8:8", "const:4:8"]]
+ 007fadc8 ["CALL", null, ["callee:00c591c0:8"]]
- 007fac88 bytes aa781194
+ 007fadc8 bytes fe781194
- 007facd8 ["INT_ADD", "register:40f0:8", ["const:7facd8:8", "const:4:8"]]
- 007facd8 ["CALL", null, ["callee:007faf94:8"]]
+ 007fae18 ["INT_ADD", "register:40f0:8", ["const:7fae18:8", "const:4:8"]]
+ 007fae18 ["CALL", null, ["callee:007faf94:8"]]
- 007facd8 bytes 5f000094
+ 007fae18 bytes 5f000094
- 007facec ["INT_ADD", "register:40f0:8", ["const:7facec:8", "const:4:8"]]
- 007facec ["CALL", null, ["callee:00c59330:8"]]
+ 007fae2c ["INT_ADD", "register:40f0:8", ["const:7fae2c:8", "const:4:8"]]
+ 007fae2c ["CALL", null, ["callee:00c59330:8"]]
- 007facec bytes ed781194
+ 007fae2c bytes 41791194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-0d65bdc1b006a6c2f3fa82c5b2daf358"></a>

### [`007fae54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fae54.md) → [`007faf94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf94.md) FUN_007faf94

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007fab8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fab8c.md) · 呼出先 4件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58fe0.md)
- 新版 呼出元 1件 [`007faccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faccc.md) · 呼出先 4件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59270`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59270.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`007faed8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fae54.md#insn-007faed8) · [`007faf3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fae54.md#insn-007faf3c) · [`007faf88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007fa/007fae54.md#insn-007faf88)
- 新版 [`007fb018`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf94.md#insn-007fb018) · [`007fb07c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf94.md#insn-007fb07c) · [`007fb0c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007fa/007faf94.md#insn-007fb0c8)

~~~diff
- 007faed8 ["INT_ADD", "register:40f0:8", ["const:7faed8:8", "const:4:8"]]
- 007faed8 ["CALL", null, ["callee:00c59270:8"]]
+ 007fb018 ["INT_ADD", "register:40f0:8", ["const:7fb018:8", "const:4:8"]]
+ 007fb018 ["CALL", null, ["callee:00c59270:8"]]
- 007faed8 bytes 42781194
+ 007fb018 bytes 96781194
- 007faf3c ["INT_ADD", "register:40f0:8", ["const:7faf3c:8", "const:4:8"]]
- 007faf3c ["CALL", null, ["callee:00c591c0:8"]]
+ 007fb07c ["INT_ADD", "register:40f0:8", ["const:7fb07c:8", "const:4:8"]]
+ 007fb07c ["CALL", null, ["callee:00c591c0:8"]]
- 007faf3c bytes fd771194
+ 007fb07c bytes 51781194
- 007faf88 ["INT_ADD", "register:40f0:8", ["const:7faf88:8", "const:4:8"]]
- 007faf88 ["CALL", null, ["callee:00c591e0:8"]]
+ 007fb0c8 ["INT_ADD", "register:40f0:8", ["const:7fb0c8:8", "const:4:8"]]
+ 007fb0c8 ["CALL", null, ["callee:00c591e0:8"]]
- 007faf88 bytes f2771194
+ 007fb0c8 bytes 46781194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-fa129c8b75f3361792fc03ae97df3c8d"></a>

### [`00800b04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00800/00800b04.md) → [`00800c44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800c44.md) FUN_00800c44

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`007cba84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cb/007cba84.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`007cbbc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cb/007cbbc4.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00800b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00800/00800b04.md#insn-00800b24)
- 新版 [`00800c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00800/00800c44.md#insn-00800c64)

~~~diff
- 00800b24 ["INT_ADD", "register:40f0:8", ["const:800b24:8", "const:4:8"]]
- 00800b24 ["CALL", null, ["callee:00c591e0:8"]]
+ 00800c64 ["INT_ADD", "register:40f0:8", ["const:800c64:8", "const:4:8"]]
+ 00800c64 ["CALL", null, ["callee:00c591e0:8"]]
- 00800b24 bytes 0b611194
+ 00800c64 bytes 5f611194
~~~


<a id="compare-ebb1227a96f7e3b602f07d49997a5add"></a>

### [`00802c4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00802/00802c4c.md) → [`00802d8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00802/00802d8c.md) FUN_00802d8c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`00773cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773cc8.md) [`00786580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00786/00786580.md) [`0081ee84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081e/0081ee84.md) [`00825680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00825/00825680.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 8件 [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) [`0078658c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00786/0078658c.md) [`0081efc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081e/0081efc4.md) [`008257c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00825/008257c0.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00802ce4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00802/00802c4c.md#insn-00802ce4) · [`00802d18`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00802/00802c4c.md#insn-00802d18)
- 新版 [`00802e24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00802/00802d8c.md#insn-00802e24) · [`00802e58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00802/00802d8c.md#insn-00802e58)

~~~diff
- 00802ce4 ["INT_ADD", "register:40f0:8", ["const:802ce4:8", "const:4:8"]]
- 00802ce4 ["CALL", null, ["callee:00c591c0:8"]]
+ 00802e24 ["INT_ADD", "register:40f0:8", ["const:802e24:8", "const:4:8"]]
+ 00802e24 ["CALL", null, ["callee:00c591c0:8"]]
- 00802ce4 bytes 93581194
+ 00802e24 bytes e7581194
- 00802d18 ["INT_ADD", "register:40f0:8", ["const:802d18:8", "const:4:8"]]
- 00802d18 ["CALL", null, ["callee:0043bf14:8"]]
+ 00802e58 ["INT_ADD", "register:40f0:8", ["const:802e58:8", "const:4:8"]]
+ 00802e58 ["CALL", null, ["callee:0043bf14:8"]]
- 00802d18 bytes 7be4f097
+ 00802e58 bytes 2fe4f097
~~~


<a id="compare-5c6c23d619bf7402fbd85fb04faddf85"></a>

### [`00803468`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803468.md) → [`008035a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008035a8.md) FUN_008035a8

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 5件 [`0060e4b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0060e/0060e4b4.md) [`0069a90c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0069a/0069a90c.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) [`00ab1560`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ab1/00ab1560.md) · 呼出先 1件 [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 5件 [`0060e4c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0060e/0060e4c4.md) [`0069a91c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0069a/0069a91c.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) [`00ab17e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ab1/00ab17e4.md) · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00803488`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803468.md#insn-00803488)
- 新版 [`008035c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008035a8.md#insn-008035c8)

~~~diff
- 00803488 ["INT_ADD", "register:40f0:8", ["const:803488:8", "const:4:8"]]
- 00803488 ["CALL", null, ["callee:00c59780:8"]]
+ 008035c8 ["INT_ADD", "register:40f0:8", ["const:8035c8:8", "const:4:8"]]
+ 008035c8 ["CALL", null, ["callee:00c59780:8"]]
- 00803488 bytes 1a581194
+ 008035c8 bytes 6e581194
~~~


<a id="compare-528760133e1f27fa49f34eda1c38b0ab"></a>

### [`008034ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/008034ac.md) → [`008035ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008035ec.md) FUN_008035ec

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) · 呼出先 1件 [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 1件 [`00603004`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00603/00603004.md) · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008034cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/008034ac.md#insn-008034cc)
- 新版 [`0080360c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008035ec.md#insn-0080360c)

~~~diff
- 008034cc ["INT_ADD", "register:40f0:8", ["const:8034cc:8", "const:4:8"]]
- 008034cc ["CALL", null, ["callee:00c59780:8"]]
+ 0080360c ["INT_ADD", "register:40f0:8", ["const:80360c:8", "const:4:8"]]
+ 0080360c ["CALL", null, ["callee:00c59780:8"]]
- 008034cc bytes 09581194
+ 0080360c bytes 5d581194
~~~


<a id="compare-e0219d5a42d81f7e723295b1516be82c"></a>

### [`008034f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/008034f0.md) → [`00803630`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803630.md) FUN_00803630

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b010e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b01/00b010e4.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00b01368`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b01/00b01368.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00803588`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/008034f0.md#insn-00803588) · [`008035bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/008034f0.md#insn-008035bc)
- 新版 [`008036c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803630.md#insn-008036c8) · [`008036fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803630.md#insn-008036fc)

~~~diff
- 00803588 ["INT_ADD", "register:40f0:8", ["const:803588:8", "const:4:8"]]
- 00803588 ["CALL", null, ["callee:00c591c0:8"]]
+ 008036c8 ["INT_ADD", "register:40f0:8", ["const:8036c8:8", "const:4:8"]]
+ 008036c8 ["CALL", null, ["callee:00c591c0:8"]]
- 00803588 bytes 6a561194
+ 008036c8 bytes be561194
- 008035bc ["INT_ADD", "register:40f0:8", ["const:8035bc:8", "const:4:8"]]
- 008035bc ["CALL", null, ["callee:0043bf14:8"]]
+ 008036fc ["INT_ADD", "register:40f0:8", ["const:8036fc:8", "const:4:8"]]
+ 008036fc ["CALL", null, ["callee:0043bf14:8"]]
- 008035bc bytes 52e2f097
+ 008036fc bytes 06e2f097
~~~


<a id="compare-dc58d42df29819ca330543a195a8fd67"></a>

### [`008035ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/008035ec.md) → [`0080372c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/0080372c.md) FUN_0080372c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`00615d00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00615/00615d00.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`00773cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773cc8.md) [`00785df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00785/00785df0.md) [`0078794c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00787/0078794c.md) · 呼出先 1件 [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 9件 [`00615d10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00615/00615d10.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) [`00785dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785dfc.md) [`00787958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00787/00787958.md) · 呼出先 1件 [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080360c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/008035ec.md#insn-0080360c)
- 新版 [`0080374c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/0080372c.md#insn-0080374c)

~~~diff
- 0080360c ["INT_ADD", "register:40f0:8", ["const:80360c:8", "const:4:8"]]
- 0080360c ["CALL", null, ["callee:00c59780:8"]]
+ 0080374c ["INT_ADD", "register:40f0:8", ["const:80374c:8", "const:4:8"]]
+ 0080374c ["CALL", null, ["callee:00c59780:8"]]
- 0080360c bytes b9571194
+ 0080374c bytes 0d581194
~~~


<a id="compare-e6cfd91c42f650f5b7128b265a7eb1d0"></a>

### [`00803ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803ca8.md) → [`00803de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md) FUN_00803de8

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`00803d08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803d08.md) [`00a0772c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a0772c.md) · 呼出先 5件 [`00676b3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676b3c.md) [`007bcd04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007bc/007bcd04.md) [`00803674`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803674.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00a33a4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a33/00a33a4c.md)
- 新版 呼出元 3件 [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`00803e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e48.md) [`00a07a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07a94.md) · 呼出先 5件 [`00676b4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676b4c.md) [`007bce44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007bc/007bce44.md) [`008037b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/008037b4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00a33db4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a33/00a33db4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00803cb0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803ca8.md#insn-00803cb0) · [`00803cc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803ca8.md#insn-00803cc0) · [`00803cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803ca8.md#insn-00803cc8)
- 新版 [`00803df0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md#insn-00803df0) · [`00803e00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md#insn-00803e00) · [`00803e08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md#insn-00803e08)

~~~diff
- 00803cb0 ["INT_ADD", "register:40f0:8", ["const:803cb0:8", "const:4:8"]]
- 00803cb0 ["CALL", null, ["callee:00852654:8"]]
+ 00803df0 ["INT_ADD", "register:40f0:8", ["const:803df0:8", "const:4:8"]]
+ 00803df0 ["CALL", null, ["callee:00852654:8"]]
- 00803cb0 bytes 133a0194
+ 00803df0 bytes 193a0194
- 00803cc0 ["INT_ADD", "register:40f0:8", ["const:803cc0:8", "const:4:8"]]
- 00803cc0 ["CALL", null, ["callee:00676b4c:8"]]
+ 00803e00 ["INT_ADD", "register:40f0:8", ["const:803e00:8", "const:4:8"]]
+ 00803e00 ["CALL", null, ["callee:00676b4c:8"]]
- 00803cc0 bytes 9fcbf997
+ 00803e00 bytes 53cbf997
- 00803cc8 ["INT_ADD", "register:40f0:8", ["const:803cc8:8", "const:4:8"]]
- 00803cc8 ["CALL", null, ["callee:00852654:8"]]
+ 00803e08 ["INT_ADD", "register:40f0:8", ["const:803e08:8", "const:4:8"]]
+ 00803e08 ["CALL", null, ["callee:00852654:8"]]
- 00803cc8 bytes 0d3a0194
+ 00803e08 bytes 133a0194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-7127a6f0eb4638fdecb419c73d015960"></a>

### [`00803d08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803d08.md) → [`00803e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e48.md) FUN_00803e48

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a0772c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a0772c.md) · 呼出先 3件 [`008011a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00801/008011a8.md) [`00803ca8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803ca8.md) [`00803d34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803d34.md)
- 新版 呼出元 1件 [`00a07a94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a07/00a07a94.md) · 呼出先 3件 [`008012e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00801/008012e8.md) [`00803de8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803de8.md) [`00803e74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e74.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00803d14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803d08.md#insn-00803d14) · [`00803d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00803/00803d08.md#insn-00803d1c)
- 新版 [`00803e54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e48.md#insn-00803e54) · [`00803e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00803/00803e48.md#insn-00803e5c)

~~~diff
- 00803d14 ["INT_ADD", "register:40f0:8", ["const:803d14:8", "const:4:8"]]
- 00803d14 ["CALL", null, ["callee:00803de8:8"]]
+ 00803e54 ["INT_ADD", "register:40f0:8", ["const:803e54:8", "const:4:8"]]
+ 00803e54 ["CALL", null, ["callee:00803de8:8"]]
- 00803d14 bytes e5ffff97
+ 00803e54 bytes e5ffff97
- 00803d1c ["INT_ADD", "register:40f0:8", ["const:803d1c:8", "const:4:8"]]
- 00803d1c ["CALL", null, ["callee:00803e74:8"]]
+ 00803e5c ["INT_ADD", "register:40f0:8", ["const:803e5c:8", "const:4:8"]]
+ 00803e5c ["CALL", null, ["callee:00803e74:8"]]
- 00803d1c bytes 06000094
+ 00803e5c bytes 06000094
~~~


<a id="compare-761d7760b4b8161825e0afd68b818eb9"></a>

### [`00808064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/00808064.md) → [`008081a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/008081a4.md) FUN_008081a4

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) · 呼出先 2件 [`00807ab0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00807/00807ab0.md) [`00807de4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00807/00807de4.md)
- 新版 呼出元 1件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) · 呼出先 2件 [`00807bf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00807/00807bf0.md) [`00807f24`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00807/00807f24.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00808090`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/00808064.md#insn-00808090)
- 新版 [`008081d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/008081a4.md#insn-008081d0)

~~~diff
- 00808090 ["INT_ADD", "register:40f0:8", ["const:808090:8", "const:4:8"]]
- 00808090 ["CALL", null, ["callee:00807bf0:8"]]
+ 008081d0 ["INT_ADD", "register:40f0:8", ["const:8081d0:8", "const:4:8"]]
+ 008081d0 ["CALL", null, ["callee:00807bf0:8"]]
- 00808090 bytes 88feff97
+ 008081d0 bytes 88feff97
~~~


<a id="compare-6ab5c511acb5f8a7e600496f5106ade8"></a>

### [`008086f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/008086f4.md) → [`00808834`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808834.md) FUN_00808834

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0089f880`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0089f/0089f880.md) · 呼出先 2件 [`008080c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/008080c0.md) [`008087b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/008087b4.md)
- 新版 呼出元 1件 [`0089fbe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0089f/0089fbe8.md) · 呼出先 2件 [`00808200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808200.md) [`008088f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/008088f4.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080871c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/008086f4.md#insn-0080871c) · [`0080873c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/008086f4.md#insn-0080873c) · [`00808758`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/008086f4.md#insn-00808758)
- 新版 [`0080885c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808834.md#insn-0080885c) · [`0080887c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808834.md#insn-0080887c) · [`00808898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808834.md#insn-00808898)

~~~diff
- 0080871c ["INT_ADD", "register:40f0:8", ["const:80871c:8", "const:4:8"]]
- 0080871c ["CALL", null, ["callee:008088f4:8"]]
+ 0080885c ["INT_ADD", "register:40f0:8", ["const:80885c:8", "const:4:8"]]
+ 0080885c ["CALL", null, ["callee:008088f4:8"]]
- 0080871c bytes 26000094
+ 0080885c bytes 26000094
- 0080873c ["INT_ADD", "register:40f0:8", ["const:80873c:8", "const:4:8"]]
- 0080873c ["CALL", null, ["callee:008088f4:8"]]
+ 0080887c ["INT_ADD", "register:40f0:8", ["const:80887c:8", "const:4:8"]]
+ 0080887c ["CALL", null, ["callee:008088f4:8"]]
- 0080873c bytes 1e000094
+ 0080887c bytes 1e000094
- 00808758 ["INT_ADD", "register:40f0:8", ["const:808758:8", "const:4:8"]]
- 00808758 ["CALL", null, ["callee:008088f4:8"]]
+ 00808898 ["INT_ADD", "register:40f0:8", ["const:808898:8", "const:4:8"]]
+ 00808898 ["CALL", null, ["callee:008088f4:8"]]
- 00808758 bytes 17000094
+ 00808898 bytes 17000094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4887183ddf7df377e5eb0576a6e96aeb"></a>

### [`00808d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/00808d1c.md) → [`00808e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808e5c.md) FUN_00808e5c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) · 呼出先 2件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`0080c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c2e0.md)
- 新版 呼出元 1件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00808d38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/00808d1c.md#insn-00808d38) · [`00808d50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/00808d1c.md#insn-00808d50)
- 新版 [`00808e78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808e5c.md#insn-00808e78) · [`00808e90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808e5c.md#insn-00808e90)

~~~diff
- 00808d38 ["INT_ADD", "register:40f0:8", ["const:808d38:8", "const:4:8"]]
- 00808d38 ["CALL", null, ["callee:005c1b9c:8"]]
+ 00808e78 ["INT_ADD", "register:40f0:8", ["const:808e78:8", "const:4:8"]]
+ 00808e78 ["CALL", null, ["callee:005c1b9c:8"]]
- 00808d38 bytes 95e3f697
+ 00808e78 bytes 49e3f697
- 00808d50 ["INT_ADD", "register:40f0:8", ["const:808d50:8", "const:4:8"]]
- 00808d50 ["CALL", null, ["callee:0080c420:8"]]
+ 00808e90 ["INT_ADD", "register:40f0:8", ["const:808e90:8", "const:4:8"]]
+ 00808e90 ["CALL", null, ["callee:0080c420:8"]]
- 00808d50 bytes 640d0094
+ 00808e90 bytes 640d0094
~~~


<a id="compare-c3f8f437d605d19c25c7371e3d9e91ca"></a>

### [`0080beb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080b/0080beb8.md) → [`0080bff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080b/0080bff8.md) FUN_0080bff8

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a88b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a88/00a88b34.md) · 呼出先 1件 [`0080c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c2e0.md)
- 新版 呼出元 1件 [`00a88db8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a88/00a88db8.md) · 呼出先 1件 [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080bed0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080b/0080beb8.md#insn-0080bed0)
- 新版 [`0080c010`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080b/0080bff8.md#insn-0080c010)

~~~diff
- 0080bed0 ["INT_ADD", "register:40f0:8", ["const:80bed0:8", "const:4:8"]]
- 0080bed0 ["CALL", null, ["callee:0080c420:8"]]
+ 0080c010 ["INT_ADD", "register:40f0:8", ["const:80c010:8", "const:4:8"]]
+ 0080c010 ["CALL", null, ["callee:0080c420:8"]]
- 0080bed0 bytes 04010094
+ 0080c010 bytes 04010094
~~~


<a id="compare-c8b6d314d725daa8a0ea1caa0071fe6d"></a>

### [`0080c100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c100.md) → [`0080c240`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c240.md) FUN_0080c240

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a271bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a27/00a271bc.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00480538`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480538.md) [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00a27524`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a27/00a27524.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00480548`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480548.md) [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080c12c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c100.md#insn-0080c12c) · [`0080c144`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c100.md#insn-0080c144) · [`0080c168`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c100.md#insn-0080c168)
- 新版 [`0080c26c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c240.md#insn-0080c26c) · [`0080c284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c240.md#insn-0080c284) · [`0080c2a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c240.md#insn-0080c2a8)

~~~diff
- 0080c12c ["INT_ADD", "register:40f0:8", ["const:80c12c:8", "const:4:8"]]
- 0080c12c ["CALL", null, ["callee:00480548:8"]]
+ 0080c26c ["INT_ADD", "register:40f0:8", ["const:80c26c:8", "const:4:8"]]
+ 0080c26c ["CALL", null, ["callee:00480548:8"]]
- 0080c12c bytes 03d1f197
+ 0080c26c bytes b7d0f197
- 0080c144 ["INT_ADD", "register:40f0:8", ["const:80c144:8", "const:4:8"]]
- 0080c144 ["CALL", null, ["callee:005c1b9c:8"]]
+ 0080c284 ["INT_ADD", "register:40f0:8", ["const:80c284:8", "const:4:8"]]
+ 0080c284 ["CALL", null, ["callee:005c1b9c:8"]]
- 0080c144 bytes 92d6f697
+ 0080c284 bytes 46d6f697
- 0080c168 ["INT_ADD", "register:40f0:8", ["const:80c168:8", "const:4:8"]]
- 0080c168 ["CALL", null, ["callee:0043bf14:8"]]
+ 0080c2a8 ["INT_ADD", "register:40f0:8", ["const:80c2a8:8", "const:4:8"]]
+ 0080c2a8 ["CALL", null, ["callee:0043bf14:8"]]
- 0080c168 bytes 67bff097
+ 0080c2a8 bytes 1bbff097
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-aef33ae3c6c65f1f8659bb5d883a3416"></a>

### [`0080c244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c244.md) → [`0080c384`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c384.md) FUN_0080c384

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00a2c310`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a2c/00a2c310.md) · 呼出先 1件 [`00480f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00480/00480f48.md)
- 新版 呼出元 1件 [`00a2c678`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a2c/00a2c678.md) · 呼出先 1件 [`00480f58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00480/00480f58.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080c268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c244.md#insn-0080c268) · [`0080c2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c244.md#insn-0080c2a0) · [`0080c2ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c244.md#insn-0080c2ac)
- 新版 [`0080c3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c384.md#insn-0080c3a8) · [`0080c3e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c384.md#insn-0080c3e0) · [`0080c3ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c384.md#insn-0080c3ec)

~~~diff
- 0080c268 ["INT_ADD", "register:40f0:8", ["const:80c268:8", "const:4:8"]]
- 0080c268 ["CALL", null, ["callee:00480f58:8"]]
+ 0080c3a8 ["INT_ADD", "register:40f0:8", ["const:80c3a8:8", "const:4:8"]]
+ 0080c3a8 ["CALL", null, ["callee:00480f58:8"]]
- 0080c268 bytes 38d3f197
+ 0080c3a8 bytes ecd2f197
- 0080c2a0 ["INT_ADD", "register:40f0:8", ["const:80c2a0:8", "const:4:8"]]
- 0080c2a0 ["CALL", null, ["callee:00480f58:8"]]
+ 0080c3e0 ["INT_ADD", "register:40f0:8", ["const:80c3e0:8", "const:4:8"]]
+ 0080c3e0 ["CALL", null, ["callee:00480f58:8"]]
- 0080c2a0 bytes 2ad3f197
+ 0080c3e0 bytes ded2f197
- 0080c2ac ["INT_ADD", "register:40f0:8", ["const:80c2ac:8", "const:4:8"]]
- 0080c2ac ["CALL", null, ["callee:00480f58:8"]]
+ 0080c3ec ["INT_ADD", "register:40f0:8", ["const:80c3ec:8", "const:4:8"]]
+ 0080c3ec ["CALL", null, ["callee:00480f58:8"]]
- 0080c2ac bytes 27d3f197
+ 0080c3ec bytes dbd2f197
~~~


<a id="compare-733bbfd6c585f370ab111c2c9379082c"></a>

### [`0080c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c2e0.md) → [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md) FUN_0080c420

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 6件 [`00808d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/00808d1c.md) [`0080a994`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080a/0080a994.md) [`0080beb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080b/0080beb8.md) [`0080c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c2e0.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) · 呼出先 2件 [`0080c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c2e0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 6件 [`00808e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808e5c.md) [`0080aad4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080a/0080aad4.md) [`0080bff8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080b/0080bff8.md) [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 2件 [`0080c420`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080c300`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c2e0.md#insn-0080c300) · [`0080c30c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c2e0.md#insn-0080c30c)
- 新版 [`0080c440`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md#insn-0080c440) · [`0080c44c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c420.md#insn-0080c44c)

~~~diff
- 0080c300 ["INT_ADD", "register:40f0:8", ["const:80c300:8", "const:4:8"]]
- 0080c300 ["CALL", null, ["local:b0:8"]]
+ 0080c440 ["INT_ADD", "register:40f0:8", ["const:80c440:8", "const:4:8"]]
+ 0080c440 ["CALL", null, ["local:b0:8"]]
- 0080c300 bytes f8ffff97
+ 0080c440 bytes f8ffff97
- 0080c30c ["INT_ADD", "register:40f0:8", ["const:80c30c:8", "const:4:8"]]
- 0080c30c ["CALL", null, ["local:b0:8"]]
+ 0080c44c ["INT_ADD", "register:40f0:8", ["const:80c44c:8", "const:4:8"]]
+ 0080c44c ["CALL", null, ["local:b0:8"]]
- 0080c30c bytes f5ffff97
+ 0080c44c bytes f5ffff97
~~~


<a id="compare-decf2d1fa3472308e97db1296ef9ed6b"></a>

### [`0080c324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c324.md) → [`0080c464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md) FUN_0080c464

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00808d68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00808/00808d68.md) [`0080c324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c324.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`0084a1a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a1a8.md) · 呼出先 2件 [`0080c324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c324.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`00808ea8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00808/00808ea8.md) [`0080c464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084a300`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a300.md) · 呼出先 2件 [`0080c464`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080c340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c324.md#insn-0080c340) · [`0080c34c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c324.md#insn-0080c34c) · [`0080c35c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080c324.md#insn-0080c35c)
- 新版 [`0080c480`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md#insn-0080c480) · [`0080c48c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md#insn-0080c48c) · [`0080c49c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080c464.md#insn-0080c49c)

~~~diff
- 0080c340 ["INT_ADD", "register:40f0:8", ["const:80c340:8", "const:4:8"]]
- 0080c340 ["CALL", null, ["local:b0:8"]]
+ 0080c480 ["INT_ADD", "register:40f0:8", ["const:80c480:8", "const:4:8"]]
+ 0080c480 ["CALL", null, ["local:b0:8"]]
- 0080c340 bytes f9ffff97
+ 0080c480 bytes f9ffff97
- 0080c34c ["INT_ADD", "register:40f0:8", ["const:80c34c:8", "const:4:8"]]
- 0080c34c ["CALL", null, ["local:b0:8"]]
+ 0080c48c ["INT_ADD", "register:40f0:8", ["const:80c48c:8", "const:4:8"]]
+ 0080c48c ["CALL", null, ["local:b0:8"]]
- 0080c34c bytes f6ffff97
+ 0080c48c bytes f6ffff97
- 0080c35c ["INT_ADD", "register:40f0:8", ["const:80c35c:8", "const:4:8"]]
- 0080c35c ["CALL", null, ["callee:00c591e0:8"]]
+ 0080c49c ["INT_ADD", "register:40f0:8", ["const:80c49c:8", "const:4:8"]]
+ 0080c49c ["CALL", null, ["callee:00c591e0:8"]]
- 0080c35c bytes fd321194
+ 0080c49c bytes 51331194
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-09ec8b4a8658ed0936691a93d47177b6"></a>

### [`0080cc94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080cc94.md) → [`0080cdd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080cdd4.md) FUN_0080cdd4

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00b1438c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b14/00b1438c.md) · 呼出先 11件 [`0047b86c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0047b/0047b86c.md) [`0080ebf0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080e/0080ebf0.md) [`0080ee10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080e/0080ee10.md) [`0080f254`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080f/0080f254.md) [`0080f268`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080f/0080f268.md)
- 新版 呼出元 1件 [`00b14610`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b14/00b14610.md) · 呼出先 11件 [`0047b87c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0047b/0047b87c.md) [`0080ed30`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080ed30.md) [`0080ef50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080ef50.md) [`0080f394`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f394.md) [`0080f3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f3a8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080cd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080cc94.md#insn-0080cd08) · [`0080cd44`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080cc94.md#insn-0080cd44) · [`0080cd7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080c/0080cc94.md#insn-0080cd7c)
- 新版 [`0080ce48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080cdd4.md#insn-0080ce48) · [`0080ce84`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080cdd4.md#insn-0080ce84) · [`0080cebc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080c/0080cdd4.md#insn-0080cebc)

~~~diff
- 0080cd08 ["INT_ADD", "register:40f0:8", ["const:80cd08:8", "const:4:8"]]
- 0080cd08 ["CALL", null, ["callee:0080ed30:8"]]
+ 0080ce48 ["INT_ADD", "register:40f0:8", ["const:80ce48:8", "const:4:8"]]
+ 0080ce48 ["CALL", null, ["callee:0080ed30:8"]]
- 0080cd08 bytes ba070094
+ 0080ce48 bytes ba070094
- 0080cd44 ["INT_ADD", "register:40f0:8", ["const:80cd44:8", "const:4:8"]]
- 0080cd44 ["CALL", null, ["callee:00c591e0:8"]]
+ 0080ce84 ["INT_ADD", "register:40f0:8", ["const:80ce84:8", "const:4:8"]]
+ 0080ce84 ["CALL", null, ["callee:00c591e0:8"]]
- 0080cd44 bytes 83301194
+ 0080ce84 bytes d7301194
- 0080cd7c ["INT_ADD", "register:40f0:8", ["const:80cd7c:8", "const:4:8"]]
- 0080cd7c ["CALL", null, ["callee:0080ed30:8"]]
+ 0080cebc ["INT_ADD", "register:40f0:8", ["const:80cebc:8", "const:4:8"]]
+ 0080cebc ["CALL", null, ["callee:0080ed30:8"]]
- 0080cd7c bytes 9d070094
+ 0080cebc bytes 9d070094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-65573ef9aceea5beb08764bae5c46275"></a>

### [`0080d414`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080d/0080d414.md) → [`0080d554`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d554.md) FUN_0080d554

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008517dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00851/008517dc.md) · 呼出先 1件 [`00c59130`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c59130.md)
- 新版 呼出元 1件 [`00851934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00851/00851934.md) · 呼出先 1件 [`00c593c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c593c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080d50c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080d/0080d414.md#insn-0080d50c)
- 新版 [`0080d64c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d554.md#insn-0080d64c)

~~~diff
- 0080d50c ["INT_ADD", "register:40f0:8", ["const:80d50c:8", "const:4:8"]]
- 0080d50c ["CALL", null, ["callee:00c593c0:8"]]
+ 0080d64c ["INT_ADD", "register:40f0:8", ["const:80d64c:8", "const:4:8"]]
+ 0080d64c ["CALL", null, ["callee:00c593c0:8"]]
- 0080d50c bytes 092f1194
+ 0080d64c bytes 5d2f1194
~~~


<a id="compare-a97bb1f36762a356d3f87011d6b1a4ff"></a>

### [`0080d834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080d/0080d834.md) → [`0080d974`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d974.md) FUN_0080d974

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008517dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00851/008517dc.md) · 呼出先 1件 [`0080f6fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080f/0080f6fc.md)
- 新版 呼出元 1件 [`00851934`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00851/00851934.md) · 呼出先 1件 [`0080f83c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f83c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080d84c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080d/0080d834.md#insn-0080d84c)
- 新版 [`0080d98c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080d/0080d974.md#insn-0080d98c)

~~~diff
- 0080d84c ["INT_ADD", "register:40f0:8", ["const:80d84c:8", "const:4:8"]]
- 0080d84c ["CALL", null, ["callee:0080f83c:8"]]
+ 0080d98c ["INT_ADD", "register:40f0:8", ["const:80d98c:8", "const:4:8"]]
+ 0080d98c ["CALL", null, ["callee:0080f83c:8"]]
- 0080d84c bytes ac070094
+ 0080d98c bytes ac070094
~~~


<a id="compare-47fdb0eb9c0fae1e4655ca142b7ee56d"></a>

### [`0080eb34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080e/0080eb34.md) → [`0080ec74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080ec74.md) FUN_0080ec74

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080eb68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080e/0080eb34.md#insn-0080eb68) · [`0080ebb8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080e/0080eb34.md#insn-0080ebb8)
- 新版 [`0080eca8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080ec74.md#insn-0080eca8) · [`0080ecf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080ec74.md#insn-0080ecf8)

~~~diff
- 0080eb68 ["INT_ADD", "register:40f0:8", ["const:80eb68:8", "const:4:8"]]
- 0080eb68 ["CALL", null, ["callee:00c591e0:8"]]
+ 0080eca8 ["INT_ADD", "register:40f0:8", ["const:80eca8:8", "const:4:8"]]
+ 0080eca8 ["CALL", null, ["callee:00c591e0:8"]]
- 0080eb68 bytes fa281194
+ 0080eca8 bytes 4e291194
- 0080ebb8 ["INT_ADD", "register:40f0:8", ["const:80ebb8:8", "const:4:8"]]
- 0080ebb8 ["CALL", null, ["callee:00c591e0:8"]]
+ 0080ecf8 ["INT_ADD", "register:40f0:8", ["const:80ecf8:8", "const:4:8"]]
+ 0080ecf8 ["CALL", null, ["callee:00c591e0:8"]]
- 0080ebb8 bytes e6281194
+ 0080ecf8 bytes 3a291194
~~~


<a id="compare-3135e9e9e482a90dcda09aa03b89e3cb"></a>

### [`0080f85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080f/0080f85c.md) → [`0080f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md) FUN_0080f99c

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0080e4c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080e/0080e4c4.md) [`0080f85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080f/0080f85c.md) [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`0084ac9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084ac9c.md) · 呼出先 2件 [`0080f85c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080f/0080f85c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`0080e604`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080e/0080e604.md) [`0080f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md) [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`0084adf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084adf4.md) · 呼出先 2件 [`0080f99c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0080f87c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080f/0080f85c.md#insn-0080f87c) · [`0080f888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0080f/0080f85c.md#insn-0080f888)
- 新版 [`0080f9bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md#insn-0080f9bc) · [`0080f9c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0080f/0080f99c.md#insn-0080f9c8)

~~~diff
- 0080f87c ["INT_ADD", "register:40f0:8", ["const:80f87c:8", "const:4:8"]]
- 0080f87c ["CALL", null, ["local:b0:8"]]
+ 0080f9bc ["INT_ADD", "register:40f0:8", ["const:80f9bc:8", "const:4:8"]]
+ 0080f9bc ["CALL", null, ["local:b0:8"]]
- 0080f87c bytes f8ffff97
+ 0080f9bc bytes f8ffff97
- 0080f888 ["INT_ADD", "register:40f0:8", ["const:80f888:8", "const:4:8"]]
- 0080f888 ["CALL", null, ["local:b0:8"]]
+ 0080f9c8 ["INT_ADD", "register:40f0:8", ["const:80f9c8:8", "const:4:8"]]
+ 0080f9c8 ["CALL", null, ["local:b0:8"]]
- 0080f888 bytes f5ffff97
+ 0080f9c8 bytes f5ffff97
~~~


<a id="compare-e3b5c0cb8937e1838a36e03931216a34"></a>

### [`00810a88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00810/00810a88.md) → [`00810bc8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810bc8.md) FUN_00810bc8

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 9件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`0076a1b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0076a/0076a1b8.md) [`00773cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773cc8.md) [`00785df0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00785/00785df0.md) [`0078794c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00787/0078794c.md) · 呼出先 1件 [`00811808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00811/00811808.md)
- 新版 呼出元 9件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`0076a1c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0076a/0076a1c4.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) [`00785dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00785/00785dfc.md) [`00787958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00787/00787958.md) · 呼出先 1件 [`00811948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00811/00811948.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00810acc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00810/00810a88.md#insn-00810acc)
- 新版 [`00810c0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810bc8.md#insn-00810c0c)

~~~diff
- 00810acc ["INT_ADD", "register:40f0:8", ["const:810acc:8", "const:4:8"]]
- 00810acc ["CALL", null, ["callee:00811948:8"]]
+ 00810c0c ["INT_ADD", "register:40f0:8", ["const:810c0c:8", "const:4:8"]]
+ 00810c0c ["CALL", null, ["callee:00811948:8"]]
- 00810acc bytes 4f030094
+ 00810c0c bytes 4f030094
~~~


<a id="compare-26e8007b6fc44c49aeab906183943dda"></a>

### [`00810ad0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00810/00810ad0.md) → [`00810c10`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810c10.md) FUN_00810c10

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`007bea00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007be/007bea00.md) [`007cdea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007cd/007cdea8.md) [`007e00a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007e0/007e00a4.md) · 呼出先 2件 [`00811808`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00811/00811808.md) [`0081181c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00811/0081181c.md)
- 新版 呼出元 3件 [`007beb40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007be/007beb40.md) [`007cdfe8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007cd/007cdfe8.md) [`007e01e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007e0/007e01e4.md) · 呼出先 2件 [`00811948`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00811/00811948.md) [`0081195c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00811/0081195c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00810b24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00810/00810ad0.md#insn-00810b24) · [`00810b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00810/00810ad0.md#insn-00810b28)
- 新版 [`00810c64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810c10.md#insn-00810c64) · [`00810c68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00810/00810c10.md#insn-00810c68)

~~~diff
- 00810b24 ["INT_ADD", "register:40f0:8", ["const:810b24:8", "const:4:8"]]
- 00810b24 ["CALL", null, ["callee:00811948:8"]]
+ 00810c64 ["INT_ADD", "register:40f0:8", ["const:810c64:8", "const:4:8"]]
+ 00810c64 ["CALL", null, ["callee:00811948:8"]]
- 00810b24 bytes 39030094
+ 00810c64 bytes 39030094
- 00810b28 ["INT_ADD", "register:40f0:8", ["const:810b28:8", "const:4:8"]]
- 00810b28 ["CALL", null, ["callee:0081195c:8"]]
+ 00810c68 ["INT_ADD", "register:40f0:8", ["const:810c68:8", "const:4:8"]]
+ 00810c68 ["CALL", null, ["callee:0081195c:8"]]
- 00810b28 bytes 3d030094
+ 00810c68 bytes 3d030094
~~~


<a id="compare-373de4770cd96464ce8cd805c6f5fc53"></a>

### [`00811784`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00811/00811784.md) → [`008118c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00811/008118c4.md) FUN_008118c4

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0081150c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00811/0081150c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0081164c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00811/0081164c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008117a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00811/00811784.md#insn-008117a8)
- 新版 [`008118e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00811/008118c4.md#insn-008118e8)

~~~diff
- 008117a8 ["INT_ADD", "register:40f0:8", ["const:8117a8:8", "const:4:8"]]
- 008117a8 ["CALL", null, ["callee:00c591e0:8"]]
+ 008118e8 ["INT_ADD", "register:40f0:8", ["const:8118e8:8", "const:4:8"]]
+ 008118e8 ["CALL", null, ["callee:00c591e0:8"]]
- 008117a8 bytes ea1d1194
+ 008118e8 bytes 3e1e1194
~~~


<a id="compare-4222bbb633d5322a4c946de6d48e8e99"></a>

### [`00814910`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00814/00814910.md) → [`00814a50`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00814/00814a50.md) FUN_00814a50

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081492c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00814/00814910.md#insn-0081492c) · [`0081493c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00814/00814910.md#insn-0081493c)
- 新版 [`00814a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00814/00814a50.md#insn-00814a6c) · [`00814a7c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00814/00814a50.md#insn-00814a7c)

~~~diff
- 0081492c ["INT_ADD", "register:40f0:8", ["const:81492c:8", "const:4:8"]]
- 0081492c ["CALL", null, ["callee:00c591e0:8"]]
+ 00814a6c ["INT_ADD", "register:40f0:8", ["const:814a6c:8", "const:4:8"]]
+ 00814a6c ["CALL", null, ["callee:00c591e0:8"]]
- 0081492c bytes 89111194
+ 00814a6c bytes dd111194
- 0081493c ["INT_ADD", "register:40f0:8", ["const:81493c:8", "const:4:8"]]
- 0081493c ["CALL", null, ["callee:00c591e0:8"]]
+ 00814a7c ["INT_ADD", "register:40f0:8", ["const:814a7c:8", "const:4:8"]]
+ 00814a7c ["CALL", null, ["callee:00c591e0:8"]]
- 0081493c bytes 85111194
+ 00814a7c bytes d9111194
~~~


<a id="compare-79800885b49fd3ccb4ea3b7a8ac74a65"></a>

### [`0081aa80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081aa80.md) → [`0081abc0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081abc0.md) FUN_0081abc0

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0081b818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b818.md) · 呼出先 8件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`00487c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487c9c.md) [`00487dc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487dc4.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 8件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`00487dd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487dd4.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081aae8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081aa80.md#insn-0081aae8) · [`0081aaf8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081aa80.md#insn-0081aaf8) · [`0081ab08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081aa80.md#insn-0081ab08)
- 新版 [`0081ac28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081abc0.md#insn-0081ac28) · [`0081ac38`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081abc0.md#insn-0081ac38) · [`0081ac48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081abc0.md#insn-0081ac48)

~~~diff
- 0081aae8 ["INT_ADD", "register:40f0:8", ["const:81aae8:8", "const:4:8"]]
- 0081aae8 ["CALL", null, ["callee:00487cac:8"]]
+ 0081ac28 ["INT_ADD", "register:40f0:8", ["const:81ac28:8", "const:4:8"]]
+ 0081ac28 ["CALL", null, ["callee:00487cac:8"]]
- 0081aae8 bytes 6db4f197
+ 0081ac28 bytes 21b4f197
- 0081aaf8 ["INT_ADD", "register:40f0:8", ["const:81aaf8:8", "const:4:8"]]
- 0081aaf8 ["CALL", null, ["callee:00487cac:8"]]
+ 0081ac38 ["INT_ADD", "register:40f0:8", ["const:81ac38:8", "const:4:8"]]
+ 0081ac38 ["CALL", null, ["callee:00487cac:8"]]
- 0081aaf8 bytes 69b4f197
+ 0081ac38 bytes 1db4f197
- 0081ab08 ["INT_ADD", "register:40f0:8", ["const:81ab08:8", "const:4:8"]]
- 0081ab08 ["CALL", null, ["callee:00487cac:8"]]
+ 0081ac48 ["INT_ADD", "register:40f0:8", ["const:81ac48:8", "const:4:8"]]
+ 0081ac48 ["CALL", null, ["callee:00487cac:8"]]
- 0081ab08 bytes 65b4f197
+ 0081ac48 bytes 19b4f197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f6c458c5b832eb644f4e1fb8666d151d"></a>

### [`0081ace0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081ace0.md) → [`0081ae20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081ae20.md) FUN_0081ae20

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0081d554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d554.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0081d694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d694.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081ad2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081ace0.md#insn-0081ad2c) · [`0081ad40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081ace0.md#insn-0081ad40) · [`0081ad48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081ace0.md#insn-0081ad48)
- 新版 [`0081ae6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081ae20.md#insn-0081ae6c) · [`0081ae80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081ae20.md#insn-0081ae80) · [`0081ae88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081ae20.md#insn-0081ae88)

~~~diff
- 0081ad2c ["INT_ADD", "register:40f0:8", ["const:81ad2c:8", "const:4:8"]]
- 0081ad2c ["CALL", null, ["callee:00c55020:8"]]
+ 0081ae6c ["INT_ADD", "register:40f0:8", ["const:81ae6c:8", "const:4:8"]]
+ 0081ae6c ["CALL", null, ["callee:00c55020:8"]]
- 0081ad2c bytes 19e81094
+ 0081ae6c bytes 6de81094
- 0081ad40 ["COPY", "register:0:8", ["register:4040:8"]]
- 0081ad40 ["INT_ADD", "register:40f0:8", ["const:81ad40:8", "const:4:8"]]
- 0081ad40 ["CALLIND", null, ["register:0:8"]]
+ 0081ae80 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081ae80 ["INT_ADD", "register:40f0:8", ["const:81ae80:8", "const:4:8"]]
+ 0081ae80 ["CALLIND", null, ["register:0:8"]]
- 0081ad40 bytes 00013fd6
+ 0081ae80 bytes 00013fd6
- 0081ad48 ["INT_ADD", "register:40f0:8", ["const:81ad48:8", "const:4:8"]]
- 0081ad48 ["CALL", null, ["callee:00c591b0:8"]]
+ 0081ae88 ["INT_ADD", "register:40f0:8", ["const:81ae88:8", "const:4:8"]]
+ 0081ae88 ["CALL", null, ["callee:00c591b0:8"]]
- 0081ad48 bytes 76f81094
+ 0081ae88 bytes caf81094
~~~


<a id="compare-c1fc3468dbd2ed6c9983218d8036f53a"></a>

### [`0081ad78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081ad78.md) → [`0081aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081aeb8.md) FUN_0081aeb8

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`00821720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00821/00821720.md) · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 1件 [`00821860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md) · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081ad94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081ad78.md#insn-0081ad94) · [`0081adb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081ad78.md#insn-0081adb4)
- 新版 [`0081aed4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081aeb8.md#insn-0081aed4) · [`0081aef4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081aeb8.md#insn-0081aef4)

~~~diff
- 0081ad94 ["INT_ADD", "register:40f0:8", ["const:81ad94:8", "const:4:8"]]
- 0081ad94 ["CALL", null, ["callee:00c55020:8"]]
+ 0081aed4 ["INT_ADD", "register:40f0:8", ["const:81aed4:8", "const:4:8"]]
+ 0081aed4 ["CALL", null, ["callee:00c55020:8"]]
- 0081ad94 bytes ffe71094
+ 0081aed4 bytes 53e81094
- 0081adb4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0081adb4 ["INT_ADD", "register:40f0:8", ["const:81adb4:8", "const:4:8"]]
- 0081adb4 ["CALLIND", null, ["register:0:8"]]
+ 0081aef4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081aef4 ["INT_ADD", "register:40f0:8", ["const:81aef4:8", "const:4:8"]]
+ 0081aef4 ["CALLIND", null, ["register:0:8"]]
- 0081adb4 bytes 00013fd6
+ 0081aef4 bytes 00013fd6
~~~


<a id="compare-cceba8819507a21d4cc4b04102cf3494"></a>

### [`0081adc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081adc8.md) → [`0081af08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081af08.md) FUN_0081af08

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0081b594`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b594.md) · 呼出先 6件 [`00441220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00441/00441220.md) [`00487c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00487/00487c9c.md) [`00831278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831278.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0081b6d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b6d4.md) · 呼出先 6件 [`00441230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00441/00441230.md) [`00487cac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00487/00487cac.md) [`008313d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008313d0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081ae2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081adc8.md#insn-0081ae2c) · [`0081ae40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081adc8.md#insn-0081ae40) · [`0081ae54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081adc8.md#insn-0081ae54)
- 新版 [`0081af6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081af08.md#insn-0081af6c) · [`0081af80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081af08.md#insn-0081af80) · [`0081af94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081af08.md#insn-0081af94)

~~~diff
- 0081ae2c ["COPY", "register:0:8", ["register:4040:8"]]
- 0081ae2c ["INT_ADD", "register:40f0:8", ["const:81ae2c:8", "const:4:8"]]
- 0081ae2c ["CALLIND", null, ["register:0:8"]]
+ 0081af6c ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081af6c ["INT_ADD", "register:40f0:8", ["const:81af6c:8", "const:4:8"]]
+ 0081af6c ["CALLIND", null, ["register:0:8"]]
- 0081ae2c bytes 00013fd6
+ 0081af6c bytes 00013fd6
- 0081ae40 ["INT_ADD", "register:40f0:8", ["const:81ae40:8", "const:4:8"]]
- 0081ae40 ["CALL", null, ["callee:00487cac:8"]]
+ 0081af80 ["INT_ADD", "register:40f0:8", ["const:81af80:8", "const:4:8"]]
+ 0081af80 ["CALL", null, ["callee:00487cac:8"]]
- 0081ae40 bytes 97b3f197
+ 0081af80 bytes 4bb3f197
- 0081ae54 ["INT_ADD", "register:40f0:8", ["const:81ae54:8", "const:4:8"]]
- 0081ae54 ["CALL", null, ["callee:00487cac:8"]]
+ 0081af94 ["INT_ADD", "register:40f0:8", ["const:81af94:8", "const:4:8"]]
+ 0081af94 ["CALL", null, ["callee:00487cac:8"]]
- 0081ae54 bytes 92b3f197
+ 0081af94 bytes 46b3f197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-93b4e1c7cd45f62ddaf18f17eb7a55c9"></a>

### [`0081d2a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d2a8.md) → [`0081d3e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d3e8.md) FUN_0081d3e8

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d2c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d2a8.md#insn-0081d2c4) · [`0081d2e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d2a8.md#insn-0081d2e4)
- 新版 [`0081d404`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d3e8.md#insn-0081d404) · [`0081d424`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d3e8.md#insn-0081d424)

~~~diff
- 0081d2c4 ["INT_ADD", "register:40f0:8", ["const:81d2c4:8", "const:4:8"]]
- 0081d2c4 ["CALL", null, ["callee:00c55020:8"]]
+ 0081d404 ["INT_ADD", "register:40f0:8", ["const:81d404:8", "const:4:8"]]
+ 0081d404 ["CALL", null, ["callee:00c55020:8"]]
- 0081d2c4 bytes b3de1094
+ 0081d404 bytes 07df1094
- 0081d2e4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0081d2e4 ["INT_ADD", "register:40f0:8", ["const:81d2e4:8", "const:4:8"]]
- 0081d2e4 ["CALLIND", null, ["register:0:8"]]
+ 0081d424 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081d424 ["INT_ADD", "register:40f0:8", ["const:81d424:8", "const:4:8"]]
+ 0081d424 ["CALLIND", null, ["register:0:8"]]
- 0081d2e4 bytes 00013fd6
+ 0081d424 bytes 00013fd6
~~~


<a id="compare-79964e5840f76345f71b173be96aea45"></a>

### [`0081d2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d2f8.md) → [`0081d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md) FUN_0081d438

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 4件 [`0081b818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b818.md) [`0082e7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082e/0082e7ac.md) [`00831610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831610.md) [`0083165c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/0083165c.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 4件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) [`0082e904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082e/0082e904.md) [`00831768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md) [`008317b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008317b4.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d318`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d2f8.md#insn-0081d318) · [`0081d354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d2f8.md#insn-0081d354) · [`0081d368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d2f8.md#insn-0081d368)
- 新版 [`0081d458`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md#insn-0081d458) · [`0081d494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md#insn-0081d494) · [`0081d4a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md#insn-0081d4a8)

~~~diff
- 0081d318 ["INT_ADD", "register:40f0:8", ["const:81d318:8", "const:4:8"]]
- 0081d318 ["CALL", null, ["callee:00c591e0:8"]]
+ 0081d458 ["INT_ADD", "register:40f0:8", ["const:81d458:8", "const:4:8"]]
+ 0081d458 ["CALL", null, ["callee:00c591e0:8"]]
- 0081d318 bytes 0eef1094
+ 0081d458 bytes 62ef1094
- 0081d354 ["INT_ADD", "register:40f0:8", ["const:81d354:8", "const:4:8"]]
- 0081d354 ["CALL", null, ["callee:00c55020:8"]]
+ 0081d494 ["INT_ADD", "register:40f0:8", ["const:81d494:8", "const:4:8"]]
+ 0081d494 ["CALL", null, ["callee:00c55020:8"]]
- 0081d354 bytes 8fde1094
+ 0081d494 bytes e3de1094
- 0081d368 ["COPY", "register:0:8", ["register:4040:8"]]
- 0081d368 ["INT_ADD", "register:40f0:8", ["const:81d368:8", "const:4:8"]]
- 0081d368 ["CALLIND", null, ["register:0:8"]]
+ 0081d4a8 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081d4a8 ["INT_ADD", "register:40f0:8", ["const:81d4a8:8", "const:4:8"]]
+ 0081d4a8 ["CALLIND", null, ["register:0:8"]]
- 0081d368 bytes 00013fd6
+ 0081d4a8 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1fd336cfc0936adcb2c566820f51187e"></a>

### [`0081d410`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d410.md) → [`0081d550`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d550.md) FUN_0081d550

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0081b818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b818.md) · 呼出先 3件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 3件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d448`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d410.md#insn-0081d448) · [`0081d490`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d410.md#insn-0081d490) · [`0081d4a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d410.md#insn-0081d4a4)
- 新版 [`0081d588`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d550.md#insn-0081d588) · [`0081d5d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d550.md#insn-0081d5d0) · [`0081d5e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d550.md#insn-0081d5e4)

~~~diff
- 0081d448 ["INT_ADD", "register:40f0:8", ["const:81d448:8", "const:4:8"]]
- 0081d448 ["CALL", null, ["callee:00c591e0:8"]]
+ 0081d588 ["INT_ADD", "register:40f0:8", ["const:81d588:8", "const:4:8"]]
+ 0081d588 ["CALL", null, ["callee:00c591e0:8"]]
- 0081d448 bytes c2ee1094
+ 0081d588 bytes 16ef1094
- 0081d490 ["INT_ADD", "register:40f0:8", ["const:81d490:8", "const:4:8"]]
- 0081d490 ["CALL", null, ["callee:00c55020:8"]]
+ 0081d5d0 ["INT_ADD", "register:40f0:8", ["const:81d5d0:8", "const:4:8"]]
+ 0081d5d0 ["CALL", null, ["callee:00c55020:8"]]
- 0081d490 bytes 40de1094
+ 0081d5d0 bytes 94de1094
- 0081d4a4 ["COPY", "register:0:8", ["register:4040:8"]]
- 0081d4a4 ["INT_ADD", "register:40f0:8", ["const:81d4a4:8", "const:4:8"]]
- 0081d4a4 ["CALLIND", null, ["register:0:8"]]
+ 0081d5e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 0081d5e4 ["INT_ADD", "register:40f0:8", ["const:81d5e4:8", "const:4:8"]]
+ 0081d5e4 ["CALLIND", null, ["register:0:8"]]
- 0081d4a4 bytes 00013fd6
+ 0081d5e4 bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-ff42be6624e7a4551958fa21c00ed6d4"></a>

### [`0081d554`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d554.md) → [`0081d694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d694.md) FUN_0081d694

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0081b818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b818.md) · 呼出先 10件 [`0081ace0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081ace0.md) [`00830d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00830/00830d70.md) [`00831050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831050.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md)
- 新版 呼出元 1件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 10件 [`0081ae20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081ae20.md) [`00830ec8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00830/00830ec8.md) [`008311a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311a8.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d554.md#insn-0081d5a8) · [`0081d5f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d554.md#insn-0081d5f0) · [`0081d624`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d554.md#insn-0081d624)
- 新版 [`0081d6e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d694.md#insn-0081d6e8) · [`0081d730`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d694.md#insn-0081d730) · [`0081d764`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d694.md#insn-0081d764)

~~~diff
- 0081d5a8 ["INT_ADD", "register:40f0:8", ["const:81d5a8:8", "const:4:8"]]
- 0081d5a8 ["CALL", null, ["callee:00c591c0:8"]]
+ 0081d6e8 ["INT_ADD", "register:40f0:8", ["const:81d6e8:8", "const:4:8"]]
+ 0081d6e8 ["CALL", null, ["callee:00c591c0:8"]]
- 0081d5a8 bytes 62ee1094
+ 0081d6e8 bytes b6ee1094
- 0081d5f0 ["INT_ADD", "register:40f0:8", ["const:81d5f0:8", "const:4:8"]]
- 0081d5f0 ["CALL", null, ["callee:00c54ff0:8"]]
+ 0081d730 ["INT_ADD", "register:40f0:8", ["const:81d730:8", "const:4:8"]]
+ 0081d730 ["CALL", null, ["callee:00c54ff0:8"]]
- 0081d5f0 bytes dcdd1094
+ 0081d730 bytes 30de1094
- 0081d624 ["INT_ADD", "register:40f0:8", ["const:81d624:8", "const:4:8"]]
- 0081d624 ["CALL", null, ["callee:00830ec8:8"]]
+ 0081d764 ["INT_ADD", "register:40f0:8", ["const:81d764:8", "const:4:8"]]
+ 0081d764 ["CALL", null, ["callee:00830ec8:8"]]
- 0081d624 bytes d34d0094
+ 0081d764 bytes d94d0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1e5a91806a68eedd3f1678344119dada"></a>

### [`0081d70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d70c.md) → [`0081d84c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d84c.md) FUN_0081d84c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00822638`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822638.md) · 呼出先 5件 [`00831278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831278.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c590a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c590a0.md)
- 新版 呼出元 1件 [`00822778`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822778.md) · 呼出先 5件 [`008313d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008313d0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59330.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d70c.md#insn-0081d7ac) · [`0081d7c4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d70c.md#insn-0081d7c4) · [`0081d7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d70c.md#insn-0081d7d4)
- 新版 [`0081d8ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d84c.md#insn-0081d8ec) · [`0081d904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d84c.md#insn-0081d904) · [`0081d914`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d84c.md#insn-0081d914)

~~~diff
- 0081d7ac ["INT_ADD", "register:40f0:8", ["const:81d7ac:8", "const:4:8"]]
- 0081d7ac ["CALL", null, ["callee:00c591c0:8"]]
+ 0081d8ec ["INT_ADD", "register:40f0:8", ["const:81d8ec:8", "const:4:8"]]
+ 0081d8ec ["CALL", null, ["callee:00c591c0:8"]]
- 0081d7ac bytes e1ed1094
+ 0081d8ec bytes 35ee1094
- 0081d7c4 ["INT_ADD", "register:40f0:8", ["const:81d7c4:8", "const:4:8"]]
- 0081d7c4 ["CALL", null, ["callee:00c59330:8"]]
+ 0081d904 ["INT_ADD", "register:40f0:8", ["const:81d904:8", "const:4:8"]]
+ 0081d904 ["CALL", null, ["callee:00c59330:8"]]
- 0081d7c4 bytes 37ee1094
+ 0081d904 bytes 8bee1094
- 0081d7d4 ["INT_ADD", "register:40f0:8", ["const:81d7d4:8", "const:4:8"]]
- 0081d7d4 ["CALL", null, ["callee:008313d0:8"]]
+ 0081d914 ["INT_ADD", "register:40f0:8", ["const:81d914:8", "const:4:8"]]
+ 0081d914 ["CALL", null, ["callee:008313d0:8"]]
- 0081d7d4 bytes a94e0094
+ 0081d914 bytes af4e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-82fae4cb69e4450b42aaded505c5fc9e"></a>

### [`0081d7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d7f8.md) → [`0081d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md) FUN_0081d938

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00823df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823df4.md) [`00823f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823f34.md) [`00824014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824014.md) · 呼出先 2件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 3件 [`00823f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md) [`00824074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824074.md) [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) · 呼出先 2件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d8ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d7f8.md#insn-0081d8ac) · [`0081d8e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d7f8.md#insn-0081d8e0)
- 新版 [`0081d9ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md#insn-0081d9ec) · [`0081da20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md#insn-0081da20)

~~~diff
- 0081d8ac ["INT_ADD", "register:40f0:8", ["const:81d8ac:8", "const:4:8"]]
- 0081d8ac ["CALL", null, ["callee:00c591c0:8"]]
+ 0081d9ec ["INT_ADD", "register:40f0:8", ["const:81d9ec:8", "const:4:8"]]
+ 0081d9ec ["CALL", null, ["callee:00c591c0:8"]]
- 0081d8ac bytes a1ed1094
+ 0081d9ec bytes f5ed1094
- 0081d8e0 ["INT_ADD", "register:40f0:8", ["const:81d8e0:8", "const:4:8"]]
- 0081d8e0 ["CALL", null, ["callee:0043bf14:8"]]
+ 0081da20 ["INT_ADD", "register:40f0:8", ["const:81da20:8", "const:4:8"]]
+ 0081da20 ["CALL", null, ["callee:0043bf14:8"]]
- 0081d8e0 bytes 8979f097
+ 0081da20 bytes 3d79f097
~~~


<a id="compare-4a1743cb84737c6557d2de1ecb2f1a16"></a>

### [`0081d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d908.md) → [`0081da48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081da48.md) FUN_0081da48

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) · 呼出先 4件 [`0081db8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081db8c.md) [`00831610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831610.md) [`008317fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/008317fc.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) · 呼出先 4件 [`0081dccc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081dccc.md) [`00831768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md) [`00831954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831954.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081d970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d908.md#insn-0081d970) · [`0081d9cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d908.md#insn-0081d9cc) · [`0081da54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d908.md#insn-0081da54)
- 新版 [`0081dab0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081da48.md#insn-0081dab0) · [`0081db0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081da48.md#insn-0081db0c) · [`0081db94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081da48.md#insn-0081db94)

~~~diff
- 0081d970 ["INT_ADD", "register:40f0:8", ["const:81d970:8", "const:4:8"]]
- 0081d970 ["CALL", null, ["callee:00831954:8"]]
+ 0081dab0 ["INT_ADD", "register:40f0:8", ["const:81dab0:8", "const:4:8"]]
+ 0081dab0 ["CALL", null, ["callee:00831954:8"]]
- 0081d970 bytes a34f0094
+ 0081dab0 bytes a94f0094
- 0081d9cc ["INT_ADD", "register:40f0:8", ["const:81d9cc:8", "const:4:8"]]
- 0081d9cc ["CALL", null, ["callee:0081dccc:8"]]
+ 0081db0c ["INT_ADD", "register:40f0:8", ["const:81db0c:8", "const:4:8"]]
+ 0081db0c ["CALL", null, ["callee:0081dccc:8"]]
- 0081d9cc bytes 70000094
+ 0081db0c bytes 70000094
- 0081da54 ["INT_ADD", "register:40f0:8", ["const:81da54:8", "const:4:8"]]
- 0081da54 ["CALL", null, ["callee:00831768:8"]]
+ 0081db94 ["INT_ADD", "register:40f0:8", ["const:81db94:8", "const:4:8"]]
+ 0081db94 ["CALL", null, ["callee:00831768:8"]]
- 0081da54 bytes ef4e0094
+ 0081db94 bytes f54e0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-de2ca7ffe8e979c2ffddb728a0467aed"></a>

### [`0081e1d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081e/0081e1d0.md) → [`0081e310`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081e/0081e310.md) FUN_0081e310

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`0072b54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0072b/0072b54c.md) [`0075ef88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0075e/0075ef88.md) [`00773cc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00773/00773cc8.md) · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00b3f4a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00b3f/00b3f4a0.md)
- 新版 呼出元 3件 [`0072b558`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0072b/0072b558.md) [`0075ef94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0075e/0075ef94.md) [`00773cd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00773/00773cd4.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00b3f724`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00b3f/00b3f724.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081e1d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081e/0081e1d0.md#insn-0081e1d8)
- 新版 [`0081e318`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081e/0081e310.md#insn-0081e318)

~~~diff
- 0081e1d8 ["INT_ADD", "register:40f0:8", ["const:81e1d8:8", "const:4:8"]]
- 0081e1d8 ["CALL", null, ["callee:00852654:8"]]
+ 0081e318 ["INT_ADD", "register:40f0:8", ["const:81e318:8", "const:4:8"]]
+ 0081e318 ["CALL", null, ["callee:00852654:8"]]
- 0081e1d8 bytes c9d00094
+ 0081e318 bytes cfd00094
~~~


<a id="compare-acbcfb37e58f8859b958d6a1b3e9378c"></a>

### [`0081e1f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081e/0081e1f0.md) → [`0081e330`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081e/0081e330.md) FUN_0081e330

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00817b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00817/00817b34.md) · 呼出先 5件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`007ae1d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/007ae/007ae1d4.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00aa4e88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aa4/00aa4e88.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 1件 [`00817c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00817/00817c74.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`007ae314`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/007ae/007ae314.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00aa510c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aa5/00aa510c.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0081e258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081e/0081e1f0.md#insn-0081e258) · [`0081e28c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081e/0081e1f0.md#insn-0081e28c) · [`0081e31c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081e/0081e1f0.md#insn-0081e31c)
- 新版 [`0081e398`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081e/0081e330.md#insn-0081e398) · [`0081e3cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081e/0081e330.md#insn-0081e3cc) · [`0081e45c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081e/0081e330.md#insn-0081e45c)

~~~diff
- 0081e258 ["INT_ADD", "register:40f0:8", ["const:81e258:8", "const:4:8"]]
- 0081e258 ["CALL", null, ["callee:00c591c0:8"]]
+ 0081e398 ["INT_ADD", "register:40f0:8", ["const:81e398:8", "const:4:8"]]
+ 0081e398 ["CALL", null, ["callee:00c591c0:8"]]
- 0081e258 bytes 36eb1094
+ 0081e398 bytes 8aeb1094
- 0081e28c ["INT_ADD", "register:40f0:8", ["const:81e28c:8", "const:4:8"]]
- 0081e28c ["CALL", null, ["callee:0043bf14:8"]]
+ 0081e3cc ["INT_ADD", "register:40f0:8", ["const:81e3cc:8", "const:4:8"]]
+ 0081e3cc ["CALL", null, ["callee:0043bf14:8"]]
- 0081e28c bytes 1e77f097
+ 0081e3cc bytes d276f097
- 0081e31c ["INT_ADD", "register:40f0:8", ["const:81e31c:8", "const:4:8"]]
- 0081e31c ["CALL", null, ["callee:00852654:8"]]
+ 0081e45c ["INT_ADD", "register:40f0:8", ["const:81e45c:8", "const:4:8"]]
+ 0081e45c ["CALL", null, ["callee:00852654:8"]]
- 0081e31c bytes 78d00094
+ 0081e45c bytes 7ed00094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d5295849247673091f089e5dc4427d26"></a>

### [`00820dcc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00820/00820dcc.md) → [`00820f0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00820/00820f0c.md) FUN_00820f0c

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`00817b34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00817/00817b34.md) [`00829be0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00829/00829be0.md) [`008322f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00832/008322f8.md) [`008330d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00833/008330d8.md) · 呼出先 5件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`0071c2e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0071c/0071c2e0.md) [`0071ed74`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0071e/0071ed74.md) [`0081afa0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081afa0.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md)
- 新版 呼出元 4件 [`00817c74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00817/00817c74.md) [`00829d20`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00829/00829d20.md) [`00832450`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832450.md) [`00833230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00833/00833230.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`0071c2ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071c/0071c2ec.md) [`0071ed80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0071e/0071ed80.md) [`0081b0e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b0e0.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00820e4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00820/00820dcc.md#insn-00820e4c) · [`00820e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00820/00820dcc.md#insn-00820e98) · [`00820ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00820/00820dcc.md#insn-00820ecc)
- 新版 [`00820f8c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00820/00820f0c.md#insn-00820f8c) · [`00820fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00820/00820f0c.md#insn-00820fd8) · [`0082100c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00820/00820f0c.md#insn-0082100c)

~~~diff
- 00820e4c ["INT_ADD", "register:40f0:8", ["const:820e4c:8", "const:4:8"]]
- 00820e4c ["CALL", null, ["callee:0081b0e0:8"]]
+ 00820f8c ["INT_ADD", "register:40f0:8", ["const:820f8c:8", "const:4:8"]]
+ 00820f8c ["CALL", null, ["callee:0081b0e0:8"]]
- 00820e4c bytes 55e8ff97
+ 00820f8c bytes 55e8ff97
- 00820e98 ["INT_ADD", "register:40f0:8", ["const:820e98:8", "const:4:8"]]
- 00820e98 ["CALL", null, ["callee:00c591c0:8"]]
+ 00820fd8 ["INT_ADD", "register:40f0:8", ["const:820fd8:8", "const:4:8"]]
+ 00820fd8 ["CALL", null, ["callee:00c591c0:8"]]
- 00820e98 bytes 26e01094
+ 00820fd8 bytes 7ae01094
- 00820ecc ["INT_ADD", "register:40f0:8", ["const:820ecc:8", "const:4:8"]]
- 00820ecc ["CALL", null, ["callee:0043bf14:8"]]
+ 0082100c ["INT_ADD", "register:40f0:8", ["const:82100c:8", "const:4:8"]]
+ 0082100c ["CALL", null, ["callee:0043bf14:8"]]
- 00820ecc bytes 0e6cf097
+ 0082100c bytes c26bf097
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1fc370060e5d3dea458afc3a56ac4ae8"></a>

### [`00821720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00821/00821720.md) → [`00821860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md) FUN_00821860

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 4件 [`0082129c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00821/0082129c.md) [`00823c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823c9c.md) [`00824014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824014.md) [`00831064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831064.md) · 呼出先 10件 [`00470ba0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00470/00470ba0.md) [`0081ad78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081a/0081ad78.md) [`00831050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831050.md) [`00831174`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831174.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md)
- 新版 呼出元 4件 [`008213dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/008213dc.md) [`00823ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823ddc.md) [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) [`008311bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md) · 呼出先 10件 [`00470bb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00470/00470bb0.md) [`0081aeb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081a/0081aeb8.md) [`008311a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311a8.md) [`008312cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008312cc.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00821778`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00821/00821720.md#insn-00821778) · [`00821790`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00821/00821720.md#insn-00821790) · [`008217bc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00821/00821720.md#insn-008217bc)
- 新版 [`008218b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md#insn-008218b8) · [`008218d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md#insn-008218d0) · [`008218fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md#insn-008218fc)

~~~diff
- 00821778 ["INT_ADD", "register:40f0:8", ["const:821778:8", "const:4:8"]]
- 00821778 ["CALL", null, ["callee:00c591c0:8"]]
+ 008218b8 ["INT_ADD", "register:40f0:8", ["const:8218b8:8", "const:4:8"]]
+ 008218b8 ["CALL", null, ["callee:00c591c0:8"]]
- 00821778 bytes eedd1094
+ 008218b8 bytes 42de1094
- 00821790 ["INT_ADD", "register:40f0:8", ["const:821790:8", "const:4:8"]]
- 00821790 ["CALL", null, ["callee:00c59330:8"]]
+ 008218d0 ["INT_ADD", "register:40f0:8", ["const:8218d0:8", "const:4:8"]]
+ 008218d0 ["CALL", null, ["callee:00c59330:8"]]
- 00821790 bytes 44de1094
+ 008218d0 bytes 98de1094
- 008217bc ["INT_ADD", "register:40f0:8", ["const:8217bc:8", "const:4:8"]]
- 008217bc ["CALL", null, ["callee:00c54ff0:8"]]
+ 008218fc ["INT_ADD", "register:40f0:8", ["const:8218fc:8", "const:4:8"]]
+ 008218fc ["CALL", null, ["callee:00c54ff0:8"]]
- 008217bc bytes 69cd1094
+ 008218fc bytes bdcd1094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-a5adf70e728248b0c5295884ca09b5f7"></a>

### [`00822bc8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822bc8.md) → [`00822d08`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822d08.md) FUN_00822d08

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00822858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822858.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 1件 [`00822998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822998.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00822c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822bc8.md#insn-00822c0c)
- 新版 [`00822d4c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822d08.md#insn-00822d4c)

~~~diff
- 00822c0c ["INT_ADD", "register:40f0:8", ["const:822c0c:8", "const:4:8"]]
- 00822c0c ["CALL", null, ["callee:00442ca0:8"]]
+ 00822d4c ["INT_ADD", "register:40f0:8", ["const:822d4c:8", "const:4:8"]]
+ 00822d4c ["CALL", null, ["callee:00442ca0:8"]]
- 00822c0c bytes 2180f097
+ 00822d4c bytes d57ff097
~~~


<a id="compare-6c006590402f7fc971d97f8cf2dcf858"></a>

### [`00822d04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822d04.md) → [`00822e44`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822e44.md) FUN_00822e44

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 3件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00822858`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822858.md) [`00822c1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822c1c.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 3件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00822998`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822998.md) [`00822d5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822d5c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00822d70`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822d04.md#insn-00822d70) · [`00822e5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822d04.md#insn-00822e5c) · [`00822ecc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822d04.md#insn-00822ecc)
- 新版 [`00822eb0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822e44.md#insn-00822eb0) · [`00822f9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822e44.md#insn-00822f9c) · [`0082300c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00822/00822e44.md#insn-0082300c)

~~~diff
- 00822d70 ["INT_ADD", "register:40f0:8", ["const:822d70:8", "const:4:8"]]
- 00822d70 ["CALL", null, ["callee:00822d5c:8"]]
+ 00822eb0 ["INT_ADD", "register:40f0:8", ["const:822eb0:8", "const:4:8"]]
+ 00822eb0 ["CALL", null, ["callee:00822d5c:8"]]
- 00822d70 bytes abffff97
+ 00822eb0 bytes abffff97
- 00822e5c ["INT_ADD", "register:40f0:8", ["const:822e5c:8", "const:4:8"]]
- 00822e5c ["CALL", null, ["callee:00822998:8"]]
+ 00822f9c ["INT_ADD", "register:40f0:8", ["const:822f9c:8", "const:4:8"]]
+ 00822f9c ["CALL", null, ["callee:00822998:8"]]
- 00822e5c bytes 7ffeff97
+ 00822f9c bytes 7ffeff97
- 00822ecc ["INT_ADD", "register:40f0:8", ["const:822ecc:8", "const:4:8"]]
- 00822ecc ["CALL", null, ["callee:00442ca0:8"]]
+ 0082300c ["INT_ADD", "register:40f0:8", ["const:82300c:8", "const:4:8"]]
+ 0082300c ["CALL", null, ["callee:00442ca0:8"]]
- 00822ecc bytes 717ff097
+ 0082300c bytes 257ff097
~~~


<a id="compare-6c9e2a5641045fd0c34404a8e4238a81"></a>

### [`00822ee8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822ee8.md) → [`00823028`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823028.md) FUN_00823028

採用 · 移動量 `+0x140` · 根拠 `similar_code_order_and_calls` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009d1320`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009d1/009d1320.md) · 呼出先 5件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md) [`00494970`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00494/00494970.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`009d1688`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009d1/009d1688.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md) [`00494980`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00494/00494980.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00823004`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822ee8.md#insn-00823004) · [`0082300c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822ee8.md#insn-0082300c) · [`008230ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00822/00822ee8.md#insn-008230ac)
- 新版 [`00823144`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823028.md#insn-00823144) · [`0082314c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823028.md#insn-0082314c) · [`008231ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823028.md#insn-008231ec)

~~~diff
- 00823004 ["INT_ADD", "register:40f0:8", ["const:823004:8", "const:4:8"]]
- 00823004 ["CALL", null, ["callee:00494980:8"]]
+ 00823144 ["INT_ADD", "register:40f0:8", ["const:823144:8", "const:4:8"]]
+ 00823144 ["CALL", null, ["callee:00494980:8"]]
- 00823004 bytes 5bc6f197
+ 00823144 bytes 0fc6f197
- 0082300c ["INT_ADD", "register:40f0:8", ["const:82300c:8", "const:4:8"]]
- 0082300c ["CALL", null, ["callee:00c591e0:8"]]
+ 0082314c ["INT_ADD", "register:40f0:8", ["const:82314c:8", "const:4:8"]]
+ 0082314c ["CALL", null, ["callee:00c591e0:8"]]
- 0082300c bytes d1d71094
+ 0082314c bytes 25d81094
- 008230ac ["INT_ADD", "register:40f0:8", ["const:8230ac:8", "const:4:8"]]
- 008230ac ["CALL", null, ["callee:00494980:8"]]
+ 008231ec ["INT_ADD", "register:40f0:8", ["const:8231ec:8", "const:4:8"]]
+ 008231ec ["CALL", null, ["callee:00494980:8"]]
- 008230ac bytes 31c6f197
+ 008231ec bytes e5c5f197
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1efac406eb0055ebb570b8e463b7c8de"></a>

### [`00823c9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823c9c.md) → [`00823ddc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823ddc.md) FUN_00823ddc

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0081ee84`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081e/0081ee84.md) [`00824014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824014.md) · 呼出先 5件 [`00821720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00821/00821720.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 2件 [`0081efc4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081e/0081efc4.md) [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) · 呼出先 5件 [`00821860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00823cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823c9c.md#insn-00823cc4) · [`00823d08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823c9c.md#insn-00823d08) · [`00823d1c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823c9c.md#insn-00823d1c)
- 新版 [`00823e04`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823ddc.md#insn-00823e04) · [`00823e48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823ddc.md#insn-00823e48) · [`00823e5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823ddc.md#insn-00823e5c)

~~~diff
- 00823cc4 ["INT_ADD", "register:40f0:8", ["const:823cc4:8", "const:4:8"]]
- 00823cc4 ["CALL", null, ["callee:00821860:8"]]
+ 00823e04 ["INT_ADD", "register:40f0:8", ["const:823e04:8", "const:4:8"]]
+ 00823e04 ["CALL", null, ["callee:00821860:8"]]
- 00823cc4 bytes 97f6ff97
+ 00823e04 bytes 97f6ff97
- 00823d08 ["INT_ADD", "register:40f0:8", ["const:823d08:8", "const:4:8"]]
- 00823d08 ["CALL", null, ["callee:00c55020:8"]]
+ 00823e48 ["INT_ADD", "register:40f0:8", ["const:823e48:8", "const:4:8"]]
+ 00823e48 ["CALL", null, ["callee:00c55020:8"]]
- 00823d08 bytes 22c41094
+ 00823e48 bytes 76c41094
- 00823d1c ["COPY", "register:0:8", ["register:4040:8"]]
- 00823d1c ["INT_ADD", "register:40f0:8", ["const:823d1c:8", "const:4:8"]]
- 00823d1c ["CALLIND", null, ["register:0:8"]]
+ 00823e5c ["COPY", "register:0:8", ["register:4040:8"]]
+ 00823e5c ["INT_ADD", "register:40f0:8", ["const:823e5c:8", "const:4:8"]]
+ 00823e5c ["CALLIND", null, ["register:0:8"]]
- 00823d1c bytes 00013fd6
+ 00823e5c bytes 00013fd6
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-1b376f4eec267bd59b23d16074453245"></a>

### [`00823df4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823df4.md) → [`00823f34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md) FUN_00823f34

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00824014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824014.md) · 呼出先 3件 [`0049f750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f750.md) [`0081d7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d7f8.md) [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 1件 [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) · 呼出先 3件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) [`0081d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00823e64`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823df4.md#insn-00823e64) · [`00823e98`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823df4.md#insn-00823e98) · [`00823f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823df4.md#insn-00823f30)
- 新版 [`00823fa4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md#insn-00823fa4) · [`00823fd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md#insn-00823fd8) · [`00824070`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00823/00823f34.md#insn-00824070)

~~~diff
- 00823e64 ["INT_ADD", "register:40f0:8", ["const:823e64:8", "const:4:8"]]
- 00823e64 ["CALL", null, ["callee:00c59780:8"]]
+ 00823fa4 ["INT_ADD", "register:40f0:8", ["const:823fa4:8", "const:4:8"]]
+ 00823fa4 ["CALL", null, ["callee:00c59780:8"]]
- 00823e64 bytes a3d51094
+ 00823fa4 bytes f7d51094
- 00823e98 ["INT_ADD", "register:40f0:8", ["const:823e98:8", "const:4:8"]]
- 00823e98 ["CALL", null, ["callee:00c59780:8"]]
+ 00823fd8 ["INT_ADD", "register:40f0:8", ["const:823fd8:8", "const:4:8"]]
+ 00823fd8 ["CALL", null, ["callee:00c59780:8"]]
- 00823e98 bytes 96d51094
+ 00823fd8 bytes ead51094
- 00823f30 ["INT_ADD", "register:40f0:8", ["const:823f30:8", "const:4:8"]]
- 00823f30 ["CALL", null, ["callee:0049f760:8"]]
+ 00824070 ["INT_ADD", "register:40f0:8", ["const:824070:8", "const:4:8"]]
+ 00824070 ["CALL", null, ["callee:0049f760:8"]]
- 00823f30 bytes 08eef197
+ 00824070 bytes bcedf197
~~~


<a id="compare-72054ba827ab024aad3cd944f426893c"></a>

### [`00823f34`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823f34.md) → [`00824074`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824074.md) FUN_00824074

採用 · 移動量 `+0x140` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00824014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824014.md) · 呼出先 3件 [`0049f750`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0049f/0049f750.md) [`0081d7f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d7f8.md) [`00c594f0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c59/00c594f0.md)
- 新版 呼出元 1件 [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) · 呼出先 3件 [`0049f760`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0049f/0049f760.md) [`0081d938`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d938.md) [`00c59780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59780.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00823fc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823f34.md#insn-00823fc4) · [`00824010`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00823/00823f34.md#insn-00824010)
- 新版 [`00824104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824074.md#insn-00824104) · [`00824150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824074.md#insn-00824150)

~~~diff
- 00823fc4 ["INT_ADD", "register:40f0:8", ["const:823fc4:8", "const:4:8"]]
- 00823fc4 ["CALL", null, ["callee:00c59780:8"]]
+ 00824104 ["INT_ADD", "register:40f0:8", ["const:824104:8", "const:4:8"]]
+ 00824104 ["CALL", null, ["callee:00c59780:8"]]
- 00823fc4 bytes 4bd51094
+ 00824104 bytes 9fd51094
- 00824010 ["INT_ADD", "register:40f0:8", ["const:824010:8", "const:4:8"]]
- 00824010 ["CALL", null, ["callee:0049f760:8"]]
+ 00824150 ["INT_ADD", "register:40f0:8", ["const:824150:8", "const:4:8"]]
+ 00824150 ["CALL", null, ["callee:0049f760:8"]]
- 00824010 bytes d0edf197
+ 00824150 bytes 84edf197
~~~


<a id="compare-25a74edbcc9c3ba91163f651873f359a"></a>

### [`00827d6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00827/00827d6c.md) → [`00827eac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00827/00827eac.md) FUN_00827eac

採用 · 移動量 `+0x140` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00825680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00825/00825680.md) · 呼出先 1件 [`00442c90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00442/00442c90.md)
- 新版 呼出元 1件 [`008257c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00825/008257c0.md) · 呼出先 1件 [`00442ca0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00442/00442ca0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00827db0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00827/00827d6c.md#insn-00827db0)
- 新版 [`00827ef0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00827/00827eac.md#insn-00827ef0)

~~~diff
- 00827db0 ["INT_ADD", "register:40f0:8", ["const:827db0:8", "const:4:8"]]
- 00827db0 ["CALL", null, ["callee:00442ca0:8"]]
+ 00827ef0 ["INT_ADD", "register:40f0:8", ["const:827ef0:8", "const:4:8"]]
+ 00827ef0 ["CALL", null, ["callee:00442ca0:8"]]
- 00827db0 bytes b86bf097
+ 00827ef0 bytes 6c6bf097
~~~


<a id="compare-7001a98c28980e8a5b1bcc525a016273"></a>

### [`0082c4fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082c/0082c4fc.md) → [`0082c644`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082c/0082c644.md) FUN_0082c644

採用 · 移動量 `+0x148` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0082bc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082b/0082bc6c.md) · 呼出先 4件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00832afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00832/00832afc.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 1件 [`0082bdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082b/0082bdb4.md) · 呼出先 4件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`00832c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832c54.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0082c54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082c/0082c4fc.md#insn-0082c54c) · [`0082c57c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082c/0082c4fc.md#insn-0082c57c) · [`0082c590`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082c/0082c4fc.md#insn-0082c590)
- 新版 [`0082c694`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082c/0082c644.md#insn-0082c694) · [`0082c6c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082c/0082c644.md#insn-0082c6c4) · [`0082c6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082c/0082c644.md#insn-0082c6d8)

~~~diff
- 0082c54c ["INT_ADD", "register:40f0:8", ["const:82c54c:8", "const:4:8"]]
- 0082c54c ["CALL", null, ["callee:0043bf14:8"]]
+ 0082c694 ["INT_ADD", "register:40f0:8", ["const:82c694:8", "const:4:8"]]
+ 0082c694 ["CALL", null, ["callee:0043bf14:8"]]
- 0082c54c bytes 6e3ef097
+ 0082c694 bytes 203ef097
- 0082c57c ["INT_ADD", "register:40f0:8", ["const:82c57c:8", "const:4:8"]]
- 0082c57c ["CALL", null, ["callee:00832c54:8"]]
+ 0082c6c4 ["INT_ADD", "register:40f0:8", ["const:82c6c4:8", "const:4:8"]]
+ 0082c6c4 ["CALL", null, ["callee:00832c54:8"]]
- 0082c57c bytes 60190094
+ 0082c6c4 bytes 64190094
- 0082c590 ["INT_ADD", "register:40f0:8", ["const:82c590:8", "const:4:8"]]
- 0082c590 ["CALL", null, ["callee:00c591c0:8"]]
+ 0082c6d8 ["INT_ADD", "register:40f0:8", ["const:82c6d8:8", "const:4:8"]]
+ 0082c6d8 ["CALL", null, ["callee:00c591c0:8"]]
- 0082c590 bytes 68b21094
+ 0082c6d8 bytes bab21094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-e20e5c47ccc57b262d407e1b2b653a18"></a>

### [`0082dd00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082d/0082dd00.md) → [`0082de58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082d/0082de58.md) FUN_0082de58

採用 · 移動量 `+0x158` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`009ddfd8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009dd/009ddfd8.md) · 呼出先 2件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`00ac96a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00ac9/00ac96a0.md)
- 新版 呼出元 1件 [`009de340`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009de/009de340.md) · 呼出先 2件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`00ac9924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00ac9/00ac9924.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0082dd08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082d/0082dd00.md#insn-0082dd08)
- 新版 [`0082de60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082d/0082de58.md#insn-0082de60)

~~~diff
- 0082dd08 ["INT_ADD", "register:40f0:8", ["const:82dd08:8", "const:4:8"]]
- 0082dd08 ["CALL", null, ["callee:00852654:8"]]
+ 0082de60 ["INT_ADD", "register:40f0:8", ["const:82de60:8", "const:4:8"]]
+ 0082de60 ["CALL", null, ["callee:00852654:8"]]
- 0082dd08 bytes fd910094
+ 0082de60 bytes fd910094
~~~


<a id="compare-d4cd44429aa92bf15cca0e546a5962fc"></a>

### [`0082fafc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082f/0082fafc.md) → [`0082fc54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082f/0082fc54.md) FUN_0082fc54

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 21件 [`005fea5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005fe/005fea5c.md) [`006274fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00627/006274fc.md) [`0067ebe8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0067e/0067ebe8.md) [`006ae338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ae/006ae338.md) [`006eeb48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006ee/006eeb48.md) · 呼出先 2件 [`00824864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824864.md) [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md)
- 新版 呼出元 21件 [`005fea6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005fe/005fea6c.md) [`0062750c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00627/0062750c.md) [`0067ebf8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067ebf8.md) [`006ae348`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ae/006ae348.md) [`006eeb54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006ee/006eeb54.md) · 呼出先 2件 [`008249a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/008249a4.md) [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0082fb10`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082f/0082fafc.md#insn-0082fb10)
- 新版 [`0082fc68`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082f/0082fc54.md#insn-0082fc68)

~~~diff
- 0082fb10 ["INT_ADD", "register:40f0:8", ["const:82fb10:8", "const:4:8"]]
- 0082fb10 ["CALL", null, ["callee:00852654:8"]]
+ 0082fc68 ["INT_ADD", "register:40f0:8", ["const:82fc68:8", "const:4:8"]]
+ 0082fc68 ["CALL", null, ["callee:00852654:8"]]
- 0082fb10 bytes 7b8a0094
+ 0082fc68 bytes 7b8a0094
~~~


<a id="compare-afb49ed088a56191a8e0f8e6fc0a84cd"></a>

### [`00831064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831064.md) → [`008311bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md) FUN_008311bc

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0082e7ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082e/0082e7ac.md) [`008317fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/008317fc.md) · 呼出先 7件 [`0081b7c8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b7c8.md) [`00821720`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00821/00821720.md) [`00831278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831278.md) [`00c54d60`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d60.md) [`00c54fec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54fec.md)
- 新版 呼出元 2件 [`0082e904`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082e/0082e904.md) [`00831954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831954.md) · 呼出先 7件 [`0081b908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b908.md) [`00821860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00821/00821860.md) [`008313d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008313d0.md) [`00c54ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c54/00c54ff0.md) [`00c5527c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c5527c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008310a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831064.md#insn-008310a8) · [`008310b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831064.md#insn-008310b4) · [`00831100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831064.md#insn-00831100)
- 新版 [`00831200`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md#insn-00831200) · [`0083120c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md#insn-0083120c) · [`00831258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md#insn-00831258)

~~~diff
- 008310a8 ["INT_ADD", "register:40f0:8", ["const:8310a8:8", "const:4:8"]]
- 008310a8 ["CALL", null, ["callee:00c54ff0:8"]]
+ 00831200 ["INT_ADD", "register:40f0:8", ["const:831200:8", "const:4:8"]]
+ 00831200 ["CALL", null, ["callee:00c54ff0:8"]]
- 008310a8 bytes 2e8f1094
+ 00831200 bytes 7c8f1094
- 008310b4 ["INT_ADD", "register:40f0:8", ["const:8310b4:8", "const:4:8"]]
- 008310b4 ["CALL", null, ["callee:00821860:8"]]
+ 0083120c ["INT_ADD", "register:40f0:8", ["const:83120c:8", "const:4:8"]]
+ 0083120c ["CALL", null, ["callee:00821860:8"]]
- 008310b4 bytes 9bc1ff97
+ 0083120c bytes 95c1ff97
- 00831100 ["INT_ADD", "register:40f0:8", ["const:831100:8", "const:4:8"]]
- 00831100 ["CALL", null, ["callee:00c591c0:8"]]
+ 00831258 ["INT_ADD", "register:40f0:8", ["const:831258:8", "const:4:8"]]
+ 00831258 ["CALL", null, ["callee:00c591c0:8"]]
- 00831100 bytes 8c9f1094
+ 00831258 bytes da9f1094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-08647a38e7f796d1bd120b674019e4be"></a>

### [`00831228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831228.md) → [`00831380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md) FUN_00831380

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 3件 [`00816760`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00816/00816760.md) [`00831228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831228.md) [`00848864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848864.md) · 呼出先 2件 [`00831228`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831228.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 3件 [`008168a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00816/008168a0.md) [`00831380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md) [`008489bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008489bc.md) · 呼出先 2件 [`00831380`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831228.md#insn-00831244) · [`00831250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831228.md#insn-00831250) · [`00831260`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831228.md#insn-00831260)
- 新版 [`0083139c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md#insn-0083139c) · [`008313a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md#insn-008313a8) · [`008313b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831380.md#insn-008313b8)

~~~diff
- 00831244 ["INT_ADD", "register:40f0:8", ["const:831244:8", "const:4:8"]]
- 00831244 ["CALL", null, ["local:b0:8"]]
+ 0083139c ["INT_ADD", "register:40f0:8", ["const:83139c:8", "const:4:8"]]
+ 0083139c ["CALL", null, ["local:b0:8"]]
- 00831244 bytes f9ffff97
+ 0083139c bytes f9ffff97
- 00831250 ["INT_ADD", "register:40f0:8", ["const:831250:8", "const:4:8"]]
- 00831250 ["CALL", null, ["local:b0:8"]]
+ 008313a8 ["INT_ADD", "register:40f0:8", ["const:8313a8:8", "const:4:8"]]
+ 008313a8 ["CALL", null, ["local:b0:8"]]
- 00831250 bytes f6ffff97
+ 008313a8 bytes f6ffff97
- 00831260 ["INT_ADD", "register:40f0:8", ["const:831260:8", "const:4:8"]]
- 00831260 ["CALL", null, ["callee:00c591e0:8"]]
+ 008313b8 ["INT_ADD", "register:40f0:8", ["const:8313b8:8", "const:4:8"]]
+ 008313b8 ["CALL", null, ["callee:00c591e0:8"]]
- 00831260 bytes 3c9f1094
+ 008313b8 bytes 8a9f1094
~~~


<a id="compare-7a76ca60bf4afc8b920d33011a14d1b6"></a>

### [`0083133c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/0083133c.md) → [`00831494`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831494.md) FUN_00831494

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0081b818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b818.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831358`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/0083133c.md#insn-00831358) · [`00831368`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/0083133c.md#insn-00831368)
- 新版 [`008314b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831494.md#insn-008314b0) · [`008314c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831494.md#insn-008314c0)

~~~diff
- 00831358 ["INT_ADD", "register:40f0:8", ["const:831358:8", "const:4:8"]]
- 00831358 ["CALL", null, ["callee:00c591e0:8"]]
+ 008314b0 ["INT_ADD", "register:40f0:8", ["const:8314b0:8", "const:4:8"]]
+ 008314b0 ["CALL", null, ["callee:00c591e0:8"]]
- 00831358 bytes fe9e1094
+ 008314b0 bytes 4c9f1094
- 00831368 ["INT_ADD", "register:40f0:8", ["const:831368:8", "const:4:8"]]
- 00831368 ["CALL", null, ["callee:00c591e0:8"]]
+ 008314c0 ["INT_ADD", "register:40f0:8", ["const:8314c0:8", "const:4:8"]]
+ 008314c0 ["CALL", null, ["callee:00c591e0:8"]]
- 00831368 bytes fa9e1094
+ 008314c0 bytes 489f1094
~~~


<a id="compare-a3377b9f98a2a0950a6cba039f657018"></a>

### [`00831450`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831450.md) → [`008315a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008315a8.md) FUN_008315a8

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00831444`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831444.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0083159c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/0083159c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0083146c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831450.md#insn-0083146c) · [`0083147c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831450.md#insn-0083147c) · [`0083148c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831450.md#insn-0083148c)
- 新版 [`008315c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008315a8.md#insn-008315c4) · [`008315d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008315a8.md#insn-008315d4) · [`008315e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008315a8.md#insn-008315e4)

~~~diff
- 0083146c ["INT_ADD", "register:40f0:8", ["const:83146c:8", "const:4:8"]]
- 0083146c ["CALL", null, ["callee:00c591e0:8"]]
+ 008315c4 ["INT_ADD", "register:40f0:8", ["const:8315c4:8", "const:4:8"]]
+ 008315c4 ["CALL", null, ["callee:00c591e0:8"]]
- 0083146c bytes b99e1094
+ 008315c4 bytes 079f1094
- 0083147c ["INT_ADD", "register:40f0:8", ["const:83147c:8", "const:4:8"]]
- 0083147c ["CALL", null, ["callee:00c591e0:8"]]
+ 008315d4 ["INT_ADD", "register:40f0:8", ["const:8315d4:8", "const:4:8"]]
+ 008315d4 ["CALL", null, ["callee:00c591e0:8"]]
- 0083147c bytes b59e1094
+ 008315d4 bytes 039f1094
- 0083148c ["INT_ADD", "register:40f0:8", ["const:83148c:8", "const:4:8"]]
- 0083148c ["CALL", null, ["callee:00c591e0:8"]]
+ 008315e4 ["INT_ADD", "register:40f0:8", ["const:8315e4:8", "const:4:8"]]
+ 008315e4 ["CALL", null, ["callee:00c591e0:8"]]
- 0083148c bytes b19e1094
+ 008315e4 bytes ff9e1094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-b0ac121fa4846119a76e550951be65fc"></a>

### [`00831610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831610.md) → [`00831768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md) FUN_00831768

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 11件 [`0081b818`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081b/0081b818.md) [`0081d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d908.md) [`00824014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824014.md) [`00824864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824864.md) [`0082a398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082a/0082a398.md) · 呼出先 3件 [`0081d2f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d2f8.md) [`00831610`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831610.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 11件 [`0081b958`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081b/0081b958.md) [`0081da48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081da48.md) [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) [`008249a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/008249a4.md) [`0082a4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082a/0082a4d8.md) · 呼出先 3件 [`0081d438`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081d438.md) [`00831768`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831610.md#insn-00831630) · [`0083163c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831610.md#insn-0083163c) · [`00831644`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831610.md#insn-00831644)
- 新版 [`00831788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md#insn-00831788) · [`00831794`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md#insn-00831794) · [`0083179c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831768.md#insn-0083179c)

~~~diff
- 00831630 ["INT_ADD", "register:40f0:8", ["const:831630:8", "const:4:8"]]
- 00831630 ["CALL", null, ["local:b0:8"]]
+ 00831788 ["INT_ADD", "register:40f0:8", ["const:831788:8", "const:4:8"]]
+ 00831788 ["CALL", null, ["local:b0:8"]]
- 00831630 bytes f8ffff97
+ 00831788 bytes f8ffff97
- 0083163c ["INT_ADD", "register:40f0:8", ["const:83163c:8", "const:4:8"]]
- 0083163c ["CALL", null, ["local:b0:8"]]
+ 00831794 ["INT_ADD", "register:40f0:8", ["const:831794:8", "const:4:8"]]
+ 00831794 ["CALL", null, ["local:b0:8"]]
- 0083163c bytes f5ffff97
+ 00831794 bytes f5ffff97
- 00831644 ["INT_ADD", "register:40f0:8", ["const:831644:8", "const:4:8"]]
- 00831644 ["CALL", null, ["callee:0081d438:8"]]
+ 0083179c ["INT_ADD", "register:40f0:8", ["const:83179c:8", "const:4:8"]]
+ 0083179c ["CALL", null, ["callee:0081d438:8"]]
- 00831644 bytes 2dafff97
+ 0083179c bytes 27afff97
~~~


<a id="compare-8df4936aa37f80949c6d53238f82b305"></a>

### [`008317fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/008317fc.md) → [`00831954`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831954.md) FUN_00831954

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 8件 [`0081d908`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0081d/0081d908.md) [`00824014`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824014.md) [`00824864`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00824/00824864.md) [`0082a398`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082a/0082a398.md) [`0082d388`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082d/0082d388.md) · 呼出先 5件 [`0043bf04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0043b/0043bf04.md) [`00831064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831064.md) [`0083190c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/0083190c.md) [`00c58f30`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f30.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 8件 [`0081da48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0081d/0081da48.md) [`00824154`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/00824154.md) [`008249a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00824/008249a4.md) [`0082a4d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082a/0082a4d8.md) [`0082d4d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082d/0082d4d0.md) · 呼出先 5件 [`0043bf14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0043b/0043bf14.md) [`008311bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/008311bc.md) [`00831a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831a64.md) [`00c591c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591c0.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831834`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/008317fc.md#insn-00831834) · [`00831854`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/008317fc.md#insn-00831854) · [`00831874`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/008317fc.md#insn-00831874)
- 新版 [`0083198c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831954.md#insn-0083198c) · [`008319ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831954.md#insn-008319ac) · [`008319cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831954.md#insn-008319cc)

~~~diff
- 00831834 ["INT_ADD", "register:40f0:8", ["const:831834:8", "const:4:8"]]
- 00831834 ["CALL", null, ["callee:00831a64:8"]]
+ 0083198c ["INT_ADD", "register:40f0:8", ["const:83198c:8", "const:4:8"]]
+ 0083198c ["CALL", null, ["callee:00831a64:8"]]
- 00831834 bytes 36000094
+ 0083198c bytes 36000094
- 00831854 ["INT_ADD", "register:40f0:8", ["const:831854:8", "const:4:8"]]
- 00831854 ["CALL", null, ["callee:00c591c0:8"]]
+ 008319ac ["INT_ADD", "register:40f0:8", ["const:8319ac:8", "const:4:8"]]
+ 008319ac ["CALL", null, ["callee:00c591c0:8"]]
- 00831854 bytes b79d1094
+ 008319ac bytes 059e1094
- 00831874 ["INT_ADD", "register:40f0:8", ["const:831874:8", "const:4:8"]]
- 00831874 ["CALL", null, ["callee:008311bc:8"]]
+ 008319cc ["INT_ADD", "register:40f0:8", ["const:8319cc:8", "const:4:8"]]
+ 008319cc ["CALL", null, ["callee:008311bc:8"]]
- 00831874 bytes fcfdff97
+ 008319cc bytes fcfdff97
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-f4765d769d78e96ad8649158c6c11ca0"></a>

### [`00831e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831e50.md) → [`00831fa8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831fa8.md) FUN_00831fa8

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0082891c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00828/0082891c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00828a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828a5c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00831e8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00831/00831e50.md#insn-00831e8c)
- 新版 [`00831fe4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00831/00831fa8.md#insn-00831fe4)

~~~diff
- 00831e8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00831e8c ["INT_ADD", "register:40f0:8", ["const:831e8c:8", "const:4:8"]]
- 00831e8c ["CALLIND", null, ["register:0:8"]]
+ 00831fe4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00831fe4 ["INT_ADD", "register:40f0:8", ["const:831fe4:8", "const:4:8"]]
+ 00831fe4 ["CALLIND", null, ["register:0:8"]]
- 00831e8c bytes 00013fd6
+ 00831fe4 bytes 00013fd6
~~~


<a id="compare-fab96668d2580a199e68cd78adb6dee5"></a>

### [`0083211c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00832/0083211c.md) → [`00832274`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832274.md) FUN_00832274

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 1件 [`0082891c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00828/0082891c.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00828a5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00828/00828a5c.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00832158`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00832/0083211c.md#insn-00832158)
- 新版 [`008322b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832274.md#insn-008322b0)

~~~diff
- 00832158 ["COPY", "register:0:8", ["register:4040:8"]]
- 00832158 ["INT_ADD", "register:40f0:8", ["const:832158:8", "const:4:8"]]
- 00832158 ["CALLIND", null, ["register:0:8"]]
+ 008322b0 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008322b0 ["INT_ADD", "register:40f0:8", ["const:8322b0:8", "const:4:8"]]
+ 008322b0 ["CALLIND", null, ["register:0:8"]]
- 00832158 bytes 00013fd6
+ 008322b0 bytes 00013fd6
~~~


<a id="compare-f4b6a6d1c48e9af42a6491d544b312a9"></a>

### [`00832ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00832/00832ca4.md) → [`00832dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md) FUN_00832dfc

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0082bc6c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082b/0082bc6c.md) [`00832ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00832/00832ca4.md) · 呼出先 2件 [`00832ca4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00832/00832ca4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0082bdb4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082b/0082bdb4.md) [`00832dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md) · 呼出先 2件 [`00832dfc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00832cc4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00832/00832ca4.md#insn-00832cc4) · [`00832cd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00832/00832ca4.md#insn-00832cd0)
- 新版 [`00832e1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md#insn-00832e1c) · [`00832e28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00832/00832dfc.md#insn-00832e28)

~~~diff
- 00832cc4 ["INT_ADD", "register:40f0:8", ["const:832cc4:8", "const:4:8"]]
- 00832cc4 ["CALL", null, ["local:b0:8"]]
+ 00832e1c ["INT_ADD", "register:40f0:8", ["const:832e1c:8", "const:4:8"]]
+ 00832e1c ["CALL", null, ["local:b0:8"]]
- 00832cc4 bytes f8ffff97
+ 00832e1c bytes f8ffff97
- 00832cd0 ["INT_ADD", "register:40f0:8", ["const:832cd0:8", "const:4:8"]]
- 00832cd0 ["CALL", null, ["local:b0:8"]]
+ 00832e28 ["INT_ADD", "register:40f0:8", ["const:832e28:8", "const:4:8"]]
+ 00832e28 ["CALL", null, ["local:b0:8"]]
- 00832cd0 bytes f5ffff97
+ 00832e28 bytes f5ffff97
~~~


<a id="compare-0ee4552dd9f54621135908dccf715cda"></a>

### [`00836374`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/00836374.md) → [`008364cc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/008364cc.md) FUN_008364cc

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008330d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00833/008330d8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00833230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00833/00833230.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00836394`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/00836374.md#insn-00836394)
- 新版 [`008364ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/008364cc.md#insn-008364ec)

~~~diff
- 00836394 ["INT_ADD", "register:40f0:8", ["const:836394:8", "const:4:8"]]
- 00836394 ["CALL", null, ["callee:00c591e0:8"]]
+ 008364ec ["INT_ADD", "register:40f0:8", ["const:8364ec:8", "const:4:8"]]
+ 008364ec ["CALL", null, ["callee:00c591e0:8"]]
- 00836394 bytes ef8a1094
+ 008364ec bytes 3d8b1094
~~~


<a id="compare-432e852cf3ae197184fb4781e10237dd"></a>

### [`0083670c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/0083670c.md) → [`00836864`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836864.md) FUN_00836864

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008330d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00833/008330d8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00833230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00833/00833230.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0083672c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/0083670c.md#insn-0083672c)
- 新版 [`00836884`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836864.md#insn-00836884)

~~~diff
- 0083672c ["INT_ADD", "register:40f0:8", ["const:83672c:8", "const:4:8"]]
- 0083672c ["CALL", null, ["callee:00c591e0:8"]]
+ 00836884 ["INT_ADD", "register:40f0:8", ["const:836884:8", "const:4:8"]]
+ 00836884 ["CALL", null, ["callee:00c591e0:8"]]
- 0083672c bytes 098a1094
+ 00836884 bytes 578a1094
~~~


<a id="compare-d268b4dd459cf161ab0720bab838cc12"></a>

### [`00836740`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/00836740.md) → [`00836898`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836898.md) FUN_00836898

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 11件 [`008524fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00852/008524fc.md) [`0085c2b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2b0.md) [`0085c2d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2d0.md) [`0085c2d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2d8.md) [`0085c2e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0085c/0085c2e4.md)
- 新版 呼出元 0件  · 呼出先 11件 [`00852654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00852/00852654.md) [`0085c408`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c408.md) [`0085c428`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c428.md) [`0085c430`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c430.md) [`0085c43c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0085c/0085c43c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008367b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/00836740.md#insn-008367b8) · [`008367cc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/00836740.md#insn-008367cc) · [`008367d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/00836740.md#insn-008367d0)
- 新版 [`00836910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836898.md#insn-00836910) · [`00836924`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836898.md#insn-00836924) · [`00836928`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836898.md#insn-00836928)

~~~diff
- 008367b8 ["INT_ADD", "register:40f0:8", ["const:8367b8:8", "const:4:8"]]
- 008367b8 ["CALL", null, ["callee:00852654:8"]]
+ 00836910 ["INT_ADD", "register:40f0:8", ["const:836910:8", "const:4:8"]]
+ 00836910 ["CALL", null, ["callee:00852654:8"]]
- 008367b8 bytes 516f0094
+ 00836910 bytes 516f0094
- 008367cc ["INT_ADD", "register:40f0:8", ["const:8367cc:8", "const:4:8"]]
- 008367cc ["CALL", null, ["callee:00aca3ac:8"]]
+ 00836924 ["INT_ADD", "register:40f0:8", ["const:836924:8", "const:4:8"]]
+ 00836924 ["CALL", null, ["callee:00aca3ac:8"]]
- 008367cc bytes 574e0a94
+ 00836924 bytes a24e0a94
- 008367d0 ["INT_ADD", "register:40f0:8", ["const:8367d0:8", "const:4:8"]]
- 008367d0 ["CALL", null, ["callee:00852654:8"]]
+ 00836928 ["INT_ADD", "register:40f0:8", ["const:836928:8", "const:4:8"]]
+ 00836928 ["CALL", null, ["callee:00852654:8"]]
- 008367d0 bytes 4b6f0094
+ 00836928 bytes 4b6f0094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5e7a5ff5ef7793c809f109b33977e1f8"></a>

### [`00836b88`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/00836b88.md) → [`00836ce0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836ce0.md) FUN_00836ce0

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`008330d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00833/008330d8.md) · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`00833230`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00833/00833230.md) · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00836ba8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00836/00836b88.md#insn-00836ba8)
- 新版 [`00836d00`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00836/00836ce0.md#insn-00836d00)

~~~diff
- 00836ba8 ["INT_ADD", "register:40f0:8", ["const:836ba8:8", "const:4:8"]]
- 00836ba8 ["CALL", null, ["callee:00c591e0:8"]]
+ 00836d00 ["INT_ADD", "register:40f0:8", ["const:836d00:8", "const:4:8"]]
+ 00836d00 ["CALL", null, ["callee:00c591e0:8"]]
- 00836ba8 bytes ea881094
+ 00836d00 bytes 38891094
~~~


<a id="compare-2653d62ec8fccadc063d53b532af0a1b"></a>

### [`00839a78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00839/00839a78.md) → [`00839bd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00839/00839bd0.md) FUN_00839bd0

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0082e4e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0082e/0082e4e4.md) [`00aca6ec`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00aca/00aca6ec.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0082e63c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0082e/0082e63c.md) [`00aca970`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00aca/00aca970.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00839a8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00839/00839a78.md#insn-00839a8c)
- 新版 [`00839be4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00839/00839bd0.md#insn-00839be4)

~~~diff
- 00839a8c ["INT_ADD", "register:40f0:8", ["const:839a8c:8", "const:4:8"]]
- 00839a8c ["CALL", null, ["callee:00aca970:8"]]
+ 00839be4 ["INT_ADD", "register:40f0:8", ["const:839be4:8", "const:4:8"]]
+ 00839be4 ["CALL", null, ["callee:00aca970:8"]]
- 00839a8c bytes 18430a94
+ 00839be4 bytes 63430a94
~~~


<a id="compare-b25d0ae43fdf32cb936a6a4acfd61200"></a>

### [`0083a568`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083a/0083a568.md) → [`0083a6c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083a/0083a6c0.md) FUN_0083a6c0

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) · 呼出先 2件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md)
- 新版 呼出元 1件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0083a580`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083a/0083a568.md#insn-0083a580)
- 新版 [`0083a6d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083a/0083a6c0.md#insn-0083a6d8)

~~~diff
- 0083a580 ["INT_ADD", "register:40f0:8", ["const:83a580:8", "const:4:8"]]
- 0083a580 ["CALL", null, ["callee:00676e60:8"]]
+ 0083a6d8 ["INT_ADD", "register:40f0:8", ["const:83a6d8:8", "const:4:8"]]
+ 0083a6d8 ["CALL", null, ["callee:00676e60:8"]]
- 0083a580 bytes 34f2f897
+ 0083a6d8 bytes e2f1f897
~~~


<a id="compare-ab77dc8b365ddadfd1c89b6cbc62ed1a"></a>

### [`0083a598`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083a/0083a598.md) → [`0083a6f0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083a/0083a6f0.md) FUN_0083a6f0

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 2件 [`0084f5a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084f/0084f5a0.md) [`00a07d9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00a07/00a07d9c.md) · 呼出先 2件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md)
- 新版 呼出元 2件 [`0084f6f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084f/0084f6f8.md) [`00a08104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00a08/00a08104.md) · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0083a5b4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083a/0083a598.md#insn-0083a5b4) · [`0083a5d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083a/0083a598.md#insn-0083a5d0)
- 新版 [`0083a70c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083a/0083a6f0.md#insn-0083a70c) · [`0083a728`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083a/0083a6f0.md#insn-0083a728)

~~~diff
- 0083a5b4 ["INT_ADD", "register:40f0:8", ["const:83a5b4:8", "const:4:8"]]
- 0083a5b4 ["CALL", null, ["callee:005c1b9c:8"]]
+ 0083a70c ["INT_ADD", "register:40f0:8", ["const:83a70c:8", "const:4:8"]]
+ 0083a70c ["CALL", null, ["callee:005c1b9c:8"]]
- 0083a5b4 bytes 761df697
+ 0083a70c bytes 241df697
- 0083a5d0 ["INT_ADD", "register:40f0:8", ["const:83a5d0:8", "const:4:8"]]
- 0083a5d0 ["CALL", null, ["callee:00676e60:8"]]
+ 0083a728 ["INT_ADD", "register:40f0:8", ["const:83a728:8", "const:4:8"]]
+ 0083a728 ["CALL", null, ["callee:00676e60:8"]]
- 0083a5d0 bytes 20f2f897
+ 0083a728 bytes cef1f897
~~~


<a id="compare-d5be307347daeae0f9e96653b09af954"></a>

### [`00847788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/00847788.md) → [`008478e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/008478e0.md) FUN_008478e0

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`00840888`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00840/00840888.md) · 呼出先 2件 [`0046eb24`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046eb24.md) [`0046f258`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f258.md)
- 新版 呼出元 1件 [`008409e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00840/008409e0.md) · 呼出先 2件 [`0046eb34`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046eb34.md) [`0046f268`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f268.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008477b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/00847788.md#insn-008477b0) · [`008477b8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/00847788.md#insn-008477b8) · [`008477c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/00847788.md#insn-008477c0)
- 新版 [`00847908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/008478e0.md#insn-00847908) · [`00847910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/008478e0.md#insn-00847910) · [`00847918`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/008478e0.md#insn-00847918)

~~~diff
- 008477b0 ["INT_ADD", "register:40f0:8", ["const:8477b0:8", "const:4:8"]]
- 008477b0 ["CALL", null, ["callee:0046f268:8"]]
+ 00847908 ["INT_ADD", "register:40f0:8", ["const:847908:8", "const:4:8"]]
+ 00847908 ["CALL", null, ["callee:0046f268:8"]]
- 008477b0 bytes aa9ef097
+ 00847908 bytes 589ef097
- 008477b8 ["INT_ADD", "register:40f0:8", ["const:8477b8:8", "const:4:8"]]
- 008477b8 ["CALL", null, ["callee:0046f268:8"]]
+ 00847910 ["INT_ADD", "register:40f0:8", ["const:847910:8", "const:4:8"]]
+ 00847910 ["CALL", null, ["callee:0046f268:8"]]
- 008477b8 bytes a89ef097
+ 00847910 bytes 569ef097
- 008477c0 ["INT_ADD", "register:40f0:8", ["const:8477c0:8", "const:4:8"]]
- 008477c0 ["CALL", null, ["callee:0046eb34:8"]]
+ 00847918 ["INT_ADD", "register:40f0:8", ["const:847918:8", "const:4:8"]]
+ 00847918 ["CALL", null, ["callee:0046eb34:8"]]
- 008477c0 bytes d99cf097
+ 00847918 bytes 879cf097
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-5651832c63760a26e80c759363bcf71c"></a>

### [`008478d0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/008478d0.md) → [`00847a28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847a28.md) FUN_00847a28

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 2件 [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) [`008482a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/008482a0.md) · 呼出先 5件 [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md) [`0078e0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078e/0078e0e0.md) [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 2件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) [`008483f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008483f8.md) · 呼出先 5件 [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`0078e0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e0ec.md) [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084790c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/008478d0.md#insn-0084790c) · [`0084791c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/008478d0.md#insn-0084791c) · [`00847930`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/008478d0.md#insn-00847930)
- 新版 [`00847a64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847a28.md#insn-00847a64) · [`00847a74`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847a28.md#insn-00847a74) · [`00847a88`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847a28.md#insn-00847a88)

~~~diff
- 0084790c ["COPY", "register:0:8", ["register:4040:8"]]
- 0084790c ["INT_ADD", "register:40f0:8", ["const:84790c:8", "const:4:8"]]
- 0084790c ["CALLIND", null, ["register:0:8"]]
+ 00847a64 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00847a64 ["INT_ADD", "register:40f0:8", ["const:847a64:8", "const:4:8"]]
+ 00847a64 ["CALLIND", null, ["register:0:8"]]
- 0084790c bytes 00013fd6
+ 00847a64 bytes 00013fd6
- 0084791c ["INT_ADD", "register:40f0:8", ["const:84791c:8", "const:4:8"]]
- 0084791c ["CALL", null, ["callee:00c591e0:8"]]
+ 00847a74 ["INT_ADD", "register:40f0:8", ["const:847a74:8", "const:4:8"]]
+ 00847a74 ["CALL", null, ["callee:00c591e0:8"]]
- 0084791c bytes 8d451094
+ 00847a74 bytes db451094
- 00847930 ["INT_ADD", "register:40f0:8", ["const:847930:8", "const:4:8"]]
- 00847930 ["CALL", null, ["callee:00c55020:8"]]
+ 00847a88 ["INT_ADD", "register:40f0:8", ["const:847a88:8", "const:4:8"]]
+ 00847a88 ["CALL", null, ["callee:00c55020:8"]]
- 00847930 bytes 18351094
+ 00847a88 bytes 66351094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-d8c619952a1c1a19ae73821fa766c057"></a>

### [`00847c54`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/00847c54.md) → [`00847dac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847dac.md) FUN_00847dac

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) · 呼出先 5件 [`006a2f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2f80.md) [`00867d4c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00867/00867d4c.md) [`0086806c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00868/0086806c.md) [`008699fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00869/008699fc.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 1件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 5件 [`006a2f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md) [`008680b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00868/008680b4.md) [`008683d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00868/008683d4.md) [`00869d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00869/00869d64.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00847c78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/00847c54.md#insn-00847c78) · [`00847c80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/00847c54.md#insn-00847c80) · [`00847c94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00847/00847c54.md#insn-00847c94)
- 新版 [`00847dd0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847dac.md#insn-00847dd0) · [`00847dd8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847dac.md#insn-00847dd8) · [`00847dec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00847/00847dac.md#insn-00847dec)

~~~diff
- 00847c78 ["INT_ADD", "register:40f0:8", ["const:847c78:8", "const:4:8"]]
- 00847c78 ["CALL", null, ["callee:006a2f90:8"]]
+ 00847dd0 ["INT_ADD", "register:40f0:8", ["const:847dd0:8", "const:4:8"]]
+ 00847dd0 ["CALL", null, ["callee:006a2f90:8"]]
- 00847c78 bytes c26cf997
+ 00847dd0 bytes 706cf997
- 00847c80 ["INT_ADD", "register:40f0:8", ["const:847c80:8", "const:4:8"]]
- 00847c80 ["CALL", null, ["callee:00c591e0:8"]]
+ 00847dd8 ["INT_ADD", "register:40f0:8", ["const:847dd8:8", "const:4:8"]]
+ 00847dd8 ["CALL", null, ["callee:00c591e0:8"]]
- 00847c80 bytes b4441094
+ 00847dd8 bytes 02451094
- 00847c94 ["INT_ADD", "register:40f0:8", ["const:847c94:8", "const:4:8"]]
- 00847c94 ["CALL", null, ["callee:006a2f90:8"]]
+ 00847dec ["INT_ADD", "register:40f0:8", ["const:847dec:8", "const:4:8"]]
+ 00847dec ["CALL", null, ["callee:006a2f90:8"]]
- 00847c94 bytes bb6cf997
+ 00847dec bytes 696cf997
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-6b53ca9d76d52a21823d0334c7ed7f7d"></a>

### [`00848100`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848100.md) → [`00848258`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848258.md) FUN_00848258

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 1件 [`0067e9d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0067e/0067e9d8.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0067e9e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0067e/0067e9e8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084813c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848100.md#insn-0084813c)
- 新版 [`00848294`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848258.md#insn-00848294)

~~~diff
- 0084813c ["COPY", "register:0:8", ["register:4040:8"]]
- 0084813c ["INT_ADD", "register:40f0:8", ["const:84813c:8", "const:4:8"]]
- 0084813c ["CALLIND", null, ["register:0:8"]]
+ 00848294 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00848294 ["INT_ADD", "register:40f0:8", ["const:848294:8", "const:4:8"]]
+ 00848294 ["CALLIND", null, ["register:0:8"]]
- 0084813c bytes 00013fd6
+ 00848294 bytes 00013fd6
~~~


<a id="compare-8520108d6ad1ac19321a03a1a62cf379"></a>

### [`0084825c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/0084825c.md) → [`008483b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008483b4.md) FUN_008483b4

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848278`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/0084825c.md#insn-00848278)
- 新版 [`008483d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008483b4.md#insn-008483d0)

~~~diff
- 00848278 ["INT_ADD", "register:40f0:8", ["const:848278:8", "const:4:8"]]
- 00848278 ["CALL", null, ["callee:00c591e0:8"]]
+ 008483d0 ["INT_ADD", "register:40f0:8", ["const:8483d0:8", "const:4:8"]]
+ 008483d0 ["CALL", null, ["callee:00c591e0:8"]]
- 00848278 bytes 36431094
+ 008483d0 bytes 84431094
~~~


<a id="compare-1e6d66c8c531ac6a2f6974651aec6e2a"></a>

### [`008485dc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/008485dc.md) → [`00848734`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848734.md) FUN_00848734

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848628`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/008485dc.md#insn-00848628) · [`00848630`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/008485dc.md#insn-00848630)
- 新版 [`00848780`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848734.md#insn-00848780) · [`00848788`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848734.md#insn-00848788)

~~~diff
- 00848628 ["INT_ADD", "register:40f0:8", ["const:848628:8", "const:4:8"]]
- 00848628 ["CALL", null, ["callee:005c1b9c:8"]]
+ 00848780 ["INT_ADD", "register:40f0:8", ["const:848780:8", "const:4:8"]]
+ 00848780 ["CALL", null, ["callee:005c1b9c:8"]]
- 00848628 bytes 59e5f597
+ 00848780 bytes 07e5f597
- 00848630 ["INT_ADD", "register:40f0:8", ["const:848630:8", "const:4:8"]]
- 00848630 ["CALL", null, ["callee:00c591e0:8"]]
+ 00848788 ["INT_ADD", "register:40f0:8", ["const:848788:8", "const:4:8"]]
+ 00848788 ["CALL", null, ["callee:00c591e0:8"]]
- 00848630 bytes 48421094
+ 00848788 bytes 96421094
~~~


<a id="compare-10c2c2a5838eb2256d94324f670655ac"></a>

### [`00848660`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848660.md) → [`008487b8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008487b8.md) FUN_008487b8

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084867c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848660.md#insn-0084867c) · [`0084869c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848660.md#insn-0084869c)
- 新版 [`008487d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008487b8.md#insn-008487d4) · [`008487f4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/008487b8.md#insn-008487f4)

~~~diff
- 0084867c ["INT_ADD", "register:40f0:8", ["const:84867c:8", "const:4:8"]]
- 0084867c ["CALL", null, ["callee:00c55020:8"]]
+ 008487d4 ["INT_ADD", "register:40f0:8", ["const:8487d4:8", "const:4:8"]]
+ 008487d4 ["CALL", null, ["callee:00c55020:8"]]
- 0084867c bytes c5311094
+ 008487d4 bytes 13321094
- 0084869c ["COPY", "register:0:8", ["register:4040:8"]]
- 0084869c ["INT_ADD", "register:40f0:8", ["const:84869c:8", "const:4:8"]]
- 0084869c ["CALLIND", null, ["register:0:8"]]
+ 008487f4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008487f4 ["INT_ADD", "register:40f0:8", ["const:8487f4:8", "const:4:8"]]
+ 008487f4 ["CALLIND", null, ["register:0:8"]]
- 0084869c bytes 00013fd6
+ 008487f4 bytes 00013fd6
~~~


<a id="compare-28e174483f7cd921badbb0b19bb9e050"></a>

### [`00848a04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848a04.md) → [`00848b5c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b5c.md) FUN_00848b5c

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0046ec04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046ec04.md) [`0046f33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f33c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md) [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848a20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848a04.md#insn-00848a20) · [`00848a28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848a04.md#insn-00848a28)
- 新版 [`00848b78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b5c.md#insn-00848b78) · [`00848b80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b5c.md#insn-00848b80)

~~~diff
- 00848a20 ["INT_ADD", "register:40f0:8", ["const:848a20:8", "const:4:8"]]
- 00848a20 ["CALL", null, ["callee:00c591e0:8"]]
+ 00848b78 ["INT_ADD", "register:40f0:8", ["const:848b78:8", "const:4:8"]]
+ 00848b78 ["CALL", null, ["callee:00c591e0:8"]]
- 00848a20 bytes 4c411094
+ 00848b78 bytes 9a411094
- 00848a28 ["INT_ADD", "register:40f0:8", ["const:848a28:8", "const:4:8"]]
- 00848a28 ["CALL", null, ["callee:0046ec14:8"]]
+ 00848b80 ["INT_ADD", "register:40f0:8", ["const:848b80:8", "const:4:8"]]
+ 00848b80 ["CALL", null, ["callee:0046ec14:8"]]
- 00848a28 bytes 7798f097
+ 00848b80 bytes 2598f097
~~~


<a id="compare-e7b1b4c378a374fef78448fbc1d16797"></a>

### [`00848a3c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848a3c.md) → [`00848b94`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b94.md) FUN_00848b94

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848a7c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848a3c.md#insn-00848a7c) · [`00848ac4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848a3c.md#insn-00848ac4)
- 新版 [`00848bd4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b94.md#insn-00848bd4) · [`00848c1c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848b94.md#insn-00848c1c)

~~~diff
- 00848a7c ["INT_ADD", "register:40f0:8", ["const:848a7c:8", "const:4:8"]]
- 00848a7c ["CALL", null, ["callee:00c591e0:8"]]
+ 00848bd4 ["INT_ADD", "register:40f0:8", ["const:848bd4:8", "const:4:8"]]
+ 00848bd4 ["CALL", null, ["callee:00c591e0:8"]]
- 00848a7c bytes 35411094
+ 00848bd4 bytes 83411094
- 00848ac4 ["INT_ADD", "register:40f0:8", ["const:848ac4:8", "const:4:8"]]
- 00848ac4 ["CALL", null, ["callee:00c591e0:8"]]
+ 00848c1c ["INT_ADD", "register:40f0:8", ["const:848c1c:8", "const:4:8"]]
+ 00848c1c ["CALL", null, ["callee:00c591e0:8"]]
- 00848ac4 bytes 23411094
+ 00848c1c bytes 71411094
~~~


<a id="compare-61051da6cb610e317402432b650018eb"></a>

### [`00848afc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848afc.md) → [`00848c54`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848c54.md) FUN_00848c54

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 4件 [`0062a850`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0062a/0062a850.md) [`00866cac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00866/00866cac.md) [`0086a54c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a54c.md) [`0086a788`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086a788.md)
- 新版 呼出元 0件  · 呼出先 4件 [`0062a860`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0062a/0062a860.md) [`00867014`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00867/00867014.md) [`0086a8b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086a8b4.md) [`0086aaf0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086a/0086aaf0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848b14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848afc.md#insn-00848b14) · [`00848b20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848afc.md#insn-00848b20) · [`00848b28`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848afc.md#insn-00848b28)
- 新版 [`00848c6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848c54.md#insn-00848c6c) · [`00848c78`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848c54.md#insn-00848c78) · [`00848c80`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00848/00848c54.md#insn-00848c80)

~~~diff
- 00848b14 ["INT_ADD", "register:40f0:8", ["const:848b14:8", "const:4:8"]]
- 00848b14 ["CALL", null, ["callee:0062a860:8"]]
+ 00848c6c ["INT_ADD", "register:40f0:8", ["const:848c6c:8", "const:4:8"]]
+ 00848c6c ["CALL", null, ["callee:0062a860:8"]]
- 00848b14 bytes 4f87f797
+ 00848c6c bytes fd86f797
- 00848b20 ["INT_ADD", "register:40f0:8", ["const:848b20:8", "const:4:8"]]
- 00848b20 ["CALL", null, ["callee:0086aaf0:8"]]
+ 00848c78 ["INT_ADD", "register:40f0:8", ["const:848c78:8", "const:4:8"]]
+ 00848c78 ["CALL", null, ["callee:0086aaf0:8"]]
- 00848b20 bytes 1a870094
+ 00848c78 bytes 9e870094
- 00848b28 ["INT_ADD", "register:40f0:8", ["const:848b28:8", "const:4:8"]]
- 00848b28 ["CALL", null, ["callee:0086a8b4:8"]]
+ 00848c80 ["INT_ADD", "register:40f0:8", ["const:848c80:8", "const:4:8"]]
+ 00848c80 ["CALL", null, ["callee:0086a8b4:8"]]
- 00848b28 bytes 89860094
+ 00848c80 bytes 0d870094
~~~


<a id="compare-7b89e4a90ec8c11baa326e4fada536d5"></a>

### [`00848edc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848edc.md) → [`00849034`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849034.md) FUN_00849034

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00672b38`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00672/00672b38.md) [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00672b48`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00672/00672b48.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848ef0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848edc.md#insn-00848ef0) · [`00848efc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848edc.md#insn-00848efc)
- 新版 [`00849048`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849034.md#insn-00849048) · [`00849054`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849034.md#insn-00849054)

~~~diff
- 00848ef0 ["INT_ADD", "register:40f0:8", ["const:848ef0:8", "const:4:8"]]
- 00848ef0 ["CALL", null, ["callee:00672b48:8"]]
+ 00849048 ["INT_ADD", "register:40f0:8", ["const:849048:8", "const:4:8"]]
+ 00849048 ["CALL", null, ["callee:00672b48:8"]]
- 00848ef0 bytes 12a7f897
+ 00849048 bytes c0a6f897
- 00848efc ["INT_ADD", "register:40f0:8", ["const:848efc:8", "const:4:8"]]
- 00848efc ["CALL", null, ["callee:00676e60:8"]]
+ 00849054 ["INT_ADD", "register:40f0:8", ["const:849054:8", "const:4:8"]]
+ 00849054 ["CALL", null, ["callee:00676e60:8"]]
- 00848efc bytes d5b7f897
+ 00849054 bytes 83b7f897
~~~


<a id="compare-5a314fd166bf8c4f914f00d328b105a6"></a>

### [`00848f14`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848f14.md) → [`0084906c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/0084906c.md) FUN_0084906c

採用 · 移動量 `+0x158` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`005c1fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md) [`00c58f00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f00.md)
- 新版 呼出元 0件  · 呼出先 2件 [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`00c59190`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59190.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848f14.md#insn-00848f2c)
- 新版 [`00849084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/0084906c.md#insn-00849084)

~~~diff
- 00848f2c ["INT_ADD", "register:40f0:8", ["const:848f2c:8", "const:4:8"]]
- 00848f2c ["CALL", null, ["callee:005c1ff0:8"]]
+ 00849084 ["INT_ADD", "register:40f0:8", ["const:849084:8", "const:4:8"]]
+ 00849084 ["CALL", null, ["callee:005c1ff0:8"]]
- 00848f2c bytes 2de4f597
+ 00849084 bytes dbe3f597
~~~


<a id="compare-f0771d0dbbba04bdb5b29ba6401d753a"></a>

### [`00848f40`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848f40.md) → [`00849098`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849098.md) FUN_00849098

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848f78`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848f40.md#insn-00848f78) · [`00848f8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848f40.md#insn-00848f8c) · [`00848f94`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848f40.md#insn-00848f94)
- 新版 [`008490d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849098.md#insn-008490d0) · [`008490e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849098.md#insn-008490e4) · [`008490ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849098.md#insn-008490ec)

~~~diff
- 00848f78 ["INT_ADD", "register:40f0:8", ["const:848f78:8", "const:4:8"]]
- 00848f78 ["CALL", null, ["callee:00c55020:8"]]
+ 008490d0 ["INT_ADD", "register:40f0:8", ["const:8490d0:8", "const:4:8"]]
+ 008490d0 ["CALL", null, ["callee:00c55020:8"]]
- 00848f78 bytes 862f1094
+ 008490d0 bytes d42f1094
- 00848f8c ["COPY", "register:0:8", ["register:4040:8"]]
- 00848f8c ["INT_ADD", "register:40f0:8", ["const:848f8c:8", "const:4:8"]]
- 00848f8c ["CALLIND", null, ["register:0:8"]]
+ 008490e4 ["COPY", "register:0:8", ["register:4040:8"]]
+ 008490e4 ["INT_ADD", "register:40f0:8", ["const:8490e4:8", "const:4:8"]]
+ 008490e4 ["CALLIND", null, ["register:0:8"]]
- 00848f8c bytes 00013fd6
+ 008490e4 bytes 00013fd6
- 00848f94 ["INT_ADD", "register:40f0:8", ["const:848f94:8", "const:4:8"]]
- 00848f94 ["CALL", null, ["callee:00c591b0:8"]]
+ 008490ec ["INT_ADD", "register:40f0:8", ["const:8490ec:8", "const:4:8"]]
+ 008490ec ["CALL", null, ["callee:00c591b0:8"]]
- 00848f94 bytes e33f1094
+ 008490ec bytes 31401094
~~~


<a id="compare-7467c12de00f1447033f82c523535db4"></a>

### [`00848fac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848fac.md) → [`00849104`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849104.md) FUN_00849104

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00848fe4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848fac.md#insn-00848fe4) · [`00848ff8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848fac.md#insn-00848ff8) · [`00849000`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00848/00848fac.md#insn-00849000)
- 新版 [`0084913c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849104.md#insn-0084913c) · [`00849150`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849104.md#insn-00849150) · [`00849158`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849104.md#insn-00849158)

~~~diff
- 00848fe4 ["INT_ADD", "register:40f0:8", ["const:848fe4:8", "const:4:8"]]
- 00848fe4 ["CALL", null, ["callee:00c55020:8"]]
+ 0084913c ["INT_ADD", "register:40f0:8", ["const:84913c:8", "const:4:8"]]
+ 0084913c ["CALL", null, ["callee:00c55020:8"]]
- 00848fe4 bytes 6b2f1094
+ 0084913c bytes b92f1094
- 00848ff8 ["COPY", "register:0:8", ["register:4040:8"]]
- 00848ff8 ["INT_ADD", "register:40f0:8", ["const:848ff8:8", "const:4:8"]]
- 00848ff8 ["CALLIND", null, ["register:0:8"]]
+ 00849150 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00849150 ["INT_ADD", "register:40f0:8", ["const:849150:8", "const:4:8"]]
+ 00849150 ["CALLIND", null, ["register:0:8"]]
- 00848ff8 bytes 00013fd6
+ 00849150 bytes 00013fd6
- 00849000 ["INT_ADD", "register:40f0:8", ["const:849000:8", "const:4:8"]]
- 00849000 ["CALL", null, ["callee:00c591b0:8"]]
+ 00849158 ["INT_ADD", "register:40f0:8", ["const:849158:8", "const:4:8"]]
+ 00849158 ["CALL", null, ["callee:00c591b0:8"]]
- 00849000 bytes c83f1094
+ 00849158 bytes 16401094
~~~


<a id="compare-d4c1fdfadcc69dd85d314096bdbf6e18"></a>

### [`00849018`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849018.md) → [`00849170`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849170.md) FUN_00849170

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849050`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849018.md#insn-00849050) · [`00849064`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849018.md#insn-00849064) · [`0084906c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849018.md#insn-0084906c)
- 新版 [`008491a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849170.md#insn-008491a8) · [`008491bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849170.md#insn-008491bc) · [`008491c4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849170.md#insn-008491c4)

~~~diff
- 00849050 ["INT_ADD", "register:40f0:8", ["const:849050:8", "const:4:8"]]
- 00849050 ["CALL", null, ["callee:00c55020:8"]]
+ 008491a8 ["INT_ADD", "register:40f0:8", ["const:8491a8:8", "const:4:8"]]
+ 008491a8 ["CALL", null, ["callee:00c55020:8"]]
- 00849050 bytes 502f1094
+ 008491a8 bytes 9e2f1094
- 00849064 ["COPY", "register:0:8", ["register:4040:8"]]
- 00849064 ["INT_ADD", "register:40f0:8", ["const:849064:8", "const:4:8"]]
- 00849064 ["CALLIND", null, ["register:0:8"]]
+ 008491bc ["COPY", "register:0:8", ["register:4040:8"]]
+ 008491bc ["INT_ADD", "register:40f0:8", ["const:8491bc:8", "const:4:8"]]
+ 008491bc ["CALLIND", null, ["register:0:8"]]
- 00849064 bytes 00013fd6
+ 008491bc bytes 00013fd6
- 0084906c ["INT_ADD", "register:40f0:8", ["const:84906c:8", "const:4:8"]]
- 0084906c ["CALL", null, ["callee:00c591b0:8"]]
+ 008491c4 ["INT_ADD", "register:40f0:8", ["const:8491c4:8", "const:4:8"]]
+ 008491c4 ["CALL", null, ["callee:00c591b0:8"]]
- 0084906c bytes ad3f1094
+ 008491c4 bytes fb3f1094
~~~


<a id="compare-cd87cfb293e06c9dc0dae2e77a281e56"></a>

### [`00849084`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849084.md) → [`008491dc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008491dc.md) FUN_008491dc

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`006a2f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/006a2/006a2f80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`006a2f90`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/006a2/006a2f90.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008490a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849084.md#insn-008490a0)
- 新版 [`008491f8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008491dc.md#insn-008491f8)

~~~diff
- 008490a0 ["INT_ADD", "register:40f0:8", ["const:8490a0:8", "const:4:8"]]
- 008490a0 ["CALL", null, ["callee:006a2f90:8"]]
+ 008491f8 ["INT_ADD", "register:40f0:8", ["const:8491f8:8", "const:4:8"]]
+ 008491f8 ["CALL", null, ["callee:006a2f90:8"]]
- 008490a0 bytes b867f997
+ 008491f8 bytes 6667f997
~~~


<a id="compare-282151e256bcda4b420d5c3a4137bbbf"></a>

### [`008490c0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/008490c0.md) → [`00849218`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849218.md) FUN_00849218

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `limited` · 参照 `unresolved` · `unresolved_reference_or_flow`

- 旧版 呼出元 0件  · 呼出先 2件 [`00c54d90`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c54/00c54d90.md) [`00c58f20`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f20.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00c55020`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c55/00c55020.md) [`00c591b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591b0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`008490f8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/008490c0.md#insn-008490f8) · [`0084910c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/008490c0.md#insn-0084910c) · [`00849114`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/008490c0.md#insn-00849114)
- 新版 [`00849250`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849218.md#insn-00849250) · [`00849264`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849218.md#insn-00849264) · [`0084926c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849218.md#insn-0084926c)

~~~diff
- 008490f8 ["INT_ADD", "register:40f0:8", ["const:8490f8:8", "const:4:8"]]
- 008490f8 ["CALL", null, ["callee:00c55020:8"]]
+ 00849250 ["INT_ADD", "register:40f0:8", ["const:849250:8", "const:4:8"]]
+ 00849250 ["CALL", null, ["callee:00c55020:8"]]
- 008490f8 bytes 262f1094
+ 00849250 bytes 742f1094
- 0084910c ["COPY", "register:0:8", ["register:4040:8"]]
- 0084910c ["INT_ADD", "register:40f0:8", ["const:84910c:8", "const:4:8"]]
- 0084910c ["CALLIND", null, ["register:0:8"]]
+ 00849264 ["COPY", "register:0:8", ["register:4040:8"]]
+ 00849264 ["INT_ADD", "register:40f0:8", ["const:849264:8", "const:4:8"]]
+ 00849264 ["CALLIND", null, ["register:0:8"]]
- 0084910c bytes 00013fd6
+ 00849264 bytes 00013fd6
- 00849114 ["INT_ADD", "register:40f0:8", ["const:849114:8", "const:4:8"]]
- 00849114 ["CALL", null, ["callee:00c591b0:8"]]
+ 0084926c ["INT_ADD", "register:40f0:8", ["const:84926c:8", "const:4:8"]]
+ 0084926c ["CALL", null, ["callee:00c591b0:8"]]
- 00849114 bytes 833f1094
+ 0084926c bytes d13f1094
~~~


<a id="compare-b7bf095d7ba5fc47a3154a3f92be3d69"></a>

### [`0084912c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084912c.md) → [`00849284`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849284.md) FUN_00849284

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 1件 [`0083b124`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0083b/0083b124.md) · 呼出先 7件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`005c1fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md) [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md) [`0073b250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0073b/0073b250.md) [`0073b2a0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0073b/0073b2a0.md)
- 新版 呼出元 1件 [`0083b27c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0083b/0083b27c.md) · 呼出先 7件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`0073b25c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b25c.md) [`0073b2ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073b/0073b2ac.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849164`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084912c.md#insn-00849164) · [`00849170`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084912c.md#insn-00849170) · [`0084918c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084912c.md#insn-0084918c)
- 新版 [`008492bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849284.md#insn-008492bc) · [`008492c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849284.md#insn-008492c8) · [`008492e4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849284.md#insn-008492e4)

~~~diff
- 00849164 ["INT_ADD", "register:40f0:8", ["const:849164:8", "const:4:8"]]
- 00849164 ["CALL", null, ["callee:005c1b9c:8"]]
+ 008492bc ["INT_ADD", "register:40f0:8", ["const:8492bc:8", "const:4:8"]]
+ 008492bc ["CALL", null, ["callee:005c1b9c:8"]]
- 00849164 bytes 8ae2f597
+ 008492bc bytes 38e2f597
- 00849170 ["INT_ADD", "register:40f0:8", ["const:849170:8", "const:4:8"]]
- 00849170 ["CALL", null, ["callee:005c1b9c:8"]]
+ 008492c8 ["INT_ADD", "register:40f0:8", ["const:8492c8:8", "const:4:8"]]
+ 008492c8 ["CALL", null, ["callee:005c1b9c:8"]]
- 00849170 bytes 87e2f597
+ 008492c8 bytes 35e2f597
- 0084918c ["INT_ADD", "register:40f0:8", ["const:84918c:8", "const:4:8"]]
- 0084918c ["CALL", null, ["callee:00c591e0:8"]]
+ 008492e4 ["INT_ADD", "register:40f0:8", ["const:8492e4:8", "const:4:8"]]
+ 008492e4 ["CALL", null, ["callee:00c591e0:8"]]
- 0084918c bytes 713f1094
+ 008492e4 bytes bf3f1094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-c12946e7cd5a3e908ba1a378f82158a6"></a>

### [`00849324`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849324.md) → [`0084947c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/0084947c.md) FUN_0084947c

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0046ec04`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046e/0046ec04.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0046ec14`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046e/0046ec14.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849324.md#insn-00849338) · [`00849340`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849324.md#insn-00849340) · [`00849348`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849324.md#insn-00849348)
- 新版 [`00849490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/0084947c.md#insn-00849490) · [`00849498`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/0084947c.md#insn-00849498) · [`008494a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/0084947c.md#insn-008494a0)

~~~diff
- 00849338 ["INT_ADD", "register:40f0:8", ["const:849338:8", "const:4:8"]]
- 00849338 ["CALL", null, ["callee:0046ec14:8"]]
+ 00849490 ["INT_ADD", "register:40f0:8", ["const:849490:8", "const:4:8"]]
+ 00849490 ["CALL", null, ["callee:0046ec14:8"]]
- 00849338 bytes 3396f097
+ 00849490 bytes e195f097
- 00849340 ["INT_ADD", "register:40f0:8", ["const:849340:8", "const:4:8"]]
- 00849340 ["CALL", null, ["callee:0046ec14:8"]]
+ 00849498 ["INT_ADD", "register:40f0:8", ["const:849498:8", "const:4:8"]]
+ 00849498 ["CALL", null, ["callee:0046ec14:8"]]
- 00849340 bytes 3196f097
+ 00849498 bytes df95f097
- 00849348 ["INT_ADD", "register:40f0:8", ["const:849348:8", "const:4:8"]]
- 00849348 ["CALL", null, ["callee:0046ec14:8"]]
+ 008494a0 ["INT_ADD", "register:40f0:8", ["const:8494a0:8", "const:4:8"]]
+ 008494a0 ["CALL", null, ["callee:0046ec14:8"]]
- 00849348 bytes 2f96f097
+ 008494a0 bytes dd95f097
~~~


<a id="compare-e9442f8ae50bc20fa1d0558a4fcd7e29"></a>

### [`0084935c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084935c.md) → [`008494b4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008494b4.md) FUN_008494b4

採用 · 移動量 `+0x158` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`0046f33c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0046f/0046f33c.md)
- 新版 呼出元 0件  · 呼出先 1件 [`0046f34c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0046f/0046f34c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849370`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084935c.md#insn-00849370) · [`00849378`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084935c.md#insn-00849378) · [`00849380`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084935c.md#insn-00849380)
- 新版 [`008494c8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008494b4.md#insn-008494c8) · [`008494d0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008494b4.md#insn-008494d0) · [`008494d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008494b4.md#insn-008494d8)

~~~diff
- 00849370 ["INT_ADD", "register:40f0:8", ["const:849370:8", "const:4:8"]]
- 00849370 ["CALL", null, ["callee:0046f34c:8"]]
+ 008494c8 ["INT_ADD", "register:40f0:8", ["const:8494c8:8", "const:4:8"]]
+ 008494c8 ["CALL", null, ["callee:0046f34c:8"]]
- 00849370 bytes f397f097
+ 008494c8 bytes a197f097
- 00849378 ["INT_ADD", "register:40f0:8", ["const:849378:8", "const:4:8"]]
- 00849378 ["CALL", null, ["callee:0046f34c:8"]]
+ 008494d0 ["INT_ADD", "register:40f0:8", ["const:8494d0:8", "const:4:8"]]
+ 008494d0 ["CALL", null, ["callee:0046f34c:8"]]
- 00849378 bytes f197f097
+ 008494d0 bytes 9f97f097
- 00849380 ["INT_ADD", "register:40f0:8", ["const:849380:8", "const:4:8"]]
- 00849380 ["CALL", null, ["callee:0046f34c:8"]]
+ 008494d8 ["INT_ADD", "register:40f0:8", ["const:8494d8:8", "const:4:8"]]
+ 008494d8 ["CALL", null, ["callee:0046f34c:8"]]
- 00849380 bytes ef97f097
+ 008494d8 bytes 9d97f097
~~~


<a id="compare-3ee96a67943fa00ac78389ba5a81c466"></a>

### [`008494fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/008494fc.md) → [`00849654`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849654.md) FUN_00849654

採用 · 移動量 `+0x158` · 根拠 `code_and_unique_call_neighborhood` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0086ad80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086a/0086ad80.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0086b0e8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b0e8.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849514`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/008494fc.md#insn-00849514)
- 新版 [`0084966c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849654.md#insn-0084966c)

~~~diff
- 00849514 ["INT_ADD", "register:40f0:8", ["const:849514:8", "const:4:8"]]
- 00849514 ["CALL", null, ["callee:0086b0e8:8"]]
+ 0084966c ["INT_ADD", "register:40f0:8", ["const:84966c:8", "const:4:8"]]
+ 0084966c ["CALL", null, ["callee:0086b0e8:8"]]
- 00849514 bytes 1b860094
+ 0084966c bytes 9f860094
~~~


<a id="compare-3d0ffda644bb69b462cf11c85ac3a339"></a>

### [`0084962c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084962c.md) → [`00849784`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849784.md) FUN_00849784

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`00662d8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00662/00662d8c.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`00662d9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00662/00662d9c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084964c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/0084962c.md#insn-0084964c)
- 新版 [`008497a4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849784.md#insn-008497a4)

~~~diff
- 0084964c ["INT_ADD", "register:40f0:8", ["const:84964c:8", "const:4:8"]]
- 0084964c ["CALL", null, ["callee:00c591e0:8"]]
+ 008497a4 ["INT_ADD", "register:40f0:8", ["const:8497a4:8", "const:4:8"]]
+ 008497a4 ["CALL", null, ["callee:00c591e0:8"]]
- 0084964c bytes 413e1094
+ 008497a4 bytes 8f3e1094
~~~


<a id="compare-a2e81ad1f0151943bb8cd65f7d23cf4c"></a>

### [`00849664`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849664.md) → [`008497bc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008497bc.md) FUN_008497bc

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0087f6d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0087f/0087f6d4.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0087fa3c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0087f/0087fa3c.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849680`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849664.md#insn-00849680)
- 新版 [`008497d8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/008497bc.md#insn-008497d8)

~~~diff
- 00849680 ["INT_ADD", "register:40f0:8", ["const:849680:8", "const:4:8"]]
- 00849680 ["CALL", null, ["callee:0087fa3c:8"]]
+ 008497d8 ["INT_ADD", "register:40f0:8", ["const:8497d8:8", "const:4:8"]]
+ 008497d8 ["CALL", null, ["callee:0087fa3c:8"]]
- 00849680 bytes 15d80094
+ 008497d8 bytes 99d80094
~~~


<a id="compare-4ba85d068df44f2a39bc93b7cb9173c7"></a>

### [`00849b9c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849b9c.md) → [`00849cf4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849cf4.md) FUN_00849cf4

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`0086b1ac`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086b1ac.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`0086b514`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b514.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849bb4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849b9c.md#insn-00849bb4) · [`00849bc0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849b9c.md#insn-00849bc0) · [`00849bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849b9c.md#insn-00849bd0)
- 新版 [`00849d0c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849cf4.md#insn-00849d0c) · [`00849d18`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849cf4.md#insn-00849d18) · [`00849d28`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849cf4.md#insn-00849d28)

~~~diff
- 00849bb4 ["INT_ADD", "register:40f0:8", ["const:849bb4:8", "const:4:8"]]
- 00849bb4 ["CALL", null, ["callee:005c1b9c:8"]]
+ 00849d0c ["INT_ADD", "register:40f0:8", ["const:849d0c:8", "const:4:8"]]
+ 00849d0c ["CALL", null, ["callee:005c1b9c:8"]]
- 00849bb4 bytes f6dff597
+ 00849d0c bytes a4dff597
- 00849bc0 ["INT_ADD", "register:40f0:8", ["const:849bc0:8", "const:4:8"]]
- 00849bc0 ["CALL", null, ["callee:005c1b9c:8"]]
+ 00849d18 ["INT_ADD", "register:40f0:8", ["const:849d18:8", "const:4:8"]]
+ 00849d18 ["CALL", null, ["callee:005c1b9c:8"]]
- 00849bc0 bytes f3dff597
+ 00849d18 bytes a1dff597
- 00849bd0 ["INT_ADD", "register:40f0:8", ["const:849bd0:8", "const:4:8"]]
- 00849bd0 ["CALL", null, ["callee:00c591e0:8"]]
+ 00849d28 ["INT_ADD", "register:40f0:8", ["const:849d28:8", "const:4:8"]]
+ 00849d28 ["CALL", null, ["callee:00c591e0:8"]]
- 00849bd0 bytes e03c1094
+ 00849d28 bytes 2e3d1094
~~~


<a id="compare-012e748ccbb1375cda980b34105b40d7"></a>

### [`00849be8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849be8.md) → [`00849d40`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849d40.md) FUN_00849d40

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`005c1bd0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1bd0.md) [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`005c1be0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1be0.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849c00`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849be8.md#insn-00849c00) · [`00849c0c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849be8.md#insn-00849c0c)
- 新版 [`00849d58`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849d40.md#insn-00849d58) · [`00849d64`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00849/00849d40.md#insn-00849d64)

~~~diff
- 00849c00 ["INT_ADD", "register:40f0:8", ["const:849c00:8", "const:4:8"]]
- 00849c00 ["CALL", null, ["callee:005c1be0:8"]]
+ 00849d58 ["INT_ADD", "register:40f0:8", ["const:849d58:8", "const:4:8"]]
+ 00849d58 ["CALL", null, ["callee:005c1be0:8"]]
- 00849c00 bytes f4dff597
+ 00849d58 bytes a2dff597
- 00849c0c ["INT_ADD", "register:40f0:8", ["const:849c0c:8", "const:4:8"]]
- 00849c0c ["CALL", null, ["callee:00676e60:8"]]
+ 00849d64 ["INT_ADD", "register:40f0:8", ["const:849d64:8", "const:4:8"]]
+ 00849d64 ["CALL", null, ["callee:00676e60:8"]]
- 00849c0c bytes 91b4f897
+ 00849d64 bytes 3fb4f897
~~~


<a id="compare-5c0a391c317d1d23783d4bd02bd853a6"></a>

### [`00849f2c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849f2c.md) → [`0084a084`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a084.md) FUN_0084a084

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`0078e0e0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0078e/0078e0e0.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`0078e0ec`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0078e/0078e0ec.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`00849f48`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849f2c.md#insn-00849f48) · [`00849f58`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849f2c.md#insn-00849f58) · [`00849f68`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00849/00849f2c.md#insn-00849f68)
- 新版 [`0084a0a0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a084.md#insn-0084a0a0) · [`0084a0b0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a084.md#insn-0084a0b0) · [`0084a0c0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a084.md#insn-0084a0c0)

~~~diff
- 00849f48 ["INT_ADD", "register:40f0:8", ["const:849f48:8", "const:4:8"]]
- 00849f48 ["CALL", null, ["callee:00c591e0:8"]]
+ 0084a0a0 ["INT_ADD", "register:40f0:8", ["const:84a0a0:8", "const:4:8"]]
+ 0084a0a0 ["CALL", null, ["callee:00c591e0:8"]]
- 00849f48 bytes 023c1094
+ 0084a0a0 bytes 503c1094
- 00849f58 ["INT_ADD", "register:40f0:8", ["const:849f58:8", "const:4:8"]]
- 00849f58 ["CALL", null, ["callee:00c591e0:8"]]
+ 0084a0b0 ["INT_ADD", "register:40f0:8", ["const:84a0b0:8", "const:4:8"]]
+ 0084a0b0 ["CALL", null, ["callee:00c591e0:8"]]
- 00849f58 bytes fe3b1094
+ 0084a0b0 bytes 4c3c1094
- 00849f68 ["INT_ADD", "register:40f0:8", ["const:849f68:8", "const:4:8"]]
- 00849f68 ["CALL", null, ["callee:00c591e0:8"]]
+ 0084a0c0 ["INT_ADD", "register:40f0:8", ["const:84a0c0:8", "const:4:8"]]
+ 0084a0c0 ["CALL", null, ["callee:00c591e0:8"]]
- 00849f68 bytes fa3b1094
+ 0084a0c0 bytes 483c1094
~~~


全命令差分は構造索引を使い `matcher.logic_detail` でこのペアだけ展開できます。

<a id="compare-4394d6b106a6195101d8b5e15f12e221"></a>

### [`0084a1e4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a1e4.md) → [`0084a33c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a33c.md) FUN_0084a33c

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1fe0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1fe0.md) [`005c426c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c4/005c426c.md) [`00676ea8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676ea8.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c1ff0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1ff0.md) [`005c427c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c4/005c427c.md) [`00676eb8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676eb8.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a1fc`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a1e4.md#insn-0084a1fc) · [`0084a208`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a1e4.md#insn-0084a208)
- 新版 [`0084a354`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a33c.md#insn-0084a354) · [`0084a360`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a33c.md#insn-0084a360)

~~~diff
- 0084a1fc ["INT_ADD", "register:40f0:8", ["const:84a1fc:8", "const:4:8"]]
- 0084a1fc ["CALL", null, ["callee:005c1ff0:8"]]
+ 0084a354 ["INT_ADD", "register:40f0:8", ["const:84a354:8", "const:4:8"]]
+ 0084a354 ["CALL", null, ["callee:005c1ff0:8"]]
- 0084a1fc bytes 79dff597
+ 0084a354 bytes 27dff597
- 0084a208 ["INT_ADD", "register:40f0:8", ["const:84a208:8", "const:4:8"]]
- 0084a208 ["CALL", null, ["callee:005c427c:8"]]
+ 0084a360 ["INT_ADD", "register:40f0:8", ["const:84a360:8", "const:4:8"]]
+ 0084a360 ["CALL", null, ["callee:005c427c:8"]]
- 0084a208 bytes 19e8f597
+ 0084a360 bytes c7e7f597
~~~


<a id="compare-887793b11bf7b468e3ddecd324362ba4"></a>

### [`0084a220`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a220.md) → [`0084a378`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a378.md) FUN_0084a378

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`005c1b8c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/005c1/005c1b8c.md) [`00676e50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00676/00676e50.md) [`00677a5c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00677/00677a5c.md)
- 新版 呼出元 0件  · 呼出先 3件 [`005c1b9c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/005c1/005c1b9c.md) [`00676e60`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00676/00676e60.md) [`00677a6c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00677/00677a6c.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a238`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a220.md#insn-0084a238) · [`0084a244`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a220.md#insn-0084a244) · [`0084a250`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a220.md#insn-0084a250)
- 新版 [`0084a390`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a378.md#insn-0084a390) · [`0084a39c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a378.md#insn-0084a39c) · [`0084a3a8`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a378.md#insn-0084a3a8)

~~~diff
- 0084a238 ["INT_ADD", "register:40f0:8", ["const:84a238:8", "const:4:8"]]
- 0084a238 ["CALL", null, ["callee:00676e60:8"]]
+ 0084a390 ["INT_ADD", "register:40f0:8", ["const:84a390:8", "const:4:8"]]
+ 0084a390 ["CALL", null, ["callee:00676e60:8"]]
- 0084a238 bytes 06b3f897
+ 0084a390 bytes b4b2f897
- 0084a244 ["INT_ADD", "register:40f0:8", ["const:84a244:8", "const:4:8"]]
- 0084a244 ["CALL", null, ["callee:005c1b9c:8"]]
+ 0084a39c ["INT_ADD", "register:40f0:8", ["const:84a39c:8", "const:4:8"]]
+ 0084a39c ["CALL", null, ["callee:005c1b9c:8"]]
- 0084a244 bytes 52def597
+ 0084a39c bytes 00def597
- 0084a250 ["INT_ADD", "register:40f0:8", ["const:84a250:8", "const:4:8"]]
- 0084a250 ["CALL", null, ["callee:005c1b9c:8"]]
+ 0084a3a8 ["INT_ADD", "register:40f0:8", ["const:84a3a8:8", "const:4:8"]]
+ 0084a3a8 ["CALL", null, ["callee:005c1b9c:8"]]
- 0084a250 bytes 4fdef597
+ 0084a3a8 bytes fdddf597
~~~


<a id="compare-d99128adc0b4b85f7865fb7af2e46ac8"></a>

### [`0084a338`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a338.md) → [`0084a490`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a490.md) FUN_0084a490

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 2件 [`009b4b08`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/009b4/009b4b08.md) [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 2件 [`009b4e70`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/009b4/009b4e70.md) [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a354`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a338.md#insn-0084a354)
- 新版 [`0084a4ac`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a490.md#insn-0084a4ac)

~~~diff
- 0084a354 ["INT_ADD", "register:40f0:8", ["const:84a354:8", "const:4:8"]]
- 0084a354 ["CALL", null, ["callee:009b4e70:8"]]
+ 0084a4ac ["INT_ADD", "register:40f0:8", ["const:84a4ac:8", "const:4:8"]]
+ 0084a4ac ["CALL", null, ["callee:009b4e70:8"]]
- 0084a354 bytes eda90594
+ 0084a4ac bytes 71aa0594
~~~


<a id="compare-e42d088cbf83e35c858a9e4bfb693b1b"></a>

### [`0084a77c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a77c.md) → [`0084a8d4`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a8d4.md) FUN_0084a8d4

採用 · 移動量 `+0x158` · 根拠 `unique_code_and_context` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 3件 [`0073a70c`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0073a/0073a70c.md) [`0086b5a8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0086b/0086b5a8.md) [`00c58f80`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f80.md)
- 新版 呼出元 0件  · 呼出先 3件 [`0073a718`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0073a/0073a718.md) [`0086b910`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0086b/0086b910.md) [`00c59210`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c59210.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a7a4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a77c.md#insn-0084a7a4) · [`0084a7b0`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a77c.md#insn-0084a7b0) · [`0084a7d4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a77c.md#insn-0084a7d4)
- 新版 [`0084a8fc`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a8d4.md#insn-0084a8fc) · [`0084a908`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a8d4.md#insn-0084a908) · [`0084a92c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a8d4.md#insn-0084a92c)

~~~diff
- 0084a7a4 ["INT_ADD", "register:40f0:8", ["const:84a7a4:8", "const:4:8"]]
- 0084a7a4 ["CALL", null, ["callee:0073a718:8"]]
+ 0084a8fc ["INT_ADD", "register:40f0:8", ["const:84a8fc:8", "const:4:8"]]
+ 0084a8fc ["CALL", null, ["callee:0073a718:8"]]
- 0084a7a4 bytes dabffb97
+ 0084a8fc bytes 87bffb97
- 0084a7b0 ["INT_ADD", "register:40f0:8", ["const:84a7b0:8", "const:4:8"]]
- 0084a7b0 ["CALL", null, ["callee:0086b910:8"]]
+ 0084a908 ["INT_ADD", "register:40f0:8", ["const:84a908:8", "const:4:8"]]
+ 0084a908 ["CALL", null, ["callee:0086b910:8"]]
- 0084a7b0 bytes 7e830094
+ 0084a908 bytes 02840094
- 0084a7d4 ["INT_ADD", "register:40f0:8", ["const:84a7d4:8", "const:4:8"]]
- 0084a7d4 ["CALL", null, ["callee:00c59210:8"]]
+ 0084a92c ["INT_ADD", "register:40f0:8", ["const:84a92c:8", "const:4:8"]]
+ 0084a92c ["CALL", null, ["callee:00c59210:8"]]
- 0084a7d4 bytes eb391094
+ 0084a92c bytes 393a1094
~~~


<a id="compare-4306bfc4d894f889cee28c845fcc4383"></a>

### [`0084a7d8`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a7d8.md) → [`0084a930`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a930.md) FUN_0084a930

採用 · 移動量 `+0x158` · 根拠 `code_order_and_references` · `raw_instruction_pcode` · `observed` · 参照 `equal`

- 旧版 呼出元 0件  · 呼出先 1件 [`00c58f50`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/00c58/00c58f50.md)
- 新版 呼出元 0件  · 呼出先 1件 [`00c591e0`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/00c59/00c591e0.md)

変更の種類 constant, operands_and_dependencies

命令の説明率　旧版 100.00% / 新版 100.00%

CFGの説明率　旧版 100.00% / 新版 100.00%

正規化の根拠 `recorded_reference_targets` · `pc_relative_address_generation` · `matched_instruction_sites`

#### 変更候補の命令位置

- 旧版 [`0084a7f4`](../../../../reference/16.0.3/arm64-v8a/941278c8d9b42c2598836a75ff173ce3b2fb2215f8067351d5fc1d218ef67c73/functions/0084a/0084a7d8.md#insn-0084a7f4)
- 新版 [`0084a94c`](../../../../reference/16.0.4/arm64-v8a/5300ea4b2b3c369dd3aa3fc02620452ea1338a811c5d606cb0f159d938d3857e/functions/0084a/0084a930.md#insn-0084a94c)

~~~diff
- 0084a7f4 ["INT_ADD", "register:40f0:8", ["const:84a7f4:8", "const:4:8"]]
- 0084a7f4 ["CALL", null, ["callee:00c591e0:8"]]
+ 0084a94c ["INT_ADD", "register:40f0:8", ["const:84a94c:8", "const:4:8"]]
+ 0084a94c ["CALL", null, ["callee:00c591e0:8"]]
- 0084a7f4 bytes d7391094
+ 0084a94c bytes 253a1094
~~~


